# 🛠️ Ngrok Windows Defender Sorunu - Çözümler

## ❌ Sorun
```
Program 'ngrok' failed to run: Dosya virüslü olduğundan...
```

## ✅ Çözüm Seçenekleri

### Çözüm 1: npx ile Çalıştır (En Kolay)

Global kurulum yerine npx kullan:

```bash
npx ngrok@latest http 3000
```

### Çözüm 2: Windows Defender'dan İstisna Ekle

1. **Windows Security** aç (Windows tuşu → "Windows Security")
2. **Virus & threat protection** → **Manage settings**
3. **Exclusions** → **Add or remove exclusions**
4. **Add an exclusion** → **Folder**
5. Şu klasörü ekle: `C:\Users\Muhammet Enes\AppData\Roaming\npm`

### Çözüm 3: Manuel Ngrok İndir

1. https://ngrok.com/download → Windows indir
2. Zip'i aç
3. `ngrok.exe` dosyasını bir klasöre kopyala (örn: `C:\ngrok`)
4. PowerShell'de çalıştır:

```bash
C:\ngrok\ngrok.exe http 3000
```

### Çözüm 4: Cloudflare Tunnel (Alternatif)

Ngrok yerine Cloudflare kullan:

```bash
npm install -g cloudflared
cloudflared tunnel --url http://localhost:3000
```

---

## 💡 Öneri: Vercel Kullan

Ngrok geçici çözüm, her başlattığında URL değişir. 

**Vercel'e deploy et** → Kalıcı URL, her yerden erişim, tamamen ücretsiz!

Bak: `DEPLOY_HIZLI_ADIMLAR.md`

