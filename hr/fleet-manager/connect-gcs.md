# Spajanje zemaljske stanice

> Spojite laptop s programom QGroundControl ili Mission Planner na VPN svoje organizacije jednom naredbom za Tailscale i počnite primati video i telemetriju s drona.

Zemaljska stanica (GCS) je laptop ili računalo na kojem pilot pokreće QGroundControl, Mission Planner ili sličan program. Da bi preko aplikacije Fleet Manager primao video i telemetriju drona, zemaljska stanica se pridružuje privatnom VPN-u vaše organizacije. Nakon toga [dodjelama streamova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/) odlučujete koji dronovi šalju podatke na nju.

Ovo traje oko pet minuta po zemaljskoj stanici.

## Prije početka

- **Uloga vlasnika ili administratora.** Promatrači mogu vidjeti stranicu **Mreža**, ali ne i ključ za autentikaciju ni naredbu za spajanje, i ne mogu uključiti VPN ni podešavati uređaje. Oni vide: *Zamolite vlasnika ili administratora ove organizacije da novi uređaj spoji na VPN.*
- **VPN uključen** za organizaciju. Ako **Mreža** prikazuje **Uključite VPN mrežu**, prvo odaberite tu opciju. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/).
- **Administratorska prava na zemaljskoj stanici** da instalirate Tailscale i pokrenete jednu naredbu.
- Najmanje jedan dron [uparen](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/) i spojen na VPN.

> **Aplikacija Fleet Manager pokreće vlastiti VPN poslužitelj**
>
> Mreža organizacije koristi Tailscale klijent, ali kontrolni poslužitelj pripada aplikaciji Fleet Manager, ne računu na tailscale.com. Ne trebate stvarati račun za Tailscale. Ako je računalo već na nekoj drugoj Tailscale mreži, naredba u nastavku ga premješta na mrežu vaše organizacije.

## Spajanje zemaljske stanice na VPN

1. **Instalirajte Tailscale** na zemaljskoj stanici s [tailscale.com/download](https://tailscale.com/download) (Windows, macOS ili Linux).

2. **Kopirajte naredbu za spajanje.** U aplikaciji Fleet Manager otvorite **Mreža**, ostanite na kartici **Uređaji** i pronađite **Spoji uređaj**. Pod **Naredba za spajanje GCS-a** kopirajte naredbu. Izgleda ovako:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kartica Spoji uređaj s upozorenjem Samo za GCS računalo i naredbom tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Mreža → Uređaji → Spoji uređaj, s upozorenjem Samo za GCS računalo i gumbom za kopiranje pored naredbe (ključ za autentikaciju je zamućen).*

   > **Samo za zemaljsku stanicu**
   >
   > Ne lijepite ovu naredbu u UAVcast-Pro i ne pokrećite je na dronu. Dronovi se na VPN spajaju tijekom uparivanja ili pomoću **Pošalji na dron** na istoj stranici.

3. **Pokrenite naredbu kao administrator.**

   - Windows: otvorite **Terminal** ili **PowerShell** s opcijom **Pokreni kao administrator** i zalijepite naredbu.
   - macOS i Linux: zalijepite je u terminal s dodanim `sudo` na početku.

   Kad naredba završi bez greške, računalo je na mreži. `tailscale status` prikazuje dronove i ostale uređaje koje vidi.

4. **Pronađite računalo u Spojenim uređajima.** Vratite se u Fleet Manager. Računalo se pojavi pod **Spojeni uređaji** s nazivom hosta i adresom `100.x.y.z`. Odaberite **Sinkroniziraj** ako se ne pojavi unutar nekoliko sekundi. Novi uređaj ima vrstu **Nepoznato**, a traka kaže koliko uređaja treba konfiguraciju.

5. **Označite ga kao zemaljsku stanicu.** U stupcu **Vrsta** odaberite **Konfiguriraj**. Odaberite **Zemaljska kontrolna stanica (GCS)**, zatim **Nastavi**, pa **Dovrši postavljanje**.

   ![Čarobnjak za postavljanje uređaja s pitanjem Koja je ovo vrsta uređaja, s odabranom zemaljskom kontrolnom stanicom (GCS)](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dijaloški okvir Konfiguriraj: Koja je ovo vrsta uređaja? s odabranom zemaljskom kontrolnom stanicom (GCS) za laptop pod nazivom ops-laptop-03.*

Računalo sada ima oznaku **GCS** i pojavljuje se na popisu **Zemaljska stanica** kad dodajete dodjelu streama.

> **Imenujte zemaljske stanice prema osobi ili položaju**
>
> Upotrijebite **Preimenuj** u izborniku radnji uređaja (gumb **⋯**) i dajte mu ime poput „Terenski laptop – Tim Sjever”. Popisi dodjela lakše se čitaju u velikoj floti.

## Početak primanja podataka s drona

1. Idite na **Mreža → Dodjele streamova** i odaberite **Dodaj dodjelu**.

2. Odaberite **Dron** i **Zemaljsku stanicu**, zatim **Stvori dodjelu**. Dron mora biti na mreži.

3. Pročitajte portove u stupcu **Portovi**, na primjer `5600 / 14550`.

4. U programu zemaljske stanice slušajte te portove:

   - **QGroundControl:** telemetrija na UDP 14550 spaja se automatski. Za video otvorite **Application Settings → Video** (u starijim verzijama pod **General**), postavite **Source** na **UDP h.264 Video Stream**, a UDP port na video port dodjele (**UDP URL** `0.0.0.0:<port>` u novijim verzijama). Za dodatne dronove dodajte UDP vezu na telemetrijski port svake dodjele pod **Application Settings → Comm Links**.
   - **Mission Planner:** u padajućem izborniku za spajanje odaberite **UDP**, kliknite **Connect** i upišite telemetrijski port.

Više pojedinosti, uključujući više dronova na jednoj zemaljskoj stanici: [Dodjele streamova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/) i [Slanje streama na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/).

## Autentikacijski ključ

Naredba sadrži ključ za višekratnu upotrebu za mrežu vaše organizacije. Vrijedi 90 dana i može se koristiti na bilo kojem broju zemaljskih stanica. Vlasnici i administratori mogu odabrati gumb za osvježavanje na kartici **Spoji uređaj** kako bi stvorili novi ključ. Zemaljske stanice koje su se već pridružile ostaju spojene. Ako kartica piše **Nema dostupnog važećeg autentikacijskog ključa. Generirajte novi ključ za spajanje uređaja.**, ključ je istekao. Stvorite novi.

## Uklanjanje zemaljske stanice

Na **Mreža → Uređaji** otvorite izbornik radnji uređaja i odaberite **Ukloni uređaj**. Time se uređaj uklanja s VPN-a i brišu se njegove dodjele streamova. Da ga ponovno spojite, ponovno pokrenite naredbu za spajanje.

## Rješavanje problema

- **Naredba ne uspije ili istekne:** provjerite može li računalo doseći `https://vpn-connect.uavmatrix.com` i nije li ključ istekao.
- **Zemaljska stanica je spojena, ali nema telemetrije ni videa:** provjerite postoji li dodjela, jesu li **Video** i **Telemetrija** uključeni i sluša li program zemaljske stanice portove dodjele. Vatrozid u sustavu Windows često blokira dolazni UDP za novu aplikaciju. Pogledajte [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/).
- **Ne mogu doseći dron preko VPN-a:** pogledajte [VPN spojen, ali ne mogu doseći dron](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/
