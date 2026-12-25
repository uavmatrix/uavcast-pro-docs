# Dodavanje prvog drona

> Uparite dron sa programom UAVcast-Pro sa organizacijom u aplikaciji Fleet Manager koristeći 8-cifreni kod za uparivanje, izaberite VPN pristup i pogledajte dron uživo na mapi flote.

Uparivanje povezuje jedan dron sa programom UAVcast-Pro sa vašom organizacijom. Posle uparivanja dron zadržava vezu zasnovanu na sertifikatu ka Fleet Manageru i sam se ponovo povezuje posle ponovnog pokretanja ili promene mreže. Svaki dron uparujete jednom, a to traje oko dva minuta.

Radite u dve kartice pregledača: veb interfejs drona u programu UAVcast-Pro i Fleet Manager. Držite obe otvorene.

## Pre početka

- **UAVcast-Pro instaliran sa aktiviranom licencom.** UAVcast-Pro ne pokreće uparivanje bez nje i prikazuje **Nije pronađena važeća licenca. Prvo aktivirajte licencu.** Pogledajte [Aktivirajte licencu](https://docs.uavmatrix.com/sr/get-started/license-activation/).
- **Licencu poseduje član vaše organizacije.** Fleet Manager upoređuje e-adresu vlasnika licence u UAVmatrix prodavnici sa e-adresama vaših članova. Pogledajte [Licence i mesta](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).
- **Uloga vlasnika ili administratora** u organizaciji. Posmatrači ne vide **Upari uređaj**. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/).
- **Internet na dronu** preko Etherneta, Wi-Fi-ja ili mobilnog modema, sa odlaznim HTTPS-om (TCP 443) i otvorenim TCP **8883**. Port 8883 nosi šifrovanu MQTT vezu ka Fleet Manageru.
- **Aktuelno izdanje programa UAVcast-Pro 6.** Uparivanje počinje iz **Upravljanje → Upravljanje flotom** u programu UAVcast-Pro. Armovanje, disarmovanje i kalibracija pre leta iz aplikacije Fleet Manager zahtevaju UAVcast-Pro 6.3.0_rc13 ili noviji. Fleet Manager ih označava oznakom verzije na starijim dronovima.

## Uparite dron

1. **Preuzmite kod za uparivanje u UAVcast-Pro.** Otvorite veb interfejs drona. U bočnoj traci pod **Upravljanje** izaberite **Upravljanje flotom**, pa **Poveži se sa Fleet Manager-om**. UAVcast-Pro prikazuje 8-cifreni **Kod za uparivanje**, odbrojavanje **Ističe za** i **Čeka se da Manager potvrdi uparivanje...**

   ![Kartica Poveži se sa Fleet Manager-om u programu UAVcast-Pro sa dugmetom Poveži se sa Fleet Manager-om](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Upravljanje flotom pre uparivanja. Kada izaberete Poveži se sa Fleet Manager-om, prikazuje se 8-cifreni kod, odbrojavanje Ističe za i Čeka se da Manager potvrdi uparivanje...*

   > **Kod važi 5 minuta**
   >
   > Ako odbrojavanje istekne pre nego što ga unesete, ponovo izaberite **Poveži se sa Fleet Manager-om**. Uvek unesite kod koji je sada na ekranu: UAVcast-Pro čeka samo na svoj najnoviji kod.

2. **Otvorite Upari uređaj u Fleet Manageru.** Idite na **Flota** i izaberite **Upari uređaj**. Otvara se čarobnjak **Upari dron**.

3. **Izaberite organizaciju.** U koraku **Organizacija** izaberite organizaciju kojoj ovaj dron treba da pripada i izaberite **Nastavi**. Lista prikazuje samo organizacije u kojima ste vlasnik ili administrator. Ako imate samo jednu, Fleet Manager je sam izabere i preskače ovaj korak.

4. **Unesite kod.** U koraku **Kod za uparivanje** ukucajte 8 cifara i izaberite **Nastavi**. Fleet Manager proverava kod i prelazi na **Potvrdite uređaj**.

   ![Čarobnjak Upari dron na koraku Kod za uparivanje sa unetim 8-cifrenim kodom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flota → Upari uređaj, korak Kod za uparivanje, sa trakom napretka koja pokazuje da je Organizacija završena.*

5. **Potvrdite uređaj.** Proverite podatke koje je UAVcast-Pro poslao: **Ime**, **Ime hosta**, **OS**, **Arhitektura** i **UAVcast verzija**. Uverite se da se poklapaju sa dronom ispred vas, pa izaberite **Završi uparivanje**. Ako je VPN uključen za vašu organizaciju, dugme kaže **Nastavi**, a sledeći korak je VPN.

   ![Korak Potvrdite uređaj sa imenom, imenom hosta, OS-om, arhitekturom i verzijom UAVcast-a](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Korak Potvrdite uređaj: proverite da se ime, ime hosta, OS, arhitektura i UAVcast verzija poklapaju sa dronom ispred vas.*

6. **Izaberite VPN pristup (samo ako je VPN uključen).** Korak **VPN veza** se pojavljuje kada organizacija ima [uključen VPN](https://docs.uavmatrix.com/sr/fleet-manager/network/). Uz uključen VPN, zemaljske stanice na mreži vaše organizacije primaju video i telemetriju ovog drona direktno, preko 4G-a, Wi-Fi-ja ili satelita, bez prosleđivanja portova.

   - **Uključi VPN za ovaj dron** je podrazumevano štiklirano. UAVcast-Pro se priključuje na VPN vaše organizacije odmah posle uparivanja.
   - Ako je dron već na Tailscale mreži, Fleet Manager prikazuje **Otkrivena je postojeća VPN veza** sa serverom i IP adresom te mreže. Polje se menja u **Zameni postojeći VPN mrežom Fleet Manager-a** i nije štiklirano. Štiklirajte ga samo ako želite da dron napusti trenutnu mrežu.

   Izaberite **Završi uparivanje**.

   ![Korak VPN veza sa poljem Uključi VPN za ovaj dron koje je štiklirano](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Korak VPN veza, sa tri navedene prednosti i poljem Uključi VPN za ovaj dron koje je štiklirano.*

   > **Zamena VPN-a može prekinuti SSH sesiju**
   >
   > Ako zamenite postojeću Tailscale vezu, a vaša trenutna SSH ili pregledačka sesija ka dronu ide preko nje, ta sesija se prekida. Pre nego što nastavite, povežite se na dron preko lokalne mreže, ili kasnije koristite njegovu novu VPN adresu.

7. **Imenujte dron.** Pojavljuje se **Uparivanje je završeno!** sa poljem **Ime drona**. Ukucajte ime koje će vaš tim prepoznati na mapi, na primer registarsku oznaku letelice ili „Survey-14“, i izaberite **Sačuvaj**. Ime se sinhronizuje sa UAVcast-Pro kada je dron na mreži. Izaberite **Prikaži dron** da otvorite njegovu stranicu.

   ![Ekran Uparivanje je završeno sa poljem Ime drona i dugmetom Prikaži dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Uparivanje je završeno! sa poljem Ime drona izmenjenim u registarsku oznaku letelice.*

U međuvremenu UAVcast-Pro, koji proverava svakih 5 sekundi, prima sertifikat drona i podešavanja veze (i VPN ključ, ako ste ga izabrali). Njegova stranica Upravljanje flotom prelazi na **Povezano**.

## Proverite vezu

Dron se pojavljuje na **Flota** i na **Mapa flote** za nekoliko sekundi. Njegova oznaka prikazuje:

| Oznaka | Značenje |
| --- | --- |
| **UPARIVANJE** | Fleet Manager je izdao sertifikat i čeka prvi heartbeat drona. |
| **NA MREŽI** | Dron je povezan. UAVcast-Pro šalje heartbeat svakih 5 sekundi. |
| **VAN MREŽE** | Nema podataka 20 sekundi. Kartica prikazuje kada je dron poslednji put viđen. |

Ako oznaka ostane na **UPARIVANJE** ili pređe na **VAN MREŽE**, proverite sa drona da može da dođe do Fleet Managera na portu 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Red koji se završava sa `succeeded!` znači da je port otvoren. Sve ostalo ukazuje na zaštitni zid ili na operatera koji blokira port. Pogledajte [Dron je van mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/sr/troubleshooting/drone-offline-fleet-manager/).

## Pošaljite video i telemetriju zemaljskoj stanici

Uparivanje ne pokreće nijedan strim. Da letite iz QGroundControl ili Mission Planner, [povežite zemaljsku stanicu](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/) na VPN i dodajte [dodelu strima](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/). Fleet Manager daje svakoj dodeli sopstveni blok portova (video, mesto za kameru 2 i zvuk, i telemetriju), pa više dronova može da strimuje na jednu zemaljsku stanicu istovremeno. Prvi dron koristi podrazumevane 5600 i 14550, a ostale portove pročitajte u koloni **Portovi** dodele.

## Ako uparivanje ne uspe

| Poruka | Uzrok i rešenje |
| --- | --- |
| **Neispravan kod za uparivanje** | Nema takvog koda. Proverite cifre ili zatražite novi kod u UAVcast-Pro. |
| **Ovaj kod za uparivanje je istekao** | Prošlo je više od 5 minuta. Ponovo izaberite **Poveži se sa Fleet Manager-om** u UAVcast-Pro. |
| **Ovaj kod za uparivanje je već iskorišćen** | Kod je već iskorišćen, od vas ili od kolege. Pre novog uparivanja proverite dron na **Flota**. |
| **Licenca ne pripada nijednom članu ove organizacije** | Licenca na dronu pripada e-adresi koja nije član. Pozovite tu osobu ili zamolite podršku da doda e-adresu na vaš nalog. Pogledajte [Licence](https://docs.uavmatrix.com/sr/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licenca je istekla** / **Novac za licencu je vraćen** | Licenca na dronu više nije aktivna. Obnovite je ili aktivirajte drugu licencu u UAVcast-Pro. |
| **Ovaj dron je već uparen sa nekom organizacijom** | Dron pripada drugoj organizaciji. Prvo ga treba ukloniti tamo. Pogledajte [Uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/). |
| **Previše pokušaja. Sačekajte minut i pokušajte ponovo.** | Više od 10 provera koda ili 5 pokušaja uparivanja u minuti. Sačekajte minut. |

Više uzroka i provera: [Kod za uparivanje nije važeći ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/).

## Ponovno uparivanje istog drona

Ponovno uparivanje drona u **istu** organizaciju čuva njegovo ime, istoriju telemetrije i dodele strimova i samo obnavlja sertifikat. Potrebno je kada izaberete **Prekini vezu sa flotom** u UAVcast-Pro ili kada Fleet Manager prikaže **Potrebno ponovno uparivanje**. Pogledajte [Ponovo upariti dron](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/
