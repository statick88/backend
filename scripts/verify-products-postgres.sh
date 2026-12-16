#!/usr/bin/env bash
set -euo pipefail

project_name="${COMPOSE_PROJECT_NAME:-backend-products-postgres-check}"
backend_port="${BACKEND_PORT:-13001}"
base_url="http://127.0.0.1:${backend_port}"

export COMPOSE_DISABLE_ENV_FILE=1
export BACKEND_PORT="${backend_port}"

docker compose -p "${project_name}" -f compose.yaml -f compose.auth-smoke.yaml up -d --build --wait --wait-timeout 180
curl --fail --silent --show-error "${base_url}/health" >/dev/null

# Only this explicit test runtime accepts the finite synthetic identities via DI.
business_authorization='Bearer synthetic-admin'
curl() {
  command curl --header "Authorization: ${business_authorization}" "$@"
}

snapshot_collections() {
  local products orders distributions

  if ! products="$(curl --fail --silent --show-error "${base_url}/api/products")"; then
    return 1
  fi
  if ! orders="$(curl --fail --silent --show-error "${base_url}/api/orders")"; then
    return 1
  fi
  if ! distributions="$(curl --fail --silent --show-error "${base_url}/api/distributions")"; then
    return 1
  fi

  printf '%s\n%s\n%s' "${products}" "${orders}" "${distributions}" | node -e '
const assert = require("node:assert/strict");
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const [productsResponse, ordersResponse, distributionsResponse] = input.split("\n");
  const products = JSON.parse(productsResponse);
  const orders = JSON.parse(ordersResponse);
  const distributions = JSON.parse(distributionsResponse);
  assert.ok(Array.isArray(products.products));
  assert.ok(Array.isArray(orders.orders));
  assert.ok(Array.isArray(distributions.distributions));
  process.stdout.write(JSON.stringify({
    products: products.products,
    productCount: products.products.length,
    orders: orders.orders,
    orderCount: orders.orders.length,
    distributions: distributions.distributions,
    distributionCount: distributions.distributions.length,
  }));
});
'
}

expect_response() {
  local expected_status="$1"
  local expected_body="$2"
  local response
  shift 2

  if ! response="$(curl --silent --show-error --write-out $'\n%{http_code}' "$@")"; then
    return 1
  fi

  printf '%s' "${response}" | node -e '
const assert = require("node:assert/strict");
const expectedStatus = process.argv[1];
const expectedBody = JSON.parse(process.argv[2]);
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const separator = input.lastIndexOf("\n");
  assert.notStrictEqual(separator, -1);
  assert.strictEqual(input.slice(separator + 1), expectedStatus);
  assert.deepStrictEqual(JSON.parse(input.slice(0, separator)), expectedBody);
});
' "${expected_status}" "${expected_body}"
}

assert_rejection_leaves_collections_unchanged() {
  local before after
  local expected_status="$1"
  local expected_body="$2"
  shift 2

  if ! before="$(snapshot_collections)"; then
    return 1
  fi
  if ! expect_response "${expected_status}" "${expected_body}" "$@"; then
    return 1
  fi
  if ! after="$(snapshot_collections)"; then
    return 1
  fi

  printf '%s\0%s' "${before}" "${after}" | node -e '
const assert = require("node:assert/strict");
let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { input += chunk; });
process.stdin.on("end", () => {
  const [before, after] = input.split("\0");
  assert.deepStrictEqual(JSON.parse(after), JSON.parse(before));
});
'
}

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

assert_rejection_leaves_collections_unchanged 400 '{"message":"Bad Request","statusCode":400}' \
  --request POST "${base_url}/api/products" --header 'Content-Type: application/json' \
  --data '{"name":" ","category":"Verification"}'
assert_rejection_leaves_collections_unchanged 400 '{"message":"Bad Request","statusCode":400}' \
  --request PATCH "${base_url}/api/products/${product_id}" --header 'Content-Type: application/json' \
  --data '{"name":"Rejected partial product update","category":" "}'
assert_rejection_leaves_collections_unchanged 404 '{"message":"Not Found","statusCode":404}' \
  --request POST "${base_url}/api/orders" --header 'Content-Type: application/json' \
  --data '{"productId":"00000000-0000-4000-8000-000000000000","quantity":1}'
assert_rejection_leaves_collections_unchanged 400 '{"message":"Bad Request","statusCode":400}' \
  --request PATCH "${base_url}/api/distributions/${distribution_id}" --header 'Content-Type: application/json' \
  --data '{"status":"delivered"}'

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

# Queries still work as collaborator; each denied write preserves all collections.
business_authorization='Bearer synthetic-collaborator'
assert_rejection_leaves_collections_unchanged 403 '{"message":"Forbidden","statusCode":403}' \
  --request POST "${base_url}/api/products" --header 'Content-Type: application/json' \
  --data '{"name":"Denied product","category":"Verification"}'
assert_rejection_leaves_collections_unchanged 403 '{"message":"Forbidden","statusCode":403}' \
  --request PATCH "${base_url}/api/products/${product_id}" --header 'Content-Type: application/json' \
  --data '{"name":"Denied update"}'
assert_rejection_leaves_collections_unchanged 403 '{"message":"Forbidden","statusCode":403}' \
  --request POST "${base_url}/api/orders" --header 'Content-Type: application/json' \
  --data "{\"productId\":\"${product_id}\",\"quantity\":1}"
assert_rejection_leaves_collections_unchanged 403 '{"message":"Forbidden","statusCode":403}' \
  --request POST "${base_url}/api/distributions" --header 'Content-Type: application/json' \
  --data "{\"orderId\":\"${order_id}\"}"
assert_rejection_leaves_collections_unchanged 403 '{"message":"Forbidden","statusCode":403}' \
  --request PATCH "${base_url}/api/distributions/${distribution_id}" --header 'Content-Type: application/json' \
  --data '{"status":"delivered"}'
business_authorization='Bearer synthetic-admin'

echo "PostgreSQL product, order, and distribution API verification passed."
