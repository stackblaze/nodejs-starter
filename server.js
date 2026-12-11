import express from 'express'

const app = express()
const port = Number(process.env.PORT) || 3000

// Health check for the platform.
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

// A small JSON route, to show where an API goes.
app.get('/api/info', (_req, res) => {
  res.json({ node: process.version, uptimeSeconds: Math.round(process.uptime()) })
})

// Everything in public/ is served as-is: index.html, styles.css, app.js.
app.use(express.static('public', { extensions: ['html'] }))

app.use((_req, res) => {
  res.status(404).sendFile('404.html', { root: 'public' })
})

const server = app.listen(port, () => {
  console.log(`Listening on port ${port}`)
})

// Stop cleanly when the platform replaces the container.
process.on('SIGTERM', () => server.close(() => process.exit(0)))
