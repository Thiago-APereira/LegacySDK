import 'dotenv/config'
import LegacySDK from "./core/client"

async function run() {
  // Create two instances with different base URLs (they can point to different APIs or mocks)
  const legacy = new LegacySDK({ baseURL: 'http://localhost:3000', CLIENT_ID: process.env.CLIENT_ID || '', CLIENT_SECRET: process.env.CLIENT_SECRET || '' })
  await legacy.init()
  const kraken = new LegacySDK({ baseURL: 'https://localhost:8091/v2/legacy', CLIENT_ID: process.env.CLIENT_ID || '', CLIENT_SECRET: process.env.CLIENT_SECRET || '' })
  await kraken.init()

  // Make parallel requests using each instance to simulate integrations
  try {
    const [r1,r2] = await Promise.all([
      legacy.axiosClient.get('/api/v1/integration/facilities').then(r => ({ instance: 'legacy', status: r.status, data: r.data.result.items })).catch(e => ({ instance: 'legacy', error: String(e) })),
      kraken.axiosClient.get('/api/v1/integration/facilities').then(r => ({ instance: 'kraken', status: r.status, data: r.data.result.items })).catch(e => ({ instance: 'kraken', error: String(e) })),
    ])

      console.log('Result legacy:', r1)
      console.log('Result kraken:', r2)
  } catch (err) {
    console.error('Unexpected error', err)
  }
}

run().catch(e => { console.error(e); process.exit(1) })