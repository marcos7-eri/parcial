import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

test('el build contiene la página y sus recursos', () => {
  const base = new URL('../dist/', import.meta.url)
  const html = readFileSync(new URL('index.html', base), 'utf8')
  assert.match(html, /<html lang="es">/)
  assert.match(html, /Parcial DevOps/)
  const script = readdirSync(new URL('assets/', base)).find((name) => name.endsWith('.js'))
  assert.ok(script)
  const bundle = readFileSync(new URL(`assets/${script}`, base), 'utf8')
  assert.match(bundle, /Despliegue automatizado con React/)
})
