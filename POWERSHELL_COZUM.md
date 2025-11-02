# PowerShell Execution Policy Sorunu Çözümü

## 🚨 Sorun
```
npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system
```

## ✅ Çözüm Seçenekleri

### Çözüm 1: Execution Policy Değiştir (Önerilen)

**PowerShell'i Yönetici olarak aç** (sağ tık → "Run as Administrator") ve şu komutu çalıştır:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Sonra `Y` (Yes) yazıp Enter'a basın.

Ardından normal PowerShell'de:
```bash
npm install
```

### Çözüm 2: Sadece Bu Oturum İçin Geçici Çözüm

Normal PowerShell'de (Yönetici olmadan):

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process
```

Bu sadece mevcut PowerShell penceresi için geçerlidir.

### Çözüm 3: CMD Kullanın (En Kolay)

PowerShell yerine **Command Prompt (CMD)** kullanın:

1. `Win + R` tuşlarına basın
2. `cmd` yazıp Enter'a basın
3. Proje klasörüne geçin:
```bash
cd "C:\Users\Muhammet Enes\Cursor Project\Mobile Applications\Restoran_v1"
```
4. Komutları çalıştırın:
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### Çözüm 4: npm.cmd Kullanın

PowerShell'de `npm` yerine `npm.cmd` kullanın:

```bash
npm.cmd install
npm.cmd run dev
```

---

## 🔍 Hangi Çözümü Kullanmalıyım?

- **Çözüm 1**: Kalıcı çözüm istiyorsanız (önerilen)
- **Çözüm 3**: Hızlı çözüm istiyorsanız (en kolay)
- **Çözüm 4**: PowerShell'de kalmak istiyorsanız

---

## ✅ Kontrol

Execution policy değiştirdikten sonra kontrol edin:

```powershell
Get-ExecutionPolicy
```

`RemoteSigned` veya `Unrestricted` görmelisiniz.