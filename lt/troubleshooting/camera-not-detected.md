# Kamera nerandama

> UAVcast-Pro rodo Kamerų nėra? Patikrinkite CSI juostinį kabelį, rpicam-hello, kameros palaikymą Ubuntu ir v4l2-ctl USB kameroms.

**Kamera → Kameros nustatymai** rodo **Kamerų nėra** lauke **Pasirinkti kamerą**, reikiamos kameros sąraše nėra arba **Veiksmų žurnaluose** rodoma *Nerasta kamera*.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Nėra Raspberry Pi CSI kameros (juostinis kabelis) | Kabelis, jungtis arba kameros sistema | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/#check-1) |
| CSI kamera Ubuntu sistemoje | Ubuntu pagal numatytuosius nustatymus neturi Raspberry Pi kameros sistemos | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/#check-2) |
| USB kameros nėra | Linux jos nemato arba tai nėra vaizdo įrašymo įrenginys | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/#check-3) |
| Kamera sąraše yra, bet vaizdas niekada neprasideda | Nepalaikoma skiriamoji geba arba kamerą jau naudoja kita programa | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/#check-4) |

## 1 patikra: Raspberry Pi CSI kamera

1. Išjunkite Pi. Iš naujo įstatykite juostinį kabelį abiejuose galuose kontaktais į teisingą pusę ir užfiksuokite jungties sklendes. Pi 5 ir Pi Zero 2 W reikia siauresnio 22 kontaktų kabelio.

2. Įjunkite Pi ir paleiskite:

   ```bash
   rpicam-hello --list-cameras
   ```

   Senesniuose Raspberry Pi OS vaizdiniuose komanda yra `libcamera-hello --list-cameras`.

3. Jei kameros čia nėra, Linux jos nemato. Prieš ką nors keisdami UAVcast-Pro, išbandykite kitą kabelį ar kamerą.

4. Jei kamera įtraukta, iš kameros puslapio paleiskite ją iš naujo (**Perkrauti** arba **Stabdyti**, tada **Pradėti**) ir vėl atidarykite **Pasirinkti kamerą**. Kiekviena CSI kamera rodoma kaip atskiras įrašas, pavyzdžiui, *CSI Camera 0 - imx708 (libcamera)*.

> **Dvi CSI kameros**
>
> Dviem kameroms kameros tvarkyklei reikia daugiau atminties. Nuo v6.2.2 diegimo programa sąrankoms su keliomis kameromis automatiškai padidina CMA atmintį faile `config.txt`. Jei antrąją kamerą pridėjote vėliau, įrenginį paleiskite iš naujo po diegimo.

## 2 patikra: CSI kamera Ubuntu ar Debian

UAVcast-Pro CSI kameroms naudoja `rpicam-vid`. Diegimo programa įdiegia `rpicam-apps` (arba `rpicam-apps-core`) Raspberry Pi OS ir Debian sistemose. Ubuntu Raspberry Pi kameros sistema nėra paketuota, todėl žurnale rodoma: *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Jei reikia CSI kameros, naudokite 64 bitų Raspberry Pi OS, o Ubuntu sistemoje naudokite USB kamerą.

## 3 patikra: USB kamera

1. Kamerą junkite tiesiai į borto kompiuterį, o ne per maitinimo šakotuvą be maitinimo.

2. Paleiskite:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Jei kameros nėra, Linux jos nemato. Patikrinkite `lsusb` ir išbandykite kitą jungtį bei kabelį.

4. Jei kamera įtraukta, kameros puslapyje paspauskite **Perkrauti** ir vėl atidarykite **Pasirinkti kamerą**.

Dauguma UVC interneto kamerų veikia, pavyzdžiui, Logitech C920 ir C615. Kameros, kurios perduoda tik tokį formatą, kurio kodavimo įrenginys negali priimti, ir įrenginiai, kurie nėra vaizdo įrašymo įrenginiai (kai kurios vaizdo fiksavimo kortelės), sąraše nerodomi.

## 4 patikra: Kamera matoma, bet vaizdas neprasideda

- Jei žurnale rodoma *Camera … does not support …x… - streaming at …x… instead*, lauke **Skiriamoji geba** pasirinkite kamerai tinkamą skiriamąją gebą.
- Uždarykite kitas programas, kurios naudoja kamerą. Ją vienu metu gali atidaryti tik viena programa.
- Jei **Įjungti kamerą?** rodo *Nepakankamos teisės*, atnaujinkite iki v6.5.2 ar naujesnės versijos, kurioje tai ištaisyta.

## Kamera vis dar nerandama

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Visi žurnalai**, pridėkite `rpicam-hello --list-cameras` arba `v4l2-ctl --list-devices` išvestį ir viską siųskite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Susiję: [Kameros nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/) · [Palaikoma įranga](https://docs.uavmatrix.com/lt/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/
