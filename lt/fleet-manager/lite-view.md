# Supaprastintas rodinys

> Lite View – telefonui pritaikytas Fleet Manager valdymo ekranas: parko sąrašas, gyvi baterijos, GPS ir aukščio duomenys, skrydžio režimai bei misijos paleidimas, pristabdymas ir RTL.

**Lite Control** yra telefonui pritaikyta Fleet Manager versija lauke: dideli mygtukai, tik esminiai dalykai ir gyvi atnaujinimai per telefono mobiliuosius duomenis.

## Atidaryti Lite rodinį

Telefone prisijunkite prie Fleet Manager, atidarykite meniu ir pasirinkite **Parkas → Supaprastintas rodinys**. Taip pat galite eiti tiesiai į `https://fleet-manager.uavmatrix.com/lite`. Pridėkite jį prie pagrindinio ekrano, kad vienu bakstelėjimu pasiektumėte.

## Parko sąrašas

Sąraše rodomi visi dronai su jų būsena ir baterija (oranžinė – mažiau nei 40%, raudona – mažiau nei 20%), rodiklis **Duomenys atnaujinami realiuoju laiku** ir skaičius **n prisijungę / n iš viso**. Bakstelėkite droną, kad atidarytumėte jo valdymo ekraną.

![Lite view parko sąrašas telefone su keliais dronais, būsena ir baterija](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Lite view telefone (390 × 844): parko sąrašas su 33 prisijungusiais iš 46, skrydžio režimu ir baterija kiekvienam droniui.*

## Drono ekranas

- Juostos **Aparatas armuotas** ir **Failsafe aktyvus**.
- Kortelės **Akumuliatorius**, **GPS**, **Aukštis** ir **Greitis**.
- **Įrenginio ID**, **Organizacija**, **Padėtis** ir **Rodyti visą informaciją** (atidaro pilną drono puslapį).

![Lite view drono ekranas su armavimo juosta, būsenos kortelėmis ir valdymo mygtukais](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite view armuoto drono ekranas AUTO režime: juosta Aparatas armuotas, kortelės Akumuliatorius, GPS, Aukštis ir Greitis bei režimo ir misijos valdikliai.*

### Saugos būsena

Lite rodinys rodo **ARMUOTA** (*Varikliai įjungti – būkite atsargūs*) arba **DISARMUOTA** (*Saugu prieiti*), tačiau armavimo ar disarmavimo mygtuko neturi. **Saugumo sumetimais armuoti ir disarmuoti reikėtų per antžeminę valdymo stotį (QGC, Mission Planner).**

### Skrydžio režimas (savininkas ir administratorius)

**Greitoji prieiga** rodo režimus, kuriuos dažniausiai naudojate šiam aparato tipui, o **Visi režimai** – pilną sąrašą. Saugūs režimai perjungiami po paprasto patvirtinimo. Navigacijos ir pavojingi režimai klausia **Pakeisti į *MODE*?** su griežtesne patikra, kaip [valdymo skydelyje](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/#flight-mode).

### Misijų valdymas (savininkas ir administratorius)

Misijai, kuri jau yra drone:

- **Pradėti** / **Tęsti**, **Pristabdyti**, **RTL** ir **Sustabdyti**, kiekvienas su patvirtinimu. Roveriai pristabdo ir sustabdo naudodami HOLD vietoj LOITER.
- **Peršokti į maršruto tašką**: pasirinkite numerį mygtukais − ir +, tada **Peršokti į WP n**. Eigą rodo užrašas **Dabar maršruto taške n**.
- **Atnaujinti misijos duomenis** perkrauna misiją iš drono.

Jei drone misijos nėra, matote **Misija neįkelta**. Pirmiausia įkelkite vieną iš [Misijų](https://docs.uavmatrix.com/lt/fleet-manager/missions/) kompiuteryje.

Source: https://docs.uavmatrix.com/lt/fleet-manager/lite-view/
