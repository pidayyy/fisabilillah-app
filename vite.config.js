import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createAmaliyahFixture, createTaarufFixture } from './src/data/testEndpoints.js'

function testEndpoints() {
  return {
    name: 'local-test-endpoints',
    configureServer(server) {
      server.middlewares.use('/api/test', (req, res, next) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end(JSON.stringify({ ok: false, message: 'Use POST for mock test endpoints.' }))
          return
        }
        if (req.url === '/amaliyah/autofill') {
          res.statusCode = 200
          res.end(JSON.stringify(createAmaliyahFixture(30)))
          return
        }
        if (req.url === '/taaruf/simulate') {
          let body = ''
          req.on('data', chunk => { body += chunk })
          req.on('end', () => {
            let payload = {}
            try { payload = body ? JSON.parse(body) : {} } catch {}
            const allowed = ['MATCHED', 'REQUEST_NADZHAR', 'ON_TAARUF', 'KHITBAH', 'STOPPED']
            const status = allowed.includes(payload.status) ? payload.status : 'MATCHED'
            res.statusCode = 200
            res.end(JSON.stringify(createTaarufFixture(status)))
          })
          return
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), testEndpoints()],
})
