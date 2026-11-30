#!/bin/bash
# Run once on the server, as root, after this file has reached it:
#   sudo bash /srv/qareeb/repo/deploy/apply-server.sh
# Changes the live Nginx setup only where needed (per-project pages, caching, www -> hawy.tech) and
# installs the new hawy-update. The live files are found, not assumed: certbot's lines stay as they
# are. Everything is backed up first and put back if any step fails. Safe to run again.
set -Eeuo pipefail

# Overridden only for testing.
NGINX_DIR=${HAWY_NGINX_DIR:-/etc/nginx}
read -r -a NGINX <<< "${HAWY_NGINX:-nginx}"
UPDATE=${HAWY_UPDATE:-/usr/local/bin/hawy-update}
BACKUPS=${HAWY_BACKUPS:-/var/backups/hawy}

say() { echo "hawy: $*"; }
die() { echo "hawy: $*" >&2; exit 1; }

# The HTTP status of each test address as this machine serves it ("000" when nothing answers).
probe() {
  local url
  for url in https://hawy.tech/ https://hawy.tech/projects http://hawy.tech/; do
    curl -ks --noproxy '*' -o /dev/null -m 10 -w '%{http_code} ' --resolve hawy.tech:443:127.0.0.1 \
      --resolve hawy.tech:80:127.0.0.1 "$url" || true
  done
}

reload() {
  if [ -z "${HAWY_NGINX:-}" ] && command -v systemctl >/dev/null && systemctl is-active --quiet nginx; then
    systemctl reload nginx
  else
    "${NGINX[@]}" -s reload
  fi
}

# Writes to $2 a copy of the site file $1 with the changes made. Prints "served" if it holds the server
# block that serves the files.
edit_site() {
  python3 -I - "$1" "$2" <<'PY'
import re, sys
source = open(sys.argv[1], encoding='utf-8').read()
# Comments and quoted text blanked out (same length), so braces and names inside them do not count.
plain = re.sub(r'"(?:\\.|[^"\\\n])*"|\'(?:\\.|[^\'\\\n])*\'|(?<![^\s;{}])#[^\n]*', lambda m: ' ' * len(m[0]), source)

def close(start):
    depth = 0
    for i in range(start, len(plain)):
        depth += {'{': 1, '}': -1}.get(plain[i], 0)
        if depth == 0:
            return i
    sys.exit('unbalanced braces')

edits, served = [], False
for server in re.finditer(r'(?<![\w$])server\s*\{', plain):
    start, end = server.end() - 1, close(server.end() - 1)
    # The block's own directives: nested blocks blanked.
    own, depth = [], 0
    for c in plain[start + 1:end]:
        depth += c == '{'
        own.append(c if depth == 0 else ' ')
        depth -= c == '}'
    own = ''.join(own)
    name = re.search(r'(?<![\w$])server_name\s+([^;{}]*);', own)
    if not name or not {'hawy.tech', 'www.hawy.tech'} & set(name[1].split()):
        continue
    # certbot's redirect-only block has no root.
    if not re.search(r'(?<![\w$])root\s', own):
        continue
    served = True
    block = plain[start:end]
    pages = [m for m in re.finditer(r'(?<![\w$])location\s+([^{}]*?)\s*\{', block) if '/projects' in source[start + m.start(1):start + m.end(1)]]
    # A pattern such as [^/]+ has no braces; one that does is not matched, and is reported below.
    if len(pages) != 1:
        sys.exit(f'expected one /projects location in the hawy.tech server block, found {len(pages)}')
    at = start + pages[0].end() - 1
    body = plain[at:close(at)]
    files = re.search(r'(?<![\w$])try_files\s[^;{}]*;', body)
    if not files:
        sys.exit('the /projects location has no try_files line')
    edits.append((at + files.start(), at + files.end(), 'try_files $uri/index.html /app.html /index.html =404;'))
    if not re.search(r'include\s+[^;]*hawy-pages\.conf\s*;', source[start:end]):
        after = start + 1 + name.end()
        edits.append((after, after, '\n    include snippets/hawy-pages.conf;'))
for a, b, text in sorted(edits, reverse=True):
    source = source[:a] + text + source[b:]
open(sys.argv[2], 'w', encoding='utf-8').write(source)
if served:
    print('served')
PY
}

main() {
  [ "$(id -u)" = 0 ] || die "run this as root"
  local here tool
  here=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
  for tool in "${NGINX[0]}" python3 curl; do command -v "$tool" >/dev/null || die "$tool is missing"; done
  for tool in hawy-update nginx-cache.conf nginx-pages.conf; do [ -s "$here/$tool" ] || die "$here/$tool is missing"; done
  bash -n "$here/hawy-update" || die "the new hawy-update does not parse; nothing changed"
  "${NGINX[@]}" -t -q || die "the current Nginx setup fails its own test; fix that first, nothing changed"

  local work
  work=$(mktemp -d)
  # shellcheck disable=SC2064
  trap "rm -rf '$work'" EXIT

  # The files Nginx really loads that name hawy.tech.
  local dump files file found=0 n=0
  dump=$("${NGINX[@]}" -T 2>/dev/null)
  files=$(awk '/^# configuration file /{f=$4; sub(/:$/,"",f)} /^[ \t]*server_name[ \t].*hawy\.tech/{print f}' <<< "$dump" | sort -u)
  [ -n "$files" ] || die "no loaded Nginx file names hawy.tech; nothing changed"

  # Prepare every new file first, then compare.
  local targets=() sources=()
  while IFS= read -r file; do
    file=$(readlink -f "$file")
    n=$((n + 1))
    local out
    out=$(edit_site "$file" "$work/site$n") || die "could not edit $file; nothing changed"
    if [ "$out" = served ]; then
      found=1
      say "site file: $file"
      targets+=("$file")
      sources+=("$work/site$n")
    fi
  done <<< "$files"
  [ "$found" = 1 ] || die "no hawy.tech server block with a root was found; nothing changed"
  targets+=("$NGINX_DIR/conf.d/hawy-cache.conf" "$NGINX_DIR/snippets/hawy-pages.conf" "$UPDATE")
  sources+=("$here/nginx-cache.conf" "$here/nginx-pages.conf" "$here/hawy-update")

  local changed=() i
  for i in "${!targets[@]}"; do
    cmp -s "${sources[$i]}" "${targets[$i]}" || changed+=("$i")
  done
  if [ "${#changed[@]}" = 0 ]; then
    [ -x "$UPDATE" ] || chmod 755 "$UPDATE"
    say "already applied; nothing to change"
    return 0
  fi

  local backup before
  mkdir -p "$BACKUPS"
  backup=$(mktemp -d "$BACKUPS/$(date +%Y%m%d-%H%M%S)-XXXX")
  for i in "${changed[@]}"; do
    if [ -e "${targets[$i]}" ]; then cp -p "${targets[$i]}" "$backup/$i"; fi
  done
  printf '%s\n' "${targets[@]}" > "$backup/files.txt"
  say "backup in $backup (numbered as in files.txt, from 0)"
  before=$(probe)

  restore() {
    trap - ERR INT TERM HUP
    say "putting the old files back" >&2
    for i in "${changed[@]}"; do
      if [ -e "$backup/$i" ]; then cp -p "$backup/$i" "${targets[$i]}"; else rm -f "${targets[$i]}"; fi
    done
    if "${NGINX[@]}" -t -q; then reload || true; fi
    die "not applied: $1"
  }
  trap 'restore "a step failed"' ERR
  trap 'restore "interrupted"' INT TERM HUP

  for i in "${changed[@]}"; do
    mkdir -p "$(dirname "${targets[$i]}")"
    if [ "${targets[$i]}" = "$UPDATE" ]; then
      install -m 755 "${sources[$i]}" "$UPDATE"
    else
      # Writing into an existing file keeps its owner and mode.
      cat "${sources[$i]}" > "${targets[$i]}"
    fi
    say "updated ${targets[$i]}"
  done

  "${NGINX[@]}" -t || restore "nginx -t rejected the new setup"
  reload || restore "Nginx did not reload"
  sleep 2
  local after
  after=$(probe)
  say "status before: $before / after: $after"
  local was now
  read -r -a was <<< "$before"
  read -r -a now <<< "$after"
  for i in "${!was[@]}"; do
    case "${was[$i]}" in
      2*|3*) [ "${now[$i]:-000}" = "${was[$i]}" ] || restore "the site answered differently after the change" ;;
    esac
  done
  trap - ERR INT TERM HUP
  say "done"
}

main "$@"
