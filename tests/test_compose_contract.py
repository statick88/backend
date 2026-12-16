"""Public Docker Compose configuration contract for local development."""

import json
import os
from pathlib import Path
import subprocess
import unittest


REPOSITORY = Path(__file__).resolve().parents[1]
COMPOSE_FILE = REPOSITORY / "compose.yaml"


def compose_config(project_name: str, *, backend_port: str | None = None, auth_smoke: bool = False,
                   browser_origins: str | None = None) -> dict:
    environment = os.environ | {
        "COMPOSE_DISABLE_ENV_FILE": "1",
        "GOOGLE_CLIENT_ID": "synthetic-client.apps.googleusercontent.com",
        "AUTH_AUTHORIZED_ACCOUNTS": '{"synthetic-admin":"admin","synthetic-collaborator":"collaborator"}',
    }
    if browser_origins is None:
        environment.pop("BROWSER_ALLOWED_ORIGINS", None)
    else:
        environment["BROWSER_ALLOWED_ORIGINS"] = browser_origins
    if backend_port is None:
        environment.pop("BACKEND_PORT", None)
    else:
        environment["BACKEND_PORT"] = backend_port

    result = subprocess.run(
        [
            "docker",
            "compose",
            "--profile",
            "ci",
            "-p",
            project_name,
            "-f",
            str(COMPOSE_FILE),
            *(["-f", str(REPOSITORY / "compose.auth-smoke.yaml")] if auth_smoke else []),
            "config",
            "--format",
            "json",
        ],
        check=True,
        capture_output=True,
        cwd=REPOSITORY,
        env=environment,
        text=True,
    )
    return json.loads(result.stdout)


class ComposeContractTests(unittest.TestCase):
    def test_development_mounts_only_source_read_only(self) -> None:
        config = compose_config("backend-contract-default")

        mounts = config["services"]["backend"].get("volumes", [])
        self.assertEqual(
            mounts,
            [
                {
                    "type": "bind",
                    "source": str(REPOSITORY / "src"),
                    "target": "/app/src",
                    "read_only": True,
                }
            ],
        )

    def test_check_service_has_no_host_mounts(self) -> None:
        config = compose_config("backend-contract-check")

        self.assertEqual(config["services"]["backend-check"].get("volumes", []), [])

    def test_loopback_default_port_and_override_are_preserved(self) -> None:
        default = compose_config("backend-contract-default")
        override = compose_config("backend-contract-override", backend_port="43101")

        self.assertEqual(default["services"]["backend"]["ports"][0], {
            "mode": "ingress",
            "host_ip": "127.0.0.1",
            "target": 3000,
            "published": "3000",
            "protocol": "tcp",
        })
        self.assertEqual(override["services"]["backend"]["ports"][0]["published"], "43101")
        self.assertEqual(override["services"]["backend"]["ports"][0]["host_ip"], "127.0.0.1")

    def test_auth_configuration_is_forwarded_only_to_the_runtime(self) -> None:
        config = compose_config("backend-auth-contract")
        runtime = config["services"]["backend"].get("environment", {})
        self.assertEqual(runtime.get("GOOGLE_CLIENT_ID"), "synthetic-client.apps.googleusercontent.com")
        self.assertEqual(json.loads(runtime.get("AUTH_AUTHORIZED_ACCOUNTS", "{}")), {
            "synthetic-admin": "admin", "synthetic-collaborator": "collaborator",
        })
        self.assertEqual(config["services"]["backend-check"].get("environment", {}), {})
        self.assertEqual(config["services"]["backend"]["build"]["target"], "development")
        self.assertNotIn("AUTH_BYPASS", runtime)

    def test_only_the_explicit_smoke_overlay_selects_the_test_bootstrap(self) -> None:
        normal = compose_config("backend-auth-normal")["services"]["backend"]
        smoke = compose_config("backend-auth-smoke", auth_smoke=True)["services"]["backend"]
        self.assertEqual(normal["build"]["target"], "development")
        self.assertNotIn("auth-smoke.bootstrap", str(normal.get("command", "")))
        self.assertEqual(smoke["build"]["target"], "check")
        self.assertIn("test/helpers/auth-smoke.bootstrap.cjs", smoke["command"][-1])
        bootstrap = (REPOSITORY / "test/helpers/auth-smoke.bootstrap.cjs").read_text()
        self.assertEqual(bootstrap.count(".overrideProvider("), 1)
        self.assertIn(".overrideProvider(GoogleTokenVerifier)", bootstrap)
        self.assertNotIn(".overrideProvider(DatabaseService)", bootstrap)
        self.assertNotIn(".overrideProvider(AUTH_CONFIG)", bootstrap)
        development = (REPOSITORY / "Dockerfile").read_text().split("FROM deps AS development", 1)[1]
        self.assertNotIn("COPY test", development)
        self.assertNotIn("AUTH_BYPASS", bootstrap)

    def test_browser_origins_are_optional_name_only_passthrough(self) -> None:
        absent = compose_config("browser-origins-absent")["services"]["backend"]["environment"]
        self.assertIsNone(absent.get("BROWSER_ALLOWED_ORIGINS"))
        origins = '["https://ui.example.test"]'
        present = compose_config("browser-origins-present", browser_origins=origins)
        self.assertEqual(present["services"]["backend"]["environment"]["BROWSER_ALLOWED_ORIGINS"], origins)
        self.assertEqual(present["services"]["backend-check"].get("environment", {}), {})
        self.assertIn("      BROWSER_ALLOWED_ORIGINS:\n", COMPOSE_FILE.read_text())

    def test_explicit_project_names_are_retained(self) -> None:
        config = compose_config("backend-contract-worktree")

        self.assertEqual(config["name"], "backend-contract-worktree")
        self.assertEqual(
            config["networks"]["default"]["name"],
            "backend-contract-worktree_default",
        )


if __name__ == "__main__":
    unittest.main()
