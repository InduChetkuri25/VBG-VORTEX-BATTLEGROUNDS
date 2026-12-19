// From the repository root, use the path to cities.json 1.1.67 as the argument.
import { readFileSync, writeFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { feature } from 'topojson-client'
const data = JSON.parse(readFileSync('node_modules/world-atlas/land-10m.json'))
const rings = feature(data, data.objects.land).features[0].geometry.coordinates.flat()
const rows = Array.from({ length: 10800 }, () => [])
for (const ring of rings)
  for (let i = 1; i < ring.length; i++) {
    let [x, y] = ring[i - 1],
      [X, Y] = ring[i]
    if (y > Y) {
      ;[x, y, X, Y] = [X, Y, x, y]
    }
    for (
      let r = Math.max(0, Math.ceil((y + 90) * 60 - 0.5));
      r < (Y + 90) * 60 - 0.5 && r < 10800;
      r++
    ) {
      const t = ((r + 0.5) / 60 - 90 - y) / (Y - y)
      rows[r].push(Math.round((x + (X - x) * t + 180) * 150))
    }
  }
const flat = []
for (const row of rows) {
  row.sort((a, b) => a - b)
  if (row.length % 2) throw Error('Unclosed ring')
  flat.push(row.length, ...row)
}
const bytes = (a) => Buffer.from(new Int16Array(a).buffer).toString('base64')
const elevation = gunzipSync(readFileSync('terrain-source/globe/etopo20data.gz'))
  .toString()
  .trim()
  .split(/\s+/)
  .map(Number)
if (elevation.length !== 1081 * 540) throw Error('Unknown grid')
const cities = JSON.parse(readFileSync(process.argv[2] + '/cities.json'))
const states = Object.fromEntries(
  JSON.parse(readFileSync(process.argv[2] + '/admin1.json')).map((a) => [a.code, a.name])
)
const list = cities
  .map((c) => {
    if (!/^[A-Z]{2}$/.test(c.country) || /[<>|\n]/.test(c.name + c.admin1))
      throw Error('Bad city record')
    return (
      c.country +
      '|' +
      c.name +
      '|' +
      c.admin1 +
      '|' +
      Math.round(c.lat * 1000) +
      '|' +
      Math.round(c.lng * 1000)
    )
  })
  .join('\n')
writeFileSync(
  'src/globe.json',
  JSON.stringify({
    city: list,
    admin: JSON.stringify(states),
    coast: bytes(flat),
    elevation: bytes(elevation),
  })
)
console.log(cities.length, 'places', flat.length, 'shoreline points and row headers')
