# Prikaz Let

> Koristite prikaz Let u MavCraft GCS-u: HUD i njegove opcije, uređivač rasporeda HUD-a, izbornike desnim klikom na karti i na vozilu te smjerne linije, oznake i zračni prostor na karti.

Prikaz Let služi za praćenje i upravljanje vozilom. Karta ispunjava cijeli zaslon. HUD se nalazi u panelu u gornjem lijevom kutu, a traka poruka ide uz dno. Gornja traka prikazuje naziv vozila, firmver, stanje armiranja, način leta, GPS fiks, bateriju i vezu.

![Prikaz Let s povezanim multikopterom: HUD u gornjem lijevom kutu, karta, traka telemetrije dolje lijevo i kartice bočnih ploča desno](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Lijeva traka:** prebacivanje između Let, Plan, Konfiguracija, Parametri i Alati. Zapisi, Aplikacija i Pomoć nalaze se pri dnu.
- **Desna traka:** otvara bočne ploče postavki vozila. Pogledajte [Bočne ploče postavki](https://docs.uavmatrix.com/hr/mavcraft/settings/).
- **Traka telemetrije:** visina, brzina nad tlom, penjanje, smjer, udaljenost do početnog položaja, putna točka, gas i struja. Isključite je pod **Karta › Traka telemetrije** ako želite jasniju kartu.
- **Upravljanje letom** i **Gadget** (gore desno) dodaju vaše instrumente. Pogledajte [Gadgeti](https://docs.uavmatrix.com/hr/mavcraft/gadgets/).
- **Karta ili video u glavnom prikazu:** dvaput kliknite panel HUD-a ili videa da ga zamijenite s glavnim prikazom.

## HUD

HUD je kokpitni zaslon: umjetni horizont, ljestve nagiba, traka smjera, trake brzine i visine te stavke statusa. Povucite ga da ga premjestite, a povucite kut da promijenite veličinu. Desnom tipkom miša kliknite ga za izbornik.

HUD možete vezati uz jedno vozilo pomoću **Zadrži HUD na ovom vozilu** (u izborniku vozila desnim klikom), pa ga odabir drugog vozila neće pomaknuti.

### Opcije HUD-a

Desnom tipkom miša kliknite HUD (ili video) da otvorite njegov izbornik:

| Opcija | Što radi |
| --- | --- |
| **Prekrivanje HUD-om: Potpuno, Minimalno, Isključeno** | Koliko se HUD crta preko videa. |
| **Glavni prikaz: Karta ili Video** | Koji prikaz ispunjava zaslon. |
| **Uredi raspored HUD-a…** | Premješta, mijenja veličinu, skriva ili mijenja izgled svakog elementa. Pogledajte u nastavku. |
| **Korisničke stavke** | Dodaje dodatne vrijednosti telemetrije na HUD. |
| **Boja neba i tla** | Mijenja dvije boje horizonta ili ih vraća na zadano. |
| **Napon ćelija baterije** | Prikazuje volte po ćeliji: isključeno, automatski iz napona ili zadani broj ćelija. |
| **Sintetički vid** | Prikazuje teren iza HUD-a, s kartom položenom preko njega. |
| **Prikaži ikone** | Prikazuje ili skriva trake veze te oznake početnog položaja i putnih točaka. |
| **Trake brzine i visine** | Brzina nad tlom ili kroz zrak, te visina iznad početnog položaja ili iznad razine mora. |
| **Stavke HUD-a** | Prikazuje ili skriva svaku stavku: smjer, brzinu, visinu, vezu, bočno odstupanje od putanje, valjanje i propinjanje, GPS, bateriju, bateriju 2, EKF, vibracije, status PreArm-a, napadni kut, vjetar, sat i poruke autopilota. |
| **Zamijeni kartu i video** | Zamijeni prikaze (pritisnite **V**). |
| **Cijeli zaslon** | Ispunjava prozor HUD-om ili videom. |

Izbornik ima i **Video** (odaberite tok, snimite ga ili ga otvorite u vlastitom prozoru), **Statistika toka** i **Dodirni za usmjeravanje gimbala**. Ovo je obrađeno na kartici Video u [Bočnim pločama postavki](https://docs.uavmatrix.com/hr/mavcraft/settings/#video).

### Uređivač rasporeda HUD-a

Odaberite **Uredi raspored HUD-a…** da promijenite HUD. Svaka vrsta vozila ima vlastiti raspored: multikopter, helikopter, avion, VTOL avion, rover, čamac, podmornica i ostalo. Vaša prva promjena daje toj vrsti vlastiti raspored. Bez povezanog vozila uređivač prikazuje primjerne vrijednosti.

- **Premjestite** element povlačenjem. **Promijenite mu veličinu** povlačenjem kuta. Držite **Alt** da ga postavite bez prilijepljivanja na mrežu.
- **Sakrij** element tipkom **Del** ili ikonom oka na popisu **Elementi**.
- **Poništi** i **Ponovi** pomoću **Ctrl+Z** i **Ctrl+Shift+Z**.
- Za svaki element možete postaviti boju, neprozirnost, pozadinu, veličinu, debljinu linije, obrub te veličinu i debljinu teksta. Ljestve nagiba imaju postavke razmaka, raspona, luka valjanja i oznaka podjele.
- **Kopiraj na…** daje ovaj raspored drugim vrstama vozila. **Izvezi** sprema raspored u datoteku, a **Uvezi** učitava jedan.
- **Vrati na zadano** vraća svaki element za tu vrstu vozila.
- **Dodaj vrijednost** stavlja bilo koju vrijednost telemetrije na HUD.

Pritisnite **Gotovo** da napustite uređivač.

![Uređivač rasporeda HUD-a za multikopter, s popisom Elementi desno](https://docs.uavmatrix.com/hr/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Izbornik HUD-a desnim klikom](https://docs.uavmatrix.com/hr/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Desni klik na karti

Desnom tipkom miša kliknite bilo gdje na karti. Na vrhu izbornika prikazuju se koordinate te visina i smjer od vozila. Stavke koje trebaju letjeće vozilo zasivljene su dok se jedno ne poveže.

| Opcija | Što radi |
| --- | --- |
| **Leti ovdje** | Šalje vozilo na ovu točku, zadržavajući njegovu visinu. Prvo pregled. |
| **Leti ovdje na visini…** | Isto, na visini koju odaberete. |
| **Leti na koordinate…** | Upišite položaj na koji treba letjeti. |
| **Kruži ovdje…** | Kruži oko ove točke: polumjer, smjer, brzina i visina. Povucite ručicu na karti da promijenite polumjer. |
| **Polijeti…** | Polijeti i odaberite visinu. Prvo pregled. |
| **Usmjeri kameru ovdje** | Usmjerava vozilo i gimbal na ovu točku. **Usmjeri kameru na koordinate…** radi isto za upisani položaj. |
| **Snimi fotografiju sad** i **Gimbal** | Okida kameru ili gleda ravno dolje ili naprijed. **Prestani usmjeravati** briše cilj. |
| **Otisak kamere** | Crta što kamera vidi, i jedan otisak po fotografiji radi provjere preklapanja. |
| **Postavi početni položaj** | Postavlja početni položaj ovdje ili ishodište EKF-a za let bez GPS-a. |
| **Skoči na stavku misije** | Nastavlja misiju od jedne od njezinih stavki. |
| **Točke interesa** | Dodaje točku ovdje, briše točke ili ih sprema i učitava kao datoteku. |
| **Izmjeri udaljenost od ovdje** | Kliknite za postavljanje krajnje točke. Kliknite ponovno ili pritisnite **Esc** za brisanje. |
| **Kopiraj koordinate** | Kopira položaj kao decimalne stupnjeve ili stupnjeve, minute i sekunde. |
| **Udaljenost od geoograde** | Crta prsten na polumjeru geoograde oko početnog položaja. |
| **Simuliraj ovdje** | Pokreće ArduPilot simulator s početnim položajem na ovom mjestu. |

![Izbornik desnim klikom na karti bez povezanog vozila](https://docs.uavmatrix.com/hr/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Desni klik na vozilu

Desnom tipkom miša kliknite vozilo na popisu flote da otvorite njegov izbornik. Stavke uključuju **Prikaži na karti**, **Postavi kao aktivno**, **Prikvači HUD**, **Konfiguracija**, **Parametri**, **Video**, **Naziv i boja**, stil i veličinu ikone, **Oznake vozila** i grupiranje.

## Slojevi karte

Kartica **Karta** na desnom rubu određuje što se crta na karti. Potpuni popis pogledajte u [Bočne ploče postavki › Karta](https://docs.uavmatrix.com/hr/mavcraft/settings/#map). Najčešće korišteni slojevi su:

- **Linije smjera:** svaka linija ima vlastitu boju i prikazuje se samo kad je korisna.

  - **Smjer** (crveno): kamo je okrenut nos.
  - **Nav** (zeleno, dok je armirano): smjer koji autopilot želi.
  - **Putna točka** (narančasto, dok je armirano): smjer do trenutačne putne točke.
  - **Smjer kretanja** (crno, iznad 1 m/s): smjer kojim se vozilo zapravo kreće.
  - **Zavoj** (cijan): luk kojim vozilo leti pri trenutačnoj brzini i nagibu u zavoju.

- **Legenda:** mali ključ koji imenuje boju svake linije. Možete je sakriti, a da linije ostanu vidljive.

- **Strelica vjetra:** smjer i brzina vjetra uz vozilo, prema vlastitoj procjeni vjetra.

- **Ostala vozila:** crtaju linije i na drugim vozilima flote: isključeno, odabrana ili sva.

- **Oznake vozila:** prikazuju oznaku iznad svakog vozila s njegovim nazivom, načinom, visinom, brzinom, baterijom ili vezom. Odaberite **Isključeno**, **Flota** ili **Uvijek**.

- **Zračni prostor i zračne luke:** prikazuju zračne luke i njihove krugove te provjeravaju misije u odnosu na njih. Podaci o zračnom prostoru trebaju openAIP ključ, a popis zračnih luka preuzima se pri prvoj upotrebi.

- **Osnovna karta:** odaberite pružatelja, vrstu karte (ulična ili satelitska) i tamni stil tamo gdje ga pružatelj ima.

> **Pločice karte**
>
> Osnovna karta učitava pločice od pružatelja kojeg odaberete. Ako nemate internetsku vezu, prije odlaska na teren preuzmite područje za rad bez interneta pod **Karta › Izvanmrežne karte** ili koristite poslužitelj pločica koji sami posjedujete.

Source: https://docs.uavmatrix.com/hr/mavcraft/fly/
