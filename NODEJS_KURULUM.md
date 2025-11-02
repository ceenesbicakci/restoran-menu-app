# Node.js Kurulum Rehberi

## 🚨 Sorun
`npm` ve `npx` komutları tanınmıyor çünkü Node.js kurulu değil.

## ✅ Çözüm: Node.js Kurulumu

### Adım 1: Node.js İndir ve Kur

1. **Node.js İndir**:
   - Tarayıcıda şu adresi açın: https://nodejs.org/
   - **LTS** (Long Term Support) versiyonunu indirin (önerilen)
   - Windows için `.msi` dosyasını indirin

2. **Kurulum**:
   - İndirdiğiniz `.msi` dosyasını çalıştırın
   - Kurulum sırasında **"Add to PATH"** seçeneğinin işaretli olduğundan emin olun
   - Tüm adımları "Next" ile tamamlayın
   - Kurulum bitince bilgisayarı **yeniden başlatın**

### Adım 2: Kurulumu Kontrol Et

Yeni bir terminal (Command Prompt veya PowerShell) açın ve şu komutları çalıştırın:

```bash
node --version
npm --version
```

Her ikisi de versiyon numarası göstermelidir (örnek: `v20.10.0` ve `10.2.3`)

### Adım 3: Proje Klasörüne Geçin

VS Code veya terminal'de proje klasörüne geçin:

```bash
cd "C:\Users\Muhammet Enes\Cursor Project\Mobile Applications\Restoran_v1"
```

### Adım 4: Projeyi Çalıştırın

Artık şu komutları çalıştırabilirsiniz (yorum satırlarını (# ile başlayanlar) YAZMAYIN):

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

---

## 📝 Önemli Notlar

1. **# İşareti Yorumdur**: Komutlarda `#` ile başlayan satırlar yorumdur, çalıştırmayın!
2. **Yeniden Başlatma**: Node.js kurulumundan sonra terminal'i kapatıp açın veya bilgisayarı yeniden başlatın
3. **PATH Sorunu**: Eğer hala çalışmazsa, Node.js kurulumunu tekrar yapıp "Add to PATH" seçeneğini işaretleyin

---

## 🔍 Alternatif: Winget ile Kurulum (Windows 11/10)

Eğer Windows 11 veya güncel Windows 10 kullanıyorsanız, PowerShell'de (Admin olarak) şu komutu çalıştırabilirsiniz:

```powershell
winget install OpenJS.NodeJS.LTS
```

Kurulumdan sonra terminal'i yeniden başlatın.

---

## ✅ Kurulum Kontrolü

Node.js kurulduktan sonra şu komutları test edin:

```bash
node --version    # Node.js versiyonunu gösterir
npm --version     # npm versiyonunu gösterir
npx --version     # npx versiyonunu gösterir
```

Hepsi versiyon numarası göstermelidir!
