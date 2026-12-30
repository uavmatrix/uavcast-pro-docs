# Kamera nije otkrivena

> UAVcast-Pro prikazuje Nema dostupnih kamera? Provjerite CSI traku, rpicam-hello, podršku za kamere na Ubuntu sustavu i v4l2-ctl za USB kamere.

**Kamera → Postavke kamere** prikazuje **Nema dostupnih kamera** u **Odaberi kameru**, kamera koju želite nedostaje na popisu ili **Zapisi radnji** pokazuju *No camera detected*.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Raspberry Pi CSI kamera (traka kabela) nedostaje | Kabel, konektor ili sustav za kameru | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/#check-1) |
| CSI kamera na Ubuntu sustavu | Ubuntu nema standardno Raspberry Pi sustav za kameru | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/#check-2) |
| USB kamera nedostaje | Linux je ne vidi ili nije uređaj za snimanje videa | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/#check-3) |
| Kamera je na popisu, ali video nikad ne krene | Nepodržana razlučivost ili drugi program drži kameru | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/#check-4) |

## Provjera 1: Raspberry Pi CSI kamera

1. Isključite Pi. Ponovno umetnite traku kabela na oba kraja, s kontaktima okrenutim u ispravnom smjeru, i zatvorite zasune konektora. Pi 5 i Pi Zero 2 W trebaju uži kabel s 22 pina.

2. Pokrenite Pi i na njemu izvedite:

   ```bash
   rpicam-hello --list-cameras
   ```

   Na starijim Raspberry Pi OS slikama naredba je `libcamera-hello --list-cameras`.

3. Ako kamera nije na popisu, Linux je ne vidi. Probajte drugi kabel ili drugu kameru prije nego išta mijenjate u UAVcast-Pro.

4. Ako je na popisu, ponovno pokrenite kameru sa stranice Kamera (**Ponovno pokreni** ili **Zaustavi**, pa **Pokreni**) i ponovno otvorite **Odaberi kameru**. Svaka CSI kamera pojavljuje se kao zaseban unos, na primjer *CSI Camera 0 - imx708 (libcamera)*.

> **Dvije CSI kamere**
>
> Za dvije kamere upravljački program kamere treba više memorije. Od verzije v6.2.2 instalacijski program automatski povećava CMA memoriju u `config.txt` za postavke s više kamera. Ponovno pokrenite nakon instalacije ako ste drugu kameru dodali kasnije.

## Provjera 2: CSI kamera na Ubuntu ili Debian sustavu

UAVcast-Pro za CSI kamere koristi `rpicam-vid`. Instalacijski program instalira `rpicam-apps` (ili `rpicam-apps-core`) na Raspberry Pi OS-u i Debianu. Na Ubuntu sustavu paket za Raspberry Pi kameru nije dostupan, a zapis kaže *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Ako trebate CSI kameru, koristite Raspberry Pi OS 64-bit, ili na Ubuntu sustavu koristite USB kameru.

## Provjera 3: USB kamera

1. Priključite kameru izravno u pomoćno računalo, a ne preko huba bez napajanja.

2. Pokrenite:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Ako kamera nedostaje, Linux je ne vidi. Provjerite `lsusb` i probajte drugi priključak i kabel.

4. Ako je na popisu, ponovno pokrenite kameru gumbom **Ponovno pokreni** na stranici Kamera i ponovno otvorite **Odaberi kameru**.

Većina UVC web kamera radi, na primjer Logitech C920 i C615. Kamere koje daju samo format koji enkoder ne može primiti ili uređaji koji nisu uređaji za snimanje videa (neke kartice za snimanje), ne pojavljuju se na popisu.

## Provjera 4: Na popisu je, ali video ne kreće

- Ako zapis kaže *Camera … does not support …x… - streaming at …x… instead*, odaberite razlučivost koju kamera podržava u **Razlučivost**.
- Zatvorite drugi program koji koristi kameru. Samo jedan program je može otvoriti u isto vrijeme.
- Ako **Omogući kameru?** pokazuje *Insufficient permissions*, ažurirajte na v6.5.2 ili noviju verziju, koja je to popravila.

## Još uvijek nije otkrivena?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Svi zapisi**, dodajte ispis naredbe `rpicam-hello --list-cameras` ili `v4l2-ctl --list-devices` i sve pošaljite na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Povezano: [Postavke kamere](https://docs.uavmatrix.com/hr/uavcast-pro/camera/) · [Podržani hardver](https://docs.uavmatrix.com/hr/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/
