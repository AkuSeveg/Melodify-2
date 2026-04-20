require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const searchRouter = require('./routes/search');
const { requestLogger, errorHandler } = require('./middleware');

const app  = express();
const PORT = process.env.PORT || 3001;

/* ── Middleware ─────────────────────────────────────────────── */
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET'],
  optionsSuccessStatus: 200,
}));
app.use(express.json());
app.use(requestLogger);

/* ── Routes ─────────────────────────────────────────────────── */
app.get('/', (req, res) => {
  res.json({
    name:    'Melodify API',
    version: '1.0.0',
    status:  'running',
    endpoints: {
      search: 'GET /api/search?q=<query>&limit=<1-15>',
    },
  });
});

app.use('/api/search', searchRouter);

/* ── 404 ─────────────────────────────────────────────────────── */
app.use((req, res) => {
  res.status(404).json({ status: 'NOT_FOUND', message: `Route ${req.path} tidak ditemukan.` });
});

/* ── Error handler ──────────────────────────────────────────── */
app.use(errorHandler);

/* ── Start ──────────────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🎵  Melodify API berjalan di http://localhost:${PORT}`);
  console.log(`    Environment : ${process.env.NODE_ENV || 'development'}`);
  console.log(`    Frontend URL: ${process.env.FRONTEND_URL}\n`);
});
