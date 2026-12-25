# Dodavanje prvog drona

> Uparite dron s UAVcast-Pro i svojom organizacijom u aplikaciji Fleet Manager 8-znamenkastim kodom, odaberite pristup VPN-u i vidite dron uživo na karti flote.

Uparivanje povezuje jedan dron s UAVcast-Pro s vašom organizacijom. Nakon uparivanja dron održava vezu autenticiranu certifikatom s aplikacijom Fleet Manager i sam se ponovno spaja nakon ponovnog pokretanja ili promjene mreže. Svaki dron uparujete jednom, a to traje otprilike dvije minute.

Radite u dvije kartice preglednika: web sučelje UAVcast-Pro na dronu i aplikacija Fleet Manager. Držite obje otvorene.

## Prije početka

- **UAVcast-Pro instaliran s aktiviranom licencom.** UAVcast-Pro ne počinje uparivanje bez nje i prikazuje poruku **Nije pronađena važeća licenca. Prvo aktivirajte licencu.** Pogledajte [Aktivirajte licencu](https://docs.uavmatrix.com/hr/get-started/license-activation/).
- **Licencu posjeduje član vaše organizacije.** Fleet Manager uspoređuje e-poštu vlasnika licence u UAVmatrix trgovini s e-poštama vaših članova. Pogledajte [Licence i mjesta](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).
- **Uloga vlasnika ili administratora** u organizaciji. Promatrači ne vide **Upari uređaj**. Pogledajte [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/).
- **Internet na dronu** preko Etherneta, Wi-Fi-ja ili mobilnog modema, s dopuštenim izlaznim HTTPS-om (TCP 443) i otvorenim TCP portom **8883**. Port 8883 nosi šifriranu MQTT vezu s aplikacijom Fleet Manager.
- **Aktualno izdanje UAVcast-Pro 6.** Uparivanje se pokreće iz **Upravljanje → Upravljanje flotom** u UAVcast-Pro. Armiranje i disarmiranje te kalibracija prije leta iz aplikacije Fleet Manager trebaju UAVcast-Pro 6.3.0_rc13 ili noviji. Fleet Manager ih označava oznakom verzije na starijim dronovima.

## Uparivanje drona

1. **Dohvatite kod za uparivanje u UAVcast-Pro.** Otvorite web sučelje drona. U bočnoj traci pod **Upravljanje** odaberite **Upravljanje flotom**, zatim **Povežite se s Fleet Managerom**. UAVcast-Pro prikazuje 8-znamenkasti **Kod za uparivanje**, odbrojavanje **Istječe za** i poruku **Čeka se da Manager potvrdi uparivanje...**

   ![Kartica UAVcast-Pro Povežite se s Fleet Managerom s gumbom Povežite se s Fleet Managerom](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Upravljanje flotom prije uparivanja. Odabirom Povežite se s Fleet Managerom prikazuje se 8-znamenkasti kod, odbrojavanje Istječe za i poruka Čeka se da Manager potvrdi uparivanje...*

   > **Kod vrijedi 5 minuta**
   >
   > Ako odbrojavanje istekne prije nego ga unesete, ponovno odaberite **Povežite se s Fleet Managerom**. Uvijek unesite kod koji je trenutačno na zaslonu: UAVcast-Pro čeka samo njegov najnoviji kod.

2. **Otvorite Upari uređaj u aplikaciji Fleet Manager.** Idite na **Flota** i odaberite **Upari uređaj**. Otvara se čarobnjak **Upari dron**.

3. **Odaberite organizaciju.** Na koraku **Organizacija** odaberite organizaciju kojoj ovaj dron treba pripadati i odaberite **Nastavi**. Popis prikazuje samo organizacije u kojima ste vlasnik ili administrator. Ako imate samo jednu, Fleet Manager je sam odabere i preskače ovaj korak.

4. **Unesite kod.** Na koraku **Kod za uparivanje** upišite 8 znamenki i odaberite **Nastavi**. Fleet Manager pretražuje kod i prelazi na **Potvrdite uređaj**.

   ![Čarobnjak Upari dron na koraku Kod za uparivanje s unesenim 8-znamenkastim kodom](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flota → Upari uređaj, korak Kod za uparivanje, s trakom napretka koja pokazuje da je Organizacija završena.*

5. **Potvrdite uređaj.** Provjerite podatke koje je poslao UAVcast-Pro: **Naziv**, **Naziv hosta**, **OS**, **Arhitektura** i **Verzija UAVcasta**. Provjerite odgovaraju li dronu ispred vas, zatim odaberite **Dovrši uparivanje**. Ako je u vašoj organizaciji uključen VPN, gumb glasi **Nastavi** i sljedeći korak je VPN.

   ![Korak Potvrdite uređaj s popisom naziva, naziva hosta, OS-a, arhitekture i verzije UAVcasta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Korak Potvrdite uređaj: provjerite da se naziv, naziv hosta, arhitektura i Verzija UAVcasta podudaraju s dronom ispred vas.*

6. **Odaberite pristup VPN-u (samo ako je VPN uključen).** Korak **VPN veza** pojavljuje se kad organizacija ima [uključen VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/). S uključenim VPN-om zemaljske stanice na mreži vaše organizacije primaju video i telemetriju ovog drona izravno, preko 4G-a, Wi-Fi-ja ili satelita, bez prosljeđivanja portova.

   - **Uključi VPN za ovaj dron** je označeno prema zadanim postavkama. UAVcast-Pro se pridružuje VPN-u vaše organizacije odmah nakon uparivanja.
   - Ako je dron već na Tailscale mreži, Fleet Manager prikazuje **Otkrivena je postojeća VPN veza** s poslužiteljem i IP adresom te mreže. Okvir se mijenja u **Zamijeni postojeći VPN mrežom Fleet Managera** i nije označen. Označite ga samo ako želite da dron napusti trenutačnu mrežu.

   Odaberite **Dovrši uparivanje**.

   ![Korak VPN veza s označenom opcijom Uključi VPN za ovaj dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Korak VPN veza s tri navedene prednosti i označenom opcijom Uključi VPN za ovaj dron.*

   > **Zamjena VPN-a može prekinuti SSH sesiju**
   >
   > Ako zamijenite postojeću Tailscale vezu, a vaša trenutačna SSH ili web sesija prema dronu ide preko nje, sesija će prekinuti. Prije nego nastavite spojite se na dron preko lokalne mreže ili poslije koristite njegovu novu VPN adresu.

7. **Imenujte dron.** Pojavljuje se **Uparivanje je dovršeno!** s poljem **Naziv drona**. Upišite naziv koji će vaš tim prepoznati na karti, na primjer registracijsku oznaku letjelice ili „Survey-14”, zatim odaberite **Spremi**. Naziv se sinkronizira s UAVcast-Pro kad je dron na mreži. Odaberite **Prikaži dron** da otvorite njegovu stranicu.

   ![Ekran Uparivanje je dovršeno s poljem Naziv drona i gumbom Prikaži dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Uparivanje je dovršeno! s poljem Naziv drona uređenim u registracijsku oznaku.*

Za to vrijeme UAVcast-Pro, koji provjerava svakih 5 sekundi, dobiva certifikat drona i postavke veze (te VPN ključ, ako ste odabrali VPN). Njegova stranica Upravljanje flotom prelazi na **Povezano**.

## Provjera veze

Dron se pojavi na **Flota** i **Karta flote** unutar nekoliko sekundi. Njegova oznaka pokazuje:

| Oznaka | Značenje |
| --- | --- |
| **UPARIVANJE** | Fleet Manager je izdao certifikat i čeka prvi heartbeat drona. |
| **NA MREŽI** | Dron je spojen. UAVcast-Pro šalje heartbeat svakih 5 sekundi. |
| **IZVAN MREŽE** | Ništa nije primljeno 20 sekundi. Kartica prikazuje kad je dron posljednji put viđen. |

Ako oznaka ostane na **UPARIVANJE** ili prijeđe u **IZVAN MREŽE**, provjerite s drona može li doseći Fleet Manager na portu 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Redak koji završava s `succeeded!` znači da je port otvoren. Sve drugo upućuje na vatrozid ili mobilnog operatera koji blokira port. Pogledajte [Dron izvan mreže u aplikaciji Fleet Manager](https://docs.uavmatrix.com/hr/troubleshooting/drone-offline-fleet-manager/).

## Slanje videa i telemetrije zemaljskoj stanici

Uparivanje ne pokreće nijedan stream. Da letite iz QGroundControl ili Mission Planner, [spojite zemaljsku stanicu](https://docs.uavmatrix.com/hr/fleet-manager/connect-gcs/) na VPN i dodajte [dodjelu streama](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/). Fleet Manager daje svakoj dodjeli vlastiti blok portova (za video, prostor za drugu kameru i zvuk te za telemetriju), pa više dronova može istovremeno slati na jednu zemaljsku stanicu. Prvi dron koristi zadane portove 5600 i 14550. Ostale pročitajte u stupcu **Portovi** dodjele.

## Ako uparivanje ne uspije

| Poruka | Uzrok i rješenje |
| --- | --- |
| **Neispravan kod za uparivanje** | Nema takvog koda. Provjerite znamenke ili u UAVcast-Pro zatražite novi kod. |
| **Ovaj je kod za uparivanje istekao** | Prošlo je više od 5 minuta. U UAVcast-Pro ponovno odaberite **Povežite se s Fleet Managerom**. |
| **Ovaj je kod za uparivanje već iskorišten** | Kod je već iskoristio vi ili kolega. Prije ponovnog uparivanja provjerite dron pod **Flota**. |
| **Nijedan član ove organizacije nije vlasnik licence** | Licenca na dronu pripada e-pošti koja nije član. Pozovite tu osobu ili zamolite podršku da doda e-poštu na vaš račun. Pogledajte [Licence](https://docs.uavmatrix.com/hr/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licenca je istekla** / **Za licencu je vraćen novac** | Licenca na dronu više nije aktivna. Obnovite je ili u UAVcast-Pro aktivirajte drugu licencu. |
| **Ovaj je dron već uparen s organizacijom** | Dron pripada drugoj organizaciji. Prvo ga tamo uklonite. Pogledajte [Uklanjanje ili prijenos drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/). |
| **Previše pokušaja. Pričekajte minutu i pokušajte ponovno.** | Više od 10 provjera koda ili 5 pokušaja uparivanja u minuti. Pričekajte minutu. |

Više uzroka i provjera: [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/).

## Ponovno uparivanje istog drona

Ponovno uparivanje drona u **istu** organizaciju zadržava njegov naziv, povijest telemetrije i dodjele streamova te samo obnavlja certifikat. Trebate to nakon što u UAVcast-Pro odaberete **Prekini vezu s flotom** ili kad aplikacija Fleet Manager prikaže **Potrebno ponovno uparivanje**. Pogledajte [Ponovno uparivanje drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/
