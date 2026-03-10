# 75 Hard - Android Kurulum Rehberi

Bu proje artık Android Studio'da açılabilir bir mobil uygulamaya dönüştürüldü.

## Gereksinimler

1. **Android Studio** - En son sürüm (Ladybug veya daha yeni)
2. **Android SDK** - API 24+ (Android 7.0 ve üzeri)
3. **Node.js** - v18 veya daha yeni
4. **Java JDK** - 17 veya 21

## Android Studio'da Açma Adımları

### 1. Projeyi Açma

```bash
# Android Studio'yu başlat
# File → Open → android klasörünü seç
# ÖRNEK: C:\Users\disci\Documents\Projects\New\75 Hard Nessy\android
```

**Önemli:** `android` klasörünü direkt olarak açın, ana proje klasörünü değil.

### 2. Gradle Senkronizasyonu

Android Studio ilk açılışta otomatik olarak Gradle senkronizasyonu yapacaktır. Eğer yapmadıysa:

```
File → Sync Project with Gradle Files
```

veya araç çubuğundaki 🔄 simgesine tıklayın.

### 3. Emülatör veya Cihaz Seçimi

- **Gerçek Cihaz**: USB debugging aktif bir Android cihaz bağlayın
- **Emülatör**: Device Manager → Create Device → Pixel 7 (API 33+)

### 4. Uygulamayı Çalıştırma

```
Run → Run 'app' (Shift + F10)
```

veya yeşil ▶️ oynatma butonuna tıklayın.

## Özellikler

### Tamamlanan Özellikler

- ✅ **Günlük Görev Takibi** - 6 görev (2 antrenman, diyet, su, okuma, fotoğraf)
- ✅ **Yerel SQLite Veritabanı** - İnternet bağlantısı gerektirmez
- ✅ **Native Kamera Entegrasyonu** - Fotoğraf görevi için otomatik kamera açılır
- ✅ **75 Günlük Takvim Görünümü** - Geçmiş ve ilerleme görünümü
- ✅ **Su Takibi** - Artırma/azaltma butonları
- ✅ **Offline Çalışma** - Tüm veriler cihazda saklanır

### Dosya Yapısı

```
android/
├── app/src/main/
│   ├── AndroidManifest.xml    # İzinler ve yapılandırma
│   ├── assets/public/         # Web build dosyaları
│   └── java/com/hard75/app/   # Native Android kodu
├── capacitor.build.gradle     # Capacitor plugin yapılandırması
└── build.gradle              # Proje bağımlılıkları
```

## Geliştirme Akışı

Web kodunu değiştirdikten sonra:

```bash
# 1. Web build al
npm run build

# 2. Android'e kopyala
npx cap sync android

# 3. Android Studio'da çalıştır
# veya: npx cap run android
```

## Hata Giderme

### Gradle Sync Hatası

```bash
# Gradle wrapper'ı temizle
cd android
.\gradlew clean
.\gradlew build
```

### Emülatör Bağlantı Hatası

```bash
# ADB'yi yeniden başlat
adb kill-server
adb start-server
```

### Build Hatası

```bash
# Node modules'ü temizle ve yeniden kur
rm -rf node_modules
npm install
npm run build
npx cap sync android
```

## İzinler

Uygulama şu izinleri gerektirir:

- `CAMERA` - Fotoğraf çekmek için
- `READ_MEDIA_IMAGES` - Galeriye erişim
- `WRITE_EXTERNAL_STORAGE` - Fotoğraf kaydetme (Android 10 ve altı)

## Notlar

- **API Seviyesi**: Minimum Android 7.0 (API 24)
- **Hedef SDK**: Android 16 (API 36)
- **Database**: SQLite (@capacitor-community/sqlite)
- **Kamera**: Capacitor Camera Plugin

## Yardım

Bir sorunla karşılaşırsanız:

1. Android Studio'da `Build → Clean Project`
2. `File → Invalidate Caches → Invalidate and Restart`
3. `npx cap sync android` komutunu tekrar çalıştırın
