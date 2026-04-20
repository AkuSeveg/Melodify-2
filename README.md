# 🎵 Melodify

Website pencarian musik berbasis YouTube Music scraper.

## Tech Stack

| Layer     | Teknologi                          |
|-----------|------------------------------------|
| Frontend  | React 18 + Vite + Zustand          |
| Styling   | CSS Modules + Google Fonts         |
| Backend   | Node.js + Express                  |
| Scraper   | yt-search (YTMusic Database)       |
| HTTP      | Axios                              |

## Struktur Folder

```
melodify/
├── backend/
│   ├── src/
│   │   ├── app.js                 ← Entry point Express
│   │   ├── routes/search.js       ← GET /api/search
│   │   ├── services/scrapeYTM.js  ← Logic scraping YTMusic
│   │   └── middleware/index.js    ← Logger + error handler
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── SearchBar.jsx
    │   │   ├── MusicCard.jsx
    │   │   ├── FilterBar.jsx
    │   │   ├── DetailPanel.jsx
    │   │   ├── MiniPlayer.jsx
    │   │   ├── SkeletonGrid.jsx
    │   │   └── WaveAnim.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   └── Home.module.css
    │   ├── store/useStore.js      ← Zustand state management
    │   ├── services/api.js        ← Axios ke backend
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── index.html
    └── package.json
```

## Cara Menjalankan

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
# → http://localhost:3001
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
# → http://localhost:5173
```

## API Endpoint

```
GET /api/search?q=<query>&limit=<1-15>
```

**Contoh respons:**
```json
{
  "status": "SUCCESS",
  "query": "hindia",
  "total": 10,
  "results": [
    {
      "status": "SUCCESS",
      "source": "YouTube Music Database",
      "data": {
        "id": "abc123",
        "title": "Hindia — Besok Mungkin Kita Sampai",
        "artist": "Hindia",
        "duration": { "timestamp": "3:42", "seconds": 222 },
        "meta": {
          "views": 12400000,
          "uploaded": "2 tahun lalu",
          "url": "https://youtube.com/watch?v=abc123",
          "ytm_url": "https://music.youtube.com/watch?v=abc123"
        },
        "thumbnail": "https://i.ytimg.com/..."
      }
    }
  ]
}
```

## Fitur

- 🔍 **Search** — Pencarian real-time dari YouTube Music
- 🕐 **History** — Riwayat pencarian disimpan di localStorage
- 🎛️ **Filter** — Filter durasi (< 3 min / 3–6 min / > 6 min)
- 📊 **Sort** — Urutkan berdasarkan tayangan / durasi
- 📋 **Detail Panel** — Slide-in panel dengan metadata lengkap
- ▶️ **Mini Player** — Player floating dengan progress bar
- 💀 **Skeleton Loading** — Loading state yang smooth
- 📱 **Responsive** — Mobile-friendly layout

## Deployment

### Backend (Railway / Render)
```bash
cd backend && npm start
```
Set environment variable: `PORT`, `FRONTEND_URL`

### Frontend (Vercel / Netlify)
```bash
cd frontend && npm run build
```
Set environment variable: `VITE_API_URL=<url-backend>`
