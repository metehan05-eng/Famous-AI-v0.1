# Famous AI - Veri Kaynakları ve Toplama

## Genel Bakış
Famous AI platformu, ünlü kişilerin şöhret skorlarını simüle etmek için çeşitli veri kaynaklarından beslenir. Tüm veriler yasal ve etik yollarla toplanır, hiçbir şekilde scraping veya login gerektiren yöntem kullanılmaz.

## Veri Kaynakları

### 1. Temel Profil Bilgileri
- **Kaynak**: Wikipedia API, IMDb API, veya genel bilgi veritabanları
- **Veriler**: İsim, kategori (aktör, müzisyen, sporcu vb.), temel biyografi
- **Yöntem**: API çağrıları veya manuel giriş
- **Sıklık**: İlk yükleme sırasında

### 2. Sosyal Medya Trend Sinyalleri
- **Kaynak**: Twitter API (X), Instagram Graph API, TikTok API
- **Veriler**: Hashtag kullanımı, mention sayısı, etkileşim metrikleri
- **Yöntem**: Resmi API'ler aracılığıyla
- **Sıklık**: Gerçek zamanlı veya saatlik

### 3. Medya Yayınları
- **Kaynak**: TMDB API, IMDb API, haber ajansları API'leri
- **Veriler**: Yeni filmler, albümler, etkinlikler, çıkış tarihleri
- **Yöntem**: API sorguları
- **Sıklık**: Günlük güncellemeler

### 4. Haber Duyarlılığı
- **Kaynak**: NewsAPI, Google News API, Bing News API
- **Veriler**: Pozitif/negatif haber analizi
- **Yöntem**: Sentiment analysis API'leri ile birlikte
- **Sıklık**: Saatlik veya günlük

### 5. Genel Trend Analizi
- **Kaynak**: Google Trends API, social mention araçları
- **Veriler**: Arama trendleri, ilgi grafikleri
- **Yöntem**: API çağrıları
- **Sıklık**: Günlük

## Veri İşleme Akışı

### 1. Veri Toplama
```javascript
// Örnek: Sosyal medya trendleri
async function getSocialTrends(celebrityName) {
  const twitterData = await twitterAPI.searchTweets(`${celebrityName} filter:verified`);
  const instagramData = await instagramAPI.getHashtagData(celebrityName);

  return {
    mentions: twitterData.count + instagramData.count,
    sentiment: analyzeSentiment(twitterData.tweets)
  };
}
```

### 2. Skor Hesaplama
```javascript
function calculateFameScore(currentScore, newData) {
  let scoreChange = 0;

  // Sosyal medya etkisi
  scoreChange += newData.socialMentions * 0.1;

  // Medya etkisi
  scoreChange += newData.newReleases * 2;

  // Haber etkisi
  scoreChange += newData.newsSentiment * 1.5;

  // Trend etkisi
  scoreChange += newData.trendIndex * 0.5;

  // Rastgele varyasyon (±10%)
  scoreChange *= (0.9 + Math.random() * 0.2);

  return Math.max(0, Math.min(1000, currentScore + scoreChange));
}
```

### 3. AI Açıklaması
- OpenAI API kullanarak doğal dil açıklamaları
- Fallback olarak mock açıklamalar

## Yasal ve Etik Hususlar

### İzin Verilen:
- ✅ Genel API'ler (ücretsiz kotalarla)
- ✅ Açık kaynak veriler
- ✅ Manuel veri girişi
- ✅ Simülasyon amaçlı sentetik veri

### Yasak Olan:
- ❌ Web scraping (login gerektirmeyen bile)
- ❌ Özel API'ler (ücretli, lisanslı)
- ❌ Kişisel veri toplama
- ❌ Gerçek finansal veri kullanımı

## Teknik Uygulama

### Veri Saklama
- Firestore'da yapılandırılmış koleksiyonlar
- Önbellekleme için Redis (opsiyonel)
- Günlük loglama

### Güncelleme Sıklığı
- Sosyal medya: Her 15 dakika
- Haberler: Saatlik
- Medya: Günlük
- Genel skor: Saatlik hesaplama

### Ölçeklendirme
- Cloud Functions ile otomatik ölçeklendirme
- Queue sistemi (Pub/Sub) için yüksek hacimli veri
- CDN ile hızlı erişim

## Örnek Veri Akışı

```
Wikipedia API → Profil Bilgileri → Firestore
Twitter API → Trend Verileri → Skor Hesaplama → AI Açıklama → Firestore
NewsAPI → Duyarlılık Analizi → Skor Güncelleme
```

Bu yaklaşım ile platform hem eğlenceli hem de eğitimsel kalır, gerçek dünya verilerini simüle ederken yasal sınırlar içinde kalır.</content>
</xai:function_call">{"path":"backend/DATA_SOURCES.md","operation":"created","notice":"You do not need to re-read the file, as you have seen all changes Proceed with the task using these changes as the new baseline."}
<environment_details>
# VSCode Visible Files
backend/DATA_SOURCES.md

# VSCode Open Tabs
backend/package.json,backend/.env,frontend/app.js,frontend/index.html,frontend/manifest.json,backend/DATA_SOURCES.md,backend/src/models/schemas.js,backend/src/routes/famous.js,backend/src/routes/allocate.js,backend/src/routes/dashboard.js,backend/src/routes/disclaimer.js,backend/src/utils/aiExplainer.js,backend/src/utils/fameScoreUpdater.js,backend/DEPLOYMENT.md,backend/src/config/mockFirebase.js,backend/src/config/firebase.js,backend/src/routes/auth.js,backend/src/middleware/auth.js,backend/src/index.js,backend/src/utils/seedData.js

# Current Time
Current time in ISO 8601 UTC format: 2026-01-16T13:36:35.544Z
User time zone: Europe/Istanbul, UTC+3:00

# Current Cost
$0.00

# Current Mode
<slug>code</slug>
<name>Code</name>
<model>x-ai/grok-code-fast-1