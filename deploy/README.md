# hawy.tech on the server

A copy of what is installed on the VPS (Ubuntu, Nginx, certbot, Node). These files are **not** applied
automatically: after changing one here, copy it to the server too.

| File | On the server |
|---|---|
| `hawy-update` | `/usr/local/bin/hawy-update` |
| `hawy-update.service`, `hawy-update.timer` | `/etc/systemd/system/` |
| `nginx-headers.conf` | `/etc/nginx/snippets/hawy-headers.conf` |
| `nginx-site.conf` | `/etc/nginx/sites-available/hawy` (certbot then added the HTTPS lines there; keep them) |
| `nginx-pages.conf` | `/etc/nginx/snippets/hawy-pages.conf` (included by the site: caching, `www` to `hawy.tech`) |
| `nginx-cache.conf` | `/etc/nginx/conf.d/hawy-cache.conf` |

## Applying changes

Once the change is on `main` and published (see `version.txt` below), run on the server:

```bash
sudo bash /srv/qareeb/repo/deploy/apply-server.sh
```

It finds the site file Nginx really loads, adds the `include` and the `/projects` file order to it (certbot's
lines stay), installs the two files above and `hawy-update`, runs `nginx -t` and reloads. It backs up to
`/var/backups/hawy/` first, puts everything back if a step fails, and does nothing when run again. It does not
install `nginx-headers.conf` or the systemd units: copy those by hand. It runs from the checkout that the
user `qareeb` can write to, so look at it before running it if in doubt. The site works without it; shared
project links then preview as the home page.

The timer pulls `main` as the user `qareeb`, runs lint and the tests, builds it and publishes to
`/var/www/hawy`. A failure at any step leaves the live site as it is. `https://hawy.tech/version.txt` shows the published commit.
Logs: `journalctl -u hawy-update -n 50`.
