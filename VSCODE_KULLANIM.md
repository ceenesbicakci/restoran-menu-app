# VS Code'da Projeyi Çalıştırma Rehberi

## 🚀 Adım Adım Kurulum

### 1. Bağımlılıkları Yükleyin

VS Code'da Terminal'i açın (`` Ctrl + ` `` tuşlarına basın) ve şu komutu çalıştırın:

```bash
npm install
```

### 2. Veritabanını Hazırlayın

Prisma veritabanını oluşturmak için:

```bash
npx prisma generate
```

Ardından veritabanı şemasını oluşturun:

```bash
npx prisma db push
```

### 3. Geliştirme Sunucusunu Başlatın

Terminal'de şu komutu çalıştırın:

```bash
npm run dev
```

Sunucu başladığında şu mesajı göreceksiniz:
```
✓ Ready in Xs
○ Local: http://localhost:3000
```

### 4. Tarayıcıda Açın

Tarayıcınızda şu adresi açın:
```
http://localhost:3000
```

---

## 🛠️ VS Code'da Hızlı Komutlar

### Terminal ile Çalıştırma (En Kolay Yöntem)

1. **Terminal'i Açın**: `Ctrl + `` ` (backtick tuşu)
2. **Komutu Çalıştırın**: `npm run dev`
3. **Tarayıcıda Açın**: `http://localhost:3000`

### VS Code Tasks Kullanarak

1. **Tasks Menüsünü Açın**: `Ctrl + Shift + P` → "Tasks: Run Task"
2. **Görev Seçin**:
   - `npm: dev` - Geliştirme sunucusunu başlatır
   - `npm: install` - Bağımlılıkları yükler
   - `prisma: generate` - Prisma client oluşturur
   - `prisma: db push` - Veritabanı şemasını oluşturur
   - `prisma: studio` - Veritabanı görsel editörü

### Debug Menüsü ile

1. **Debug Menüsü**: Sol taraftaki "Run and Debug" ikonuna tıklayın (veya `Ctrl + Shift + D`)
2. **Konfigürasyon Seçin**:
   - `Next.js: debug server-side` - Sunucu tarafını debug eder
   - `Next.js: debug client-side` - Tarayıcı tarafını debug eder
   - `Next.js: debug full stack` - Hem sunucu hem tarayıcıyı debug eder

---

## 📝 Faydalı Komutlar

### Geliştirme
```bash
npm run dev          # Geliştirme sunucusunu başlatır
npm run build        # Production build oluşturur
npm run start        # Production sunucusunu başlatır
npm run lint         # Kod hatası kontrolü yapar
```

### Veritabanı
```bash
npm run db:generate  # Prisma client oluşturur
npm run db:push      # Veritabanı şemasını günceller
npm run db:studio    # Veritabanı görsel editörü (http://localhost:5555)
```

---

## 🔧 Sorun Giderme

### Port Zaten Kullanılıyorsa

Eğer 3000 portu kullanılıyorsa, `.env` dosyasına ekleyin:
```
PORT=3001
```

### Veritabanı Hatası

`.env` dosyasında şu satırın olduğundan emin olun:
```
DATABASE_URL="file:./dev.db"
```

### Modül Bulunamadı Hatası

Bağımlılıkları tekrar yükleyin:
```bash
npm install
npx prisma generate
```

---

## 🌐 Sayfalar

- **Ana Sayfa**: http://localhost:3000
- **Admin Paneli**: http://localhost:3000/admin
- **Menü Sayfası**: http://localhost:3000/menu/[restaurantId]/[tableId]
- **Prisma Studio**: http://localhost:5555 (db:studio çalıştırdıktan sonra)

---

## 💡 İpuçları

1. **Hot Reload**: Kod değişiklikleriniz otomatik olarak tarayıcıda görünür
2. **Terminal**: Birden fazla terminal açarak hem dev hem db:studio çalıştırabilirsiniz
3. **Debug**: Breakpoint koyarak kodunuzu adım adım debug edebilirsiniz
4. **Prisma Studio**: Veritabanı verilerini görsel olarak yönetmek için harika bir araç

---

## ✅ İlk Kurulum Kontrol Listesi

- [ ] `npm install` çalıştırıldı
- [ ] `npx prisma generate` çalıştırıldı
- [ ] `npx prisma db push` çalıştırıldı
- [ ] `.env` dosyası oluşturuldu ve `DATABASE_URL` ayarlandı
- [ ] `npm run dev` çalıştırıldı
- [ ] Tarayıcıda http://localhost:3000 açıldı
