# Security

Security is a priority for this project, both for users and for any server.

## Requirements

### Users: data and devices

- Treat all input as untrusted, including pin names and anything read from browser storage. Render it as plain text, never as HTML.
- Don't send user data anywhere without the user knowing. Collect and store only what a feature needs.
- Serve scripts, images and fonts from the app itself, not from third-party hosts.

### Server: access, supply chain and intrusion

There is no application server: nginx only serves the static files. Any application server added later needs, from the start:

- Authentication and authorization checked on the server, with the least access each user or service needs.
- Validation of every request, limits on request rate and size, and HTTPS only.
- Secrets kept out of the repository and out of client code.

### Supply chain

- Add a dependency only when needed. Check who publishes it, its install scripts and its known vulnerabilities.
- Commit `package-lock.json`, and install with `npm ci` in automated builds.
- Run `npm audit` and `npm audit signatures` after changing dependencies.
- Be careful with releases that are only a few days old.

## Stored data

Pins, including their locations and names, are saved unencrypted in `localStorage`. They are never sent anywhere.

Anyone who can use the browser profile, malware on the device, browser extensions with access to the site and code running inside the app can read them. Other websites can't. Encryption with a user passphrase was considered and not adopted for now. Revisit this before storing anything more sensitive.

## HTTP headers

The container sends these headers, set in `nginx/default.conf.template`:

- `Content-Security-Policy`: allows only the app's own files. Styles also allow `'unsafe-inline'`, because the globe library adds its own. When a feature needs another source, add only that source.
- `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and `Strict-Transport-Security`.

The Vite development and preview servers don't send them.
