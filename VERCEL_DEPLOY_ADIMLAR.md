# 🚀 Vercel Deploy - Adım Adım Rehber

## 📋 Ön Hazırlık: GitHub'a Yükle (5 dakika)

### Adım 1: Git Kontrolü

Terminal'de (proje klasöründe):

```bash
git --version
```

Eğer git yoksa: https://git-scm.com/download/win → İndir ve kur

### Adım 2: GitHub Repository Oluştur

1. **GitHub'a Git**: https://github.com
2. **Yeni bir hesap oluştur** (yoksa) veya **giriş yap**
3. Sağ üstten **"+"** → **"New repository"** tıkla
4. **Repository name**: `restoran-menu-app` (veya istediğin isim)
5. **Public** seç (ücretsiz için)
6. **"Create repository"** tıkla

### Adım 3: Projeyi GitHub'a Yükle

Terminal'de (proje klasöründe):

```bash
# Git'i başlat
git init

# Dosyaları ekle
git add .

# İlk commit
git commit -m "İlk commit - Restoran menü uygulaması"

# Ana branch'i ayarla
git branch -M main

# GitHub'a bağla (KULLANICI_ADI yerine GitHub kullanıcı adını yaz)
git remote add origin https://github.com/KULLANICI_ADI/restoran-menu-app.git

# GitHub'a yükle
git push -u origin main
```

GitHub kullanıcı adı ve şifre soracak. (Token kullanabilirsin)

---

## 🌐 Vercel Web UI ile Deploy (EN KOLAY YÖNTEM)

### Adım 1: Vercel'e Git ve Giriş Yap

1. **Tarayıcıda aç**: https://vercel.com
2. **"Sign Up"** veya **"Log In"** tıkla
3. **"Continue with GitHub"** seç (önerilen)
4. GitHub hesabınla giriş yap ve izinleri onayla

### Adım 2: Projeyi İmport Et

1. Vercel Dashboard'da **"Add New Project"** veya **"Import Project"** tıkla
2. **GitHub repositories** listesinde **`restoran-menu-app`** (veya oluşturduğun isim) göreceksin
3. **"Import"** butonuna tıkla

### Adım 3: Proje Ayarları

Vercel otomatik ayarları algılayacak:

- **Framework Preset**: `Next.js` ✅ (otomatik seçilir)
- **Root Directory**: `./` ✅ (değiştirme)
- **Build Command**: `npm run build` ✅ (otomatik)
- **Output Directory**: `.next` ✅ (otomatik)
- **Install Command**: `npm install` ✅ (otomatik)

**Hiçbir şeyi değiştirme**, direkt **"Deploy"** tıkla!

### Adım 4: Deploy İşlemi

Deploy başlayacak (1-2 dakika sürer):

```
✓ Installing dependencies
✓ Building project
✓ Deploying...
```

### Adım 5: Deployment URL'ini Al

Deploy tamamlandığında şunu göreceksin:

```
✅ Production: https://restoran-menu-app-abc123.vercel.app
```

**Bu URL'i kopyala!** 🔗

### Adım 6: Environment Variables Ekle

1. Vercel Dashboard'da projene tıkla
2. **Settings** sekmesine git
3. **Environment Variables** bölümüne git
4. **"Add New"** tıkla ve şunu ekle:

**Değişken 1:**
- **Name**: `NEXT_PUBLIC_APP_URL`
- **Value**: `https://restoran-menu-app-abc123.vercel.app` (kendi URL'ini yapıştır)
- **Environment**: `Production`, `Preview`, `Development` (hepsini işaretle)
- **"Save"** tıkla

**Değişken 2:**
- **Name**: `DATABASE_URL`
- **Value**: `file:./dev.db` (şimdilik bu, sonra değiştireceğiz)
- **Environment**: `Production`, `Preview`, `Development`
- **"Save"** tıkla

### Adım 7: Redeploy Yap

Environment variables ekledikten sonra:

1. **Deployments** sekmesine git
2. Son deployment'a tıkla
3. Sağ üstten **"..."** → **"Redeploy"** tıkla
4. **"Redeploy"** onayla

Bu, yeni environment variables ile yeniden deploy edecek.

---

## ✅ Deploy Sonrası Kontrol

1. **Ana sayfayı aç**: `https://restoran-menu-app-abc123.vercel.app`
2. **Admin paneline git**: `https://restoran-menu-app-abc123.vercel.app/admin`
3. **Çalışıyor mu kontrol et** ✅

---

## 📱 QR Kodları Test Et

1. Admin panelden restoran oluştur
2. Masa ekle
3. QR kodu görüntüle
4. **QR kod artık Vercel URL'i ile oluşturulacak!**
5. Telefondan QR kodu okut → Çalışmalı! ✅

---

## 🔄 Güncellemeler

Kodunu değiştirdiğinde:

```bash
git add .
git commit -m "Güncelleme mesajı"
git push
```

Vercel **otomatik deploy** eder! 🎉

---

## ❓ Sorun Giderme

### Deploy başarısız olursa:

1. **Build Logs** kontrol et (deployment sayfasında)
2. Hata mesajını oku
3. Genelde Prisma hatası olabilir → Environment variables kontrol et

### SQLite hatası:

Vercel'de SQLite çalışmaz. **Turso** kullan:
1. https://turso.tech → Sign up
2. Database oluştur
3. Connection string al
4. Vercel'e `DATABASE_URL` olarak ekle

---

## 🎉 Bitti!

Artık:
- ✅ Her yerden erişilebilir
- ✅ QR kodlar telefonlarda çalışır
- ✅ Admin panel her yerden erişilebilir
- ✅ Tamamen ücretsiz!

**Sorun yaşarsan söyle!** 🚀

