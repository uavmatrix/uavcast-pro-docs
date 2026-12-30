# Vaizdas

> Nustatykite dronų vaizdą MavCraft GCS: raskite kamerą arba įveskite RTSP, UDP ar MJPEG adresą, uždėkite HUD ant vaizdo, pasirinkite dekoderį ir įrašykite į diską.

Skirtukas **Vaizdas** dešiniajame krašte nustato, iš kur ateina vaizdas, kaip jis rodomas ir įrašomas. Norėdami siųsti vaizdą toliau žiūrovams, žr. [Eiti tiesiogiai](https://docs.uavmatrix.com/lt/mavcraft/settings/go-live/) ir [HUD išvestis](https://docs.uavmatrix.com/lt/mavcraft/settings/hud-output/).

## Šaltinis

![Skyrius Šaltinis: adreso laukas su udp://0.0.0.0:5600, mygtukai Rodyti ir Stabdyti bei Būsena: Vaizdas išjungtas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-source.webp)

Įveskite arba įklijuokite srauto adresą ir spustelėkite **Rodyti**. **Būsena** parodo, kas vyksta.

Jei nežinote adreso, kitame skyriuje naudokite **Rasti vaizdo šaltinius**.

```text
udp://0.0.0.0:5600                        H.264 arba H.265 per RTP, siunčiama į 5600 prievadą šiame kompiuteryje
udp://239.255.0.1:5600                    tas pats, iš multicast grupės
rtsp://192.168.1.20:8554/main             RTSP kamera arba serveris
rtsp://user:password@192.168.1.20/stream  RTSP kamera su prisijungimu
http://192.168.1.20:8080/video            MJPEG žiniatinklio puslapyje
```

Droną su UAVcast-Pro, prijungtą per [tiesioginį ryšį](https://docs.uavmatrix.com/lt/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g), adreso nereikia. Jo vaizdas prasideda savaime.

## Šaltiniai

![Skyrius Šaltiniai: vaizdo šaltinių dar nerasta, mygtukas Rasti vaizdo šaltinius, mygtukas USB fiksavimo įrenginiai ir įjungta Pradėti vaizdą automatiškai](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-sources.webp)

- **Rasti vaizdo šaltinius** ieško srautų tinkle ir juos išvardija. Spustelėkite vieną, kad jį rodytumėte, arba pridėkite kaip kitą srautą.
- **USB fiksavimo įrenginiai** išvardija šiame kompiuteryje esančias internetines kameras ir HDMI fiksavimo lazdeles, pavyzdžiui, analoginio ar skaitmeninio akinių imtuvo.
- **Pradėti vaizdą automatiškai** rodo pirmą rastą srautą: UDP prievaduose nuo 5600 iki 5602, per RTSP aparate arba tą, kurį praneša aparato kamera.

## Rodinys

![Skyrius Rodinys: HUD perdanga Pilnas, įjungtas Sekti aktyvų aparatą, Daugiausia srautų vienu metu 6, Pagrindinis vaizdas Žemėlapis, Proporcijos Auto ir vaizdo garso garsumas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-display.webp)

- **HUD perdanga:** prietaisai ant vaizdo. Pasirinkite **Pilnas**, **Minimalus** arba **Išjungta**.
- **Sekti aktyvų aparatą:** kai perjungiate į kitą aparatą, vaizdas persijungia į jo kamerą.
- **Daugiausia srautų vienu metu:** kiek vaizdo langų gali veikti kartu. Sumažinkite, jei kompiuteris lėtas.
- **Pagrindinis vaizdas:** ar žemėlapis, ar vaizdas užpildo langą. Dukart spustelėkite mažąjį, kad juos sukeistumėte.
- **Proporcijos:** palikite **Auto**, nebent vaizdas atrodo ištemptas.
- **Vaizdo garso garsumas:** įjunkite vieno vaizdo garsą to vaizdo garsiakalbio mygtuku.

## Dekodavimas

![Skyrius Dekodavimas: Vaizdo dekoderis Automatinis ir įjungta Mažos delsos režimas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-decoding.webp)

- **Vaizdo dekoderis:** **Automatinis** naudoja vaizdo plokštę, kai gali, o kitu atveju – programinę įrangą. Rinkitės kitą tik tada, kai vaizdas sugedęs arba sustoja.
- **Mažos delsos režimas:** praleidžia pavėluotus kadrus, kad delsa būtų trumpiausia. Išjunkite, jei norite lygesnio vaizdo su šiek tiek didesne delsa, pavyzdžiui, kai tik žiūrite arba įrašote.

## Vietinė vaizdo saugykla

![Skyrius Vietinė vaizdo saugykla: įrašo failo formatas MP4, išjungtas Automatiškai ištrinti išsaugotus įrašus ir Maks. saugyklos naudojimas 20 GB](https://docs.uavmatrix.com/lt/img/mavcraft/settings/video-storage.webp)

- **Įrašo failo formatas:** MP4 veikia visur ir gali būti atkuriamas kartu su skrydžių žurnalais. MKV išsaugo tai, kas įrašyta, jei programa ar kompiuteris sustoja įrašymo metu. H.265 srautai visada išsaugomi kaip MKV.
- **Automatiškai ištrinti išsaugotus įrašus:** kai ši funkcija įjungta, naujas įrašas ištrina seniausius, kai aplankas tampa didesnis nei **Maks. saugyklos naudojimas**.

Įrašymą pradėkite iš vaizdo dešiniuoju pelės mygtuku atveriamo meniu.

Vaizdas išjungtas, kol jo nepaleisite. [Demonstracija](https://docs.uavmatrix.com/lt/mavcraft/connections/#demo) rodo simuliuotą kamerą.

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/video/
