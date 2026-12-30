# Rješavanje problema u aplikaciji Fleet Manager

> Riješite česte probleme u aplikaciji Fleet Manager: greške pri uparivanju, dronovi koji zapinju na UPARIVANJU ili su izvan mreže, potrebno ponovno uparivanje, nedostajući streamovi i neuspjele naredbe.

Krenite od onoga što vidite. Svaki redak vodi do rješenja, ispod ili na zajedničkim stranicama za [rješavanje problema](https://docs.uavmatrix.com/hr/troubleshooting/).

| Što vidite | Vjerojatni uzrok | Idite na |
| --- | --- | --- |
| **Neispravan kod za uparivanje**, **Ovaj je kod za uparivanje istekao**, **Ovaj je kod za uparivanje već iskorišten** | Pogrešno upisan broj, kod stariji od 5 minuta ili je već iskorišten | [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/) |
| **Nijedan član ove organizacije nije vlasnik licence** | Licenca kupljena s e-poštom koja nije član | [Licence kupljene s drugom e-poštom](https://docs.uavmatrix.com/hr/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Ovaj je dron već uparen s organizacijom** | Dron još pripada drugoj organizaciji | [Premještanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro prikazuje **Nije pronađena važeća licenca** ili **Nevažeća ili neaktivna licenca** | Licenca nije aktivirana na dronu, istekla je ili vraćena | [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/) |
| Nema gumba **Upari uređaj** | Vi ste promatrač | [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/) |
| Dron zaglavljen na **UPARIVANJE** | Dron se još nije spojio na posrednika | [Zaglavljen na UPARIVANJU](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dron **IZVAN MREŽE** | Nema interneta, port 8883 blokiran ili UAVcast-Pro nije pokrenut | [Dron izvan mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/) |
| **Potrebno ponovno uparivanje** | Stari certifikat veze | [Ponovno uparivanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NEMA MAVLINKA** na karti | UAVcast-Pro nema podataka od kontrolera leta | [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/) |
| Nema telemetrije ni videa u zemaljskoj stanici | Vatrozid, krivi port ili stream isključen | [Nema streama u zemaljskoj stanici](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Zemaljska stanica na VPN-u ne može doseći dron | Dron nije na VPN-u, kriva adresa ili je UDP blokiran | [VPN spojen, ali ne mogu doseći dron](https://docs.uavmatrix.com/hr/troubleshooting/vpn-cant-reach-drone/) |
| Naredbe ne rade, **Potrebna je nadogradnja UAVcasta** | Dron izvan mreže, uloga promatrača ili stari UAVcast-Pro | [Naredbe ne rade](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/#commands-fail) |
| **Zahtjev je istekao. UAVcast možda nije dostupan.** pri otvaranju UAVcast-Pro na daljinu | Spor prijenos kroz proxy | [Proxy je spor ili nepotpun](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Pozivnica nikad nije stigla | Filter neželjene pošte ili kriva adresa | [Pozivnica nije stigla](https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/#invitation-not-received) |

## Zaglavljen na UPARIVANJU

**UPARIVANJE** znači da je Fleet Manager prihvatio kod i čeka prvi heartbeat drona preko MQTT-a.

1. Pogledajte stranicu **Upravljanje flotom** u UAVcast-Pro. Ako još piše **Čeka se da Manager potvrdi uparivanje...**, dron nije preuzeo certifikat. Provjerite ima li internet.

2. Provjerite odlazni TCP 8883 s drona:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Ako ste unijeli **stariji** kod s istog drona (na primjer nakon dvostrukog odabira **Povežite se s Fleet Managerom**), UAVcast-Pro ga ne čeka. Odaberite **Prekini vezu s flotom** ako je prikazano, zatražite novi kod i ponovno upari u istu organizaciju. Dron zadržava svoj zapis.

Dron ima 15 minuta nakon isteka koda da preuzme certifikat. Nakon toga ga upari ponovno.

## Nema streama u zemaljskoj stanici

1. U UAVcast-Pro na dronu otvorite **Ground Control Stations** i provjerite jesu li **Video** i **Telemetrija** uključeni za odredište zemaljske stanice te zapišite njegove portove.
2. Provjerite sluša li program zemaljske stanice točno te portove. Zadani su 5600 za video i 14550 za telemetriju; drugi dron na istom laptopu treba vlastite portove.
3. Dopustite dolazni UDP na tim portovima u vatrozidu laptopa. Na sustavu Windows dopustite QGroundControl ili Mission Planner na mrežama **Privatno** i **Javno**.
4. Ako se spajate preko vlastitog VPN-a, pokrenite `tailscale status` (ili provjerite ZeroTier) na laptopu i potvrdite da je dron na popisu.

Više pojedinosti: [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/).

## Naredbe ne rade

- Dron mora biti **NA MREŽI**.
- Naredbe mogu slati samo vlasnici i administratori. Promatrači ne vide gumbe za naredbe, a poslužitelj odbija naredbe od njih.
- Armiranje, disarmiranje i kalibracija prije leta trebaju UAVcast-Pro 6.3.0_rc13 ili noviji. [Ažurirajte UAVcast-Pro](https://docs.uavmatrix.com/hr/get-started/updating/).
- Kontroler leta može odbiti naredbu, na primjer armiranje uz neuspjele provjere prije armiranja. Pročitajte njegovu poruku u skočnom prozoru na karti ili na kartici **Zapisi**.

## Proxy je spor ili nepotpun

**Otvori preko proxyja** prosljeđuje svaki zahtjev za stranicu preko veze drona, s 30 sekundi po zahtjevu, i ne prenosi značajke uživo (WebSocket). Na slaboj mobilnoj vezi pričekajte da se stranica učita u potpunosti. Pogledajte [Otvaranje UAVcast-Pro na daljinu](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remote-uavcast/).

## Pozivnica nije stigla

Zamolite osobu da provjeri neželjenu poštu. Pod **Tim** provjerite e-poruku u **Pozivnice na čekanju**. Ako je adresa pogrešna, **Opozovite** pozivnicu i pozovite ponovno. Pozivnice istječu nakon 7 dana.

## Još uvijek zapeli

Otvorite zahtjev iz gumba podrške sa snimkom zaslona ili pišite na [support@uavmatrix.com](mailto:support@uavmatrix.com). Navedite naziv drona i ID uređaja (na njegovoj stranici drona). Paket zapisa UAVcast-Pro (ZIP) pošaljite na [support@uavmatrix.com](mailto:support@uavmatrix.com) s brojem zahtjeva, jer zahtjevi prihvaćaju samo slike. Pogledajte [Podršku](https://docs.uavmatrix.com/hr/fleet-manager/support/) i [Prikupljanje zapisa](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/troubleshooting/
