#!/usr/bin/env python3
"""
Halp — Günlük Otomatik Bilgi Çekici (scripts/gunluk_bilgi_cek.py)
Her gün çocuklar için güvenli 100+ konuluk beyaz listeden 3 farklı konuyu
Türkçe Vikipedi REST API'sinden çeker, sadeleştirir ve veri/gunluk-bilgiler.json
dosyasına kaydeder. Çocuğun cihazı dış siteye hiç bağlanmaz (tamamen aynı kaynak).
"""

import datetime
import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = os.path.join(ROOT, "veri", "gunluk-bilgiler.json")

USER_AGENT = (
    "HalpCocukOyun/1.0 "
    "(https://github.com/qorkemkocaman-spec/cocuk-oyun; cocuklar icin egitici PWA)"
)

# 4–8 yaş çocuklara %100 uygun, sade ve merak uyandıran kesin Türkçe Vikipedi başlıkları
# Format: (vikipedi_basligi, kategori, gosterim_basligi)
GUVENLI_KONULAR = [
    # Hayvanlar
    ("Kutup_ayısı", "hayvanlar", "Kutup Ayısı"),
    ("Dev_panda", "hayvanlar", "Dev Panda"),
    ("Mavi_balina", "hayvanlar", "Mavi Balina"),
    ("Flamingo", "hayvanlar", "Flamingo"),
    ("Bukalemun", "hayvanlar", "Bukalemun"),
    ("Denizatı", "hayvanlar", "Deniz Atı"),
    ("Kanguru", "hayvanlar", "Kanguru"),
    ("Koala", "hayvanlar", "Koala"),
    ("Çita", "hayvanlar", "Hızlı Çita"),
    ("Yunusgiller", "hayvanlar", "Sevimli Yunuslar"),
    ("Kral_kelebeği", "hayvanlar", "Kral Kelebeği"),
    ("Kunduz", "hayvanlar", "Çalışkan Kunduz"),
    ("Tembel_hayvan", "hayvanlar", "Tembel Hayvan"),
    ("Tavus_kuşu", "hayvanlar", "Tavus Kuşu"),
    ("Sinek_kuşu", "hayvanlar", "Sinek Kuşu"),
    ("Kirpi", "hayvanlar", "Minik Kirpi"),
    ("Sincap", "hayvanlar", "Sevimli Sincap"),
    ("Su_samuru", "hayvanlar", "Su Samuru"),
    ("Albatros", "hayvanlar", "Dev Albatros"),
    ("Denizyıldızı", "hayvanlar", "Denizyıldızı"),
    ("Denizanası", "hayvanlar", "Denizanası"),
    ("Karınca", "hayvanlar", "Çalışkan Karınca"),
    ("Uğur_böceği", "hayvanlar", "Uğur Böceği"),
    ("Ateş_böceği", "hayvanlar", "Ateş Böceği"),
    ("Kızıl_panda", "hayvanlar", "Kızıl Panda"),
    ("Mirket", "hayvanlar", "Mirket"),
    ("Gergedan", "hayvanlar", "Gergedan"),
    ("Su_aygırı", "hayvanlar", "Su Aygırı"),
    ("Deve_kuşu", "hayvanlar", "Deve Kuşu"),
    ("Pelikan", "hayvanlar", "Pelikan"),

    # Uzay
    ("Satürn", "uzay", "Halkalı Satürn"),
    ("Jüpiter", "uzay", "Dev Jüpiter"),
    ("Venüs", "uzay", "Parlak Venüs"),
    ("Merkür", "uzay", "Küçük Merkür"),
    ("Neptün", "uzay", "Mavi Neptün"),
    ("Uranüs", "uzay", "Yatık Uranüs"),
    ("Samanyolu", "uzay", "Samanyolu Galaksisi"),
    ("Kuyruklu_yıldız", "uzay", "Kuyruklu Yıldız"),
    ("Uluslararası_Uzay_İstasyonu", "uzay", "Uzay İstasyonu"),
    ("Hubble_Uzay_Teleskobu", "uzay", "Hubble Teleskobu"),
    ("Kutup_ışıkları", "uzay", "Kutup Işıkları"),
    ("Güneş_tutulması", "uzay", "Güneş Tutulması"),
    ("Ay_tutulması", "uzay", "Ay Tutulması"),
    ("Göktaşı", "uzay", "Göktaşı"),
    ("Astronot", "uzay", "Astronotlar"),

    # Doğa ve Bilim
    ("Gökkuşağı", "doga", "Gökkuşağı"),
    ("Mercan_resifi", "doga", "Mercan Resifi"),
    ("Amazon_Yağmur_Ormanları", "doga", "Amazon Ormanı"),
    ("Bambu", "doga", "Hızlı Büyüyen Bambu"),
    ("Ayçiçeği", "doga", "Ayçiçeği"),
    ("Nilüfer", "doga", "Nilüfer Çiçeği"),
    ("Kaktüs", "doga", "Çöl Kaktüsü"),
    ("Yanardağ", "doga", "Yanardağlar"),
    ("Şelale", "doga", "Şelaleler"),
    ("Buzul", "doga", "Dev Buzullar"),
    ("Mıknatıs", "doga", "Mıknatıs"),
    ("Pusula", "doga", "Pusula"),
    ("Teleskop", "doga", "Teleskop"),
    ("Mikroskop", "doga", "Mikroskop"),
    ("Güneş_enerjisi", "doga", "Güneş Enerjisi"),
    ("Rüzgâr_türbini", "doga", "Rüzgâr Türbini"),
    ("Geri_dönüşüm", "doga", "Geri Dönüşüm"),
    ("Fotosentez", "doga", "Fotosentez"),

    # Türkiye ve Dünya
    ("Pamukkale", "turkiye", "Pamukkale"),
    ("Kapadokya", "turkiye", "Kapadokya"),
    ("Nemrut_Dağı_(Adıyaman)", "turkiye", "Nemrut Dağı"),
    ("Salda_Gölü", "turkiye", "Salda Gölü"),
    ("Tuz_Gölü", "turkiye", "Tuz Gölü"),
    ("Uzungöl", "turkiye", "Uzungöl"),
    ("Kız_Kulesi", "turkiye", "Kız Kulesi"),
    ("Galata_Kulesi", "turkiye", "Galata Kulesi"),
    ("Sümela_Manastırı", "turkiye", "Sümela Manastırı"),
    ("Göbeklitepe", "turkiye", "Göbeklitepe"),
    ("Anıtkabir", "turkiye", "Anıtkabir"),
    ("Everest_Dağı", "turkiye", "Everest Dağı"),
    ("Sahra_Çölü", "turkiye", "Sahra Çölü"),
    ("Antarktika", "turkiye", "Antarktika"),
    ("Büyük_Set_Resifi", "turkiye", "Büyük Set Resifi"),

    # Dinozorlar ve Tarih
    ("Tyrannosaurus", "dinozor", "Tyrannosaurus (T-Rex)"),
    ("Triceratops", "dinozor", "Triceratops"),
    ("Stegosaurus", "dinozor", "Stegosaurus"),
    ("Brachiosaurus", "dinozor", "Brachiosaurus"),
    ("Velociraptor", "dinozor", "Velociraptor"),
    ("Fosil", "dinozor", "Fosiller"),
    ("Mamut", "dinozor", "Tüylü Mamut"),
    ("Pterozor", "dinozor", "Uçan Pterozor"),

    # Meyveler & Sağlıklı Besinler
    ("Nar", "meyveler", "Nar Meyvesi"),
    ("Avokado", "meyveler", "Avokado"),
    ("Ananas", "meyveler", "Ananas"),
    ("Kivi", "meyveler", "Kivi"),
    ("Böğürtlen", "meyveler", "Böğürtlen"),
    ("İncir", "meyveler", "İncir"),
    ("Kiraz", "meyveler", "Kiraz"),
    ("Ceviz", "meyveler", "Ceviz"),
    ("Bal", "meyveler", "Doğal Bal"),
    ("Zeytin", "meyveler", "Zeytin Ağacı"),
]


def temizle_metin(ham: str) -> str:
    """Parantez içi teknik/Latince ifadeleri temizleyip 1–2 akıcı cümleye indirger."""
    if not ham:
        return ""
    # Parantez içi teknik notları kaldır (ör. "(Latince: ...)")
    metin = re.sub(r"\s*\([^)]{0,120}\)", "", ham)
    metin = re.sub(r"\s+", " ", metin).strip()
    metin = metin.replace(" ,", ",").replace(" .", ".")

    # İlk 1–2 cümleyi al, ~220 karakter sınırında tut
    cumleler = re.split(r"(?<=[.!?])\s+", metin)
    secilen = ""
    for c in cumleler:
        c = c.strip()
        if not c:
            continue
        if not secilen:
            secilen = c
        elif len(secilen) + 1 + len(c) <= 230:
            secilen = f"{secilen} {c}"
        else:
            break

    if len(secilen) > 250:
        kes = secilen[:245].rsplit(" ", 1)[0].rstrip(",;:")
        secilen = kes + "."
    return secilen


def vikipedi_ozet_cek(baslik: str) -> dict | None:
    url = (
        "https://tr.wikipedia.org/api/rest_v1/page/summary/"
        + urllib.parse.quote(baslik, safe="")
    )
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
    except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
        print(f"[uyari] {baslik} cekilemedi: {exc}")
        return None

    if data.get("type") != "standard":
        print(f"[atla] {baslik} standart madde degil: {data.get('type')}")
        return None

    ozet = temizle_metin(data.get("extract", ""))
    if len(ozet) < 40:
        print(f"[atla] {baslik} ozeti cok kisa.")
        return None

    return {
        "baslik": data.get("title") or baslik.replace("_", " "),
        "metin": ozet,
    }


def main():
    bugun = datetime.datetime.now(datetime.timezone.utc).date()
    gun_sayisi = (bugun - datetime.date(2025, 1, 1)).days
    toplam = len(GUVENLI_KONULAR)

    # Her gün farklı 3 kategori/konu seç (deterministik döngü)
    baslangic = (gun_sayisi * 3) % toplam
    adaylar = [
        GUVENLI_KONULAR[(baslangic + i * 19) % toplam]
        for i in range(min(18, toplam))
    ]

    secilenler = []
    kullanilan_kat = set()
    for wiki_baslik, kat, gorunen_ad in adaylar:
        if len(secilenler) >= 3:
            break
        if kat in kullanilan_kat:
            continue
        ozet = vikipedi_ozet_cek(wiki_baslik)
        time.sleep(0.6)
        if not ozet:
            continue
        sira = len(secilenler) + 1
        secilenler.append(
            {
                "id": f"gunluk_{bugun.isoformat()}_{sira}",
                "kategori": kat,
                "baslik": gorunen_ad,
                "metin": ozet["metin"],
                "gunluk": True,
                "ses": f"veri/gunluk_{sira}.mp3",
                "kaynak": "Türkçe Vikipedi (Günlük Seçki)",
            }
        )
        kullanilan_kat.add(kat)

    if not secilenler:
        print("[bilgi] Yeni veri cekilemedi; mevcut dosya korunuyor.")
        return

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    cikti = {
        "tarih": bugun.isoformat(),
        "kaynak": "Türkçe Vikipedi • Çocuklara Uygun Günlük Seçki",
        "bilgiler": secilenler,
    }
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(cikti, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print(f"[ok] {len(secilenler)} gunluk bilgi yazildi -> {OUT_PATH}")
    for b in secilenler:
        print(f"  - [{b['kategori']}] {b['baslik']}: {b['metin']}")


if __name__ == "__main__":
    main()
