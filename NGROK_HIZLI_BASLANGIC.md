# 🚀 Ngrok ile Hızlı Test (Geçici Çözüm)

QR kodları hemen test etmek için Ngrok kullanabilirsin.

## 📥 Ngrok Kurulumu

### Windows (PowerShell):

```powershell
# Chocolatey ile (önerilen)
choco install ngrok

# Veya manuel indir:
# https://ngrok.com/download
# Zip'i aç ve ngrok.exe'yi PATH'e ekle
```

### Alternatif: npm ile (daha kolay)

```bash
npm install -g ngrok
```

## 🎯 Kullanım

### Adım 1: Sunucuyu Başlat

VS Code terminalinde (zaten çalışıyor olmalı):
```bash
npm run dev
```

### Adım 2: Ngrok'u Başlat

**Yeni bir terminal aç** (Ctrl + Shift + `) ve:

```bash
ngrok http 3000
```

### Adım 3: Ngrok URL'ini Kopyala

Ngrok şu şekilde bir çıktı verecek:

```
Forwarding: https://abc123.ngrok-free.app -> http://localhost:3000
```

**Bu URL'i kopyala**: `https://abc123.ngrok-free.app`

### Adım 4: Environment Variable Ekle

`.env` dosyasına ekle:

```
NEXT_PUBLIC_APP_URL=https://abc123.ngrok-free.app
```

### Adım 5: Sunucuyu Yeniden Başlat

Terminal'de `Ctrl + C` yap ve tekrar:
```bash
npm run dev
```

### Adım 6: Admin Panelden QR Kodları Güncelle

1. Admin paneline git: `https://abc123.ngrok-free.app/admin`
2. Restoran sayfasına git
3. QR kodlar artık Ngrok URL'i ile oluşturulacak!

## 📱 Test Et

1. Admin panelden QR kodu görüntüle
2. Telefondan QR kodu okut
3. Menü açılmalı! ✅

## ⚠️ Önemli Notlar

- **Geçici Çözüm**: Ngrok URL'i her başlattığında değişir
- **Ücretsiz Limit**: Günde belirli sayıda request (genelde yeterli)
- **Production İçin**: Vercel kullan (DEPLOY_REHBERI.md'ye bak)

## 🔄 URL Değiştiğinde

Eğer Ngrok URL'i değiştiyse:
1. Yeni URL'i `.env` dosyasına ekle
2. Sunucuyu yeniden başlat
3. QR kodları otomatik güncellenir

---

**Kalıcı çözüm için Vercel'e deploy et!** (DEPLOY_REHBERI.md)

