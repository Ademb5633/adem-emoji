# Adem Emoji — v0.1

Bu, Adem Emoji projesinin ilk web prototipidir.

## İçindekiler
- `index.html`: uygulama ekranı
- `style.css`: tasarım
- `app.js`: paylaşma ve kaydetme işlemleri
- `manifest.webmanifest`: ana ekrana eklenebilir web uygulaması tanımı
- `service-worker.js`: temel çevrimdışı önbellek
- `assets/adem-emoji.png`: ilk görsel

## iPhone'da yayınlama
1. ZIP'i açıp dosyaları bir GitHub deposuna yükle.
2. GitHub deposunda Settings → Pages bölümüne gir.
3. Build and deployment altında Deploy from a branch seç.
4. Branch olarak `main`, klasör olarak `/ (root)` seç ve Save'e bas.
5. Yayınlanan HTTPS adresini iPhone Safari'de aç.
6. Paylaş menüsü → Ana Ekrana Ekle seçeneğini kullan.

## Önemli sınır
Bu web prototipi iOS sistem klavyesi değildir. Gerçek klavye uzantısı için ayrıca Swift/Xcode içeren bir iOS uygulaması ve Keyboard Extension hedefi gerekir. iOS özel klavyesi Unicode olmayan bir resmi normal metin karakteri gibi enjekte edemez; görsel paylaşımı ayrı bir işlemdir.
