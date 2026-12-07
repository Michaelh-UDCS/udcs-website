#!/usr/bin/env bash
# Curl checklist for trailingSlash:false + legacy 301s on a Hosting base URL.
# Usage: ./scripts/check-hosting-redirects.sh https://<preview-or-live-host>
set -euo pipefail

BASE="${1:?Base URL required, e.g. https://universal-dynamic-website--slash-redirects-xxxx.web.app}"
BASE="${BASE%/}"

check() {
  local path="$1" expect_code="$2" expect_loc="${3:-}"
  local headers code loc
  headers="$(curl -sSI --max-redirs 0 "${BASE}${path}" || true)"
  code="$(printf '%s' "$headers" | awk 'BEGIN{c=""} /^HTTP/{c=$2} END{print c}')"
  loc="$(printf '%s' "$headers" | awk 'tolower($1)=="location:"{print $2}' | tr -d '\r')"
  if [[ "$code" != "$expect_code" ]]; then
    echo "FAIL ${path}: got ${code}, want ${expect_code}"
    return 1
  fi
  if [[ -n "$expect_loc" && "$loc" != "$expect_loc" && "$loc" != "${BASE}${expect_loc}" ]]; then
    # Accept absolute or relative Location
    local rel="${loc#"$BASE"}"
    if [[ "$rel" != "$expect_loc" ]]; then
      echo "FAIL ${path}: Location=${loc}, want ${expect_loc}"
      return 1
    fi
  fi
  echo "OK   ${path} -> ${code}${expect_loc:+ ${loc}}"
}

echo "Base: ${BASE}"
fail=0
check /about 200 || fail=1
check /about/ 301 /about || fail=1
check /services/lake-jackson-tx 200 || fail=1
check /services/lake-jackson-tx/ 301 /services/lake-jackson-tx || fail=1
check /contact 200 || fail=1
check /contact/ 301 /contact || fail=1
check /lake-jackson 301 /services/lake-jackson-tx || fail=1
check /lake-jackson-tx 301 /services/lake-jackson-tx || fail=1
check /services/lake-jackson 301 /services/lake-jackson-tx || fail=1
check /web-design 301 /services/lake-jackson-tx || fail=1
check /seo 301 /services/lake-jackson-tx || fail=1
check /local-seo 301 /services/lake-jackson-tx || fail=1
check /sitemap.xml 200 || fail=1

if [[ "$fail" -ne 0 ]]; then
  echo "Some checks failed."
  exit 1
fi
echo "All hosting redirect checks passed."
