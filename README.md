# GoIT JavaScript Ödev 09

[GoIT Vite şablonu](https://github.com/goitacademy/vanilla-app-template) ile hazırlanan iki sayfalı uygulama.

- **Gallery** — SimpleLightbox ile dokuz fotoğrafı büyütebilir, yön tuşlarıyla gezebilir ve Escape ile kapatabilirsin. Fotoğraflar Pixabay üzerinden yüklenir.
- **Feedback form** — Taslak aynı tarayıcıda ve aynı adreste saklanır. Submit iki alanı kontrol eder, verileri geliştirici konsoluna yazar ve taslağı temizler. Sunucuya veri gönderilmez.

## Yerel kurulum

Node.js 22 ve npm kurulu olmalı. VS Code'da package.json dosyasının bulunduğu klasörü aç. Terminalde aşağıdaki komutları çalıştır.

```bash
npm ci
npm run dev
```

Terminaldeki Local bağlantısını aç. Sunucuyu durdurmak için Ctrl+C kullan. Projeyi Vite üzerinden çalıştır.

## Kontrol

```bash
npm run check
npm run build
npm run preview -- --base=/goit-js-hw-09/
```

Biçimlendirmeyi yenilemek için npm run format komutunu kullan.

## GitHub Pages

GitHub'da goit-js-hw-09 adlı boş bir herkese açık depo oluştur. Aşağıdaki komutlar mertsen03 hesabı ve önceden yapılandırılmış SSH bağlantısı içindir. Proje klasöründe Git Bash ile çalıştır.

```bash
git init -b main
git add .
git status
git commit -m "Add SimpleLightbox gallery and feedback form"
git remote add origin git@github.com:mertsen03/goit-js-hw-09.git
git push -u origin main
```

1. GitHub Actions sekmesinde derlemenin tamamlanmasını bekle. İş akışı dist klasörünü gh-pages dalına aktarır.
2. Settings → Pages → Build and deployment bölümünde Deploy from a branch seç. gh-pages dalını ve /(root) klasörünü seçip Save düğmesine bas.
3. Yayın tamamlanınca her iki sayfayı da canlı siteden kontrol et.

Teslim için kaynak depo ve yayın sonrası beklenen site adresleri

- https://github.com/mertsen03/goit-js-hw-09
- https://mertsen03.github.io/goit-js-hw-09/
