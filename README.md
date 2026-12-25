# AI Audio Enhancer: frontend

Audio yozuvdagi shovqinni tozalaydigan xizmatning veb-oynasi. Server qismi: [aiaudiobackend](https://github.com/ogabek0423/aiaudiobackend).

## Imkoniyatlar

- MP3, WAV, FLAC va M4A fayllarni yuklash (50 MB va 20 daqiqagacha)
- Uchta rejim: shovqin tozalash, ovozni ajratish, gibrid
- Natijani sahifaning o'zida tinglash

## Ishga tushirish

Avval [backend](https://github.com/ogabek0423/aiaudiobackend) ni `localhost:8000` da ishga tushiring, keyin:

```bash
git clone https://github.com/ogabek0423/aiaudiofrontend.git
cd aiaudiofrontend
npm install
npm run dev
```

Sahifa `http://localhost:5173` da ochiladi.

**Texnologiyalar:** React 19, TypeScript, Vite, Tailwind CSS, Framer Motion
