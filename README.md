# Çaktırma!

Yılbaşı gecesi için gizli görev oyunu. 4-15 kişiyle, herkesin kendi telefonunda oynanır.

**Oyna:** https://gokberkdokmen.github.io/yilbasi-oyunu/

## Nasıl oynanır?

1. Bir kişi oyunu kurar: kişi sayısı, kazanmak için gereken görev sayısı, dedektif, şaklaban ve isimler.
2. Çıkan linki gruba atar ya da QR kodu okutur.
3. Herkes kendi telefonunda ismini seçip kartını açar.
4. Oyuncular diğer herkes için birer gizli görev alır ve bunları çaktırmadan yaptırmaya çalışır.
5. Dedektif görev yerine tahmin hakkı alır. Doğru bildiği görev yanar.
6. Şaklabanın görevi yoktur ama varmış gibi davranır. Dedektif onu bir kez bile suçlarsa tek başına kazanır.

Belirlenen sayıda görevi ilk tamamlayan oyuncu, yeterince görev yakalayan dedektif ya da dedektifi kandıran şaklaban kazanır.

## Notlar

- Sunucu ve kayıt yok. İsimler ve ayarlar linkin `#` sonrasındaki kısmındadır.
- Görevleri değiştirmek için `oyun.js` içindeki `GOREVLER` listesini düzenle. Oyun sürerken değiştirme, kartlar karışır.
- QR kodu için [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) kullanılır.
