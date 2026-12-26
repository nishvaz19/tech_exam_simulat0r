#!/usr/bin/env bash
# Small teaching secret scan. Real projects also use GitHub secret scanning with push protection.
if grep -rnE 'AccountKey=[A-Za-z0-9+/=]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{36}' "${1:-.}" --exclude=scan.sh; then
  echo "BLOCKED: possible secret"; exit 1
fi
echo "No secret patterns found"
