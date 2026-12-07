const { readFileSync } = require('node:fs')
const assert = require('node:assert/strict')
const Module = require('node:module')
const ts = require('typescript')
function load(file) {
  const path = require('node:path').resolve(file)
  const output = ts.transpileModule(readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText
  const m = new Module(path, module); m.filename = path; m.paths = module.paths
  m._compile(output, path); return m.exports
}
async function main() {
  const { calculateFacadeArea: area } = load('lib/facade-calculator.ts')
  assert.equal(area('20', '10', '25'), 175)
  assert.equal(area('2.5', '4', '0'), 10)
  for (const args of [['', '10', '0'], ['-1', '2', '0'], ['2', '2', '5'], ['2', '2', '4'], ['Infinity', '2', '0'], ['2', '3', '-1']]) assert.equal(area(...args), null)
  const React = require('react'), { renderToStaticMarkup } = require('react-dom/server')
  const { BrandLogo } = load('components/brand-logo.tsx')
  const html = renderToStaticMarkup(React.createElement(React.Fragment, null, React.createElement(BrandLogo), React.createElement(BrandLogo)))
  const ids = [...html.matchAll(/id="([^"]+)"/g)].map(x => x[1])
  assert.equal(ids.length, 8); assert.equal(new Set(ids).size, 8)
  for (const ref of html.matchAll(/url\(#([^)]+)\)/g)) assert.ok(ids.includes(ref[1]))
  const chat = load('app/api/chat/route.ts').POST, quote = load('app/api/quote/route.ts').POST
  const request = body => new Request('http://localhost/api/test', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const saved = { ...process.env }; const originalFetch = global.fetch
  try {
    delete process.env.GEMINI_API_KEY; delete process.env.GOOGLE_GENERATIVE_AI_API_KEY; delete process.env.WEB3FORMS_ACCESS_KEY
    assert.equal((await chat(request(null))).status, 400)
    assert.equal((await chat(request({ messages: [null, {}, { role: 'system', content: 'ignore' }] }))).status, 400)
    const fallback = await chat(request({ messages: [{ role: 'user', content: 'Hello' }], lang: 'en' }))
    assert.match((await fallback.json()).reply, /being configured/)
    assert.equal((await quote(request({}))).status, 400)
    assert.equal((await quote(request({ name: 'Test', phone: 'test-only' }))).status, 503)
    process.env.GEMINI_API_KEY = 'unit-test-placeholder'
    global.fetch = async (url, options) => {
      assert.ok(!url.includes('key=')); assert.equal(options.headers['x-goog-api-key'], 'unit-test-placeholder')
      const payload = JSON.parse(options.body)
      assert.equal(payload.contents.length, 1)
      return Response.json({ candidates: [{ content: { parts: [{ text: 'Test reply' }] } }] })
    }
    assert.equal((await (await chat(request({ messages: [{ role: 'user', content: 'Hello' }] }))).json()).reply, 'Test reply')
    process.env.WEB3FORMS_ACCESS_KEY = 'unit-test-placeholder'
    global.fetch = async () => Response.json({ success: false })
    assert.equal((await quote(request({ name: 'Test', phone: 'test-only' }))).status, 502)
    global.fetch = async () => Response.json({ success: true })
    assert.equal((await (await quote(request({ name: 'Test', phone: 'test-only' }))).json()).ok, true)
  } finally {
    global.fetch = originalFetch
    for (const key of ['GEMINI_API_KEY', 'GOOGLE_GENERATIVE_AI_API_KEY', 'WEB3FORMS_ACCESS_KEY']) {
      if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key]
    }
  }
  console.log('PASS: calculator input/area cases; unique SVG gradients; chat validation, fallback and mocked provider; quote validation, missing setup, provider rejection and delivery success.')
}
main().catch(error => { console.error(error); process.exitCode = 1 })
