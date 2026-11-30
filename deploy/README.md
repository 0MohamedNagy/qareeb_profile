# hawy.tech on the server

A copy of what is installed on the VPS (Ubuntu, Nginx, certbot, Node). These files are **not** applied
automatically: after changing one here, copy it to the server too.

| File | On the server |
|---|---|
| `hawy-update` | `/usr/local/bin/hawy-update` |
| `hawy-update.service`, `hawy-update.timer` | `/etc/systemd/system/` |
| `nginx-headers.conf` | `/etc/nginx/snippets/hawy-headers.conf` |
| `nginx-site.conf` | `/etc/nginx/sites-available/hawy` (certbot then added the HTTPS lines there; keep them) |

The timer pulls `main` as the user `qareeb`, builds it and publishes to `/var/www/hawy`. A failed build
leaves the live site as it is. `https://hawy.tech/version.txt` shows the published commit.
Logs: `journalctl -u hawy-update -n 50`.
