# Security

Security is a priority for this project, both for users and for any server.

## Requirements

### Users: data and devices

- Treat all input as untrusted, including pin names and anything read from browser storage. Render it as plain text, never as HTML.
- Don't send user data anywhere without the user knowing. Collect and store only what a feature needs.
- Serve scripts, images and fonts from the app itself, not from third-party hosts.

### Server: access, supply chain and intrusion

There is no server today. Any server added later needs, from the start:

- Authentication and authorization checked on the server, with the least access each user or service needs.
- Validation of every request, limits on request rate and size, and HTTPS only.
- Secrets kept out of the repository and out of client code.

### Supply chain

- Add a dependency only when needed. Check who publishes it, its install scripts and its known vulnerabilities.
- Commit `package-lock.json`, and install with `npm ci` in automated builds.
- Run `npm audit` and `npm audit signatures` after changing dependencies.
- Be careful with releases that are only a few days old.

## Known gaps

- The globe library shows a pin's name in a hover tooltip and renders it as HTML. The library sanitizes it, which removes scripts, but markup such as images still renders. This breaks the plain text requirement.
- No Content Security Policy is set.
