# Mapa uživo

> Pratite svaki dron u floti na jednoj mapi uživo, sa prstenovima statusa, linijama pravca, tragovima od 5 minuta, režimom praćenja i slojevima vazdušnog prostora OpenAIP.

**Mapa flote** (u bočnoj traci **Pregled → Mapa flote**) prikazuje svaki dron u izabranoj organizaciji na jednoj mapi, ažuriranu uživo kako stiže telemetrija. Namenjena je kontrolnoj sobi: ostavite je otvorenu i odmah vidite koje letelice lete, kuda su okrenute i kojima je potrebna pažnja.

![Mapa flote sa mnogo obojenih oznaka dronova, linijama pravca i tragovima leta iznad regiona](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Mapa flote u tamnom stilu iznad luke Roterdam: svaki dron u svojoj boji sa linijom pravca i tragom, a sive oznake van mreže prikazuju koliko je prošlo od poslednjeg viđenja.*

## Čitanje oznake

Svaki dron je iscrtan u sopstvenoj boji, sa ikonicom za tip vozila: kvadrokopter, heksakopter, avion, VTOL, rover, brod ili podmornica. Prstenovi i oznake oko markera ukazuju na probleme:

| Na oznaci | Značenje |
| --- | --- |
| Boja drona, bez prstena | Na mreži i ispravan. |
| Siva oznaka, sivi isprekidani prsten i oznaka sata | **Van mreže**: ništa nije primljeno 20 sekundi. |
| Narandžasti prsten sa oznakom **!** | **NEMA MAVLINK-A**: UAVcast-Pro je na mreži, ali 10 sekundi nije dobio telemetriju od kontrolera leta. Proverite vezu sa kontrolerom leta. |
| Crveni isprekidani prsten | **GPS izgubljen**: nema satelita ili fiksa. |
| Žuti isprekidani prsten | **Slab GPS**: manje od 6 satelita ili samo 2D fiks. |
| Oznaka **H** | Početni položaj drona, postavlja se kada se armuje. Pređite mišem da vidite njegovu visinu (AMSL). |

Oznaka sama po sebi ne pokazuje da li je dron armovan ili disarmovan. Otvorite iskačući prozor ili [kontrolni panel](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/) da vidite **Armovano**.

Natpis pored oznake glasi `Name • FLIGHTMODE`, uz dodatke **NEMA MAVLINK-A**, **NEMA GPS-A** ili **SLAB GPS** kada važe, odnosno `Name • OFFLINE • 5 mins ago` za dron van mreže.

### Linija pravca i trag

- **Linija pravca** je isprekidana linija u boji drona koja pokazuje kuda gleda nos. Sakrivena je kada je dron van mreže.
- **Trag leta** prikazuje poslednjih **5 minuta** putanje, kao isprekidanu liniju u boji drona (siva kada je van mreže). Nova tačka se dodaje otprilike na svakih 11 m kretanja.

## Iskačući prozor drona

Izaberite oznaku da otvorite njen iskačući prozor: ime, organizaciju i status, zatim **Baterija**, **Visina**, **Režim**, **Armovano**, **GPS** (sateliti i tip fiksa: No Fix, 2D, 3D, DGPS ili RTK), **Signal** i, kada je van mreže, **Poslednji put viđen**. Pojavljuje se i poslednja statusna poruka sa kontrolera leta, što je često najbrži način da pročitate razlog neuspele provere pre armovanja.

**Signal** je vreme kruženja između aplikacije Fleet Manager i drona, meri se na svakih 10 sekundi: odlično ispod 100 ms, dobro ispod 300 ms, zadovoljavajuće ispod 600 ms, a loše iznad toga ili posle tri propuštena odgovora.

![Iskačući prozor drona na mapi sa redovima baterije, visine, režima, armovanja, GPS-a i signala i dugmadima Prati, Istorija i Komande](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Iskačući prozor za armovan dron za snimanje terena u režimu AUTO: Baterija 71 %, Visina 85,5 m, GPS 20 satelita (3D), Signal 61 ms (Odličan), sa dugmadima Prati, Istorija i Komande.*

Tri dugmeta:

- **Prati** drži dron u vidnom polju. Pogledajte dole.
- **Istorija** otvara [istoriju letova](https://docs.uavmatrix.com/sr/fleet-manager/map/flight-history/) za ovaj dron.
- **Komande** otvara [kontrolni panel drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remote-control/).

## Praćenje drona

U iskačućem prozoru izaberite **Prati**. Mapa se uvećava (najmanje do nivoa 14) i centrira se na dron, a zatim se pomera samo kada se dron približi ivici ekrana, pa mapa ne treperi. Pojaviće se baner **Praćenje: *ime***; izaberite njegov **X** ili **Prekini praćenje** da biste zaustavili. Otvaranje **Istorije** takođe prekida praćenje.

![Mapa koja prati jedan dron sa banerom Praćenje na vrhu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Režim praćenja fiksnog krila koje snima koridor, sa banerom Praćenje i tragom iza njega.*

## Dronovi bez GPS-a

Dronovi koji su na mreži, ali još nemaju položaj, navedeni su u okviru **dronovi bez GPS-a** na mapi. Izaberite jedan da otvorite njegov kontrolni panel. Brojač **n dronova na mapi** pokazuje koliko ih je ucrtano.

## Podešavanja mape

Izaberite dugme zupčanika u gornjem desnom uglu da otvorite **Podešavanja mape**. Vaši izbori se čuvaju u ovom pregledaču.

| Odeljak | Opcija | Podrazumevano |
| --- | --- | --- |
| **Slojevi** | **Slojevi vazdušnog prostora**: zabranjeni vazdušni prostor, aerodromi, heliodromi | Isključeno |
| **Filter dronova** | **Svi dronovi**, **Samo na mreži** ili **Samo van mreže** | Svi dronovi |
| **Opcije markera** | **Linija pravca** | Uključeno |
|  | **Oznaka markera**: ime na oznakama | Uključeno |
|  | **Uvek vidljivo**: prikazuje natpis stalno umesto pri prelasku mišem | Uključeno |
|  | **Trag leta**: skorašnja putanja leta (poslednjih 5 min) | Uključeno |
| **Stil mape** | **Satelit**, **Svetla** ili **Tamna** | Tamna |

![Panel Podešavanja mape sa slojevima, filterom dronova, opcijama markera i stilom mape](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Podešavanja mape sa uključenim Slojevi vazdušnog prostora, Filter dronova postavljen na Samo na mreži i Stil mape Satelit.*

> **Za gusto opterećenu mapu**
>
> Ako je na jednom području 20 i više dronova, isključite **Uvek vidljivo** da se natpisi pojavljuju samo pri prelasku mišem, a izaberite **Samo na mreži** da sakrijete parkirane letelice.

## Slojevi vazdušnog prostora

**Slojevi vazdušnog prostora** iscrtavaju zabranjeni vazdušni prostor, aerodrome i heliodrome iz OpenAIP-a preko mape. Sloj se pojavljuje pri nivou uvećanja 7 i većem. To je jedan zajednički sloj; kategorije ne možete uključivati odvojeno.

> **Ne zamenjuje zvanične provere vazdušnog prostora**
>
> Sloj vazdušnog prostora služi za pregled situacije. Pre svakog leta proverite NOTAM-ove i nacionalnu mapu dronova ili UTM servis.

Source: https://docs.uavmatrix.com/sr/fleet-manager/map/
