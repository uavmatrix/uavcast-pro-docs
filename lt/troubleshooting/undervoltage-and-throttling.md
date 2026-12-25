# Per žema įtampa ir CPU sulėtinimas

> UAVcast-Pro rodo Įtampa per žema ar Sulėtinta? Parinkite maitinimo šaltinį Pi, modemui ir kamerai, ištaisykite plonus laidus bei aušinimą ir sustabdykite perkrovimus.

Valdymo skydelio eilutėje **Maitinimo šaltinis** rodomas įspėjimas, modemas nutrūksta, skrydžio valdiklio ryšys nustatomas iš naujo arba Pi paleidžiamas iš naujo skrydžio metu. Dronuose netinkamai parinktas maitinimo šaltinis sukelia daugiau keistų gedimų nei bet kuris programinės įrangos nustatymas.

![Valdymo skydelio būsenos kortelė su eilute Maitinimo šaltinis, skiltyje Sistema, kur rodoma Stabilus](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Valdymo skydelis → būsenos kortelė. Eilutė Maitinimo šaltinis yra skiltyje Sistema; čia ji rodo Stabilus. Įspėjimai pakeičia šį tekstą, kaip nurodyta žemiau.*

| Maitinimo šaltinio eilutė | Reikšmė |
| --- | --- |
| **Stabilus** | Nuo paleidimo nebuvo įtampos nukritimo ar sulėtinimo |
| **Įtampa per žema – naudokite galingesnį maitinimo šaltinį** | Maitinimo įtampa šiuo metu žemesnė, nei reikia Pi |
| **Įtampa nukrito nuo paleidimo** | Įvyko anksčiau, pavyzdžiui, kai prisijungė modemas ar įsisuko varikliai |
| **Sulėtinta (dėl karščio ar maitinimo)** | CPU sulėtina darbą, kad apsaugotų save nuo karščio ar žemos įtampos |

Rodmenys gaunami iš Raspberry Pi firmware, todėl jie prieinami tik Raspberry Pi plokštėse.

## 1 patikra: parinkite maitinimą visam, kas prie jo prijungta

Pi maitina modemą ir USB kamerą per savo USB prievadus. 4G modemas traukia didžiausią srovę, kai prisijungia ir kai signalas silpnas.

1. Naudokite 5 V BEC ar reguliatorių, kurio galia gerokai viršija bendrą Pi, modemo, kameros ir visa kito, kas prijungta prie tos pačios linijos, srovę. Oficialiose Raspberry Pi maitinimo specifikacijose nurodyta, ko reikia kiekvienam modeliui.
2. Niekada nemaitinkite Pi per skrydžio valdiklio TELEM ar USB prievadą.
3. Jei modemas traukia daugiau, nei Pi gali perduoti, maitinkite modemą tiesiai iš reguliatoriaus, per maitinamą USB šakotuvą ar USB kabelį su atskiru maitinimu.

## 2 patikra: kabeliai ir jungtys

Ploni ar ilgi kabeliai apkrovos metu praranda įtampą. Naudokite trumpus, storus maitinimo laidus ir gerą USB kabelį modemui. Kabelis, kuris tinka telefono įkrovikliui, gali vis tiek sukelti įtampos nukritimą esant didžiausiai srovei.

## 3 patikra: karštis

**Temperatūra** skiltyje **Sistemos informacija** rodo CPU temperatūrą. Pi, kuris koduoja vaizdą uždarame drono korpuse saulėje, įkaista. Pridėkite radiatorių ar mažą ventiliatorių ir užtikrinkite korpuse oro srautą. Pi 5 nuolatiniam kodavimui reikia aktyvaus aušinimo.

## 4 patikra: patikrinkite po pataisos

**Įtampa nukrito nuo paleidimo** išlieka iki kito paleidimo. Paleiskite įrenginį iš naujo, ant stendo atlikite įprastą misiją (modemas prijungtas, kamera transliuoja) ir patikrinkite, ar eilutė lieka **Stabilus**.

## Įspėjimai vis dar rodomi

Atsisiuntimo archyve esančiame `diagnostics.txt` yra maitinimo ir USB įvykiai iš branduolio. [Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su maitinimo laidų nuotrauka.

Susiję: [Aparatinės įrangos reikalavimai](https://docs.uavmatrix.com/lt/get-started/hardware-requirements/) · [Valdymo skydelis](https://docs.uavmatrix.com/lt/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/
