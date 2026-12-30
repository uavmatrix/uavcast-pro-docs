# Kamera sa nezistila

> UAVcast-Pro hlási Nie sú dostupné žiadne kamery? Skontrolujte plochý kábel CSI, príkaz rpicam-hello, podporu kamier na Ubuntu a v4l2-ctl pre USB kamery.

**Kamera → Nastavenia kamery** zobrazuje v **Vybrať kameru** text **Nie sú dostupné žiadne kamery**, kamera, ktorú chcete, v zozname chýba, alebo sa v **Záznamy akcií** objaví hlásenie *No camera detected*.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Kamera Raspberry Pi CSI (plochý kábel) chýba | Kábel, konektor alebo softvér kamery | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/#check-1) |
| Kamera CSI na Ubuntu | Ubuntu nemá predvolene softvér kamery pre Raspberry Pi | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/#check-2) |
| USB kamera chýba | Linux ju nevidí alebo nie je zariadením na zachytávanie videa | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/#check-3) |
| Kamera je v zozname, ale video sa nespustí | Nepodporované rozlíšenie alebo ju drží iný program | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/#check-4) |

## Kontrola 1: Kamera Raspberry Pi CSI

1. Vypnite Pi. Na oboch koncoch znova zasuňte plochý kábel kontaktmi správnym smerom a zatvorte západky konektora. Pi 5 a Pi Zero 2 W potrebujú užší 22-pinový kábel.

2. Zapnite zariadenie a na Pi spustite:

   ```bash
   rpicam-hello --list-cameras
   ```

   Na starších obrazoch Raspberry Pi OS je príkaz `libcamera-hello --list-cameras`.

3. Ak kamera nie je v tomto zozname, Linux ju nevidí. Skúste iný kábel alebo inú kameru, skôr než čokoľvek zmeníte v UAVcast-Pro.

4. Ak je v zozname, reštartujte kameru zo stránky Kamera (**Reštartovať**, alebo **Zastaviť** a potom **Spustiť**) a znova otvorte **Vybrať kameru**. Každá kamera CSI sa zobrazí ako samostatná položka, napríklad *CSI Camera 0 - imx708 (libcamera)*.

> **Dve kamery CSI**
>
> Pri dvoch kamerách potrebuje ovládač kamery viac pamäte. Od verzie v6.2.2 inštalátor pri nastaveniach s viacerými kamerami automaticky zvýši pamäť CMA v `config.txt`. Ak ste druhú kameru pridali neskôr, po inštalácii reštartujte zariadenie.

## Kontrola 2: Kamera CSI na Ubuntu alebo Debian

UAVcast-Pro na kamery CSI používa `rpicam-vid`. Inštalátor nainštaluje `rpicam-apps` (alebo `rpicam-apps-core`) na Raspberry Pi OS a Debian. Na Ubuntu sa softvér kamery Raspberry Pi nedodáva v balíkoch a v zázname sa objaví hlásenie *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Ak potrebujete kameru CSI, použite Raspberry Pi OS 64-bit. Na Ubuntu použite USB kameru.

## Kontrola 3: USB kamera

1. Zapojte kameru priamo do palubného počítača, nie cez hub bez vlastného napájania.

2. Spustite:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Ak kamera chýba, Linux ju nevidí. Skontrolujte `lsusb` a skúste iný port a kábel.

4. Ak je v zozname, reštartujte kameru tlačidlom **Reštartovať** na stránke Kamera a znova otvorte **Vybrať kameru**.

Väčšina webkamier UVC funguje, napríklad Logitech C920 a C615. Kamery, ktoré posielajú len formát, ktorý kodér nezvládne, alebo zariadenia, ktoré nie sú zariadeniami na zachytávanie videa (niektoré karty na zachytávanie), sa v zozname nezobrazia.

## Kontrola 4: Kamera je v zozname, ale video sa nespustí

- Ak záznam hlási *Camera … does not support …x… - streaming at …x… instead*, vyberte v **Rozlíšenie** rozlíšenie, ktoré kamera podporuje.
- Zatvorte iné programy, ktoré kameru používajú. Naraz ju môže otvoriť iba jeden program.
- Ak **Zapnúť kameru?** zobrazuje *Insufficient permissions*, aktualizujte na verziu v6.5.2 alebo novšiu, kde je to opravené.

## Stále nezistené?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Všetky záznamy**, pridajte výstup príkazu `rpicam-hello --list-cameras` alebo `v4l2-ctl --list-devices` a všetko pošlite na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Súvisiace: [Nastavenia kamery](https://docs.uavmatrix.com/sk/uavcast-pro/camera/) · [Podporovaný hardvér](https://docs.uavmatrix.com/sk/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/
