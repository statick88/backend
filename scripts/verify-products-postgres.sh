#!/usr/bin/env bash
set -euo pipefail

project_name="${COMPOSE_PROJECT_NAME:-backend-products-postgres-check}"
backend_port="${BACKEND_PORT:-13001}"
base_url="http://127.0.0.1:${backend_port}"

export COMPOSE_DISABLE_ENV_FILE=1
export BACKEND_PORT="${backend_port}"

docker compose -p "${project_name}" -f compose.yaml up -d --build --wait
curl --fail --silent --show-error "${base_url}/health" >/dev/null

created="$(curl --fail --silent --show-error --request POST "${base_url}/api/products" --header 'Content-Type: application/json' --data '{"name":"Integration product","category":"Verification"}')"
product_id="$(printf '%s' "${created}" | node -e '
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const product = JSON.parse(input);
  if (typeof product.id !== "string" || product.name !== "Integration product" || product.category !== "Verification") process.exit(1);
  process.stdout.write(product.id);
});
')"

curl --fail --silent --show-error "${base_url}/api/products" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const response = JSON.parse(input);
  if (!Array.isArray(response.products) || !response.products.some((product) => product.id === id)) process.exit(1);
});
' "${product_id}"

curl --fail --silent --show-error "${base_url}/api/products/${product_id}" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const product = JSON.parse(input);
  if (product.id !== id || product.name !== "Integration product" || product.category !== "Verification") process.exit(1);
});
' "${product_id}"

updated="$(curl --fail --silent --show-error --request PATCH "${base_url}/api/products/${product_id}" --header 'Content-Type: application/json' --data '{"name":"Updated integration product"}')"
printf '%s' "${updated}" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const product = JSON.parse(input);
  if (product.id !== id || product.name !== "Updated integration product" || product.category !== "Verification") process.exit(1);
});
' "${product_id}"

curl --fail --silent --show-error "${base_url}/api/products/${product_id}" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const product = JSON.parse(input);
  if (product.id !== id || product.name !== "Updated integration product" || product.category !== "Verification") process.exit(1);
});
' "${product_id}"

created_order="$(curl --fail --silent --show-error --request POST "${base_url}/api/orders" --header 'Content-Type: application/json' --data "{\"productId\":\"${product_id}\",\"quantity\":2}")"
order_id="$(printf '%s' "${created_order}" | node -e '
const productId = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const order = JSON.parse(input);
  if (typeof order.id !== "string" || order.productId !== productId || order.quantity !== 2) process.exit(1);
  process.stdout.write(order.id);
});
' "${product_id}")"

curl --fail --silent --show-error "${base_url}/api/orders" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const response = JSON.parse(input);
  if (!Array.isArray(response.orders) || !response.orders.some((order) => order.id === id)) process.exit(1);
});
' "${order_id}"

curl --fail --silent --show-error "${base_url}/api/orders/${order_id}" | node -e '
const id = process.argv[1];
const productId = process.argv[2];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const order = JSON.parse(input);
  if (order.id !== id || order.productId !== productId || order.quantity !== 2) process.exit(1);
});
' "${order_id}" "${product_id}"

created_distribution="$(curl --fail --silent --show-error --request POST "${base_url}/api/distributions" --header 'Content-Type: application/json' --data "{\"orderId\":\"${order_id}\"}")"
distribution_id="$(printf '%s' "${created_distribution}" | node -e '
const orderId = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const distribution = JSON.parse(input);
  if (typeof distribution.id !== "string" || distribution.orderId !== orderId || distribution.status !== "pending") process.exit(1);
  process.stdout.write(distribution.id);
});
' "${order_id}")"

curl --fail --silent --show-error "${base_url}/api/distributions/${distribution_id}" | node -e '
const id = process.argv[1];
const orderId = process.argv[2];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const distribution = JSON.parse(input);
  if (distribution.id !== id || distribution.orderId !== orderId || distribution.status !== "pending") process.exit(1);
});
' "${distribution_id}" "${order_id}"

updated_distribution="$(curl --fail --silent --show-error --request PATCH "${base_url}/api/distributions/${distribution_id}" --header 'Content-Type: application/json' --data '{"status":"in_transit"}')"
printf '%s' "${updated_distribution}" | node -e '
const id = process.argv[1];
const orderId = process.argv[2];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const distribution = JSON.parse(input);
  if (distribution.id !== id || distribution.orderId !== orderId || distribution.status !== "in_transit") process.exit(1);
});
' "${distribution_id}" "${order_id}"

curl --fail --silent --show-error "${base_url}/api/distributions" | node -e '
const id = process.argv[1];
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const response = JSON.parse(input);
  if (!Array.isArray(response.distributions) || !response.distributions.some((distribution) => distribution.id === id && distribution.status === "in_transit")) process.exit(1);
});
' "${distribution_id}"

echo "PostgreSQL product, order, and distribution API verification passed."
