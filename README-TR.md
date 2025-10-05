# 🚀 React SQL Analytics Platform

Bu proje, React frontend ile SQL backend entegrasyonu olan modern bir full-stack analytics uygulamasıdır. Başlangıç seviyesinden enterprise seviyesine kadar geliştirilmiştir.

## 📚 Öğrendiğin Kavramlar

### 1. **React Component'leri**
- **Fonksiyonel Component'ler**: Modern React'ta tercih edilen yaklaşım
- **Props**: Component'ler arası veri aktarımı
- **TypeScript Interface'leri**: Props için tip güvenliği

### 2. **React Hooks**
- **useState**: Component state yönetimi
- **Event Handler'lar**: Kullanıcı etkileşimleri

### 3. **Projede Bulunan Component'ler**

#### `Welcome Component`
- Props kullanımı (name, age)
- Conditional rendering (yaş bilgisi opsiyonel)

#### `Counter Component` 
- useState hook kullanımı
- Event handler'lar (onClick)
- State güncelleme fonksiyonları

#### `TodoList Component`
- Liste yönetimi (array state)
- Form input'u yönetimi
- Array metodları (filter, map)

## 🚀 Projeyi Çalıştırma

```bash
# Bağımlılıkları yükle (eğer henüz yüklenmediyse)
npm install

# Development server'ı başlat
npm run dev

# Proje build et
npm run build
```

## 📁 Proje Yapısı

```
src/
├── components/         # Yeniden kullanılabilir component'ler
│   ├── Welcome.tsx    # Hoşgeldin component'i
│   ├── Counter.tsx    # Sayaç component'i
│   └── TodoList.tsx   # Yapılacaklar listesi
├── App.tsx            # Ana component
├── main.tsx           # Uygulama giriş noktası
└── index.css          # Global stiller
```

## 🎯 Bir Sonraki Adımlar

1. **CSS Modules öğren** - Component'lere özel stiller
2. **React Router** - Sayfa yönlendirmeleri
3. **useEffect Hook** - Yan etkiler ve API çağrıları
4. **Context API** - Global state yönetimi
5. **Custom Hook'lar** - Kendi hook'larını yaz

## 💡 Pratik Önerileri

- Her component'i ayrı dosyada tut
- TypeScript tiplerini kullan
- Component isimlerini büyük harfle başlat
- Props interface'lerini tanımla
- Kodunu sık sık test et

## 🛠️ Teknolojiler

- **React 19** - UI library
- **TypeScript** - Tip güvenliği
- **Vite** - Build tool & dev server
- **ESLint** - Kod kalitesi

Başarılı bir React yolculuğu! 🎉
