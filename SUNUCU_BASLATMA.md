# Sunucu Başlatma Rehberi

## 🚨 Sorun: ERR_CONNECTION_REFUSED

Sunucu çalışmıyor. Şu adımları takip edin:

## ✅ Çözüm Adımları

### 1. Tüm Node.js Süreçlerini Durdurun

PowerShell'de şu komutu çalıştırın:

```powershell
Get-Process -Name node | Stop-Process -Force
```

### 2. Sunucuyu Manuel Olarak Başlatın

VS Code'da Terminal'i açın (`Ctrl + `` `) ve şu komutu çalıştırın:

```bash
npm run dev
```

### 3. Çıktıyı Kontrol Edin

Terminal'de şunu görmelisiniz:

```
✓ Ready in Xs
○ Local: http://localhost:3000
```

Eğer hata mesajı görürseniz, **tam hata mesajını kopyalayıp paylaşın**.

### 4. Tarayıcıda Açın

Sunucu başladıktan sonra tarayıcıda:
```
http://localhost:3000
```

---

## 🔍 Yaygın Hatalar ve Çözümleri

### Hata 1: Port zaten kullanılıyor
**Çözüm**: Farklı bir port kullanın:
```bash
npm run dev -- -p 3001
```

### Hata 2: Module not found
**Çözüm**: Bağımlılıkları tekrar yükleyin:
```bash
npm install
npx prisma generate
```

### Hata 3: Database connection error
**Çözüm**: Veritabanını kontrol edin:
```bash
npx prisma db push
```

---

## 💡 İpucu

Terminal'de `npm run dev` çalıştırdığınızda **tüm çıktıyı görürsünüz**. 
Hata varsa terminalde görünecektir.

**ÖNEMLİ**: Sunucuyu durdurmak için terminal'de `Ctrl + C` tuşlarına basın.
