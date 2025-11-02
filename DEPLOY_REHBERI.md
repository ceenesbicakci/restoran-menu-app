# 🌐 Ücretsiz Deploy Rehberi - Vercel

## 🎯 Hedef
- ✅ Her yerden erişilebilir (telefon, tablet, bilgisayar)
- ✅ QR kodlar her cihazda çalışır
- ✅ Admin panel her yerden erişilebilir
- ✅ **TAMAMEN ÜCRETSİZ** (sınırsız)

---

## 🚀 Yöntem 1: Vercel (ÖNERİLEN - En Kolay)

### Adım 1: Vercel Hesabı Oluştur

1. **Vercel'e Git**: https://vercel.com
2. **"Sign Up"** tıkla
3. **GitHub ile Giriş Yap** (önerilen) veya Email ile kayıt ol

### Adım 2: Projeyi GitHub'a Yükle

**A) Git Kurulumu (İlk kezse)**

Git yüklü mü kontrol et:
```bash
git --version
```

Yüklü değilse: https://git-scm.com/download/win

**B) GitHub Repository Oluştur**

1. https://github.com → "New repository"
2. Repository adı: `restoran-menu-app` (veya istediğin isim)
3. **Public** seç (ücretsiz için)
4. "Create repository"

**C) Projeyi GitHub'a Yükle**

Terminal'de (proje klasöründe):

```bash
git init
git add .
git commit -m "İlk commit"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/restoran-menu-app.git
git push -u origin main
```

(Not: `KULLANICI_ADI` yerine GitHub kullanıcı adını yaz)

### Adım 3: Vercel'e Deploy Et

1. **Vercel Dashboard'a Git**: https://vercel.com/dashboard
2. **"Add New Project"** tıkla
3. **GitHub repository'ni seç** (`restoran-menu-app`)
4. **"Import"** tıkla

**Proje Ayarları:**

- **Framework Preset**: Next.js (otomatik seçilir)
- **Root Directory**: `./` (değiştirme)
- **Build Command**: `npm run build` (otomatik)
- **Output Directory**: `.next` (otomatik)
- **Install Command**: `npm install` (otomatik)

**Environment Variables Ekleyin:**

"Environment Variables" bölümüne tıkla ve ekle:

```
DATABASE_URL=file:./dev.db
```

**ÖNEMLİ**: Vercel'de SQLite kullanmak için özel bir çözüm gerekiyor. En iyi çözüm:

#### Seçenek A: Vercel Postgres (Ücretsiz Tier Var)
1. Vercel Dashboard → Project → Storage
2. "Create Database" → "Postgres" seç
3. Otomatik `POSTGRES_PRISMA_URL` oluşturulur

#### Seçenek B: Turso (Ücretsiz SQLite)
1. https://turso.tech → Sign up
2. Database oluştur
3. Connection string al
4. Vercel'e ekle: `DATABASE_URL=libsql://...`

5. **"Deploy"** tıkla

### Adım 4: Build Sonrası Ayarlar

Deploy tamamlandıktan sonra:

1. **Project Settings** → **Environment Variables**
2. `NEXT_PUBLIC_APP_URL` ekle ve değerini Vercel URL'i yap:
   ```
   NEXT_PUBLIC_APP_URL=https://proje-adi.vercel.app
   ```

3. **Redeploy** yap (otomatik QR kodlar güncellenir)

---

## 🔧 Yöntem 2: Ngrok (Geçici Test İçin)

### Kurulum

```bash
npm install -g ngrok
```

### Kullanım

1. Sunucuyu başlat (localhost'ta):
```bash
npm run dev
```

2. Yeni terminal aç ve:
```bash
ngrok http 3000
```

3. Ngrok size bir URL verecek:
```
Forwarding: https://abc123.ngrok-free.app -> http://localhost:3000
```

4. Bu URL'i kullan:
- QR kodlar: `https://abc123.ngrok-free.app/menu/...`
- Admin: `https://abc123.ngrok-free.app/admin`

**Not**: Her ngrok başlattığında URL değişir!

---

## 🔄 Vercel'de Veritabanı (SQLite → Postgres/Turso)

### Seçenek 1: Turso (Önerilen - Ücretsiz)

1. **Turso Hesabı**: https://turso.tech
2. **Database Oluştur**
3. **Connection String Al**
4. **Vercel Environment Variables**:
   ```
   DATABASE_URL=libsql://...
   ```

### Seçenek 2: Vercel Postgres (Ücretsiz Tier)

1. Vercel Dashboard → Project → Storage
2. Create Database → Postgres
3. Otomatik bağlanır

### Seçenek 3: Railway (Alternatif)

1. https://railway.app → Sign up
2. New Project → Database → SQLite
3. Connection string al
4. Vercel'e ekle

---

## ✅ Deploy Sonrası

1. **Admin Paneline Git**: `https://proje-adi.vercel.app/admin`
2. **Restoran Oluştur**
3. **QR Kodlar Otomatik Güncellenir**
4. **Her yerden erişilebilir!**

---

## 🎁 Bonus: Özel Domain (İsteğe Bağlı)

Vercel'de:
1. Settings → Domains
2. Domain ekle (ücretsiz `.vercel.app` zaten var)
3. Custom domain ekleyebilirsin (ücretsiz SSL otomatik)

---

## 📱 QR Kod Test

1. Admin panelden QR kodu görüntüle
2. Telefondan QR kodu okut
3. Menü açılmalı!

---

## 🔐 Güvenlik Notu

Admin paneli herkese açık. İstersen şifre koruması ekleyebiliriz (basit auth).

---

## 💡 İpucu

Vercel'de her commit otomatik deploy edilir. GitHub'a push yaptığında otomatik güncellenir!

