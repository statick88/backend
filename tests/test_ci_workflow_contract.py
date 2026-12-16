"""Public CI workflow contract; tests inspect YAML text and never execute workflow blocks."""

from pathlib import Path
import re
import unittest


REPOSITORY = Path(__file__).resolve().parents[1]
WORKFLOW_FILE = REPOSITORY / ".github/workflows/ci.yml"
WORKFLOW = WORKFLOW_FILE.read_text()
PROJECT_NAME = "backend-ci-${{ github.run_id }}-${{ github.run_attempt }}"


def step(name: str) -> str:
    match = re.search(
        rf"^      - name: {re.escape(name)}\n(?P<body>.*?)(?=^      - name:|\Z)",
        WORKFLOW,
        re.MULTILINE | re.DOTALL,
    )
    if match is None:
        raise AssertionError(f"missing workflow step: {name}")
    return match.group("body")


class CiWorkflowContractTests(unittest.TestCase):
    def test_required_job_supplies_only_synthetic_auth_configuration(self) -> None:
        self.assertIn("GOOGLE_CLIENT_ID: synthetic-client.apps.googleusercontent.com", WORKFLOW)
        self.assertIn('AUTH_AUTHORIZED_ACCOUNTS: \'{"synthetic-admin":"admin","synthetic-collaborator":"collaborator"}\'', WORKFLOW)
        self.assertNotIn("AUTH_BYPASS", WORKFLOW)

    def test_postgres_smoke_runs_after_runtime_probe_in_required_verify_job(self) -> None:
        runtime_index = WORKFLOW.index("- name: Start and probe runtime")
        smoke_index = WORKFLOW.index("- name: Run PostgreSQL persistence smoke")
        smoke = step("Run PostgreSQL persistence smoke")

        verify = re.search(r"^  verify:\n(?P<body>.*?)(?=^  [A-Za-z_][A-Za-z0-9_-]*:\n|\Z)", WORKFLOW, re.MULTILINE | re.DOTALL)
        self.assertIsNotNone(verify)
        self.assertIn("- name: Run PostgreSQL persistence smoke", verify.group("body"))
        self.assertGreater(smoke_index, runtime_index)
        self.assertIn(f"COMPOSE_PROJECT_NAME: {PROJECT_NAME}", smoke)
        self.assertIn('BACKEND_PORT: "13000"', smoke)
        self.assertIn("set -o pipefail", smoke)
        self.assertIn("bash scripts/verify-products-postgres.sh 2>&1 | tee ci-evidence/postgres/smoke.log", smoke)
        self.assertNotIn("continue-on-error", smoke)

    def test_smoke_and_runtime_keep_isolation_and_existing_required_checks(self) -> None:
        for name in ("Start and probe runtime", "Run PostgreSQL persistence smoke", "Stop runtime"):
            self.assertIn(f"COMPOSE_PROJECT_NAME: {PROJECT_NAME}", step(name))

        self.assertIn('BACKEND_PORT: "13000"', step("Start and probe runtime"))
        self.assertIn("COMPOSE_DISABLE_ENV_FILE=1 docker compose", WORKFLOW)
        self.assertNotIn("--ignore-failures", WORKFLOW)
        self.assertNotIn("continue-on-error: true", WORKFLOW)
        for existing_step in (
            "Validate Compose configuration",
            "Test Compose development contract",
            "Test three-sibling stack Compose contract",
            "Run containerized checks",
            "Start and probe runtime",
        ):
            self.assertIn(f"- name: {existing_step}", WORKFLOW)

        self.assertIn("python3 -m unittest tests/test_ci_workflow_contract.py", step("Test PostgreSQL workflow contract"))
        self.assertIn(
            "COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check",
            step("Run containerized checks"),
        )
        self.assertIn(
            "test \"$(curl --fail --silent --show-error http://127.0.0.1:13000/health)\" = '{\"status\":\"ok\"}'",
            step("Start and probe runtime"),
        )

    def test_failure_evidence_is_bounded_uploaded_and_cleanup_is_always_run(self) -> None:
        diagnostics = step("Show runtime logs on failure")
        upload = step("Upload PostgreSQL failure evidence")
        cleanup = step("Stop runtime")

        self.assertIn("if: failure()", diagnostics)
        self.assertIn("mkdir -p ci-evidence/postgres", diagnostics)
        self.assertIn("set -o pipefail", diagnostics)
        self.assertIn("logs --no-color --tail 80 backend postgres 2>&1 | tee ci-evidence/postgres/services.log", diagnostics)
        self.assertIn("if: failure()", upload)
        self.assertIn("actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9", upload)
        self.assertIn("ci-evidence/postgres/smoke.log", upload)
        self.assertIn("ci-evidence/postgres/services.log", upload)
        self.assertIn("name: postgres-failure-evidence-${{ github.run_id }}-${{ github.run_attempt }}", upload)
        self.assertIn("retention-days: 7", upload)
        self.assertIn("if-no-files-found: error", upload)
        self.assertNotIn("**", upload)
        self.assertIn("if: always()", cleanup)
        self.assertIn(f"COMPOSE_PROJECT_NAME: {PROJECT_NAME}", cleanup)
        self.assertIn("down --remove-orphans", cleanup)


if __name__ == "__main__":
    unittest.main()
