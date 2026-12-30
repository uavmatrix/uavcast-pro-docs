# Prikaz Let

> Koristite prikaz Let u MavCraft GCS-u: HUD i njegove opcije, uređivač rasporeda HUD-a, meni desnim klikom na mapi i vozilu, i slojeve na mapi sa smernim linijama, oznakama i vazdušnim prostorom.

Prikaz Let je mesto gde pratite i upravljate vozilom. Mapa ispunjava ekran. HUD je u panelu u gornjem levom uglu, a traka poruka ide duž dna. Gornja traka prikazuje naziv vozila, firmver, stanje armovanja, režim leta, stanje GPS fiksa, bateriju i vezu.

![Prikaz Let sa povezanim multikopterom: HUD gore levo, mapa, traka telemetrije dole levo i kartice panela na desnoj strani](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Leva traka:** prebacujte se između Let, Plan, Konfiguracija, Parametri i Alati. Zapisi, Aplikacija i Pomoć su na dnu.
- **Desna traka:** otvara panele za podešavanje vozila. Pogledajte [Paneli za podešavanja](https://docs.uavmatrix.com/sr/mavcraft/settings/).
- **Traka telemetrije:** visina, brzina nad tlom, penjanje, pravac, razdaljina do početnog položaja, putna tačka, gas i struja. Isključite je pod **Mapa › Traka telemetrije** ako želite čistiju mapu.
- **Upravljanje letom** i **Gadžet** (gore desno) dodaju vaše instrumente. Pogledajte [Gadžeti](https://docs.uavmatrix.com/sr/mavcraft/gadgets/).
- **Mapa ili video u glavnom prikazu:** dvaput kliknite na HUD ili panel sa videom da ga zamenite sa glavnim prikazom.

## HUD

HUD je ekran kokpita: veštački horizont, lestvica propinjanja, traka pravca, trake brzine i visine i stavke stanja. Prevucite ga da ga pomerite, a ugao prevucite da mu promenite veličinu. Kliknite desnim tasterom za njegov meni.

Zakačite HUD za jedno vozilo pomoću **Zadrži HUD na ovom vozilu** (u meniju vozila desnim klikom), da izbor drugog vozila ne bi promenio HUD.

### Opcije HUD-a

Kliknite desnim tasterom na HUD (ili na video) da otvorite njegov meni:

| Opcija | Šta radi |
| --- | --- |
| **Preklapanje HUD-a: Pun, Minimalno, Isključeno** | Koliko HUD-a se crta preko videa. |
| **Glavni prikaz: Mapa ili Video** | Koji prikaz ispunjava ekran. |
| **Izmeni raspored HUD-a…** | Pomerite, promenite veličinu, sakrijte ili promenite stil svakog elementa. Pogledajte ispod. |
| **Korisničke stavke** | Dodajte dodatne vrednosti telemetrije na HUD. |
| **Boja neba i zemlje** | Promenite dve boje horizonta ili ih vratite na podrazumevane. |
| **Napon ćelija baterije** | Prikažite napon po ćeliji: isključeno, automatski iz napona ili zadati broj ćelija. |
| **Sintetička vizija** | Prikažite teren iza HUD-a, sa mapom postavljenom preko njega. |
| **Prikaži ikone** | Prikažite ili sakrijte trake veze i oznake početnog položaja i putnih tačaka. |
| **Trake brzine i visine** | Brzina nad tlom ili kroz vazduh, i visina iznad početnog položaja ili nivoa mora. |
| **Stavke HUD-a** | Prikažite ili sakrijte svaku stavku: pravac, brzinu, visinu, vezu, bočno odstupanje od putanje, valjanje i propinjanje, GPS, bateriju, bateriju 2, EKF, vibracije, stanje pre-arm provere, ugao napada, vetar, sat i poruke autopilota. |
| **Zameni mapu i video** | Zamenite prikaze (pritisnite **V**). |
| **Ceo ekran** | Ispunite prozor HUD-om ili videom. |

Meni ima i **Video** (izaberite tok, snimite ga ili ga otvorite u sopstvenom prozoru), **Statistika toka** i **Dodirnite za usmeravanje gimbala**. Ovo je opisano na kartici Video u [Paneli za podešavanja](https://docs.uavmatrix.com/sr/mavcraft/settings/#video).

### Uređivač rasporeda HUD-a

Izaberite **Izmeni raspored HUD-a…** da promenite HUD. Svaka vrsta vozila ima svoj raspored: multikopter, helikopter, avion, VTOL avion, rover, čamac, podmornica i ostalo. Prva promena daje toj vrsti sopstveni raspored. Kada nijedno vozilo nije povezano, uređivač prikazuje primerne vrednosti.

- **Pomerite** element prevlačenjem. **Promenite veličinu** s ugla. Držite **Alt** da ga postavite bez poravnanja na mrežu.
- **Sakrijte** element pomoću **Del** ili ikone oka u listi **Elementi**.
- **Poništi** i **Ponovi** pomoću **Ctrl+Z** i **Ctrl+Shift+Z**.
- Za svaki element možete da podesite boju, neprozirnost, pozadinu, veličinu, debljinu linije, konturu i veličinu i debljinu teksta. Lestvica propinjanja ima podešavanja za razmak, opseg, luk valjanja i oznake.
- **Kopiraj na…** daje ovaj raspored drugim vrstama vozila. **Izvezi** čuva raspored u fajl, a **Uvezi** učitava jedan.
- **Vrati na podrazumevano** vraća svaki element na podrazumevani položaj za tu vrstu vozila.
- **Dodaj vrednost** stavlja bilo koju vrednost telemetrije na HUD.

Pritisnite **Gotovo** da izađete iz uređivača.

![Uređivač rasporeda HUD-a za multikopter, sa listom Elementi desno](https://docs.uavmatrix.com/sr/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Meni HUD-a desnim klikom](https://docs.uavmatrix.com/sr/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Desni klik na mapu

Kliknite desnim tasterom bilo gde na mapi. Na vrhu menija su koordinate, visina i smer od vozila. Stavke kojima je potrebno vozilo u letu su zasivljene dok se jedno ne poveže.

| Opcija | Šta radi |
| --- | --- |
| **Leti ovde** | Šalje vozilo na ovu tačku, zadržavajući visinu. Prvo pregledajte. |
| **Leti ovde na visini…** | Isto, na visini koju izaberete. |
| **Leti na koordinate…** | Upišite položaj na koji treba leteti. |
| **Orbitiraj ovde…** | Kruži oko ove tačke: poluprečnik, smer, brzina i visina. Prevucite ručicu na mapi da promenite poluprečnik. |
| **Poleti…** | Poleti i izaberite visinu. Prvo pregledajte. |
| **Usmeri kameru ovde** | Usmerite vozilo i gimbal na ovu tačku. **Usmeri kameru na koordinate…** radi isto za upisani položaj. |
| **Snimi fotografiju sad** i **Gimbal** | Okinite kameru, ili usmerite gimbal pravo nadole ili napred. **Prestani da usmeravaš** briše cilj. |
| **Otisak kamere** | Nacrtajte šta kamera vidi, i jedan otisak po snimku da proverite preklapanje. |
| **Postavi početni položaj** | Postavite početni položaj ovde, ili postavite EKF početnu tačku za let bez GPS-a. |
| **Skoči na stavku misije** | Nastavite misiju od jedne od njenih stavki. |
| **Tačke interesovanja** | Dodajte tačku ovde, obrišite tačke, ili ih sačuvajte i učitajte kao fajl. |
| **Izmeri razdaljinu odavde** | Kliknite da postavite krajnju tačku. Kliknite ponovo ili pritisnite **Esc** da obrišete. |
| **Kopiraj koordinate** | Kopirajte položaj u decimalnim stepenima ili u stepenima, minutama i sekundama. |
| **Razdaljina od geoograde** | Nacrtajte prsten na poluprečniku geoograde oko početnog položaja. |
| **Simuliraj ovde** | Pokrenite ArduPilot simulator sa početnim položajem na ovom mestu. |

![Meni mape desnim klikom bez povezanog vozila](https://docs.uavmatrix.com/sr/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Desni klik na vozilo

Kliknite desnim tasterom na vozilo u listi flote da otvorite njegov meni. Stavke uključuju **Prikaži na mapi**, **Postavi kao aktivno**, **Zakači HUD**, **Konfiguracija**, **Parametri**, **Video**, **Naziv i boja**, stil i veličinu ikone, **Oznake vozila** i grupisanje.

## Slojevi na mapi

Kartica **Mapa** na desnoj ivici određuje šta se crta na mapi. Pogledajte [Paneli za podešavanja › Mapa](https://docs.uavmatrix.com/sr/mavcraft/settings/#map) za celu listu. Najčešće korišćeni slojevi su:

- **Smerne linije:** svaka linija ima sopstvenu boju i prikazuje se samo kada je korisna.

  - **Pravac** (crvena): kuda je okrenut nos.
  - **Nav** (zelena, dok je armovano): pravac koji autopilot želi.
  - **Putna tačka** (narandžasta, dok je armovano): smer do trenutne putne tačke.
  - **Kurs** (crna, iznad 1 m/s): smer kojim se vozilo zaista kreće.
  - **Krivina** (tirkizna): luk kojim vozilo leti pri trenutnoj brzini i nagibu.

- **Legenda:** mala tabela koja imenuje boju svake linije. Može da se sakrije, a da linije ostanu.

- **Strelica vetra:** smer i brzina vetra pored vozila, iz sopstvene procene vetra.

- **Ostala vozila:** crtaju linije i na drugim vozilima flote: isključeno, izabrana ili sva.

- **Oznake vozila:** prikazuju oznaku iznad svakog vozila sa njegovim nazivom, režimom, visinom, brzinom, baterijom ili vezom. Izaberite **Isključeno**, **Flota** ili **Uvek**.

- **Vazdušni prostor i aerodromi:** prikazuju aerodrome i njihove krugove, i proveravaju misije prema njima. Podaci o vazdušnom prostoru traže openAIP ključ, a lista aerodroma se preuzima pri prvom korišćenju.

- **Osnovna mapa:** izaberite dobavljača, uličnu ili satelitsku mapu i tamni stil tamo gde ga dobavljač nudi.

> **Pločice mape**
>
> Osnovna mapa učitava pločice od dobavljača koga izaberete. Ako nemate internet, preuzmite oblast za rad van mreže pod **Mapa › Mape van mreže** pre nego što krenete u teren, ili koristite server za pločice koji je vaš.

Source: https://docs.uavmatrix.com/sr/mavcraft/fly/
