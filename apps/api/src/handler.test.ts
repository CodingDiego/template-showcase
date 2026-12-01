import { expect, test } from 'bun:test'

test('GET /api/health answers ok', async () => {
  process.env.SKIP_ENV_VALIDATION = '1'
  const { handle } = await import('./handler')
  const response = await handle(new Request('http://localhost/api/health'))
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
})
