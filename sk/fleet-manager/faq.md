# Časté otázky k Fleet Manager

> Odpovede na časté otázky k Fleet Manager: limity dronov, licencie, VPN, pozemné stanice, ArduPilot a PX4, uchovávanie údajov a presun dronov.

### Čo potrebujem na používanie Fleet Manager?

Účet UAVmatrix a drony s UAVcast-Pro s aktivovanou licenciou. Licenciu každého dronu musí vlastniť člen vašej organizácie. Pozri [Licencie a miesta](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).

### Stojí Fleet Manager navyše?

Nie. Fleet Manager je súčasťou vašej licencie UAVcast-Pro. Nie je k dispozícii žiadne samostatné predplatné a členovia tímu sú zadarmo.

### Koľko dronov môžem spravovať?

Samotný Fleet Manager nemá žiadny limit. Každý dron potrebuje vlastnú aktiváciu licencie UAVcast-Pro, takže počet dronov závisí od licencií a slotov pre zariadenia, ktoré máte.

### Potrebujú členovia tímu licenciu?

Nie. Pozvite toľko správcov a pozorovateľov, koľko potrebujete. Pozri [Pozvanie tímu](https://docs.uavmatrix.com/sk/fleet-manager/team/).

### Aké roly existujú?

**Vlastník**, **Správca** a **Pozorovateľ**. Rola „Člen“ neexistuje. Pozri [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).

### Odkiaľ sa berie párovací kód?

Z dronu. V UAVcast-Pro otvorte **Správa flotily → Pripojiť k Fleet Manager**. Zobrazí sa 8-miestny kód, ktorý platí 5 minút. Zadáte ho vo Fleet Manageri v **Flotila → Spárovať zariadenie**. Pozri [Pridanie prvého dronu](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

### Funguje Fleet Manager cez 4G/LTE?

Áno. Dron sa pripája smerom von k Fleet Manageru na TCP 8883, takže funguje aj za NAT mobilného operátora bez verejnej IP adresy. Operátor nesmie port 8883 blokovať.

### Potrebujem VPN?

Iba na posielanie videa a telemetrie z dronov do pozemných staníc cez Fleet Manager. Mapa, telemetria, príkazy, misie, terminál a vzdialený prístup k UAVcast-Pro fungujú aj bez nej. Pozri [Sieť a VPN](https://docs.uavmatrix.com/sk/fleet-manager/network/).

### Môže jedna pozemná stanica prijímať viac dronov?

Áno. Každé [priradenie streamu](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/) dostane vlastný blok portov na tejto pozemnej stanici, s miestom pre druhú kameru a zvuk. Prvý dron používa 5600 / 14550.

### Môžem ďalej používať vlastnú sieť ZeroTier alebo Tailscale?

Áno, ak nepotrebujete priradenia streamov Fleet Manager. VPN môžete pri párovaní odmietnuť. Ak ju prijmete, dron, ktorý je už v sieti Tailscale, sa presunie do siete vašej organizácie. Dron v sieti ZeroTier si ponechá svoju sieť ZeroTier a pripojí sa k sieti organizácie popri nej. Zo siete ZeroTier sa odhlási, až keď zrušíte párovanie dronu.

### Funguje to s ArduPilot a PX4?

Fleet Manager funguje s každou riadiacou jednotkou letu MAVLink, s ktorou UAVcast-Pro komunikuje, teda s ArduPilot alebo PX4: živá mapa, telemetria, stav, terminál a priradenia streamov sú rovnaké. Ovládanie letových režimov používa režimy ArduPilot pre Copter, Plane, Rover a Sub a zoznam príkazov misie zodpovedá názvom ArduPilot. Pri PX4 preto režimy meňte a misie plánujte v pozemnej stanici.

### Môžem dron riadiť iba cez Fleet Manager?

Fleet Manager dokáže meniť režimy, armovať a spúšťať, pozastavovať a zastavovať misie. Nie je určený na manuálne ovládanie páčkami. Riadenie má vždy mať pilot s pozemnou stanicou alebo RC vysielačkou a dodržujte miestne predpisy.

### Ako dlho sa uchováva história letov?

Štandardne až 1 rok. Vlastníci a správcovia ju môžu skrátiť na 7, 14, 30, 60 alebo 90 dní alebo na 6 mesiacov. Pozri [História letov](https://docs.uavmatrix.com/sk/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Môžem exportovať letové záznamy?

Zatiaľ nie. Fleet Manager prehráva lety na mape, ale nevie exportovať súbory ani ukladať `.tlog`, DataFlash ani video.

### Posiela Fleet Manager upozornenia e-mailom?

Zatiaľ nie. Stav sa zobrazuje naživo na mape, v zozname flotily a na stránkach UAV. Pozri [Indikátory stavu a upozornenia](https://docs.uavmatrix.com/sk/fleet-manager/alerts-and-status/).

### Čo sa stane, keď dron stratí spojenie?

Po 20 sekundách bez údajov sa zobrazí ako **OFFLINE** a keď sa spojenie obnoví, pripojí sa sám. Správanie lietadla riadia vlastné failsafe riadiacej jednotky letu; Fleet Manager pri strate spojenia nevydá žiadny príkaz.

### Ako presuniem dron do inej organizácie?

Odstráňte ho z aktuálnej organizácie (tým sa vymaže jeho história v nej) a potom ho spárujte s novou. Pozri [Odstránenie alebo prevod dronu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).

### Licencie som kúpil s iným e-mailom. Čo teraz?

Pozvite tento e-mail do organizácie alebo požiadajte podporu, aby ho pridala ako ďalší e-mail licencie k vášmu účtu. Pozri [Licencie kúpené s iným e-mailom](https://docs.uavmatrix.com/sk/fleet-manager/licenses/#licenses-bought-with-another-email).

### Existuje mobilná aplikácia?

V prehliadači je k dispozícii [Zjednodušené zobrazenie](https://docs.uavmatrix.com/sk/fleet-manager/lite-view/) vhodné pre telefón.

### Sú moje údaje v bezpečí?

Každý dron má vlastný klientsky certifikát TLS, každá organizácia má vlastnú šifrovanú VPN a roly vynucuje server. Pozri [Bezpečnosť a súkromie](https://docs.uavmatrix.com/sk/fleet-manager/security/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/faq/
