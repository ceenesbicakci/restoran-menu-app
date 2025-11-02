# Restoran Menü Uygulaması

QR kod ile masalardan menü görüntüleme ve admin paneli içeren restoran uygulaması.

## Özellikler

- 📱 QR kod ile menü görüntüleme
- 🎨 Masa bazlı menü sayfaları
- 👨‍💼 Admin paneli
- 📝 Menü ve kategori yönetimi
- 🏢 Restoran bilgileri yönetimi

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Veritabanını oluşturun:
```bash
npx prisma generate
npx prisma db push
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcıda açın: [http://localhost:3000](http://localhost:3000)

## Veritabanı Yönetimi

Veritabanını görsel olarak yönetmek için:
```bash
npm run db:studio
```

## Kullanım

### Müşteri Tarafı
- QR kod okutarak menü sayfasına erişim
- Kategorilere göre menü görüntüleme
- Ürün detayları ve fiyatlar

### Admin Paneli
- `/admin` - Admin giriş sayfası
- Menü öğeleri ekleme/düzenleme/silme
- Kategori yönetimi
- Restoran bilgileri düzenleme
- Masa ve QR kod oluşturma
