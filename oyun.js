(function (kok) {
  'use strict';

  const GOREVLER = {
    // Yılbaşı gecesinde kimsenin dikkatini çekmeyecek görevler
    kolay: [
      'Sana su getirsin',
      'Sana peçete uzatsın',
      'İçeceğini tazelesin',
      'Tabağına yiyecek bir şey koysun',
      'Sana çerez uzatsın',
      'Seninle bardak tokuştursun',
      'Sana saati söylesin',
      'Sana gece yarısına ne kadar kaldığını söylesin',
      'Senin fotoğrafını çeksin',
      'Seninle selfie çeksin',
      'Sana 2027 hedefini söylesin',
      'Sana 2026\'daki en güzel anını anlatsın',
      'Sana eski bir yılbaşı anısını anlatsın',
      'Senin istediğin şarkıyı açsın',
      'Sana bir şarkı önersin',
      'Sana bir film ya da dizi önersin',
      'Kıyafetine iltifat etsin',
      'Sana telefonundan bir fotoğraf ya da video göstersin',
      'Senin verdiğin bir şeyin tadına baksın',
      'Sana bir yemeğin nasıl yapıldığını anlatsın',
      'Sana mutfaktan bir şey getirsin',
      'Sana masadan tuz, sos ya da ekmek uzatsın',
      'Boş bir tabağı ya da bardağı mutfağa götürsün',
      'Seninle yer değiştirsin',
      'Sana telefonunun şarjının yüzde kaç olduğunu söylesin',
      'Sana şarj aleti versin ya da bulsun',
      'Pencereden dışarı baksın',
      'Bir ışığı açsın ya da kapatsın',
      'Müziğin ya da televizyonun sesini açsın ya da kıssın',
      'Bir kapıyı ya da pencereyi açsın ya da kapatsın',
      'Sana bir çocukluk anısını anlatsın',
      'Sana yarın ne yapacağını anlatsın',
      'Sana burcunu söylesin',
      'Sana yeni yılda gitmek istediği yeri söylesin',
      'Sana piyango çıksa ne yapacağını anlatsın',
      'Sana en son ne izlediğini söylesin',
      'Sana başına gelen komik bir olayı anlatsın',
      'Bir eşyanı senin için tutsun',
      'Senin için internetten bir şeye baksın',
      'Sana meyve soysun ya da dilimlesin',
      'Sana çay ya da kahve getirsin',
      'Seninle çak yapsın',
      'Sana "mutlu yıllar" desin',
      'Sana aldığı en güzel hediyeyi anlatsın',
      'Seninle kart, tombala ya da başka bir oyun oynasın',
      'Sana en sevdiği yemeği söylesin',
      'Sana bu yıl aldığı en iyi şeyi söylesin',
      'Yere düşürdüğün bir şeyi alsın',
      'Sana üstündeki bir şeyi nereden aldığını söylesin',
      'Seninle birlikte mutfağa gitsin',
      'Sana bugün kaçta uyandığını söylesin',
      'Grup fotoğrafı için insanları toplasın',
      'Sana işinden ya da okulundan bir şey anlatsın',
      'Sana telefonundan bir fotoğraf göndersin',
      'Sana "teşekkür ederim" desin',
      'Sana sarılsın'
    ],
    // Evde yapılabilen ama görev olduğunu belli edebilecek işler
    zor: [
      'Bir şarkının en az bir cümlesini yüksek sesle söylesin',
      'Ayağa kalkıp kısa bir yılbaşı konuşması yapsın',
      'Seninle dans etsin',
      'Bir hayvan sesi çıkarsın',
      'Yanındayken birini arayıp yeni yılını kutlasın',
      '10\'dan geriye yüksek sesle saysın',
      'Sana iki kez "haklısın" desin',
      'Bir tekerleme söylesin',
      'Üstündeki bir şeyi ters giysin ya da taksın',
      'Sana bir şiirden dize okusun',
      'Gözlerini kapatıp en az 5 saniye beklesin',
      'Herkesin duyacağı şekilde seni övsün',
      'Alkış başlatsın',
      'Seninle bilek güreşi yapsın',
      'Bir dizi ya da film repliğini canlandırsın',
      'Noel Baba taklidi yapsın',
      'Kendi etrafında bir tur dönsün',
      'Başına peçete, yastık ya da başka bir ev eşyası koysun',
      'Hiç konuşmadan sana bir şeyi elleriyle anlatsın',
      'Tek ayak üstünde dursun',
      'Senden özür dilesin',
      'Seninle taş kâğıt makas oynasın',
      'Herkese birden "Mutlu yıllar!" diye bağırsın',
      'Senin bir eşyanı üstüne taksın ya da giysin',
      'Bir sandalyenin ya da masanın etrafında tur atsın',
      'Beş kez çömelip kalksın',
      'Robot gibi yürüsün ya da konuşsun',
      'Bir ünlünün ya da tanıdığınız birinin taklidini yapsın',
      'Ortamı spiker gibi anlatsın',
      'Sana omuz masajı yapsın',
      'Elindeki bir şeyi mikrofon gibi kullansın',
      'Halay çeksin ya da göbek atsın',
      'Kulağına fısıldayarak bir sır versin',
      'Eline bir şey çizmene ya da yazmana izin versin',
      'Kendi burnuna dokunsun',
      'Yere otursun',
      'Yabancı bir dilde cümle kursun',
      'Alfabeyi baştan sona saysın',
      'Sana bir lokmayı kendi eliyle yedirsin',
      'Evdeki bir eşyayı reklam yapar gibi övsün'
    ]
  };
  // Görevlerin yarısı kolay, yarısı zor. Sayı tekse fazla olan zordur.
  const kolaySayisi = n => Math.floor((n - 1) / 2);
  // Sadece kolay görevlerle kazanılamasın diye en düşük hedef.
  const enAzHedef = n => kolaySayisi(n) + 1;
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

  // Oyuncular gizli bir çembere dizilir. Çemberdeki uzaklık görevin türünü
  // belirler; böylece herkes aynı sayıda kolay ve zor görev alır ve bunların hedefi olur.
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
    Object.keys(GOREVLER).forEach(s => { havuz[s] = karistir(GOREVLER[s], rnd); });
    const alan = oyun.isimler.map(() => new Set());
    const hedef = oyun.isimler.map(() => new Set());
    const gorevler = oyun.isimler.map(() => []);

    for (let uzaklik = 1; uzaklik < n; uzaklik++) {
      const seviye = uzaklik <= kolaySayisi(n) ? 'kolay' : 'zor';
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

  const disari = { GOREVLER, EN_AZ, EN_COK, enAzHedef, dagit, kodla, coz };
  if (typeof module !== 'undefined' && module.exports) module.exports = disari;
  else kok.Oyun = disari;
})(this);
