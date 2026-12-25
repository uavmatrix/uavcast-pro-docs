# Česta pitanja o aplikaciji Fleet Manager

> Odgovori na česta pitanja o aplikaciji Fleet Manager: broj dronova, licence, VPN, zemaljske stanice, ArduPilot i PX4, čuvanje podataka i premještanje dronova.

### Što mi treba za korištenje aplikacije Fleet Manager?

UAVmatrix račun i dronovi s UAVcast-Pro i aktiviranom licencom. Licencu svakog drona mora posjedovati član vaše organizacije. Pogledajte [Licence i mjesta](https://docs.uavmatrix.com/hr/fleet-manager/licenses/).

### Košta li Fleet Manager dodatno?

Ne. Fleet Manager je uključen u vašu licencu za UAVcast-Pro. Nema zasebne pretplate, a članovi tima su besplatni.

### Koliko dronova mogu upravljati?

Sama aplikacija Fleet Manager ne postavlja ograničenje. Svaki dron treba vlastitu aktivaciju licence za UAVcast-Pro, pa broj dronova ovisi o licencama i mjestima za uređaje koje posjedujete.

### Trebaju li članovi tima licencu?

Ne. Pozovite koliko god administratora i promatrača trebate. Pogledajte [Pozovite svoj tim](https://docs.uavmatrix.com/hr/fleet-manager/team/).

### Koje uloge postoje?

**Vlasnik**, **Administrator** i **Promatrač**. Ne postoji uloga „Član”. Pogledajte [Uloge i dopuštenja](https://docs.uavmatrix.com/hr/fleet-manager/team/roles-and-permissions/).

### Odakle dolazi kod za uparivanje?

Iz drona. U UAVcast-Pro otvorite **Upravljanje flotom → Povežite se s Fleet Managerom**. Prikazuje se 8-znamenkasti kod koji vrijedi 5 minuta. Unesete ga u Fleet Manager pod **Flota → Upari uređaj**. Pogledajte [Dodavanje prvog drona](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/).

### Radi li Fleet Manager preko 4G/LTE-a?

Da. Dron se spaja prema van na TCP 8883, pa radi i iza NAT-a mobilnog operatera bez javne IP adrese. Operater ne smije blokirati port 8883.

### Trebam li VPN?

Samo za slanje videa i telemetrije s dronova na zemaljske stanice preko aplikacije Fleet Manager. Karta, telemetrija, naredbe, misije, terminal i udaljeni pristup UAVcast-Pro rade i bez njega. Pogledajte [Mreža i VPN](https://docs.uavmatrix.com/hr/fleet-manager/network/).

### Može li jedna zemaljska stanica primati više dronova?

Može. Svaka [dodjela streama](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/) dobiva vlastiti blok portova na toj zemaljskoj stanici, s prostorom za drugu kameru i zvuk. Prvi dron koristi 5600 / 14550.

### Mogu li i dalje koristiti svoju ZeroTier ili Tailscale mrežu?

Može, ako ne trebate dodjele streamova aplikacije Fleet Manager. VPN možete odbiti pri uparivanju. Ako ga prihvatite, dron koji je već na Tailscale mreži prelazi na mrežu vaše organizacije. Dron na ZeroTier mreži zadržava svoju ZeroTier mrežu i pridružuje se mreži organizacije uz nju. ZeroTier se napušta tek kad ukinete uparivanje drona.

### Radi li s ArduPilotom i PX4?

Fleet Manager radi s bilo kojim MAVLink kontrolerom leta s kojim UAVcast-Pro radi, bio on ArduPilot ili PX4: karta uživo, telemetrija, status, terminal i dodjele streamova jednako rade. Kontrole načina leta koriste ArduPilot načine za Copter, Plane, Rover i Sub, a popis naredbi za misije prati ArduPilot nazive. Zato na PX4 načine mijenjajte i misije planirajte iz zemaljske stanice.

### Mogu li letjeti dronom samo iz aplikacije Fleet Manager?

Fleet Manager može mijenjati načine leta, armirati te pokretati, pauzirati i zaustavljati misije. Nije napravljen za ručno upravljanje palicama. Uvijek držite pilota s zemaljskom stanicom ili RC predajnikom pod kontrolom i poštujte lokalne propise.

### Koliko se čuva povijest leta?

Najdulje godinu dana, prema zadanim postavkama. Vlasnici i administratori mogu je skratiti na 7, 14, 30, 60 ili 90 dana ili na 6 mjeseci. Pogledajte [Povijest leta](https://docs.uavmatrix.com/hr/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Mogu li izvoziti zapise leta?

Ne, za sada. Fleet Manager reproducira letove na karti, ali ne izvozi datoteke niti sprema `.tlog`, DataFlash ili video.

### Šalje li Fleet Manager upozorenja e-poštom?

Još ne. Status je prikazan uživo na karti, popisu flote i stranicama dronova. Pogledajte [Statusni pokazatelji i obavijesti](https://docs.uavmatrix.com/hr/fleet-manager/alerts-and-status/).

### Što se događa kad dron izgubi vezu?

Nakon 20 sekundi bez podataka prikazuje se kao **IZVAN MREŽE**, a sam se ponovno spaja čim se veza vrati. Failsafe funkcije kontrolera leta odlučuju što letjelica radi. Fleet Manager pri gubitku veze ne šalje nikakve naredbe.

### Kako premjestiti dron u drugu organizaciju?

Uklonite ga iz trenutačne organizacije (time se briše njegova povijest u njoj), zatim ga upari u novu. Pogledajte [Uklanjanje ili prijenos drona](https://docs.uavmatrix.com/hr/fleet-manager/fleet/remove-or-transfer/).

### Kupio sam licence s drugom e-poštom. Što sada?

Pozovite tu e-poštu u organizaciju ili zamolite podršku da je doda kao dodatnu e-poštu za licencu na vašem računu. Pogledajte [Licence kupljene s drugom e-poštom](https://docs.uavmatrix.com/hr/fleet-manager/licenses/#licenses-bought-with-another-email).

### Postoji li mobilna aplikacija?

Postoji prikaz prilagođen telefonu u pregledniku: [Lite prikaz](https://docs.uavmatrix.com/hr/fleet-manager/lite-view/).

### Jesu li moji podaci sigurni?

Svaki dron ima vlastiti TLS klijentski certifikat, svaka organizacija ima vlastiti šifrirani VPN, a uloge se provjeravaju na poslužitelju. Pogledajte [Sigurnost i privatnost](https://docs.uavmatrix.com/hr/fleet-manager/security/).

Source: https://docs.uavmatrix.com/hr/fleet-manager/faq/
