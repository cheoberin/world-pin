# Deployment

The app is meant to run as a container on AWS ECS or a similar service (Azure, Google Cloud, Heroku). No platform is set up yet.

## Image

The `Dockerfile` has two stages: Node builds the app, and an unprivileged nginx serves the files in `dist/`. The final image contains no Node or `node_modules`.

```sh
docker build -t world-pin .
docker run --rm -p 8080:8080 world-pin
```

Then open `http://localhost:8080`.

## Configuration

- **Port:** nginx listens on `PORT`, which defaults to `8080`.
- **HTTPS:** terminate it in front of the container, for example with a load balancer on ECS. The container serves plain HTTP.
- **Headers:** `nginx/default.conf.template` sets the security headers. See [Security](security.md).

## Updating the base images

Both images are pinned by version and digest. Update them regularly to get security fixes, then build and test the image again.
