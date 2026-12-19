import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { connectDb } from './db.js'
import { seedIfEmpty } from './seed.js'
import auth from './routes/auth.js'
import pets from './routes/pets.js'
import vaccines from './routes/vaccines.js'
import posts from './routes/posts.js'
import alerts from './routes/alerts.js'
import pub from './routes/public.js'

const app = express()

// Set FRONTEND_ORIGIN (comma separated) to lock the API to your website. Empty means any site can call it.
const origins = (process.env.FRONTEND_ORIGIN ?? '').split(',').map((s) => s.trim()).filter(Boolean)
app.use(cors({ origin: origins.length ? origins : true }))
app.use(express.json({ limit: '2mb' })) // profile photos are sent as small base64 images

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100, standardHeaders: true, legacyHeaders: false }), auth)
app.use('/api/pets', pets)
app.use('/api/vaccines', vaccines)
app.use('/api/posts', posts)
app.use('/api/alerts', alerts)
app.use('/api/public', pub)

app.use((err, _req, res, _next) => {
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid id.' })
  console.error(err)
  res.status(500).json({ error: 'Server error. Please try again.' })
})

try {
  await connectDb()
  await seedIfEmpty()
} catch (e) {
  console.error('\nCould not start:', e.message)
  process.exit(1)
}
const port = process.env.PORT || 4000
app.listen(port, () => console.log(`Petnexa API running on http://localhost:${port}`))
