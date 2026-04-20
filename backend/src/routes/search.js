const express   = require('express');
const router    = express.Router();
const scrapeYTM = require('../services/scrapeYTM');

/**
 * GET /api/search
 * Query params:
 *   q     {string}  - Kata kunci pencarian (required)
 *   limit {number}  - Jumlah hasil 1–15 (optional, default 10)
 */
router.get('/', async (req, res, next) => {
  try {
    const { q, limit = 10 } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        status:  'ERROR',
        message: 'Parameter "q" (query) wajib diisi.',
        example: '/api/search?q=hindia',
      });
    }

    const results = await scrapeYTM(q.trim(), limit);

    /* Jika scrapeYTM mengembalikan objek FAILED */
    if (!Array.isArray(results) && results.status === 'FAILED') {
      return res.status(502).json(results);
    }

    return res.json({
      status:  'SUCCESS',
      query:   q.trim(),
      total:   results.length,
      results,
    });

  } catch (err) {
    next(err);
  }
});

module.exports = router;
