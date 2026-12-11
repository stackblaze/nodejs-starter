# Node.js starter

A minimal [Express](https://expressjs.com/) app that serves a static site, ready to deploy on
[StackBlaze](https://www.stackblaze.com).

```
public/          static files, served as-is (index.html, styles.css, app.js, 404.html)
server.js        the Express server: static files, GET /api/info, GET /health
Dockerfile       node:26 (LTS) image, runs as the non-root `node` user
```

## Run it locally

```sh
npm install
npm run dev        # http://localhost:3000, restarts when server.js changes
```

Or with Docker:

```sh
docker build -t nodejs-starter .
docker run --rm -p 3000:3000 nodejs-starter
```

## Make it yours

1. Click **Use this template** on GitHub to get your own copy of this repo.
2. Edit the site in `public/`, and add API routes in `server.js`.
3. Push. The **Build image** workflow publishes your image to
   `ghcr.io/<your-account>/<your-repo>` (`<VERSION>` from the `VERSION` file, plus
   `<VERSION>-<commit>`).
4. On GitHub, open the package's settings and make it public (or keep it private and give
   StackBlaze credentials for it).
5. In StackBlaze, add a service from that Docker image. The app listens on `PORT`
   (default `3000`) and answers health checks on `/health`.

## Configuration

| Variable | Default | Meaning |
|---|---|---|
| `PORT` | `3000` | port the server listens on |

## License

MIT
