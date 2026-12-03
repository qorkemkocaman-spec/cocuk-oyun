/* ==========================================================================
   Çocuk Oyun — Halp'in Bilgi Dünyası (ortak/bilgi.js)
   100 Sabit Çevrimdışı Bilgi (7 Kategori) + 40 Mini Quiz +
   ☀️ Her Gün Otomatik Güncellenen Bilgiler (veri/gunluk-bilgiler.json)
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'cocuk_oyun_halp_bilgi_v1';

  const KATEGORI_IKON = {
    hayvanlar: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFF1CC"/><circle cx="16" cy="18" r="4.5" fill="#FF9F1C"/><circle cx="32" cy="18" r="4.5" fill="#FF9F1C"/><circle cx="11" cy="26" r="4" fill="#FF9F1C"/><circle cx="37" cy="26" r="4" fill="#FF9F1C"/><ellipse cx="24" cy="31" rx="10" ry="8" fill="#FF9F1C"/></svg>`,
    meyveler: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFE8EC"/><path d="M24 14C27 9 33 10 34 14C31 17 27 17 24 14Z" fill="#2EC982"/><circle cx="24" cy="28" r="12" fill="#FF595E"/><circle cx="20" cy="24" r="2.5" fill="#FFFFFF" opacity="0.5"/></svg>`,
    uzay: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#EAE4FF"/><circle cx="24" cy="24" r="10" fill="#FFC933"/><ellipse cx="24" cy="24" rx="18" ry="5" transform="rotate(-18 24 24)" stroke="#8A6CE8" stroke-width="3" fill="none"/></svg>`,
    doga: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#E4FAEE"/><circle cx="24" cy="20" r="11" fill="#2EC982"/><rect x="21" y="28" width="6" height="11" rx="2" fill="#A66B43"/></svg>`,
    vucut: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFEBF0"/><path d="M24 36C24 36 12 28.5 12 20.5C12 16 15.5 13 19.5 13C21.8 13 23.2 14.3 24 16C24.8 14.3 26.2 13 28.5 13C32.5 13 36 16 36 20.5C36 28.5 24 36 24 36Z" fill="#FF5C77"/></svg>`,
    turkiye: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFE6E6"/><circle cx="24" cy="24" r="16" fill="#E63946"/><circle cx="21" cy="24" r="7.5" fill="#FFFFFF"/><circle cx="23.2" cy="24" r="6" fill="#E63946"/><path d="M30 20L31.2 22.8L34.2 23.1L31.9 25.1L32.6 28L30 26.5L27.4 28L28.1 25.1L25.8 23.1L28.8 22.8Z" fill="#FFFFFF"/></svg>`,
    dinozor: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#E8FBE9"/><ellipse cx="22" cy="30" rx="10" ry="7" fill="#22C55E"/><rect x="19" y="13" width="16" height="12" rx="6" fill="#4ADE80"/><circle cx="29" cy="18" r="2.2" fill="#1E293B"/><path d="M18 14L21 9L24 14L27 10L30 14" fill="#FACC15"/></svg>`
  };

  const KATEGORI_LISTE = [
    { id: 'tumu', ad: '🌟 Tümü' },
    { id: 'hayvanlar', ad: '🐾 Hayvanlar' },
    { id: 'uzay', ad: '🪐 Uzay' },
    { id: 'doga', ad: '🌿 Doğa' },
    { id: 'meyveler', ad: '🍎 Sağlık' },
    { id: 'vucut', ad: '🧠 Vücut' },
    { id: 'turkiye', ad: '🇹🇷 Türkiye' },
    { id: 'dinozor', ad: '🦕 Dinozorlar' }
  ];

  /* ========================================================================
     100 Sabit Çevrimdışı Bilgi (İlk 30 bilgi Halp'in sesli MP3 kliplerine sahip)
     ======================================================================== */
  const BILGILER = [
    /* -------- HAYVANLAR (20) -------- */
    { id: 'h1', sesli: true, kategori: 'hayvanlar', baslik: 'Ahtapotun 3 Kalbi', metin: 'Ahtapotların tam üç tane kalbi ve sekiz tane kolu vardır!' },
    { id: 'h2', sesli: true, kategori: 'hayvanlar', baslik: 'Arıların Dansı', metin: 'Arılar dans ederek arkadaşlarına en güzel çiçeklerin yerini anlatır!' },
    { id: 'h3', sesli: true, kategori: 'hayvanlar', baslik: 'Baykuşun Boynu', metin: 'Baykuşlar gözlerini oynatamaz ama başlarını neredeyse tam daire kadar çevirebilir!' },
    { id: 'h4', sesli: true, kategori: 'hayvanlar', baslik: 'Fillerin Kulakları', metin: 'Filler kocaman kulaklarını yelpaze gibi sallayarak sıcak havalarda serinler!' },
    { id: 'h5', sesli: true, kategori: 'hayvanlar', baslik: 'Penguenler Yüzücüdür', metin: 'Penguenler uçamaz ama kanatlarıyla suda çok hızlı yüzebilirler!' },
    { id: 'h6', sesli: true, kategori: 'hayvanlar', baslik: 'Kurbağalar Nasıl Su İçer?', metin: 'Kurbağalar suyu ağızlarıyla içmez, derilerinden sünger gibi emerler!' },
    { id: 'h7', sesli: true, kategori: 'hayvanlar', baslik: 'Zürafanın Dili', metin: 'Zürafaların dili mosmordur; bu renk güneşten yanmasını önler!' },
    { id: 'h8', sesli: true, kategori: 'hayvanlar', baslik: 'Kelebeklerin Ayakları', metin: 'Kelebekler çiçeklerin tadını dilleriyle değil, minik ayaklarıyla alırlar!' },
    { id: 'h9', kategori: 'hayvanlar', baslik: 'Yunuslar Tek Gözle Uyur', metin: 'Yunuslar su altında nefes alabilmek için beyinlerinin yarısıyla ve tek gözü açık uyur!' },
    { id: 'h10', kategori: 'hayvanlar', baslik: 'Süper Güçlü Karınca', metin: 'Minik bir karınca kendi ağırlığının tam elli katını taşıyabilir; bu bir kamyon kaldırmak gibidir!' },
    { id: 'h11', kategori: 'hayvanlar', baslik: 'Su Samurları El Ele Uyur', metin: 'Su samurları uyurken dalgalarla ayrılmamak için birbirlerinin patilerini sımsıkı tutarlar!' },
    { id: 'h12', kategori: 'hayvanlar', baslik: 'Pembe Flamingolar', metin: 'Flamingolar doğduklarında beyazdır; yedikleri besinler sayesinde zamanla pembe renge bürünürler!' },
    { id: 'h13', kategori: 'hayvanlar', baslik: 'Sinek Kuşu Geri Uçar', metin: 'Sinek kuşu havada helikopter gibi durabilen ve geriye doğru uçabilen tek kuş türüdür!' },
    { id: 'h14', kategori: 'hayvanlar', baslik: 'Kutup Ayısının Derisi', metin: 'Kutup ayılarının tüyleri beyaz görünür ama altındaki derisi güneş ısısını tutmak için siyahtır!' },
    { id: 'h15', kategori: 'hayvanlar', baslik: 'Bukalemunun Gözleri', metin: 'Bukalemunlar iki gözünü aynı anda iki farklı yöne çevirebilir; hem önünü hem arkasını görür!' },
    { id: 'h16', kategori: 'hayvanlar', baslik: 'Sincaplar Orman Eker', metin: 'Sincaplar sakladıkları palamutların yerini bazen unutur ve unutulan o tohumlardan yeni ağaçlar büyür!' },
    { id: 'h17', kategori: 'hayvanlar', baslik: 'Kanguru Geri Yürüyemez', metin: 'Kangurular büyük kuyrukları ve güçlü ayakları yüzünden ileriye çok uzağa zıplar ama geri yürüyemez!' },
    { id: 'h18', kategori: 'hayvanlar', baslik: 'Denizyıldızının Gözleri', metin: 'Denizyıldızlarının her kolunun ucunda ışığı ve karanlığı algılayan minik birer göz noktası vardır!' },
    { id: 'h19', kategori: 'hayvanlar', baslik: 'Kedilerin Bıyıkları', metin: 'Kediler dar bir yerden geçip geçemeyeceklerini yüzlerindeki hassas bıyıklarıyla ölçerler!' },
    { id: 'h20', kategori: 'hayvanlar', baslik: 'Uykucu Koalalar', metin: 'Koalalar enerji saklamak için günde yaklaşık 18 saat okaliptüs ağaçlarının dallarında uyurlar!' },

    /* -------- MEYVELER VE SAĞLIK (14) -------- */
    { id: 'm1', sesli: true, kategori: 'meyveler', baslik: 'Yüzen Elma', metin: 'Elmaların içi biraz hava doludur; bu yüzden suya atılınca batmaz, yüzerler!' },
    { id: 'm2', sesli: true, kategori: 'meyveler', baslik: 'Çileğin Çekirdekleri', metin: 'Çilek, çekirdekleri içinde değil dış yüzeyinde olan çok özel bir meyvedir!' },
    { id: 'm3', sesli: true, kategori: 'meyveler', baslik: 'C Vitamini Deposu', metin: 'Portakal ve mandalina C vitamini doludur, bizi kışın hastalıklardan korur!' },
    { id: 'm4', sesli: true, kategori: 'meyveler', baslik: 'Karpuzun Sırrı', metin: 'Karpuzun neredeyse tamamı sudur; sıcak yaz günlerinde bizi ferahlatır!' },
    { id: 'm5', sesli: true, kategori: 'meyveler', baslik: 'Enerji Veren Muz', metin: 'Muz, koşup oyun oynamamız için vücudumuza hızlı enerji verir!' },
    { id: 'm6', sesli: true, kategori: 'meyveler', baslik: 'Havuç ve Gözlerimiz', metin: 'Havuçtaki A vitamini gözlerimizin sağlıklı ve keskin görmesine yardım eder!' },
    { id: 'm7', kategori: 'meyveler', baslik: 'Ceviz Beyne Benzer', metin: 'Ceviz kırılınca şekli tıpkı bir beyne benzer ve içindeki sağlıklı yağlar hafızamızı güçlendirir!' },
    { id: 'm8', kategori: 'meyveler', baslik: 'Hiç Bozulmayan Bal', metin: 'Arıların yaptığı doğal bal, kapağı kapalı saklandığında binlerce yıl boyunca hiç bozulmaz!' },
    { id: 'm9', kategori: 'meyveler', baslik: 'Süt ve Güçlü Kemikler', metin: 'Süt ve yoğurt bolca kalsiyum içerir; dişlerimizin ve kemiklerimizin taş gibi güçlü olmasını sağlar!' },
    { id: 'm10', kategori: 'meyveler', baslik: 'Kivi Süper Meyvesi', metin: 'Minicik bir kivide koca bir portakaldan bile daha fazla C vitamini bulunur!' },
    { id: 'm11', kategori: 'meyveler', baslik: 'Ananas Ağaçta Yetişmez', metin: 'Ananas yüksek ağaçlarda değil, toprağa yakın büyük yeşil yaprakların tam ortasında büyür!' },
    { id: 'm12', kategori: 'meyveler', baslik: 'Domates Bir Meyvedir', metin: 'Salatalarda yediğimiz domates, içinde çekirdekleri olduğu için bilim dünyasında bir meyve sayılır!' },
    { id: 'm13', kategori: 'meyveler', baslik: 'Ispanak Demir Kaynağı', metin: 'Yeşil yapraklı ıspanak vücudumuza demir ve vitamin vererek kaslarımızın güçlenmesine yardım eder!' },
    { id: 'm14', kategori: 'meyveler', baslik: 'Su İçmenin Mucizesi', metin: 'Vücudumuzun büyük bölümü sudur; gün içinde bol su içmek beynimizin daha hızlı çalışmasını sağlar!' },

    /* -------- UZAY VE GÖKYÜZÜ (16) -------- */
    { id: 'u1', sesli: true, kategori: 'uzay', baslik: 'Dev Güneşimiz', metin: 'Güneş o kadar büyüktür ki içine bir milyondan fazla Dünya sığabilir!' },
    { id: 'u2', sesli: true, kategori: 'uzay', baslik: 'Gece ve Gündüz', metin: 'Dünyamız kendi etrafında döndüğü için her gün gece ve gündüz oluşur!' },
    { id: 'u3', sesli: true, kategori: 'uzay', baslik: 'Ay Işığı Nereden Gelir?', metin: "Ay kendi ışığını üretmez, Güneş'ten aldığı ışığı ayna gibi bize yansıtır!" },
    { id: 'u4', sesli: true, kategori: 'uzay', baslik: 'Gökkuşağının 7 Rengi', metin: 'Gökkuşağı yağmurdan sonra güneş açınca oluşur ve tam yedi rengi vardır!' },
    { id: 'u5', sesli: true, kategori: 'uzay', baslik: 'Kızıl Gezegen Mars', metin: 'Mars gezegeninin toprağı pas renginde olduğu için ona Kızıl Gezegen denir!' },
    { id: 'u6', kategori: 'uzay', baslik: 'Halkalı Satürn', metin: 'Satürn gezegeninin çevresindeki parlak halkalar milyarlarca buz ve kaya parçasından oluşur!' },
    { id: 'u7', kategori: 'uzay', baslik: 'Uzayda Ses Yoktur', metin: 'Uzayda hava olmadığı için ses dalgaları ilerleyemez; yani uzay tamamen sessiz bir yerdir!' },
    { id: 'u8', kategori: 'uzay', baslik: 'Astronotlar Uzar!', metin: 'Uzayda yerçekimi çok az olduğu için astronotların boyu orada birkaç santimetre uzar!' },
    { id: 'u9', kategori: 'uzay', baslik: 'En Sıcak Gezegen Venüs', metin: 'Venüs kalın bulutları yüzünden Güneş’e en yakın gezegen olan Merkür’den bile daha sıcaktır!' },
    { id: 'u10', kategori: 'uzay', baslik: 'Ay’da Ayak İzleri', metin: 'Ay’da rüzgar ve yağmur olmadığı için astronotların ayak izleri milyonlarca yıl silinmeden kalır!' },
    { id: 'u11', kategori: 'uzay', baslik: 'Güneş Işığı 8 Dakika Sürer', metin: 'Güneş’ten çıkan ışık ışınları çok hızlıdır ama Dünya’mıza ulaşması yaklaşık 8 dakika sürer!' },
    { id: 'u12', kategori: 'uzay', baslik: 'Dev Gezegen Jüpiter', metin: 'Jüpiter o kadar büyüktür ki Güneş Sistemindeki diğer tüm gezegenler toplamda onun içine sığabilir!' },
    { id: 'u13', kategori: 'uzay', baslik: 'Yan Yatan Gezegen Uranüs', metin: 'Uranüs diğer gezegenler gibi dik değil, sanki yuvarlanan bir top gibi yan yatmış hâlde döner!' },
    { id: 'u14', kategori: 'uzay', baslik: 'Rüzgarlı Neptün', metin: 'Masmavi Neptün gezegeninde saatte iki bin kilometreye ulaşan çok güçlü uzay rüzgarları eser!' },
    { id: 'u15', kategori: 'uzay', baslik: 'Kayan Yıldız Nedir?', metin: 'Gökyüzünde kayan yıldız gördüğümüzde o aslında atmosfere girip parlayan minik bir uzay taşıdır!' },
    { id: 'u16', kategori: 'uzay', baslik: 'Uzay İstasyonunda 16 Sabah', metin: 'Uzay İstasyonu Dünya’nın etrafında o kadar hızlı döner ki astronotlar günde 16 kez gün doğumu görür!' },

    /* -------- DOĞA VE BİLİM (16) -------- */
    { id: 'd1', sesli: true, kategori: 'doga', baslik: 'Ağaçlar Nefesimizdir', metin: 'Ağaçlar yapraklarıyla havayı temizler ve bize nefes almamız için oksijen verir!' },
    { id: 'd2', sesli: true, kategori: 'doga', baslik: 'Suyun 3 Hâli', metin: 'Su çok soğuyunca buza, çok ısınınca gökyüzüne yükselen buhara dönüşür!' },
    { id: 'd3', sesli: true, kategori: 'doga', baslik: 'Kar Taneleri Eşsizdir', metin: 'Gökyüzünden yağan her kar tanesinin şekli altı köşelidir ve birbirinden farklıdır!' },
    { id: 'd4', sesli: true, kategori: 'doga', baslik: 'Bulutlar Nasıl Oluşur?', metin: 'Bulutlar gökyüzünde bir araya toplanmış milyonlarca minik su damlacığından oluşur!' },
    { id: 'd5', kategori: 'doga', baslik: 'Ağaçların Yaş Halkaları', metin: 'Bir ağacın gövdesindeki halkaları sayarak o ağacın tam olarak kaç yaşında olduğunu anlayabiliriz!' },
    { id: 'd6', kategori: 'doga', baslik: 'Güneşi Takip Eden Ayçiçeği', metin: 'Genç ayçiçekleri sabah doğuya bakar, gün boyunca başlarını çevirerek Güneş’i takip ederler!' },
    { id: 'd7', kategori: 'doga', baslik: 'Mıknatısın İki Kutbu', metin: 'Mıknatısların kuzey ve güney kutbu vardır; farklı kutuplar birbirini çeker, aynı kutuplar iter!' },
    { id: 'd8', kategori: 'doga', baslik: 'Hızlı Büyüyen Bambu', metin: 'Bazı bambu bitkileri o kadar hızlı büyür ki sadece bir günde neredeyse bir metre uzayabilir!' },
    { id: 'd9', kategori: 'doga', baslik: 'Şimşek Önce Görünür', metin: 'Işık sesten çok daha hızlı yol aldığı için önce şimşeği görür, birkaç saniye sonra gök gürültüsünü duyarız!' },
    { id: 'd10', kategori: 'doga', baslik: 'Çöl Dostu Kaktüs', metin: 'Kaktüsler yağmur yağdığında kalın gövdelerinde su depolar ve aylarca susuz yaşayabilirler!' },
    { id: 'd11', kategori: 'doga', baslik: 'Buz Neden Suda Yüzer?', metin: 'Su donup buz olduğunda biraz genleşir ve sudan daha hafif hâle gelir; bu yüzden buzlar yüzer!' },
    { id: 'd12', kategori: 'doga', baslik: 'Pusula Hep Kuzeyi Gösterir', metin: 'Dünya dev bir mıknatıs gibidir; bu yüzden pusulanın renkli iğnesi her zaman Kuzey yönünü gösterir!' },
    { id: 'd13', kategori: 'doga', baslik: 'Ses Nasıl Yayılır?', metin: 'Ses havadaki görünmez titreşimlerle kulağımıza ulaşır; tıpkı suya taş atınca oluşan halkalar gibi!' },
    { id: 'd14', kategori: 'doga', baslik: 'Okyanuslar Dünya’yı Kaplar', metin: 'Dünya’mızın yüzeyinin yaklaşık dörtte üçü masmavi denizler ve okyanuslarla kaplıdır!' },
    { id: 'd15', kategori: 'doga', baslik: 'Geri Dönüşüm Kahramanı', metin: 'Kâğıt, cam ve plastikleri ayrı kutulara atarak ağaçları ve deniz canlılarını korumuş oluruz!' },
    { id: 'd16', kategori: 'doga', baslik: 'Kutup Işıkları Dansı', metin: 'Kutuplarda Güneş’ten gelen parçacıklar atmosferle buluşunca gökyüzünde yeşil ve mor ışıklar dans eder!' },

    /* -------- İNSAN VÜCUDU (12) -------- */
    { id: 'v1', sesli: true, kategori: 'vucut', baslik: 'Yumruğun Kadar Kalp', metin: 'Kalbin kendi yumruğun kadardır ve sen uyurken bile hiç durmadan çalışır!' },
    { id: 'v2', sesli: true, kategori: 'vucut', baslik: 'Eşsiz Parmak İzi', metin: 'Parmak izin dünyada sadece sana özeldir; başka hiç kimsede aynısı yoktur!' },
    { id: 'v3', sesli: true, kategori: 'vucut', baslik: 'Gülümsemenin Gücü', metin: 'Gülümsediğinde yüzünde onlarca minik kas aynı anda mutlu bir dans yapar!' },
    { id: 'v4', kategori: 'vucut', baslik: 'Süper Bilgisayar Beyin', metin: 'Beynimiz biz uyurken bile gün boyu öğrendiğimiz oyunları ve bilgileri düzenli bir rafa yerleştirir!' },
    { id: 'v5', kategori: 'vucut', baslik: 'Göz Kırpma Rekoru', metin: 'Gözlerimizi nemli ve temiz tutmak için bir günde yaklaşık on beş bin kez göz kırparız!' },
    { id: 'v6', kategori: 'vucut', baslik: 'En Sert Yer: Diş Minesi', metin: 'Vücudumuzdaki en sert madde kemikler değil, dişlerimizi koruyan parlak beyaz diş minesidir!' },
    { id: 'v7', kategori: 'vucut', baslik: 'Bebeklerin Daha Çok Kemiği Var', metin: 'Bebekler yaklaşık 300 kemikle doğar; büyüdükçe bazı kemikler birleşir ve yetişkinlerde 206 olur!' },
    { id: 'v8', kategori: 'vucut', baslik: 'İki Akciğerimiz Farklıdır', metin: 'Sol akciğerimiz kalbimize rahatça yer açabilmek için sağ akciğerimizden biraz daha küçüktür!' },
    { id: 'v9', kategori: 'vucut', baslik: 'Burun Koku Hafızası', metin: 'Burnumuz on binlerce farklı kokuyu ayırt edebilir; taze kurabiye kokusunu saniyesinde tanır!' },
    { id: 'v10', kategori: 'vucut', baslik: 'Uyurken Büyürüz', metin: 'Gece derin ve düzenli uyuduğumuzda vücudumuz büyüme hormonu salgılar ve boyumuz uzar!' },
    { id: 'v11', kategori: 'vucut', baslik: 'Süt Dişleri 20 Tanedir', metin: 'Çocukların toplam 20 tane süt dişi çıkar; büyüdükçe yerlerini daha güçlü kalıcı dişlere bırakırlar!' },
    { id: 'v12', kategori: 'vucut', baslik: 'Tüyler Neden Diken Diken Olur?', metin: 'Üşüdüğümüzde derimizdeki minik kaslar kasılıp tüyleri dikleştirerek vücut ısımızı korumaya çalışır!' },

    /* -------- TÜRKİYE VE DÜNYA (12) -------- */
    { id: 't1', sesli: true, kategori: 'turkiye', baslik: 'Başkentimiz Ankara', metin: "Güzel ülkemiz Türkiye'nin başkenti Ankara'dır ve tam ortasındadır!" },
    { id: 't2', sesli: true, kategori: 'turkiye', baslik: 'En Büyük Gölümüz', metin: "Van Gölü, Türkiye'nin en büyük gölüdür ve suyu biraz sodalıdır!" },
    { id: 't3', sesli: true, kategori: 'turkiye', baslik: 'En Yüksek Dağımız', metin: "Ağrı Dağı, Türkiye'nin en yüksek dağıdır; tepesinde yazın bile kar vardır!" },
    { id: 't4', sesli: true, kategori: 'turkiye', baslik: 'İki Kıtalı Şehir', metin: 'İstanbul, hem Asya hem Avrupa kıtasında toprağı olan eşsiz bir şehirdir!' },
    { id: 't5', kategori: 'turkiye', baslik: 'Bembeyaz Pamukkale', metin: 'Denizli’deki Pamukkale, sıcak mineralli suların oluşturduğu pamuk gibi bembeyaz basamaklarıyla ünlüdür!' },
    { id: 't6', kategori: 'turkiye', baslik: 'Peri Bacaları: Kapadokya', metin: 'Kapadokya’da rüzgar ve yağmurların şekillendirdiği masalsı peribacaları ve rengârenk balonlar vardır!' },
    { id: 't7', kategori: 'turkiye', baslik: 'Üç Tarafı Denizler', metin: 'Türkiye’nin üç tarafı Karadeniz, Akdeniz ve Ege Denizi ile çevrilidir; bir de Marmara Denizimiz vardır!' },
    { id: 't8', kategori: 'turkiye', baslik: 'Fındık Diyarı Karadeniz', metin: 'Dünyadaki fındıkların büyük bölümü ülkemizin yemyeşil Karadeniz bahçelerinde yetişir!' },
    { id: 't9', kategori: 'turkiye', baslik: 'Tarihin Sıfır Noktası', metin: 'Şanlıurfa’daki Göbeklitepe, insanların yaklaşık on iki bin yıl önce yaptığı dünyanın en eski tapınaklarındandır!' },
    { id: 't10', kategori: 'turkiye', baslik: '23 Nisan Çocuk Bayramı', metin: '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı, dünyada çocuklara armağan edilen ilk bayramdır!' },
    { id: 't11', kategori: 'turkiye', baslik: 'Dünyanın En Yüksek Dağı', metin: 'Asya kıtasındaki Everest Dağı, yaklaşık dokuz kilometre yüksekliğiyle dünyanın en yüksek zirvesidir!' },
    { id: 't12', kategori: 'turkiye', baslik: 'Buzlar Kıtası Antarktika', metin: 'Antarktika dünyanın en soğuk kıtasıdır; burada penguenler yaşar ve neredeyse her yer buzla kaplıdır!' },

    /* -------- DİNOZORLAR VE TARİH (10) -------- */
    { id: 'dn1', kategori: 'dinozor', baslik: 'Dinozorlar Ne Zaman Yaşadı?', metin: 'Dinozorlar insanlardan milyonlarca yıl önce Dünya’mızda yaşadı; biz onları fosillerinden tanıyoruz!' },
    { id: 'dn2', kategori: 'dinozor', baslik: 'Fosil Nedir?', metin: 'Fosiller milyonlarca yıl önce yaşamış dinozorların ve bitkilerin kayalarda kalan taşlaşmış izleridir!' },
    { id: 'dn3', kategori: 'dinozor', baslik: 'T-Rex’in Dev Dişleri', metin: 'Tyrannosaurus Rex’in muz büyüklüğünde dev dişleri ve çok güçlü arka bacakları vardı!' },
    { id: 'dn4', kategori: 'dinozor', baslik: 'Üç Boynuzlu Triceratops', metin: 'Triceratops et değil sadece bitki yerdi; kafasındaki üç boynuzla kendini tehlikelerden korurdu!' },
    { id: 'dn5', kategori: 'dinozor', baslik: 'Kuşlar Dinozor Akrabası!', metin: 'Bilim insanları günümüzdeki tüm kuşların milyonlarca yıl önce yaşamış tüylü dinozorların akrabası olduğunu keşfetti!' },
    { id: 'dn6', kategori: 'dinozor', baslik: 'Uzun Boyunlu Brachiosaurus', metin: 'Brachiosaurus’un boynu bir zürafanın iki katından bile uzundu; en yüksek ağaç yapraklarını yerdi!' },
    { id: 'dn7', kategori: 'dinozor', baslik: 'Stegosaurus’un Minik Beyni', metin: 'Stegosaurus bir otobüs kadar büyüktü ama beyni sadece bir ceviz büyüklüğündeydi!' },
    { id: 'dn8', kategori: 'dinozor', baslik: 'Tüylü Mamutlar', metin: 'Mamutlar buz çağında yaşamış, soğuktan korunmak için kalın kürkleri olan dev fil akrabalarıydı!' },
    { id: 'dn9', kategori: 'dinozor', baslik: 'Tekerleğin İcadı', metin: 'İnsanlar binlerce yıl önce tekerleği icat edince ağır eşyaları taşımak ve seyahat etmek çok kolaylaştı!' },
    { id: 'dn10', kategori: 'dinozor', baslik: 'İlk Yazı Kil Tabletlerdeydi', metin: 'Kâğıt icat edilmeden çok önce insanlar yumuşak kil tabletlere sivri çubuklarla yazı yazarlardı!' }
  ];

  /* ========================================================================
     40 Eğlenceli Sesli & Emojili Mini Bilgi Sorusu (Tümü Halp sesli!)
     ======================================================================== */
  const SORULAR = [
    { bilgiId: 'h1', soru: 'Hangi hayvanın tam üç tane kalbi vardır?', secenekler: ['🐙 Ahtapot', '🦁 Aslan', '🐸 Kurbağa'], dogru: 0 },
    { bilgiId: 'h2', soru: 'Arılar çiçeklerin yerini arkadaşlarına nasıl anlatır?', secenekler: ['🎵 Şarkı söyleyerek', '🐝 Arı dansı yaparak', '🦘 Zıplayarak'], dogru: 1 },
    { bilgiId: 'h4', soru: 'Filler sıcak havalarda nasıl serinler?', secenekler: ['🐘 Kulaklarını sallayarak', '🦘 Zıplayarak', '🦅 Uçarak'], dogru: 0 },
    { bilgiId: 'h8', soru: 'Kelebekler çiçeklerin tadını neresiyle alır?', secenekler: ['👂 Kulaklarıyla', '🦋 Kanatlarıyla', '🦶 Ayaklarıyla'], dogru: 2 },
    { bilgiId: 'm1', soru: 'Elmayı suya atarsak ne olur?', secenekler: ['⬇️ Batar', '🌊 Yüzer', '💧 Erir'], dogru: 1 },
    { bilgiId: 'm2', soru: 'Çekirdekleri dış yüzeyinde olan meyve hangisidir?', secenekler: ['🍎 Elma', '🍌 Muz', '🍓 Çilek'], dogru: 2 },
    { bilgiId: 'u2', soru: 'Gece ve gündüz nasıl oluşur?', secenekler: ['🌍 Dünya dönünce', '💨 Rüzgar esince', '☁️ Bulutlar geçince'], dogru: 0 },
    { bilgiId: 'u4', soru: 'Gökkuşağında kaç tane renk vardır?', secenekler: ['3️⃣ 3 renk', '7️⃣ 7 renk', '2️⃣ 2 renk'], dogru: 1 },
    { bilgiId: 'd1', soru: 'Ağaçlar bize nefes almamız için ne verir?', secenekler: ['🌬️ Oksijen', '🧂 Tuz', '🏖️ Kum'], dogru: 0 },
    { bilgiId: 'v1', soru: 'Kalbin yaklaşık ne kadar büyüklüktedir?', secenekler: ['🏠 Bir ev kadar', '✊ Kendi yumruğun kadar', '🚗 Bir araba kadar'], dogru: 1 },
    { bilgiId: 't1', soru: "Türkiye'nin başkenti hangi şehirdir?", secenekler: ['🏛️ Ankara', '🌊 İzmir', '☀️ Antalya'], dogru: 0 },
    { bilgiId: 't3', soru: "Türkiye'nin en yüksek dağı hangisidir?", secenekler: ['⛷️ Uludağ', '🏔️ Ağrı Dağı', '🌋 Erciyes'], dogru: 1 },

    { bilgiId: 'h9', soru: 'Yunuslar su altında nefes alabilmek için nasıl uyur?', secenekler: ['👁️ Tek gözü açık', '🌳 Ağaç dalında', '🏖️ Kumsalda'], dogru: 0 },
    { bilgiId: 'h11', soru: 'Su samurları uyurken ayrılmamak için ne yapar?', secenekler: ['🎵 Şarkı söyler', '🤝 El ele tutuşur', '🕊️ Uçar'], dogru: 1 },
    { bilgiId: 'h13', soru: 'Geriye doğru uçabilen özel kuş hangisidir?', secenekler: ['🐧 Penguen', '🐔 Tavuk', '🐦 Sinek kuşu'], dogru: 2 },
    { bilgiId: 'h14', soru: 'Kutup ayılarının beyaz tüylerinin altındaki derisi ne renktir?', secenekler: ['⬛ Siyah', '🟦 Mavi', '🟩 Yeşil'], dogru: 0 },
    { bilgiId: 'h17', soru: 'Hangi hayvan ileriye çok iyi zıplar ama geri yürüyemez?', secenekler: ['🐱 Kedi', '🦘 Kanguru', '🐶 Köpek'], dogru: 1 },
    { bilgiId: 'h19', soru: 'Kediler dar bir yerden geçip geçemeyeceğini neyle ölçer?', secenekler: ['🐈 Kuyruğuyla', '😺 Bıyıklarıyla', '👂 Kulaklarıyla'], dogru: 1 },
    { bilgiId: 'm7', soru: 'Kırılınca şekli tıpkı bir beyne benzeyen sağlıklı yiyecek hangisidir?', secenekler: ['🧠 Ceviz', '🍉 Karpuz', '🥔 Patates'], dogru: 0 },
    { bilgiId: 'm8', soru: 'Kapağı kapalı saklandığında binlerce yıl bozulmayan doğal besin hangisidir?', secenekler: ['🥛 Süt', '🍯 Bal', '🍞 Ekmek'], dogru: 1 },
    { bilgiId: 'm9', soru: 'Kemiklerimizin ve dişlerimizin güçlenmesi için hangisinde bol kalsiyum vardır?', secenekler: ['🥛 Süt ve yoğurt', '🍬 Şeker', '🧂 Tuz'], dogru: 0 },
    { bilgiId: 'm12', soru: 'İçinde çekirdekleri olduğu için bilim dünyasında meyve sayılan hangisidir?', secenekler: ['🥕 Havuç', '🍅 Domates', '🥔 Patates'], dogru: 1 },
    { bilgiId: 'u6', soru: 'Çevresinde buzdan parlak halkaları olan gezegen hangisidir?', secenekler: ['🪐 Satürn', '🔴 Mars', '🪨 Merkür'], dogru: 0 },
    { bilgiId: 'u7', soru: 'Uzayda neden hiç ses duyulmaz?', secenekler: ['🚀 Çok uzak', '🌌 Hava olmadığı için', '🌑 Karanlık'], dogru: 1 },
    { bilgiId: 'u10', soru: 'Ay’daki astronot ayak izleri neden milyonlarca yıl silinmez?', secenekler: ['🌕 Rüzgar olmadığı için', '🧊 Buz tuttuğu için', '🪨 Taş olduğu için'], dogru: 0 },
    { bilgiId: 'u12', soru: 'Güneş Sistemimizin en büyük gezegeni hangisidir?', secenekler: ['🟡 Venüs', '🔴 Mars', '🟠 Jüpiter'], dogru: 2 },
    { bilgiId: 'u13', soru: 'Bir top gibi yan yatmış hâlde dönen gezegen hangisidir?', secenekler: ['🌍 Dünya', '🩵 Uranüs', '🪨 Merkür'], dogru: 1 },
    { bilgiId: 'd5', soru: 'Bir ağacın kaç yaşında olduğunu gövdesindeki neden anlayabiliriz?', secenekler: ['🪵 Halkalarından', '🎨 Renginden', '👃 Kokusundan'], dogru: 0 },
    { bilgiId: 'd6', soru: 'Gün boyunca başını çevirip Güneş’i takip eden çiçek hangisidir?', secenekler: ['🌵 Kaktüs', '🌻 Ayçiçeği', '🍄 Mantar'], dogru: 1 },
    { bilgiId: 'd11', soru: 'Buz neden suyun üstünde yüzer?', secenekler: ['🧊 Sudan hafif olduğu için', '💨 Rüzgar ittiği için', '🧂 Tuzlu olduğu için'], dogru: 0 },
    { bilgiId: 'd12', soru: 'Pusulanın renkli iğnesi her zaman hangi yönü gösterir?', secenekler: ['🧭 Kuzey', '🌅 Doğu', '🌇 Batı'], dogru: 0 },
    { bilgiId: 'v6', soru: 'Vücudumuzdaki en sert madde hangisidir?', secenekler: ['💇 Saç teli', '💅 Tırnak', '🦷 Diş minesi'], dogru: 2 },
    { bilgiId: 'v8', soru: 'Sol akciğerimiz neden sağ akciğerimizden biraz küçüktür?', secenekler: ['❤️ Kalbimize yer açmak için', '😴 Daha az çalıştığı için', '🌙 Uykuda küçüldüğü için'], dogru: 0 },
    { bilgiId: 'v10', soru: 'Boyumuzun sağlıklı uzaması için vücudumuz en çok ne zaman büyüme hormonu salgılar?', secenekler: ['😴 Gece uyurken', '📺 Ekran izlerken', '🏃 Koşarken'], dogru: 0 },
    { bilgiId: 't5', soru: 'Bembeyaz pamuk gibi basamaklarıyla ünlü doğa harikamız hangisidir?', secenekler: ['🤍 Pamukkale', '⛷️ Uludağ', '🗼 Kız Kulesi'], dogru: 0 },
    { bilgiId: 't6', soru: 'Peribacaları ve rengârenk sıcak hava balonlarıyla ünlü yerimiz neresidir?', secenekler: ['🎈 Kapadokya', '🌊 Van Gölü', '🏔️ Ağrı Dağı'], dogru: 0 },
    { bilgiId: 't10', soru: 'Dünyada çocuklara armağan edilen ilk bayram hangisidir?', secenekler: ['🇹🇷 23 Nisan', '🎉 1 Ocak', '🌸 5 Mayıs'], dogru: 0 },
    { bilgiId: 't12', soru: 'Penguenlerin yaşadığı en soğuk buzlar kıtası hangisidir?', secenekler: ['🦁 Afrika', '🐧 Antarktika', '🏰 Avrupa'], dogru: 1 },
    { bilgiId: 'dn2', soru: 'Dinozorların kayalarda kalan taşlaşmış izlerine ne ad verilir?', secenekler: ['🦴 Fosil', '☁️ Bulut', '🪸 Mercan'], dogru: 0 },
    { bilgiId: 'dn5', soru: 'Günümüzdeki hangi hayvanlar tüylü dinozorların akrabasıdır?', secenekler: ['🐟 Balıklar', '🐦 Kuşlar', '🐸 Kurbağalar'], dogru: 1 }
  ];

  function kokYoluBul() {
    try {
      const scripts = document.querySelectorAll('script[src]');
      for (let i = 0; i < scripts.length; i++) {
        const src = scripts[i].getAttribute('src') || '';
        const idx = src.indexOf('ortak/bilgi.js');
        if (idx !== -1) return src.slice(0, idx);
      }
    } catch (_) {}
    return './';
  }

  function bilgiSeslendir(id, metin) {
    if (!global.CocukSes) return;
    global.CocukSes.halpKonus(`bilgi_${id}`, metin);
  }

  function gunlukSeslendir(bilgi, tarih) {
    if (!global.CocukSes || !bilgi) return;
    if (bilgi.ses && typeof global.CocukSes.urlCal === 'function') {
      const url = `${kokYoluBul()}${bilgi.ses}?v=${encodeURIComponent(tarih || '1')}`;
      global.CocukSes.urlCal(url, bilgi.metin);
    } else if (typeof global.CocukSes.metinOku === 'function') {
      global.CocukSes.metinOku(bilgi.metin);
    }
  }

  function soruSeslendir(bilgiId, soruMetin) {
    if (!global.CocukSes) return;
    global.CocukSes.halpKonus(`soru_${bilgiId}`, soruMetin);
  }

  /* Script yolundan veri/gunluk-bilgiler.json göreli yolunu bul */
  function gunlukJsonYolu() {
    return `${kokYoluBul()}veri/gunluk-bilgiler.json`;
  }

  let gunlukVeri = null;
  let gunlukYuklendi = false;
  let gunlukIndeks = 0;

  async function gunlukBilgileriYukle() {
    if (gunlukYuklendi) return gunlukVeri;
    try {
      const resp = await fetch(gunlukJsonYolu(), { cache: 'no-cache' });
      if (resp.ok) {
        const data = await resp.json();
        if (data && Array.isArray(data.bilgiler) && data.bilgiler.length > 0) {
          gunlukVeri = data;
        }
      }
    } catch (_) {}
    gunlukYuklendi = true;
    return gunlukVeri;
  }

  function okuDurum() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ogrenilen: [], cozulenSorular: [] };
      const p = JSON.parse(raw);
      return {
        ogrenilen: Array.isArray(p.ogrenilen) ? p.ogrenilen : [],
        cozulenSorular: Array.isArray(p.cozulenSorular) ? p.cozulenSorular : []
      };
    } catch (_) {
      return { ogrenilen: [], cozulenSorular: [] };
    }
  }

  function yazDurum(d) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  function bilgiIsaretle(id) {
    const d = okuDurum();
    if (!d.ogrenilen.includes(id)) {
      d.ogrenilen.push(id);
      yazDurum(d);
    }
    sayaclariGuncelle();
  }

  function gunlukGorevBilgiArtir() {
    try {
      const d = new Date();
      const tarih = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const ham = localStorage.getItem('cocuk_oyun_gunluk_gorev_v1');
      let g = ham ? JSON.parse(ham) : null;
      if (!g || g.tarih !== tarih) g = { tarih, bolum: 0, yildiz: 0, bilgi: 0, alinan: {} };
      g.bilgi = (Number(g.bilgi) || 0) + 1;
      localStorage.setItem('cocuk_oyun_gunluk_gorev_v1', JSON.stringify(g));
      if (global.CocukGorev && typeof global.CocukGorev.guncelle === 'function') global.CocukGorev.guncelle();
    } catch (_) {}
  }

  function sonrakiBilgiGetir(tercihKategori) {
    const d = okuDurum();
    let tabanHavuz = BILGILER;
    if (tercihKategori && tercihKategori !== 'tumu') {
      const filt = BILGILER.filter((b) => b.kategori === tercihKategori);
      if (filt.length > 0) tabanHavuz = filt;
    }
    const yeniHavuz = tabanHavuz.filter((b) => !d.ogrenilen.includes(b.id));
    const havuz = yeniHavuz.length > 0 ? yeniHavuz : tabanHavuz;

    const secilen = havuz[Math.floor(Math.random() * havuz.length)];
    bilgiIsaretle(secilen.id);
    return secilen;
  }

  function sonrakiSoruGetir() {
    const d = okuDurum();
    const ogrenilmisCozulmemis = SORULAR.filter(
      (s) => d.ogrenilen.includes(s.bilgiId) && !d.cozulenSorular.includes(s.bilgiId)
    );
    if (ogrenilmisCozulmemis.length > 0) {
      return ogrenilmisCozulmemis[Math.floor(Math.random() * ogrenilmisCozulmemis.length)];
    }
    const cozulmemis = SORULAR.filter((s) => !d.cozulenSorular.includes(s.bilgiId));
    const havuz = cozulmemis.length > 0 ? cozulmemis : SORULAR;
    return havuz[Math.floor(Math.random() * havuz.length)];
  }

  function sayaclariGuncelle() {
    const d = okuDurum();
    document.querySelectorAll('[data-bilgi-sayac]').forEach((el) => {
      el.textContent = `${d.ogrenilen.length}/${BILGILER.length}+`;
    });
  }

  /* ========================================================================
     Halp ile Öğren Modalı (☀️ Bugünün Bilgisi + 💡 100 Bilgi + ❓ Quiz)
     ======================================================================== */
  let modalEl = null;
  let aktifSekme = 'bilgi'; // 'gunluk' | 'bilgi' | 'soru'
  let aktifKategori = 'tumu';
  let aktifBilgi = null;
  let aktifSoru = null;
  let soruCevaplandi = false;

  function bilgiKilitliMi() {
    return !!(
      global.CocukSes &&
      global.CocukSes.acikMi() &&
      typeof global.CocukSes.konusuyorMu === 'function' &&
      global.CocukSes.konusuyorMu()
    );
  }

  function bilgiKilitGuncelle() {
    if (!modalEl || modalEl.classList.contains('gizli')) return;
    const kilitli = bilgiKilitliMi();
    const durumEl = modalEl.querySelector('#bilgi-dinle-durum');
    if (durumEl) durumEl.classList.toggle('gizli', !kilitli);

    const kilitliSeciciler = [
      '#btn-bilgi-kapat',
      '#tab-bilgi-gunluk',
      '#tab-bilgi-kart',
      '#tab-bilgi-soru',
      '.bilgi-kat-pill',
      '#btn-gunluk-sonraki',
      '#btn-gunluk-dinle',
      '#btn-bilgi-sonraki',
      '#btn-bilgi-dinle',
      '#btn-quiz-sonraki',
      '#btn-quiz-oku',
      '.quiz-secenek-btn'
    ];
    modalEl.querySelectorAll(kilitliSeciciler.join(',')).forEach((btn) => {
      btn.disabled = kilitli;
      btn.classList.toggle('ses-kilitli', kilitli);
    });
  }

  function modalOlustur() {
    if (modalEl) return modalEl;

    modalEl = document.createElement('div');
    modalEl.id = 'bilgi-katman';
    modalEl.className = 'odul-katman gizli';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'bilgi-modal-baslik');

    modalEl.innerHTML = `
      <div class="odul-pencere bilgi-pencere">
        <div class="odul-ust">
          <div>
            <h2 id="bilgi-modal-baslik" class="odul-baslik">Halp ile Öğren!</h2>
            <p id="bilgi-modal-alt" class="odul-alt">100 çevrimdışı bilgi + her gün otomatik yeni bilgiler ve bonus sorular!</p>
          </div>
          <button type="button" id="btn-bilgi-kapat" class="ikon-btn kare" aria-label="Kapat">
            <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path d="M8 8L20 20M20 8L8 20" stroke="#2B3044" stroke-width="3" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <div class="bilgi-sekmeler bilgi-sekmeler-3" role="tablist">
          <button type="button" id="tab-bilgi-gunluk" class="ikon-btn bilgi-tab" role="tab" aria-selected="false">
            <span>☀️ Bugünün Bilgisi</span>
          </button>
          <button type="button" id="tab-bilgi-kart" class="ikon-btn bilgi-tab aktif" role="tab" aria-selected="true">
            <span>💡 100 Bilgi</span>
          </button>
          <button type="button" id="tab-bilgi-soru" class="ikon-btn bilgi-tab" role="tab" aria-selected="false">
            <span>❓ Quiz (+1 ★)</span>
          </button>
        </div>

        <div id="bilgi-kat-filtre" class="bilgi-kat-filtre"></div>
        <div id="bilgi-dinle-durum" class="halp-dinle-durum gizli" aria-live="polite">
          <span class="halp-dinle-ikon" aria-hidden="true">🎧</span>
          <span>Halp anlatıyor... Bitince devam edebilirsin!</span>
        </div>
        <div id="bilgi-icerik" class="bilgi-icerik"></div>
      </div>
    `;

    document.body.appendChild(modalEl);

    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl && !bilgiKilitliMi()) CocukBilgi.kapat();
    });
    modalEl.querySelector('#btn-bilgi-kapat').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      CocukBilgi.kapat();
    });
    modalEl.querySelector('#tab-bilgi-gunluk').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      aktifSekme = 'gunluk';
      sekmeGuncelle();
      gunlukBilgiCiz();
    });
    modalEl.querySelector('#tab-bilgi-kart').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      aktifSekme = 'bilgi';
      sekmeGuncelle();
      bilgiKartiniCiz(true);
    });
    modalEl.querySelector('#tab-bilgi-soru').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      aktifSekme = 'soru';
      sekmeGuncelle();
      soruyuCiz(true);
    });

    if (global.CocukSes && typeof global.CocukSes.konusmaDinle === 'function') {
      global.CocukSes.konusmaDinle(bilgiKilitGuncelle);
    }

    return modalEl;
  }

  function sekmeGuncelle() {
    if (!modalEl) return;
    const tG = modalEl.querySelector('#tab-bilgi-gunluk');
    const t1 = modalEl.querySelector('#tab-bilgi-kart');
    const t2 = modalEl.querySelector('#tab-bilgi-soru');
    const katBar = modalEl.querySelector('#bilgi-kat-filtre');

    tG.classList.toggle('aktif', aktifSekme === 'gunluk');
    t1.classList.toggle('aktif', aktifSekme === 'bilgi');
    t2.classList.toggle('aktif', aktifSekme === 'soru');
    tG.setAttribute('aria-selected', String(aktifSekme === 'gunluk'));
    t1.setAttribute('aria-selected', String(aktifSekme === 'bilgi'));
    t2.setAttribute('aria-selected', String(aktifSekme === 'soru'));
    katBar.style.display = aktifSekme === 'bilgi' ? 'flex' : 'none';
  }

  function kategoriFiltreCiz() {
    if (!modalEl) return;
    const katBar = modalEl.querySelector('#bilgi-kat-filtre');
    katBar.innerHTML = '';
    KATEGORI_LISTE.forEach((k) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bilgi-kat-pill' + (aktifKategori === k.id ? ' aktif' : '');
      btn.dataset.bilgiKat = k.id;
      btn.textContent = k.ad;
      btn.addEventListener('click', () => {
        aktifKategori = k.id;
        if (global.CocukSes) global.CocukSes.tikla();
        kategoriFiltreCiz();
        bilgiKartiniCiz(true);
      });
      katBar.appendChild(btn);
    });
  }

  async function gunlukBilgiCiz() {
    const el = modalOlustur();
    const icerik = el.querySelector('#bilgi-icerik');
    icerik.innerHTML = `<div class="halp-bilgi-sahne"><div class="halp-bilgi-balon"><p class="halp-bilgi-metin">☀️ Bugünün yeni bilgileri hazırlanıyor...</p></div></div>`;

    const veri = await gunlukBilgileriYukle();
    if (!veri || !veri.bilgiler || veri.bilgiler.length === 0) {
      const yedek = sonrakiBilgiGetir();
      icerik.innerHTML = `
        <div class="halp-bilgi-sahne">
          <div class="halp-bilgi-karakter">${global.CocukHalp ? global.CocukHalp.tamSvg('mutlu') : ''}</div>
          <div class="halp-bilgi-balon">
            <div class="halp-bilgi-ust">
              <span class="halp-kat-ikon">${KATEGORI_IKON[yedek.kategori] || KATEGORI_IKON.doga}</span>
              <strong>${yedek.baslik}</strong>
            </div>
            <p class="halp-bilgi-metin">${yedek.metin}</p>
            <span class="bilgi-kaynak-rozet">📦 Çevrimdışı Bilgi Kütüphanesi</span>
          </div>
        </div>
      `;
      return;
    }

    const liste = veri.bilgiler;
    const bilgi = liste[gunlukIndeks % liste.length];
    bilgiIsaretle(bilgi.id);
    const guncelD = okuDurum();
    el.querySelector('#bilgi-modal-alt').textContent = `☀️ ${veri.tarih} • Bugünün ${(gunlukIndeks % liste.length) + 1}/${liste.length} özel bilgisi • Toplam öğrenilen: ${guncelD.ogrenilen.length}`;

    const halpSvg = global.CocukHalp ? global.CocukHalp.tamSvg('sevinc') : '';
    const katIkon = KATEGORI_IKON[bilgi.kategori] || KATEGORI_IKON.doga;

    icerik.innerHTML = `
      <div class="halp-bilgi-sahne gunluk-sahne">
        <div class="halp-bilgi-karakter">${halpSvg}</div>
        <div class="halp-bilgi-balon">
          <div class="bilgi-gunluk-etiket">☀️ BUGÜNÜN OTOMATİK BİLGİSİ • ${veri.tarih}</div>
          <div class="halp-bilgi-ust">
            <span class="halp-kat-ikon">${katIkon}</span>
            <strong>${bilgi.baslik}</strong>
          </div>
          <p class="halp-bilgi-metin">${bilgi.metin}</p>
          <span class="bilgi-kaynak-rozet">📚 ${bilgi.kaynak || veri.kaynak}</span>
        </div>
      </div>
      <div class="halp-bilgi-butonlar">
        <button type="button" id="btn-gunluk-dinle" class="ikon-btn renkli-turkuaz">
          <span>🔊 Halp'i Dinle</span>
        </button>
        <button type="button" id="btn-gunluk-sonraki" class="ikon-btn renkli-turuncu">
          <span>Bugünün Diğer Bilgisi (${(gunlukIndeks % liste.length) + 1}/${liste.length}) ☀️</span>
        </button>
      </div>
    `;

    gunlukSeslendir(bilgi, veri.tarih);
    bilgiKilitGuncelle();

    icerik.querySelector('#btn-gunluk-dinle').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      gunlukSeslendir(bilgi, veri.tarih);
      bilgiKilitGuncelle();
    });
    icerik.querySelector('#btn-gunluk-sonraki').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      gunlukIndeks = (gunlukIndeks + 1) % liste.length;
      gunlukBilgiCiz();
    });
  }

  function bilgiKartiniCiz(yeniAl) {
    const el = modalOlustur();
    kategoriFiltreCiz();
    if (yeniAl || !aktifBilgi) {
      aktifBilgi = sonrakiBilgiGetir(aktifKategori);
    }
    const guncelD = okuDurum();
    const sabitOgrenilen = BILGILER.filter((b) => guncelD.ogrenilen.includes(b.id)).length;
    el.querySelector('#bilgi-modal-alt').textContent = `${sabitOgrenilen}/${BILGILER.length} sabit bilgi öğrenildi • Toplam: ${guncelD.ogrenilen.length} bilgi!`;

    const halpSvg = global.CocukHalp ? global.CocukHalp.tamSvg('mutlu') : '';
    const katIkon = KATEGORI_IKON[aktifBilgi.kategori] || KATEGORI_IKON.doga;

    const icerik = el.querySelector('#bilgi-icerik');
    icerik.innerHTML = `
      <div class="halp-bilgi-sahne">
        <div class="halp-bilgi-karakter">${halpSvg}</div>
        <div class="halp-bilgi-balon">
          <div class="halp-bilgi-ust">
            <span class="halp-kat-ikon">${katIkon}</span>
            <strong>${aktifBilgi.baslik}</strong>
          </div>
          <p class="halp-bilgi-metin">${aktifBilgi.metin}</p>
        </div>
      </div>
      <div class="halp-bilgi-butonlar">
        <button type="button" id="btn-bilgi-dinle" class="ikon-btn renkli-turkuaz">
          <span>🔊 Halp'i Dinle</span>
        </button>
        <button type="button" id="btn-bilgi-sonraki" class="ikon-btn renkli-turuncu">
          <span>Başka Bilgi 💡</span>
        </button>
      </div>
    `;

    bilgiSeslendir(aktifBilgi.id, aktifBilgi.metin);
    bilgiKilitGuncelle();

    icerik.querySelector('#btn-bilgi-dinle').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      bilgiSeslendir(aktifBilgi.id, aktifBilgi.metin);
      bilgiKilitGuncelle();
    });
    icerik.querySelector('#btn-bilgi-sonraki').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      bilgiKartiniCiz(true);
    });
  }

  function soruyuCiz(yeniSoru) {
    const el = modalOlustur();
    const ad = global.CocukOyuncu ? global.CocukOyuncu.hitap() : 'Şampiyon';
    if (yeniSoru || !aktifSoru) {
      aktifSoru = sonrakiSoruGetir();
      soruCevaplandi = false;
    }

    const dOnce = okuDurum();
    el.querySelector('#bilgi-modal-alt').textContent = `❓ ${dOnce.cozulenSorular.length}/${SORULAR.length} mini bilgi sorusu çözüldü!`;

    const halpSvg = global.CocukHalp ? global.CocukHalp.tamSvg('merakli') : '';
    const icerik = el.querySelector('#bilgi-icerik');

    let secenekHtml = '';
    aktifSoru.secenekler.forEach((sec, idx) => {
      secenekHtml += `<button type="button" class="ikon-btn quiz-secenek-btn" data-idx="${idx}">${sec}</button>`;
    });

    icerik.innerHTML = `
      <div class="halp-bilgi-sahne">
        <div class="halp-bilgi-karakter" id="quiz-halp">${halpSvg}</div>
        <div class="halp-bilgi-balon">
          <strong class="quiz-etiket">Halp Soruyor!</strong>
          <p class="halp-bilgi-metin">${aktifSoru.soru}</p>
          <p id="quiz-sonuc" class="quiz-sonuc gizli"></p>
        </div>
      </div>
      <div class="quiz-secenekler">${secenekHtml}</div>
      <div class="halp-bilgi-butonlar">
        <button type="button" id="btn-quiz-oku" class="ikon-btn renkli-turkuaz">
          <span>🔊 Soruyu Dinle</span>
        </button>
        <button type="button" id="btn-quiz-sonraki" class="ikon-btn renkli-turuncu">
          <span>Yeni Soru ❓</span>
        </button>
      </div>
    `;

    soruSeslendir(aktifSoru.bilgiId, aktifSoru.soru);
    bilgiKilitGuncelle();

    icerik.querySelector('#btn-quiz-oku').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      soruSeslendir(aktifSoru.bilgiId, aktifSoru.soru);
      bilgiKilitGuncelle();
    });

    icerik.querySelector('#btn-quiz-sonraki').addEventListener('click', () => {
      if (bilgiKilitliMi()) return;
      if (global.CocukSes) global.CocukSes.tikla();
      soruyuCiz(true);
    });

    icerik.querySelectorAll('.quiz-secenek-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (soruCevaplandi || bilgiKilitliMi()) return;
        const idx = Number(btn.dataset.idx);
        const sonucEl = icerik.querySelector('#quiz-sonuc');

        if (idx === aktifSoru.dogru) {
          soruCevaplandi = true;
          btn.classList.add('quiz-dogru');
          const halpEl = icerik.querySelector('#quiz-halp');
          if (halpEl && global.CocukHalp) halpEl.innerHTML = global.CocukHalp.tamSvg('sevinc');

          const d = okuDurum();
          const ilkKez = !d.cozulenSorular.includes(aktifSoru.bilgiId);
          if (ilkKez) {
            d.cozulenSorular.push(aktifSoru.bilgiId);
            if (!d.ogrenilen.includes(aktifSoru.bilgiId)) d.ogrenilen.push(aktifSoru.bilgiId);
            yazDurum(d);
            sayaclariGuncelle();
            if (global.CocukYildiz) global.CocukYildiz.ekle(1, 'bilgi');
          }

          const cevap = aktifSoru.secenekler[aktifSoru.dogru];
          const kutlama = ilkKez
            ? `Bravo ${ad}! Doğru cevap ${cevap}! +1 Bonus Yıldız kazandın!`
            : `Harikasın ${ad}! Doğru cevap ${cevap}!`;

          sonucEl.textContent = kutlama;
          sonucEl.className = 'quiz-sonuc dogru';
          if (global.CocukSes) {
            global.CocukSes.kazandin();
            setTimeout(() => global.CocukSes.halpKonus('quiz_dogru'), 380);
          }
          if (global.CocukKonfeti) global.CocukKonfeti.patlat(70);
        } else {
          btn.classList.add('quiz-tekrar');
          const tesvik = `Neredeyse ${ad}! Hadi bir daha düşünelim!`;
          sonucEl.textContent = tesvik;
          sonucEl.className = 'quiz-sonuc tekrar';
          if (global.CocukSes) {
            global.CocukSes.nazikUyari();
            global.CocukSes.halpKonus('quiz_tekrar');
          }
        }
      });
    });
  }

  const CocukBilgi = {
    BILGILER,
    SORULAR,
    KATEGORI_IKON,
    gunlukBilgileriYukle,

    yeniBilgi(tercihKategori) {
      gunlukGorevBilgiArtir();
      return sonrakiBilgiGetir(tercihKategori);
    },

    ac(sekme) {
      const el = modalOlustur();
      aktifSekme = sekme === 'soru' ? 'soru' : (sekme === 'gunluk' ? 'gunluk' : 'bilgi');
      sekmeGuncelle();
      el.classList.remove('gizli');
      if (aktifSekme === 'soru') {
        soruyuCiz(true);
      } else if (aktifSekme === 'gunluk') {
        gunlukBilgiCiz();
        gunlukGorevBilgiArtir();
      } else {
        bilgiKartiniCiz(true);
        gunlukGorevBilgiArtir();
      }
    },

    kapat() {
      if (modalEl) modalEl.classList.add('gizli');
      if (global.CocukSes) global.CocukSes.sustur();
    },

    bagla() {
      document.querySelectorAll('[data-bilgi-btn]').forEach((btn) => {
        if (btn.dataset.bilgiBagli) return;
        btn.dataset.bilgiBagli = '1';
        btn.addEventListener('click', () => {
          if (global.CocukSes) global.CocukSes.tikla();
          const hedef = btn.dataset.bilgiBtn;
          CocukBilgi.ac(hedef === 'soru' ? 'soru' : (hedef === 'gunluk' ? 'gunluk' : 'bilgi'));
        });
      });
      sayaclariGuncelle();
    }
  };

  global.CocukBilgi = CocukBilgi;
})(window);
