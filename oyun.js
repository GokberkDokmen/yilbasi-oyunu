(function (kok) {
  'use strict';

  const GOREVLER = {
    kolay: [
      'Sana su getirsin',
      'Sana peçete uzatsın',
      'Sana saati söylesin',
      'Seninle bardak tokuştursun',
      'Tabağına yiyecek bir şey koysun',
      'Seninle çak yapsın',
      'Sana telefonundan bir fotoğraf göstersin',
      'Sana bir şarkı önersin',
      'Sana bir film ya da dizi önersin',
      'Senin için bir kapıyı açsın ya da kapatsın',
      'Sana bugün ne yediğini anlatsın',
      'Kıyafetine iltifat etsin',
      'Sana telefonunun şarjının yüzde kaç olduğunu söylesin',
      'Yerdeki bir şeyi senin için alsın',
      'Sana burcunu söylesin',
      'Senin için içeceğini tazelesin',
      'Sana yarın ne yapacağını anlatsın',
      'Senin fotoğrafını çeksin',
      'Çalan şarkıyı senin isteğinle değiştirsin',
      'Sana en sevdiği yemeği söylesin',
      'Senin verdiğin bir şeyin tadına baksın',
      'Sana kaç saat uyuduğunu söylesin',
      'Bir eşyanı senin için tutsun',
      'Sana "teşekkür ederim" desin'
    ],
    orta: [
      'Sana bir çocukluk anısını anlatsın',
      'Seninle selfie çeksin',
      'Sana bir fıkra anlatsın',
      'Seninle yer değiştirsin',
      'Sana 2027 hedefini söylesin',
      'Sana ilk aşkından bahsetsin',
      'Senin için internetten bir şey araştırsın',
      'Seninle bir konuda iddiaya girsin',
      'Sana en utandığı anı anlatsın',
      'Ayağa kalkıp sana bir şey göstersin',
      'Sana sarılsın',
      'Sana bir yemek tarifi anlatsın',
      'Seninle taş kâğıt makas oynasın',
      'Birinin taklidini yapsın',
      'Sana gördüğü tuhaf bir rüyayı anlatsın',
      'Ayakkabı numarasını söylesin',
      'Sana en son kime mesaj attığını söylesin',
      'Senin bir eşyanı üstüne taksın ya da giysin',
      'Pencereden dışarı baksın',
      'Sana bir kelimenin nasıl yazıldığını harf harf söylesin',
      'Avucunu açıp sana göstersin',
      'Sana öğretmenlerinden birini anlatsın',
      'Seninle aynı anda aynı kelimeyi söylesin',
      'Sana en sevmediği huyunu söylesin'
    ],
    zor: [
      'Bir şarkının en az bir cümlesini yüksek sesle söylesin',
      'Ayağa kalkıp kadeh kaldırsın',
      'Seninle dans etsin',
      'Bir hayvan sesi çıkarsın',
      'Yanındayken birini telefonla arasın',
      'Tek ayak üstünde dursun',
      '10\'dan geriye yüksek sesle saysın',
      'Sana "haklısın" desin, hem de iki kez',
      'Bir tekerleme söylesin',
      'Üstündeki bir şeyi ters giysin ya da taksın',
      'Şınav çeksin ya da çömelip kalksın',
      'Sana bir şiirden dize okusun',
      'Gözlerini kapatıp en az 5 saniye beklesin',
      'Herkesin duyacağı şekilde seni övsün',
      'Alkış başlatsın',
      'Seninle parmak güreşi ya da bilek güreşi yapsın',
      'Yabancı bir dilde cümle kursun',
      'Burnuna dokunsun',
      'Bir dizi ya da film repliğini canlandırsın',
      'Sana masaj yapsın ya da omzunu ovsun',
      'Kendi etrafında bir tur dönsün',
      'Eline bir şey çizmene ya da yazmana izin versin',
      'Hiç konuşmadan sana bir şeyi elleriyle anlatsın',
      'Senden özür dilesin'
    ]
  };
  const SEVIYELER = ['kolay', 'orta', 'zor'];
  const EN_AZ = 4, EN_COK = 15;

  function rastgele(tohum) {
    let a = tohum >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function karistir(dizi, rnd) {
    const d = dizi.slice();
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    return d;
  }

  // Oyuncular gizli bir çembere dizilir. Çemberdeki uzaklık görevin zorluğunu
  // belirler; böylece herkes aynı sayıda kolay, orta ve zor görev hem alır hem de hedefi olur.
  function dagit(oyun) {
    const n = oyun.isimler.length;
    const rnd = rastgele(oyun.tohum);
    const cember = karistir(oyun.isimler.map((_, i) => i), rnd);
    const dedektif = oyun.hak > 0 ? Math.floor(rnd() * n) : -1;
    let saklaban = -1;
    if (oyun.saklaban) {
      saklaban = Math.floor(rnd() * (n - 1));
      if (saklaban >= dedektif) saklaban++;
    }
    const havuz = {}, sayac = {};
    SEVIYELER.forEach(s => { havuz[s] = karistir(GOREVLER[s], rnd); });
    const alan = oyun.isimler.map(() => new Set());
    const hedef = oyun.isimler.map(() => new Set());
    const gorevler = oyun.isimler.map(() => []);

    for (let uzaklik = 1; uzaklik < n; uzaklik++) {
      const seviye = SEVIYELER[(uzaklik - 1) % 3];
      for (let yer = 0; yer < n; yer++) {
        const kim = cember[yer], kime = cember[(yer + uzaklik) % n];
        if (kim === dedektif || kim === saklaban) continue;
        let secilen = null;
        for (const g of havuz[seviye]) {
          if (alan[kim].has(g) || hedef[kime].has(g)) continue;
          if (secilen === null || (sayac[g] || 0) < (sayac[secilen] || 0)) secilen = g;
        }
        sayac[secilen] = (sayac[secilen] || 0) + 1;
        alan[kim].add(secilen);
        hedef[kime].add(secilen);
        gorevler[kim].push({ kime, gorev: secilen, seviye });
      }
    }
    return { dedektif, saklaban, gorevler: gorevler.map(l => karistir(l, rnd)) };
  }

  function ozet(metin) {
    let h = 2166136261;
    for (let i = 0; i < metin.length; i++) h = Math.imul(h ^ metin.charCodeAt(i), 16777619);
    return ((h >>> 0) % 1679616).toString(36).padStart(4, '0');
  }

  function gecerli(o) {
    const n = o.isimler.length;
    return n >= EN_AZ && n <= EN_COK &&
      o.isimler.every(i => typeof i === 'string' && i.trim() && i.length <= 20) &&
      Number.isInteger(o.hedef) && o.hedef >= 1 && o.hedef < n &&
      Number.isInteger(o.hak) && o.hak >= 0 && o.hak <= 10 &&
      (!o.saklaban || o.hak > 0) &&
      Number.isInteger(o.tohum);
  }

  // Sondaki 4 karakter, linkin eksik kopyalanıp kopyalanmadığını anlamaya yarar.
  function kodla(o) {
    const bayt = new TextEncoder().encode(JSON.stringify([2, o.tohum, o.hedef, o.hak, o.isimler, o.saklaban ? 1 : 0]));
    const govde = btoa(String.fromCharCode(...bayt)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return govde + ozet(govde);
  }

  function coz(kod) {
    try {
      const govde = kod.slice(0, -4);
      if (ozet(govde) !== kod.slice(-4)) return null;
      const ham = atob(govde.replace(/-/g, '+').replace(/_/g, '/'));
      const v = JSON.parse(new TextDecoder().decode(Uint8Array.from(ham, c => c.charCodeAt(0))));
      if ((v[0] !== 1 && v[0] !== 2) || !Array.isArray(v[4])) return null;
      const o = { tohum: v[1], hedef: v[2], hak: v[3], isimler: v[4], saklaban: v[5] === 1 };
      return gecerli(o) ? o : null;
    } catch (e) {
      return null;
    }
  }

  const disari = { GOREVLER, EN_AZ, EN_COK, dagit, kodla, coz };
  if (typeof module !== 'undefined' && module.exports) module.exports = disari;
  else kok.Oyun = disari;
})(this);
