# Rešavanje problema u aplikaciji Fleet Manager

> Otklonite česte probleme u aplikaciji Fleet Manager: greške pri uparivanju, dronovi zaglavljeni na UPARIVANJU ili van mreže, ponovno uparivanje, nedostajući strimovi i neuspele komande.

Krenite od onoga što vidite. Svaki red vodi do rešenja, bilo ispod ili na zajedničkim stranicama za [rešavanje problema](https://docs.uavmatrix.com/sr/troubleshooting/).

| Šta vidite | Verovatan uzrok | Idite na |
| --- | --- | --- |
| **Neispravan kod za uparivanje**, **Ovaj kod za uparivanje je istekao**, **Ovaj kod za uparivanje je već iskorišćen** | Greška u kucanju, kod stariji od 5 minuta ili je već iskorišćen | [Kod za uparivanje nije važeći ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/) |
| **Licenca ne pripada nijednom članu ove organizacije** | Licenca je kupljena sa e-adresom koja nije član | [Licence kupljene sa drugom e-adresom](https://docs.uavmatrix.com/sr/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Ovaj dron je već uparen sa nekom organizacijom** | Dron i dalje pripada drugoj organizaciji | [Premestanje drona u drugu organizaciju](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro prikazuje **Nije pronađena važeća licenca** ili **Nevažeća ili neaktivna licenca** | Licenca nije aktivirana na dronu, istekla je ili je vraćena | [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/) |
| Nema dugmeta **Upari uređaj** | Vi ste posmatrač | [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/) |
| Dron zaglavljen na **UPARIVANJE** | Dron se još nije povezao na broker | [Zaglavljen na UPARIVANJU](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dron je **VAN MREŽE** | Nema interneta, port 8883 je blokiran ili UAVcast-Pro nije pokrenut | [Dron je van mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/) |
| **Potrebno ponovno uparivanje** | Stari sertifikat za vezu | [Ponovo upariti dron](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NEMA MAVLINK-A** na mapi | UAVcast-Pro nema podatke od kontrolera leta | [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/) |
| **Slanje konfiguracije dronu nije uspelo – možda je van mreže** pri dodeli | Dron je van mreže ili nije potvrdio u roku od 15 s | [Dodela se ne čuva](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#binding-wont-save) |
| Dodela postoji, ali nema telemetrije ni videa u zemaljskoj stanici | Zaštitni zid, pogrešan port ili strim isključen | [Nema strima u zemaljskoj stanici](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Zemaljska stanica je na VPN-u, ali ne može do drona | Tip uređaja, dron nije na VPN-u ili je UDP blokiran | [VPN je povezan, ali nema pristupa dronu](https://docs.uavmatrix.com/sr/troubleshooting/vpn-cant-reach-drone/) |
| Komande ne rade, **Potrebna je nadogradnja UAVcast-a** | Dron je van mreže, uloga posmatrača ili stari UAVcast-Pro | [Komande ne uspevaju](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#commands-fail) |
| **Zahtev je istekao. UAVcast možda nije dostupan.** pri daljinskom otvaranju UAVcast-Pro | Spor prenos preko proksija | [Proksi je spor ili nepotpun](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| E-pošta sa pozivnicom nikad nije stigla | Filter neželjene pošte ili pogrešna adresa | [Pozivnica nije primljena](https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/#invitation-not-received) |

## Zaglavljen na UPARIVANJU

**UPARIVANJE** znači da je Fleet Manager prihvatio kod i čeka prvi heartbeat drona preko MQTT-a.

1. Pogledajte stranicu **Upravljanje flotom** u programu UAVcast-Pro. Ako i dalje piše **Čeka se da Manager potvrdi uparivanje...**, dron nije preuzeo sertifikat. Proverite da li ima internet.

2. Proverite odlazni TCP 8883 sa drona:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Ako ste uneli **stariji** kod sa istog drona (na primer posle dva puta izabranog **Poveži se sa Fleet Manager-om**), UAVcast-Pro ne čeka na njega. Izaberite **Prekini vezu sa flotom** ako se prikazuje, zatražite novi kod i ponovo upari u istu organizaciju. Dron zadržava svoj zapis.

Dron ima 15 minuta posle isteka koda da preuzme sertifikat. Posle toga uparite ponovo.

## Dodela se ne čuva

Fleet Manager čuva dodelu tek kada dron potvrdi. Proverite da dron pokazuje **NA MREŽI**, pa pokušajte ponovo. Ako je dron na mreži, ali dodele i dalje ne uspevaju, dron možda nije na VPN-u: proverite u **Mreža → Povezani uređaji** da li je tu, sa tipom **UAV**, ili koristite **Pošalji na dron**.

## Nema strima u zemaljskoj stanici

1. Na **Mreža → Dodele strimova** proverite da su **Video** i **Telemetrija** uključeni i zabeležite **Portovi**.
2. Proverite da program zemaljske stanice sluša tačno na tim portovima. Samo prvi dron na laptopu koristi 5600 / 14550; svaki sledeći dron ima sopstvene portove.
3. Dozvolite dolazni UDP na tim portovima u zaštitnom zidu laptopa. Na Windows-u dozvolite QGroundControl ili Mission Planner na mrežama **Privatno** i **Javno**.
4. Pokrenite `tailscale status` na laptopu i proverite da je dron u listi.

Više detalja: [Nema telemetrije u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-telemetry-in-gcs/) i [Nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/).

## Komande ne uspevaju

- Dron mora biti **NA MREŽI**.
- Samo vlasnici i administratori mogu da šalju komande. Posmatrači ne vide dugmad za komande, a server odbija komande od njih.
- Armovanje, disarmovanje i kalibracija pre leta zahtevaju UAVcast-Pro 6.3.0_rc13 ili noviji. [Ažurirajte UAVcast-Pro](https://docs.uavmatrix.com/sr/get-started/updating/).
- Kontroler leta može da odbije komandu, na primer armovanje sa neuspelim proverama pre armovanja. Pročitajte poruku u iskačućem prozoru na mapi ili na kartici **Zapisi**.

## Proksi je spor ili nepotpun

**Otvori preko proksija** šalje svaki zahtev stranice preko veze drona, sa 30 sekundi po zahtevu, i ne prenosi funkcije uživo (WebSocket). Na slaboj mobilnoj vezi sačekajte da se stranica učita, ili se priključite na VPN i koristite **Otvori preko VPN-a**. Pogledajte [Otvaranje UAVcast-Pro na daljinu](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-uavcast/).

## Pozivnica nije primljena

Zamolite osobu da proveri neželjenu poštu. Na **Tim** proverite e-poruku pod **Pozivi na čekanju**. Ako je pogrešna, **Opozovite** je i pozovite ponovo. Pozivnice ističu posle 7 dana.

## Još uvek zaglavljeno

Otvorite tiket sa dugmeta za podršku uz snimak ekrana, ili pošaljite e-poruku na [support@uavmatrix.com](mailto:support@uavmatrix.com). Navedite ime drona i ID uređaja (na njegovoj stranici drona). Arhivu zapisa programa UAVcast-Pro (ZIP) pošaljite na [support@uavmatrix.com](mailto:support@uavmatrix.com) sa brojem tiketa, jer tiketi prihvataju samo sliku. Pogledajte [Podrška](https://docs.uavmatrix.com/sr/fleet-manager/support/) i [Prikupljanje zapisa](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/troubleshooting/
