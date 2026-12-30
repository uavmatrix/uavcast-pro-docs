# Skrydžių įrašymas ir peržiūra

> Automatiškai įrašykite kameros vaizdą ir telemetriją ant drono, kai armuota, saugokite USB arba SSD diske ir atkurkite vaizdą, žemėlapį bei skrydžio duomenis vienoje laiko juostoje.

Nuo v6.5.1 UAVcast-Pro įrašo tiesiai ant drono: kameros vaizdą ir telemetrijos žurnalą – vienu paspaudimu skrydžio žemėlapyje arba automatiškai kiekvieną kartą armuojant. Įrašymas naudoja jau užkoduotą srautą, todėl nereikia papildomo procesoriaus ir niekada nenutraukiamas tiesioginis vaizdas į antžeminę stotį. Vėliau skrydžio peržiūros grotuvas vienoje laiko juostoje rodo vaizdą, žemėlapio trajektoriją, kabinos vaizdą ir skrydžio duomenis.

## 1. Pasirinkite, kur saugomi įrašai

1. Jei norite įrašyti į USB diską arba SSD, prijunkite jį. Įrašai greitai užpildo atmintį, o USB SSD yra patikimesnis nei SD kortelė.
2. Atidarykite **Kamera → Įrašai** ir skirtuką **Nustatymai**.
3. Skiltyje **Saugojimo vieta** pasirinkite diską arba **Vidinė atmintis**. Spauskite **Ieškoti diskų iš naujo**, jei diskas prijungtas jau atidarius puslapį. **Arba kitas aplankas** leidžia įvesti kelią ir patvirtinti jį mygtuku **Naudoti šį aplanką**.
4. Nustatykite **Palikti laisvos vietos** (numatytasis 2 GB). Įrašymas niekada neužpildo disko daugiau nei tiek.

![Įrašų nustatymų skirtukas su saugojimo vieta, Palikti laisvos vietos, Kai baigiasi vieta, ištrinti seniausius įrašus, Ištrinti įrašus senesnius nei ir Įrašyti automatiškai, kai armuota](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Įrašai → Nustatymai su pasirinkta Vidinė atmintis ir įjungta Įrašyti automatiškai, kai armuota.*

## 2. Kada įrašyti

| Nustatymas | Numatytasis | Ką daro |
| --- | --- | --- |
| **Įrašyti automatiškai, kai armuota** | Įjungta | Pradeda įrašyti, kai aparatas armuojamas, ir sustoja, kai jis disarmuojamas. Jei skrydžio metu nutrūksta ryšys, įrašymas tęsiasi. |
| **Įrašyti kamerą 1** / **Įrašyti kamerą 2** | Įjungta | Kamera 2 įrašo tik tada, kai įjungtas dvigubas srautas. |
| **Kai baigiasi vieta, ištrinti seniausius įrašus** | Įjungta | Veikia kaip vaizdo registratorius: įrašymas niekada nesustoja dėl vietos stokos. Kai išjungta, įrašymas vietoj to sustoja. |
| **Ištrinti įrašus senesnius nei** | 0 dienų | 0 reiškia, kad įrašai saugomi, kol reikia vietos. |
| **Failo ilgis** | 1 min | Įrašai saugomi dalimis nuo 1 iki 30 minučių. Trumpesnės dalys po maitinimo nutrūkimo praranda mažiau. |
| **Įrašyti telemetriją** | **Kai armuota** | **Visada, kol prisijungta** taip pat įrašo žemėje, pradedant naują failą kiekvieną kartą armuojant, disarmuojant ir kas valandą. **Išjungta** įrašo tik vaizdą. |

## 3. Įrašymas rankiniu būdu

Puslapyje **Skrydžio žemėlapis** mygtukai **Įrašymas** pradeda ir sustabdo kiekvieną kamerą (**Įrašyti kamerą 1**, **Stabdyti kameros 1 įrašymą**) ir telemetrijos žurnalą. Naudotojai tik skaitymui gali stebėti, bet negali pradėti įrašų.

## 4. Skrydžio paieška

Atidarykite **Kamera → Įrašai → Biblioteka**. Kiekvienas skrydis išvardytas su savo vaizdu, miniatiūra ir telemetrija. Vykstantis įrašas rodo ženklelį **REC**.

![Įrašų biblioteka su saugyklos juosta ir dviem įrašytais skrydžiais, kiekvienas su KAM 1 ir Telemetrija žymomis bei mygtuku Paleisti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Įrašai → Biblioteka su dviem įrašytais skrydžiais, kiekvienas su kameros vaizdu ir telemetrija.*

Iš bibliotekos galite:

- **Paleisti** skrydį skrydžio peržiūros grotuve,
- **Atsisiųsti** vaizdo klipus MP4 formatu,
- **Ištrinti** įrašą: **Ištrinti tik vaizdą** arba **Ištrinti vaizdą ir telemetriją**.

## 5. Skrydžio peržiūra

Skrydžio peržiūros grotuvas vienoje laiko juostoje rodo vaizdą kartu su žemėlapio trajektorija, kabinos vaizdu ir skrydžio duomenimis (**Aukštis**, **Greitis**, **Akumuliatorius**, **Palydovai**, **Režimas**).

![Skrydžio peržiūros grotuvas: vaizdo sritis, žemėlapis, kabinos vaizdas ir laiko juosta su atkūrimo valdymu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Skrydžio peržiūros grotuvas: vaizdas, žemėlapis ir kabinos vaizdas virš vienos laiko juostos.*

- Laiko juostoje pažymimi armavimo, disarmavimo ir skrydžio režimų pakeitimai, todėl galite pereiti prie svarbaus momento.
- Naudokite **Atgal 10 sekundžių** ir **Pirmyn 10 sekundžių**, o **Atkūrimo greitis** keičiamas nuo 0,5× iki 4×.
- Su dviem kameromis **Keisti vaizdo išdėstymą** perjungia tarp **Vaizdas vaizde** ir **Greta**; **Rodyti šią kamerą didelę** sukeičia jas vietomis.
- Jei įraše nėra telemetrijos, grotuvas praneša *Šiam įrašui telemetrijos žurnalo nėra. Telemetrija įrašoma, kai aparatas armuotas.*

## Verta žinoti

- Įrašai saugomi ant drono. Prieš tai, kai **Kai baigiasi vieta, ištrinti seniausius įrašus** juos pašalina, atsisiųskite tai, ką norite išsaugoti.
- Valdymo skydelio kortelė **Atmintis** ir santrauka **Įrašymo atmintis** rodo laisvą vietą.
- Įrašymas tęsiasi, kai išjungta **Įjungti tiesioginę peržiūrą?**.
- Jei įrašymo paslauga nustoja atsakyti, puslapyje rodoma *Įrašymo paslauga neatsako.* Paleiskite kameros paslaugą iš naujo per **Kamera → Kameros nustatymai** ir, jei tai pasikartoja, [surinkite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/lt/guides/recording-flight-review/
