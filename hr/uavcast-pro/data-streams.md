# Tokovi podataka

> Napravite nadzorne ploče za Tokove podataka u UAVcast-Pro s grafikonima, mjeračima i pločicama za bilo koje MAVLink polje ili NAMED_VALUE_FLOAT vrijednost senzora, s pragovima, poviješću i uvozom ili izvozom JSON-a.

Tokovi podataka omogućuju vam da izradite vlastite nadzorne ploče telemetrije uživo. Dodajte brojčane pločice, linijske grafikone, mjerače, stupčane indikatore i svjetla statusa te svaki vežite uz bilo koju MAVLink vrijednost koju šalje kontroler leta ili bilo koji `NAMED_VALUE_FLOAT` signal sa senzora ili [injektora](https://docs.uavmatrix.com/hr/uavcast-pro/flight-controller/injectors/). Nadzorne ploče spremaju se na dronu, pa svi koji otvore web sučelje vide iste ploče. Otvorite **Tokovi podataka** u bočnoj traci.

Tipične primjene: zaslon operatera tereta s očitanjima senzora, panel LTE veze s RSRP-om i SINR-om ili ploča za bateriju i napajanje za duge letove.

![Stranica Tokovi podataka s porukom Još nema nadzornih ploča i gumbom Stvori nadzornu ploču](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Tokovi podataka prije prve nadzorne ploče. Gumb Stvori nadzornu ploču pokreće prvu.*

## Izrada nadzorne ploče

1. Odaberite **Stvori nadzornu ploču** (ili **Nova nadzorna ploča** ako već imate jednu), upišite **Naziv** i odaberite **Stvori**.
2. Odaberite **Uredi** za način uređivanja, zatim **Dodaj widget** i odaberite vrstu.
3. Na kartici **Izvor** potražite signal i odaberite ga. Zelena točka znači da stižu uzorci.
4. Naslov, jedinice i decimale postavite na **Prikaz**, granice i boje pragova na **Raspon**, a opcije grafikona na **Grafikon**. Odaberite **Spremi**.
5. Povucite widgete i promijenite im veličinu, zatim odaberite **Gotovo**.

Samo administratori mogu stvarati i uređivati nadzorne ploče. Korisnici samo za čitanje ih mogu pregledavati.

## Vrste widgeta

| Vrsta | Prikazuje |
| --- | --- |
| **Brojčana pločica** | Trenutna vrijednost, velika, s opcionalnim prefiksom i sufiksom. |
| **Sparkline** | Mali trend ispod vrijednosti. |
| **Linijski grafikon** | Jedan ili više signala kroz vremenski prozor. |
| **Mjerač** | Vrijednost na okrugloj skali s obojenim pragovima. |
| **Stupčani indikator** | Vrijednost kao stupac između minimuma i maksimuma. |
| **Status** | Obojeno stanje prema pragovima, na primjer OK / upozorenje / alarm. |
| **Tablica imenovanih vrijednosti** | Svaki `NAMED_VALUE_FLOAT` signal s **Vrijednost**, **Starost** i **Izv.** **Filtar** prihvaća podniz ili `*.glob`. |

Widget prikazuje **Zastarjelo** kad 5 sekundi nije stigao nijedan uzorak, a *Još nema uzoraka* kad signal nikad nije viđen.

## Signali

- **MAVLink polja**: svako numeričko polje koje šalje kontroler leta (stav, VFR HUD, baterija, GPS, početni položaj, RTK, failsafe, heartbeat i vrijednosti statusa) pojavljuje se automatski, s lako čitljivim nazivima i jedinicama gdje su poznate.
- **Imenovane vrijednosti**: `NAMED_VALUE_FLOAT` signali, prikazani kao `NAME@sysid:compid`, na primjer `LTE_RSRP@1:194`.

Upišite signal koji još ne šalje i pritisnite Enter da ga dodate. Tako ploču možete izraditi prije nego ožičite senzor. Ikonom olovke na odabranom izvoru dajte mu prikazni naziv.

## Opcije grafikona

| Opcija | Vrijednosti |
| --- | --- |
| **Prozor** | **1 min**, **5 min**, **15 min**, **1 sat** ili **Prilagođeno (sekunde)** |
| **Krivulja** | **Linearno**, **Glatko (monotono)**, **Stepenasto**, **Stepenasto prije**, **Stepenasto poslije**, **Bazni spline** |
| Ostalo | **Prikaži legendu**, **Prikaži mrežu**, **Debljina linije**, **Ispuna površine**, **Prikaži točke podataka**, **Referentne linije pragova**, **Oznaka y-osi** |

## Povijest

UAVcast-Pro na dronu čuva kratku povijest svakog signala (do 3600 uzoraka po signalu, otprilike sat vremena pri 1 Hz), pa su grafikoni ispunjeni čim otvorite nadzornu ploču, čak i nakon osvježavanja stranice.

## Dijeljenje nadzornih ploča

- **Izvezi JSON** kopira nadzornu ploču u međuspremnik.
- **Uvezi JSON** stvara nadzornu ploču iz zalijepljenog JSON-a. Koristite ga za kopiranje ploče na drugi dron.
- **Dupliciraj** i **Preimenuj** nalaze se na alatnoj traci; **Izbriši** briše nadzornu ploču i njezine widgete.
- **Cijeli zaslon** skriva ostatak sučelja, za zasebni monitor.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/data-streams/
