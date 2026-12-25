# Tokovi podataka

> Pravite kontrolne table tokova podataka u UAVcast-Pro sa grafikonima, meračima i pločicama za bilo koje MAVLink polje ili NAMED_VALUE_FLOAT senzorsku vrednost, sa pragovima, istorijom i uvozom i izvozom JSON-a.

Tokovi podataka omogućavaju da pravite sopstvene kontrolne table telemetrije uživo. Dodajte numeričke pločice, linijske grafikone, merače, trake i svetlosne indikatore, i svaki povežite sa bilo kojom MAVLink vrednošću koju kontroler leta šalje ili bilo kojim `NAMED_VALUE_FLOAT` signalom sa senzora ili [injektora](https://docs.uavmatrix.com/sr/uavcast-pro/flight-controller/injectors/). Kontrolne table se čuvaju na dronu, pa svi koji otvore veb-interfejs vide iste table. Otvorite **Tokovi podataka** u bočnoj traci.

Tipične primene: ekran operatera tereta sa očitavanjima senzora, panel LTE veze sa RSRP i SINR vrednostima ili tabla za bateriju i napajanje za duge letove.

![Stranica Tokovi podataka sa porukom Još nema kontrolnih tabli i dugmetom Napravi kontrolnu tablu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Tokovi podataka pre prve kontrolne table: Napravi kontrolnu tablu pravi prvu.*

## Napravite kontrolnu tablu

1. Izaberite **Napravi kontrolnu tablu** (ili **Nova kontrolna tabla** ako već imate jednu), unesite **Naziv** i izaberite **Kreiraj**.
2. Izaberite **Izmeni** da uđete u režim izmene, zatim **Dodaj panel** i izaberite tip.
3. Na kartici **Izvor** potražite signal i izaberite ga. Zelena tačka znači da uzorci stižu.
4. Naslov, jedinice i decimale podesite na **Prikaz**, granice i pragove boja na **Opseg**, a opcije grafikona na **Grafikon**. Izaberite **Sačuvaj**.
5. Prevucite i promenite veličinu panela, pa izaberite **Gotovo**.

Kontrolne table mogu da prave i menjaju samo administratori. Korisnici samo za čitanje mogu da ih gledaju.

## Tipovi panela

| Tip | Prikazuje |
| --- | --- |
| **Numerička pločica** | Trenutna vrednost, velika, sa opcionalnim prefiksom i sufiksom. |
| **Mini grafikon** | Mala linija trenda ispod vrednosti. |
| **Linijski grafikon** | Jedan ili više signala kroz vremenski prozor. |
| **Merač** | Vrednost na kružnoj skali sa obojenim pragovima. |
| **Trakasti indikator** | Vrednost kao traka između min i maks. |
| **Status** | Obojeno stanje prema pragovima, na primer OK / upozorenje / alarm. |
| **Tabela imenovanih vrednosti** | Svaki signal `NAMED_VALUE_FLOAT` sa **Vrednost**, **Starost** i **Izv.**. **Filter** prihvata deo naziva ili `*.glob` obrazac. |

Panel prikazuje **Zastarelo** kad 5 sekundi nije stigao nijedan uzorak, a *Još nema uzoraka* kad signal nikad nije viđen.

## Signali

- **Polja MAVLink-a**: svako numeričko polje koje šalje kontroler leta (stav, VFR HUD, baterija, GPS, početni položaj, RTK, failsafe, heartbeat i vrednosti statusa) pojavljuje se automatski, sa prijateljskim nazivima i jedinicama gde su poznate.
- **Imenovane vrednosti**: signali `NAMED_VALUE_FLOAT`, prikazani kao `NAME@sysid:compid`, na primer `LTE_RSRP@1:194`.

Možete ukucati signal koji još ne šalje i pritisnuti Enter da ga dodate, pa tako pravite tablu pre nego što povežete senzor. Ikonicom olovke na izabranom izvoru dajte mu prikazni naziv.

## Opcije grafikona

| Opcija | Vrednosti |
| --- | --- |
| **Prozor** | **1 min**, **5 min**, **15 min**, **1 čas** ili **Prilagođeno (sekunde)** |
| **Kriva** | **Linearno**, **Glatko (monotono)**, **Stepenasto**, **Stepenasto pre**, **Stepenasto posle**, **Bazni spline** |
| Ostalo | **Prikaži legendu**, **Prikaži mrežu**, **Debljina linije**, **Ispuna površine**, **Prikaži tačke podataka**, **Referentne linije pragova**, **Oznaka Y-ose** |

## Istorija

UAVcast-Pro čuva kratku istoriju svakog signala na dronu (do 3600 uzoraka po signalu, otprilike jedan čas na 1 Hz), pa se grafikoni popune čim otvorite kontrolnu tablu, čak i posle osvežavanja stranice.

## Deljenje kontrolnih tabli

- **Izvezi JSON** kopira kontrolnu tablu u privremenu memoriju (clipboard).
- **Uvezi JSON** pravi kontrolnu tablu iz nalepljenog JSON-a. Koristite ga da kopirate tablu na drugi dron.
- **Dupliraj** i **Preimenuj** su na alatnoj traci; **Obriši** uklanja kontrolnu tablu i njene panele.
- **Ceo ekran** sakriva ostatak interfejsa, za namenski monitor.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/data-streams/
