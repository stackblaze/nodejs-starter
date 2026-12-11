// Fills in the live details on the start page from the API in server.js.
const res = await fetch('/api/info')
if (res.ok) {
  const info = await res.json()
  document.getElementById('node').textContent = info.node
  const s = info.uptimeSeconds
  document.getElementById('uptime').textContent =
    s < 60 ? `${s} s` : s < 3600 ? `${Math.floor(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`
}
