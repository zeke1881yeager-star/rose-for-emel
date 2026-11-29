# Emel için gül 🌹

Yıldızlı karanlık bir ekran, yavaşça açılan bir gül, süzülen kalpler, bir mesaj ve bir mektup.
Sadece HTML, CSS ve JavaScript kullanır. Kurulum gerekmez.

## Dosyalar

```
rose-for-emel/
├── index.html      sayfanın iskeleti
├── style.css       tasarım
├── script.js       gül, efektler, müzik ve akış (en üstte CONFIG bölümü var)
├── assets/
│   └── music.mp3   (bunu sen ekleyeceksin)
└── README.md
```

## Metinleri ve renkleri değiştirme

`script.js` dosyasını bir metin düzenleyiciyle (Not Defteri, VS Code) aç. En üstteki `CONFIG` bölümünde:

- `name`: ismi
- `introText`, `roseMessage`, `finalMessage`: açılış, gül ve final mesajları
- `letter.paragraphs`: mektubun paragrafları (her satır ayrı paragraf)
- `music`: müzik dosyası yolu ve ses ayarları
- `colors`: gülün ve efektlerin renkleri

Metinlerde `{name}` yazan yere isim otomatik gelir.

## Bilgisayarında çalıştırma

`index.html` dosyasına çift tıkla; tarayıcıda açılır. Yazı tipi için internet gerekir, yoksa Georgia kullanılır.

## Müzik ekleme (Dedublüman – Belki)

Şarkı telifli olduğu için projeye dahil değildir. Yasal yoldan edindiğin dosyayı kendin eklemelisin.

1. Şarkıyı yasal olarak edin (örneğin iTunes Store, Amazon Music veya Google Play gibi mağazalardan satın alma). Spotify ve Apple Music aboneliğiyle indirilen dosyalar kopya korumalıdır ve mp3 olarak kullanılamaz.
2. Dosyayı `mp3` biçiminde `assets` klasörüne koy ve adını `music.mp3` yap.
3. Sayfayı yenile. Açılış düğmesine basınca müzik yumuşakça başlar; sağ üstteki düğmeyle kapatılıp açılabilir.

Dosya yoksa sayfa hata vermez, müzik düğmesi gizlenir. İstersen `script.js` içinde `music.officialLink` alanına şarkının resmi platformdaki bağlantısını yaz: mp3 yokken düğmeye basınca o bağlantı açılır.

Not: iPhone'da tarayıcılar ses seviyesini koddan değiştirmeye izin vermez; müzik fade-in olmadan, telefonun ses seviyesiyle çalar.

### Telif uyarısı

GitHub Pages ücretsiz planda siteyi herkese açık yayınlar. `music.mp3` dosyasını yüklersen şarkıyı herkese açık biçimde dağıtmış olursun ve telif sahibi bildirim yaparsa dosya kaldırılabilir. Daha güvenli seçenekler:

- Yayınlarken `music.mp3` dosyasını yükleme, `officialLink` kullan.
- Müziği yalnızca kendi bilgisayarında dene.
- Telifsiz bir müzik veya kendi kaydını kullan.

## GitHub Pages ile ücretsiz yayınlama

1. [github.com](https://github.com) üzerinde ücretsiz hesap aç.
2. Sağ üstte **+ → New repository** de. Ad: `rose-for-emel`, görünürlük: **Public**. **Create repository**.
3. **uploading an existing file** bağlantısına tıkla ve `index.html`, `style.css`, `script.js`, `README.md` dosyalarını (ve varsa `assets` klasörünü) sürükleyip bırak. **Commit changes**.
4. **Settings → Pages** bölümüne git. **Source** altında **Deploy from a branch** seç, branch olarak **main** ve klasör olarak **/(root)** seç, **Save**.
5. 1-2 dakika bekle ve Pages sayfasını yenile.

## Bağlantıyı elde etme

Pages sayfasının en üstünde şu biçimde bir adres görünür:

```
https://KULLANICI-ADIN.github.io/rose-for-emel/
```

Bu bağlantıyı Emel'e gönder. Önce telefonunda açıp müziği, ses seviyesini ve mesajları test et. Değişiklik yaptığında dosyayı GitHub'da yeniden yükle (aynı adla), site birkaç dakika içinde güncellenir.

## Sık sorunlar

- **Müzik çalmıyor:** dosya adı tam olarak `assets/music.mp3` olmalı ve gerçekten mp3 olmalı.
- **Eski sürüm görünüyor:** sayfayı sert yenile (Ctrl+Shift+R) veya telefonda gizli sekmede aç.
- **Animasyon yavaş:** `script.js` içinde `rose.openMs` değerini küçült.
- **Cihazda "hareketi azalt" açıksa:** gül hızlıca açılır, kalpler ve yıldız titremesi kapanır. Bu beklenen davranıştır.
