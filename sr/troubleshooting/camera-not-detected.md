# Kamera nije prepoznata

> UAVcast-Pro prikazuje Nema dostupnih kamera? Proverite CSI ravan kabl, rpicam-hello, podršku za kamere na Ubuntu-u i v4l2-ctl za USB kamere.

**Kamera → Podešavanja kamere** prikazuje **Nema dostupnih kamera** na listi **Izaberi kameru**, kamera koju tražite nije na listi, ili u **Zapisi akcija** piše *No camera detected*.

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Nedostaje CSI kamera za Raspberry Pi (ravan kabl) | Kabl, konektor ili softver za kameru | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/#check-1) |
| CSI kamera na Ubuntu-u | Ubuntu po podrazumevanim podešavanjima nema softver za Raspberry Pi kameru | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/#check-2) |
| USB kamera nedostaje | Linux je ne vidi ili nije uređaj za snimanje videa | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/#check-3) |
| Kamera je na listi, ali video nikad ne počne | Nepodržana rezolucija ili je drugi program koristi | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/#check-4) |

## Provera 1: CSI kamera za Raspberry Pi

1. Isključite Pi. Ponovo ukopčajte ravan kabl na oba kraja, tako da kontakti budu okrenuti na pravu stranu, i zatvorite zatvarače konektora. Pi 5 i Pi Zero 2 W traže uži 22-pinski kabl.

2. Uključite Pi i na njemu pokrenite ovu komandu:

   ```bash
   rpicam-hello --list-cameras
   ```

   Na starijim slikama Raspberry Pi OS-a komanda je `libcamera-hello --list-cameras`.

3. Ako kamera nije navedena ovde, Linux je ne vidi. Probajte drugi kabl ili drugu kameru pre bilo kakve promene u programu UAVcast-Pro.

4. Ako jeste navedena, ponovo pokrenite kameru sa stranice Kamera (**Ponovo pokreni**, ili **Zaustavi** pa **Pokreni**) i ponovo otvorite **Izaberi kameru**. Svaka CSI kamera pojavljuje se kao zaseban unos, na primer *CSI Camera 0 - imx708 (libcamera)*.

> **Dve CSI kamere**
>
> Za dve kamere drajveru treba više memorije. Od verzije v6.2.2 instalater automatski povećava CMA memoriju u fajlu `config.txt` za postavke sa više kamera. Ako ste drugu kameru dodali kasnije, ponovo pokrenite uređaj posle instalacije.

## Provera 2: CSI kamera na Ubuntu-u ili Debian-u

UAVcast-Pro za CSI kamere koristi `rpicam-vid`. Instalater na Raspberry Pi OS-u i Debian-u instalira `rpicam-apps` (ili `rpicam-apps-core`). Na Ubuntu-u softver za Raspberry Pi kameru nije spakovan, a u zapisu piše *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

Ako su vam potrebne CSI kamere, koristite Raspberry Pi OS 64-bit. Na Ubuntu-u koristite USB kameru.

## Provera 3: USB kamera

1. Priključite kameru direktno na prateći računar, a ne preko huba bez napajanja.

2. Pokrenite:

   ```bash
   v4l2-ctl --list-devices
   ```

3. Ako kamere nema na listi, Linux je ne vidi. Proverite `lsusb` i probajte drugi port i kabl.

4. Ako je navedena, ponovo pokrenite kameru sa **Ponovo pokreni** na stranici Kamera i ponovo otvorite **Izaberi kameru**.

Većina UVC veb-kamera radi, na primer Logitech C920 i C615. Kamere koje daju samo format koji enkoder ne može da obradi, ili uređaji koji nisu uređaji za snimanje videa (neke kartice za snimanje), ne navode se na listi.

## Provera 4: Kamera je na listi, ali video ne počinje

- Ako u zapisu piše *Camera … does not support …x… - streaming at …x… instead*, izaberite rezoluciju koju kamera podržava u polju **Rezolucija**.
- Zatvorite sve druge programe koji koriste kameru. Jedan program može da je otvori u isto vreme.
- Ako **Uključiti kameru?** prikazuje *Nedovoljne dozvole*, ažurirajte na v6.5.2 ili noviju verziju, u kojoj je to ispravljeno.

## Još uvek nije prepoznata?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Svi zapisi**, dodajte ispis komande `rpicam-hello --list-cameras` ili `v4l2-ctl --list-devices` i sve pošaljite na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Srodno: [Podešavanja kamere](https://docs.uavmatrix.com/sr/uavcast-pro/camera/) · [Podržani hardver](https://docs.uavmatrix.com/sr/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/
