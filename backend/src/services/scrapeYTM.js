const yts = require('yt-search');

/**
 * Scrape YouTube Music berdasarkan query pencarian.
 * @param {string} query   - Kata kunci pencarian
 * @param {number} limit   - Jumlah hasil (default 10, max 15)
 * @returns {Promise<Array|Object>}
 */
async function scrapeYTM(query, limit = 10) {
  try {
    const safeLimit = Math.min(Math.max(parseInt(limit) || 10, 1), 15);

    const searchResult = await yts({
      query: `${query} official audio`,
      hl: 'id',
      gl: 'ID',
    });

    const videos = searchResult.videos.slice(0, safeLimit);

    return videos.map(v => ({
      status: 'SUCCESS',
      source: 'YouTube Music Database',
      data: {
        id:    v.videoId,
        title: v.title,
        artist: v.author.name,
        duration: {
          timestamp: v.timestamp,
          seconds:   v.seconds,
        },
        meta: {
          views:    v.views,
          uploaded: v.ago,
          url:      v.url,
          ytm_url:  `https://music.youtube.com/watch?v=${v.videoId}`,
        },
        thumbnail: v.thumbnail,
      },
    }));

  } catch (error) {
    return {
      status: 'FAILED',
      error:  error.message,
      log:    'Melodify gagal mengambil data dari YouTube Music.',
    };
  }
}

module.exports = scrapeYTM;
