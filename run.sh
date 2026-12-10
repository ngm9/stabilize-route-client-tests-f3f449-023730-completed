#!/usr/bin/env bash
set -u

cd "$(dirname "$0")" || {
  echo "[readiness] Cannot enter the task directory."
  exit 2
}

echo "[readiness] Installing project dependencies."
npm install
INSTALL_CODE=$?

if [ "$INSTALL_CODE" -ne 0 ]; then
  echo "[readiness] Dependency installation failed with exit code $INSTALL_CODE."
  exit "$INSTALL_CODE"
fi

OUTPUT_FILE="$(mktemp)"
trap 'rm -f "$OUTPUT_FILE"' EXIT

echo "[readiness] Running the Jest test suite."
npm test -- --runInBand 2>&1 | tee "$OUTPUT_FILE"
TEST_CODE=${PIPESTATUS[0]}

echo "[readiness] Jest exited with code $TEST_CODE."

if grep -qE "No tests found|Test suite failed to run|Validation Error|Unknown option" "$OUTPUT_FILE"; then
  echo "[readiness] Jest could not collect or execute the test suite correctly."
  exit 2
fi

if [ "$TEST_CODE" -eq 0 ]; then
  echo "[readiness] The scaffold is deployable and all tests pass."
  exit 0
fi

if [ "$TEST_CODE" -eq 1 ]; then
  echo "[readiness] Jest executed tests and reported assessment failures."
  echo "[readiness] The scaffold is deployable; failing tests are allowed before completion."
  exit 0
fi

echo "[readiness] Jest reported a configuration, collection, or runtime problem."
exit "$TEST_CODE"
