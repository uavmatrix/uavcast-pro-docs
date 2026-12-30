# Česta pitanja o aplikaciji Fleet Manager

> Odgovori na česta pitanja o aplikaciji Fleet Manager: broj dronova, licence, VPN, zemaljske stanice, ArduPilot i PX4, čuvanje podataka i premeštanje dronova.

### Šta mi je potrebno za rad u aplikaciji Fleet Manager?

UAVmatrix nalog i dronovi sa programom UAVcast-Pro i aktiviranom licencom. Licenca svakog drona mora da bude u vlasništvu člana vaše organizacije. Pogledajte [Licence i mesta](https://docs.uavmatrix.com/sr/fleet-manager/licenses/).

### Da li aplikacija Fleet Manager dodatno košta?

Ne. Fleet Manager je uključen u licencu za UAVcast-Pro. Nema posebne pretplate, a članovi tima su besplatni.

### Koliko dronova mogu da nadgledam?

Sam Fleet Manager ne postavlja ograničenje. Svaki dron treba sopstvenu aktivaciju licence za UAVcast-Pro, pa broj dronova zavisi od licenci i mesta za uređaje koje imate.

### Da li članovima tima treba licenca?

Ne. Pozovite koliko god administratora i posmatrača vam treba. Pogledajte [Pozovite tim](https://docs.uavmatrix.com/sr/fleet-manager/team/).

### Koje uloge postoje?

**Vlasnik**, **Administrator** i **Posmatrač**. Ne postoji uloga „Član“. Pogledajte [Uloge i dozvole](https://docs.uavmatrix.com/sr/fleet-manager/team/roles-and-permissions/).

### Odakle dolazi kod za uparivanje?

Sa drona. U programu UAVcast-Pro otvorite **Upravljanje flotom → Poveži se sa Fleet Manager-om**. Prikazaće se 8-cifreni kod koji važi 5 minuta. Unesete ga u Fleet Manager pod **Flota → Upari uređaj**. Pogledajte [Dodavanje prvog drona](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/).

### Da li Fleet Manager radi preko 4G/LTE-a?

Da. Dron se povezuje ka aplikaciji Fleet Manager preko TCP porta 8883, pa radi i iza NAT-a mobilnog operatera bez javne IP adrese. Operater ne sme da blokira port 8883.

### Da li mi treba VPN?

Ne. Fleet Manager više ne vodi sopstveni VPN. Prikazuje, mapira i kontroliše dronove preko njihove šifrovane veze, bez ičega za podešavanje. Za letenje iz MavCraft-a povežite se preko direktne veze drona, kojoj VPN nije potreban. Samo QGroundControl i Mission Planner trebaju mrežu do drona, a za to koristite sopstveni Tailscale ili ZeroTier VPN drona. Pogledajte [Povezivanje zemaljske stanice](https://docs.uavmatrix.com/sr/fleet-manager/connect-gcs/).

### Može li jedna zemaljska stanica da prima više dronova?

Može. U MavCraft-u povežite svaki dron preko njegovog Connect ID-ja. Za QGroundControl ili Mission Planner preko sopstvenog VPN-a dodajte odredište u UAVcast-Pro za svaki dron, sa sopstvenim portovima. Pogledajte [Strim na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/).

### Mogu li da nastavim da koristim sopstvenu ZeroTier ili Tailscale mrežu?

Može. Podesite Tailscale ili ZeroTier u UAVcast-Pro, a Fleet Manager ga ne dira. Uparivanje više nema korak za VPN, a pošto Fleet Manager više ne vodi sopstveni VPN, vaša sopstvena mreža je način na koji QGroundControl ili Mission Planner dolaze do drona.

### Da li radi sa ArduPilot-om i PX4?

Fleet Manager radi sa svakim MAVLink kontrolerom leta sa kojim UAVcast-Pro komunicira, ArduPilot ili PX4: živa mapa, telemetrija, status i terminal su isti. Kontrole režima leta koriste ArduPilot režime za Copter, Plane, Rover i Sub, a lista komandi za misije prati ArduPilot nazive. Zato na PX4 režime menjajte i misije planirajte u zemaljskoj stanici.

### Mogu li da letim dronom samo iz aplikacije Fleet Manager?

Fleet Manager može da menja režime, da armuje, i da pokreće, pauzira i prekida misije. Nije napravljen za ručno upravljanje palicama. Uvek neka pilot sa zemaljskom stanicom ili RC predajnikom ima kontrolu, i poštujte lokalne propise.

### Koliko dugo se čuva istorija letova?

Do godinu dana, po podrazumevanim podešavanjima. Vlasnici i administratori mogu da je skrate na 7, 14, 30, 60 ili 90 dana, ili na 6 meseci. Pogledajte [Istorija letova](https://docs.uavmatrix.com/sr/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Mogu li da izvezem zapise letova?

Ne za sada. Fleet Manager prikazuje letove na mapi, ali ne izvozi fajlove i ne čuva `.tlog`, DataFlash ili video.

### Da li Fleet Manager šalje upozorenja e-poštom?

Još ne. Status se prikazuje uživo na mapi, listi flote i stranicama drona. Pogledajte [Indikatori statusa i obaveštenja](https://docs.uavmatrix.com/sr/fleet-manager/alerts-and-status/).

### Šta se dešava kada dron izgubi vezu?

Posle 20 sekundi bez podataka prikazuje se kao **VAN MREŽE**, a sam se ponovo povezuje kada se veza vrati. Failsafe-ovi kontrolera leta odlučuju šta letelica radi; Fleet Manager ne šalje nijednu komandu pri gubitku veze.

### Kako da premestim dron u drugu organizaciju?

Uklonite ga iz trenutne organizacije (time se briše njegova istorija tamo), pa ga upari u novu. Pogledajte [Uklanjanje ili prenos drona](https://docs.uavmatrix.com/sr/fleet-manager/fleet/remove-or-transfer/).

### Licence su kupljene sa drugom e-adresom. Šta sada?

Pozovite tu e-adresu u organizaciju ili zamolite podršku da je doda na vaš nalog kao dodatnu e-adresu za licence. Pogledajte [Licence kupljene sa drugom e-adresom](https://docs.uavmatrix.com/sr/fleet-manager/licenses/#licenses-bought-with-another-email).

### Da li postoji aplikacija za telefon?

Postoji [Lite prikaz](https://docs.uavmatrix.com/sr/fleet-manager/lite-view/), prilagođen telefonu, u pregledaču.

### Da li su moji podaci bezbedni?

Svaki dron ima sopstveni TLS klijentski sertifikat, komunicira sa aplikacijom Fleet Manager preko sopstvene šifrovane veze, a uloge se primenjuju na serveru. Pogledajte [Bezbednost i privatnost](https://docs.uavmatrix.com/sr/fleet-manager/security/).

Source: https://docs.uavmatrix.com/sr/fleet-manager/faq/
