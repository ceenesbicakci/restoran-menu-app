# 🚀 Vercel Deploy - Adım Adım

## BÖLÜM 1: GitHub'a Yükle (5 dakika)

### 1. GitHub'da Repository Oluştur

1. **Tarayıcıda aç**: https://github.com
2. Sağ üstten **"+"** → **"New repository"** tıkla
3. **Repository name**: `restoran-menu-app` (veya istediğin isim)
4. **Public** seç ✅
5. **"Create repository"** tıkla

### 2. Projeyi GitHub'a Yükle

**Terminal'de şu komutları sırayla çalıştır:**

```bash
# 1. Git'i başlat
git init

# 2. Dosyaları ekle
git add .

# 3. İlk commit
git commit -m "İlk commit"

# 4. Ana branch
git branch -M main

# 5. GitHub'a bağla (KULLANICI_ADI yerine GitHub kullanıcı adını yaz!)
git remote add origin https://github.com/KULLANICI_ADI/restoran-menu-app.git

# 6. GitHub'a yükle
git push -u origin main
```

**GitHub kullanıcı adı ve şifre soracak.** (Token kullanabilirsin)

---

## BÖLÜM 2: Vercel'e Deploy Et (5 dakika)

### 1. Vercel'e Git ve Giriş Yap

1. **Tarayıcıda aç**: https://vercel.com
2. **"Sign Up"** tıkla (ilk kezse)
3. **"Continue with GitHub"** seç ✅
4. GitHub hesabınla giriş yap ve izinleri onayla

### 2. Projeyi Import Et

1. Vercel Dashboard'da **"Add New Project"** tıkla
2. **"Import Git Repository"** bölümünde `restoran-menu-app` göreceksin
3. Projenin yanında **"Import"** butonuna tıkla

### 3. Proje Ayarları (DEĞİŞTİRME!)

Vercel otomatik ayarları algılayacak:

- ✅ Framework: `Next.js` (otomatik)
- ✅ Root Directory: `./` (otomatik)
- ✅ Build Command: `npm run build` (otomatik)
- ✅ Output Directory: `.next` (otomatik)

**HİÇBİR ŞEYİ DEĞİŞTİRME!** Direkt aşağıya scroll yap ve **"Deploy"** butonuna tıkla! 🚀

### 4. Deploy Olurken Bekle (1-2 dakika)

Şunları göreceksin:

```
✓ Installing dependencies...
✓ Building project...
✓ Deploying...
```

### 5. URL'i Al! 🎉

Deploy bitince şunu göreceksin:

```
✅ Production: https://restoran-menu-app-xyz.vercel.app
```

**Bu URL'i kopyala!** Bu senin uygulamanın adresi! 🔗

---

## BÖLÜM 3: Environment Variables Ekle (2 dakika)

### 1. Settings'e Git

1. Vercel Dashboard'da projenin üzerine tıkla
2. **"Settings"** sekmesine tıkla
3. **"Environment Variables"** bölümüne tıkla

### 2. Environment Variables Ekle

**"Add New"** butonuna tıkla ve ekle:

**Değişken 1:**
- **Key**: `NEXT_PUBLIC_APP_URL`
- **Value**: `https://restoran-menu-app-xyz.vercel.app` (kendi URL'ini yapıştır!)
- **Environment**: `Production`, `Preview`, `Development` (hepsini işaretle ✅)
- **"Save"** tıkla

**Değişken 2:**
- **Key**: `DATABASE_URL`
- **Value**: `file:./dev.db`
- **Environment**: `Production`, `Preview`, `Development` (hepsini işaretle ✅)
- **"Save"** tıkla

### 3. Redeploy Yap

1. **"Deployments"** sekmesine git
2. Son deployment'a tıkla
3. Sağ üstten **"..."** → **"Redeploy"** tıkla
4. **"Redeploy"** onayla

---

## BÖLÜM 4: Test Et! 🎉

### 1. Uygulamayı Aç

Tarayıcıda Vercel URL'ini aç:
```
https://restoran-menu-app-xyz.vercel.app
```

### 2. Admin Paneline Git

```
https://restoran-menu-app-xyz.vercel.app/admin
```

### 3. Restoran Oluştur

1. Admin panelde **"+ Yeni Restoran"** tıkla
2. Restoran bilgilerini gir
3. Kaydet

### 4. QR Kodları Test Et

1. Restoran sayfasında **"Masalar"** sekmesine git
2. **"+ Yeni Masa"** tıkla
3. Masa ekle
4. QR kodu görüntüle
5. **Telefondan QR kodu okut** → Çalışmalı! ✅

---

## ✅ Tamamlandı!

Artık:
- ✅ Her yerden erişilebilir
- ✅ QR kodlar telefonlarda çalışır
- ✅ Admin panel her yerden erişilebilir
- ✅ Tamamen ücretsiz!

**Sorun yaşarsan söyle!** 🚀

