# Povezivanje zemaljske stanice

> Priključite laptop sa QGroundControl ili Mission Planner na VPN vaše organizacije jednom Tailscale komandom i počnite da primate video i telemetriju drona.

Zemaljska stanica (GCS) je laptop ili računar na kome pilot pokreće QGroundControl, Mission Planner ili sličan program. Da biste kroz Fleet Manager primali video i telemetriju drona, zemaljska stanica se priključuje na privatni VPN vaše organizacije. Posle toga birate koji dronovi šalju strim na nju preko [dodela strimova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/).

Ovo traje oko pet minuta po zemaljskoj stanici.

## Pre početka

- **Uloga vlasnika ili administratora.** Posmatrači mogu da vide stranicu **Mreža**, ali ne i ključ za autentifikaciju ni komandu za povezivanje. Ne mogu da uključe VPN niti da podešavaju uređaje. Vide poruku *Zamolite vlasnika ili administratora ove organizacije da poveže novi uređaj na VPN.*
- **Uključen VPN** za organizaciju. Ako **Mreža** prikazuje **Uključi VPN mrežu**, prvo ga izaberite. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/).
- **Administratorska prava na računaru zemaljske stanice**, za instalaciju Tailscale-a i pokretanje jedne komande.
- Najmanje jedan dron [upariven](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/) i priključen na VPN.

> **Fleet Manager ima sopstveni VPN server**
>
> Mreža organizacije koristi Tailscale klijent, ali kontrolni server je kontrolni server aplikacije Fleet Manager, a ne nalog na tailscale.com. Ne morate da se prijavljujete na Tailscale. Ako je računar već na nekoj drugoj Tailscale mreži, komanda ispod ga prebacuje na mrežu vaše organizacije.

## Povežite zemaljsku stanicu na VPN

1. **Instalirajte Tailscale** na zemaljskoj stanici sa [tailscale.com/download](https://tailscale.com/download) (Windows, macOS ili Linux).

2. **Kopirajte komandu za povezivanje.** U aplikaciji Fleet Manager otvorite **Mreža**, ostanite na kartici **Uređaji** i pronađite **Poveži uređaj**. Ispod **Komanda za povezivanje GCS-a** kopirajte komandu. Izgleda ovako:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kartica Poveži uređaj sa upozorenjem samo za GCS računar i komandom tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Mreža → Uređaji → Poveži uređaj, sa upozorenjem samo za GCS računar i dugmetom za kopiranje pored komande (ključ za autentifikaciju je zamućen).*

   > **Samo za zemaljsku stanicu**
   >
   > Ne lepite ovu komandu u UAVcast-Pro i ne pokrećite je na dronu. Dronovi se priključuju na VPN pri uparivanju ili pomoću **Pošalji na dron** na istoj stranici.

3. **Pokrenite komandu kao administrator.**

   - Windows: otvorite **Terminal** ili **PowerShell** sa **Pokreni kao administrator** i nalepite komandu.
   - macOS i Linux: nalepite je u terminal, sa `sudo` ispred.

   Kada se komanda završi bez greške, računar je na mreži. `tailscale status` prikazuje dronove i druge uređaje koje vidi.

4. **Pronađite računar u Povezani uređaji.** Vratite se u Fleet Manager. Računar se pojavljuje u **Povezani uređaji** sa svojim imenom hosta i adresom `100.x.y.z`. Izaberite **Sinhronizuj** ako se ne pojavi u roku od nekoliko sekundi. Novi uređaj ima tip **Nepoznato**, a traka kaže koliko uređaja treba da se podesi.

5. **Označite ga kao zemaljsku stanicu.** U koloni **Tip** izaberite **Konfiguriši**. Izaberite **Zemaljska kontrolna stanica (GCS)**, izaberite **Nastavi**, pa **Završi podešavanje**.

   ![Čarobnjak za podešavanje uređaja sa pitanjem Koji je tip ovog uređaja i izabranom zemaljskom stanicom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dijalog Konfiguriši: Koji je tip ovog uređaja? sa izabranom Zemaljskom kontrolnom stanicom (GCS) za laptop pod imenom ops-laptop-03.*

Računar sada ima oznaku **GCS** i pojavljuje se na listi **Zemaljska stanica** kada dodajete dodelu strima.

> **Imenujte zemaljske stanice po osobi ili poziciji**
>
> Koristite **Preimenuj** u meniju radnji uređaja (dugme **⋯**) da mu date ime, na primer „Terenski laptop – tim Sever“. Liste dodela su mnogo čitljivije u velikoj floti.

## Počnite da primate dron

1. Idite na **Mreža → Dodele strimova** i izaberite **Dodaj dodelu**.

2. Izaberite **Dron** i **Zemaljska stanica**, pa izaberite **Napravi dodelu**. Dron mora biti na mreži.

3. Pročitajte portove u koloni **Portovi**, na primer `5600 / 14550`.

4. U softveru zemaljske stanice slušajte na tim portovima:

   - **QGroundControl:** telemetrija na UDP 14550 se povezuje sama. Za video otvorite **Application Settings → Video** (u starijim verzijama pod **General**), postavite **Source** na **UDP h.264 Video Stream**, a UDP port na video port dodele (u novijim verzijama **UDP URL** `0.0.0.0:<port>`). Za još dronova dodajte UDP vezu na telemetrijski port svake dodele pod **Application Settings → Comm Links**.
   - **Mission Planner:** u padajućem meniju za vezu izaberite **UDP**, izaberite **Connect** i unesite telemetrijski port.

Više detalja, uključujući više dronova na jednoj zemaljskoj stanici: [Dodele strimova](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/) i [Strim na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/).

## Ključ za autentifikaciju

Komanda sadrži ključ za višekratnu upotrebu za mrežu vaše organizacije. Važi 90 dana i može da se koristi na bilo kom broju zemaljskih stanica. Vlasnici i administratori mogu da izaberu dugme za osvežavanje u **Poveži uređaj** da naprave novi ključ. Zemaljske stanice koje su se već priključile ostaju povezane. Ako kartica kaže **Nema važećeg ključa za autentifikaciju. Napravite novi ključ da biste povezali uređaje.**, ključ je istekao. Napravite novi.

## Uklonite zemaljsku stanicu

Na **Mreža → Uređaji** otvorite meni radnji uređaja i izaberite **Ukloni uređaj**. Time se uređaj uklanja sa VPN-a i brišu se njegove dodele strimova. Da ga kasnije ponovo povežete, pokrenite komandu za povezivanje ponovo.

## Rešavanje problema

- **Komanda ne uspeva ili istekne vreme:** proverite da računar može da dođe do `https://vpn-connect.uavmatrix.com` i da ključ nije istekao.
- **Zemaljska stanica je povezana, ali nema telemetrije ni videa:** proverite da postoji dodela, da su **Video** i **Telemetrija** uključeni i da program zemaljske stanice sluša na portovima dodele. Windows zaštitni zid često blokira dolazni UDP za novu aplikaciju. Pogledajte [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/).
- **Ne mogu da dođem do drona preko VPN-a:** pogledajte [VPN je povezan, ali nema pristupa dronu](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/
