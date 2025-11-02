# 🚀 Vercel'e Deploy - Hızlı Adımlar (10 Dakika)

## ✅ En Kolay Yöntem: Vercel CLI

### Adım 1: Vercel CLI Kur

```bash
npm install -g vercel
```

### Adım 2: Vercel'e Giriş Yap

```bash
vercel login
```

Tarayıcı açılacak, GitHub ile giriş yap.

### Adım 3: Projeyi Deploy Et

Proje klasöründe:

```bash
vercel
```

İlk seferinde sorular soracak:
- **Set up and deploy?** → `Y`
- **Which scope?** → Hesabını seç
- **Link to existing project?** → `N`
- **What's your project's name?** → `restoran-menu-app` (veya istediğin isim)
- **In which directory is your code located?** → `./`

### Adım 4: Environment Variables Ekle

Deploy tamamlandıktan sonra Vercel Dashboard'dan:

1. https://vercel.com/dashboard → Projene git
2. **Settings** → **Environment Variables**
3. Ekle:

```
NEXT_PUBLIC_APP_URL=https://proje-adi.vercel.app
DATABASE_URL=file:./dev.db
```

**ÖNEMLİ**: SQLite için veritabanı çözümü:
- **Turso** (önerilen): https://turso.tech → Ücretsiz account
- **Vercel Postgres**: Vercel Dashboard → Storage → Create Database

### Adım 5: Production'a Deploy

```bash
vercel --prod
```

### Adım 6: Her Zaman Production URL'i Kullan

Deploy sonrası şu URL'i gör:
```
✅ Production: https://proje-adi.vercel.app
```

Bu URL'i `.env.local` dosyasına ekle:
```
NEXT_PUBLIC_APP_URL=https://proje-adi.vercel.app
```

---

## 🎁 Alternatif: Vercel Web UI (Daha Kolay)

### Adım 1: GitHub'a Yükle

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

GitHub'da yeni repo oluştur, sonra:

```bash
git remote add origin https://github.com/KULLANICI_ADI/restoran-menu-app.git
git push -u origin main
```

### Adım 2: Vercel Dashboard

1. https://vercel.com → **Sign Up** (GitHub ile)
2. **"Add New Project"**
3. **Repository'yi seç** → **Import**
4. **Environment Variables** ekle:
   - `NEXT_PUBLIC_APP_URL` → Deploy sonrası URL
   - `DATABASE_URL` → Veritabanı connection string
5. **Deploy** tıkla

**Bitti!** Otomatik deploy olacak ve URL alacaksın.

---

## 📱 Deploy Sonrası

1. **Admin Paneline Git**: `https://proje-adi.vercel.app/admin`
2. **QR Kodları Görüntüle** → Artık doğru URL ile oluşturulacak
3. **Telefondan Test Et** → QR kodları her yerden çalışacak!

---

## 🔄 Güncellemeler

Her commit push yaptığında otomatik deploy olur:

```bash
git add .
git commit -m "Güncelleme"
git push
```

Vercel otomatik deploy eder!

---

## 💡 İpucu: Veritabanı için Turso (Ücretsiz)

1. https://turso.tech → Sign up
2. **Create Database**
3. **Connection String** kopyala
4. Vercel'e ekle: `DATABASE_URL=libsql://...`
5. Prisma schema'yı güncelle (gerekirse)

---

**Sorun yaşarsan söyle, yardımcı olayım!** 🚀

