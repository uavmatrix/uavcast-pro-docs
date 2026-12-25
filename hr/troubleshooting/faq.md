# Česta pitanja

> Kratki odgovori o hardveru UAVcast-Pro, LTE modemima, zemaljskim stanicama, portovima, radu bez interneta, licenci, ažuriranju, snimanju i uparivanju s Fleet Managerom.

## Hardver i postavljanje

### Trebam li LTE modem?

Ne. UAVcast-Pro radi preko bilo koje IP veze: 4G/LTE, Wi-Fi ili Ethernet. Modem vam omogućuje letenje izvan dometa Wi-Fi-ja. Mnogi piloti testiraju na Wi-Fi-ju i prije leta prebacuju se na modem u **Mreže → Prioritet mreže → Prioritet modema (vanjski način)**.

### Koja računala mogu pokretati UAVcast-Pro?

Bilo koja 64-bitna Linux ploča ili računalo na arm64 ili amd64 s Raspberry Pi OS-om, Debianom ili Ubuntuom: Raspberry Pi Zero 2 W, 3, 4 i 5, NVIDIA Jetson, Orange Pi i x86 mini računala. Za video je udobniji izbor Raspberry Pi 4 ili 5. Pogledajte [Podržani hardver](https://docs.uavmatrix.com/hr/reference/supported-hardware/).

### Koji su kontroleri leta podržani?

Svaki kontroler leta koji govori MAVLink preko USB-a ili TELEM porta: ArduPilot (Copter, Plane, Rover, VTOL i ostali tipovi letjelica) i PX4, na pločama obitelji Pixhawk i Cube, Matek i sličnim. Telemetrija, video i prosljeđivanje zemaljskim stanicama rade s bilo kojim od njih. Gumbi za način leta na Karti leta i u Fleet Manageru koriste nazive načina ArduPilota; uz PX4 načine mijenjajte iz zemaljske stanice.

### Mogu li se spojiti preko USB porta kontrolera leta?

Da, i to je najjednostavnija opcija: priključite ga i ostavite **Port** na **Automatski**. Koristite kratki kabel koji prenosi podatke. Ako se ne pronalazi, pogledajte [Nema MAVLink heartbeata](https://docs.uavmatrix.com/hr/troubleshooting/no-mavlink-heartbeat/).

## Zemaljske stanice i mreža

### Koje zemaljske stanice rade?

Bilo koji program koji prima MAVLink preko UDP-a, uključujući QGroundControl, Mission Planner i MAVProxy. Video je H.264 preko RTP/UDP-a, koji QGroundControl i Mission Planner izravno reproduciraju. GStreamer i VLC također rade: pogledajte [Zemaljske stanice i video](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/).

### Mogu li više zemaljskih stanica gledati u isto vrijeme?

Da. Dodajte jedno odredište po računalu pod **Zemaljske stanice**, svako sa svojim prekidačima za video i telemetriju. Za stanice koje samo trebaju gledati koristite **Samo čitanje**. Pogledajte [Slanje na više zemaljskih stanica](https://docs.uavmatrix.com/hr/guides/multiple-ground-stations/).

### Koje portove koristi UAVcast-Pro?

Prema zadanim postavkama telemetrija ide na UDP **14550**, a video na UDP **5600** na svakoj zemaljskoj stanici. Druga kamera koristi video port + 1, a zvuk video port + 2. Web sučelje je na portu **80**. Potpun popis nalazi se u [Portovi i protokoli](https://docs.uavmatrix.com/hr/reference/ports-and-protocols/).

### Trebam li prosljeđivanje portova na usmjerniku?

Ne. Preko 4G-a stavite dron i zemaljsku stanicu na isti VPN: VPN Fleet Managera (uključen u vašu licencu) ili vlastitu Tailscale ili ZeroTier mrežu. Dron šalje telemetriju i video na VPN adresu zemaljske stanice. Pogledajte [Letenje izvan vidokruga preko 4G-a](https://docs.uavmatrix.com/hr/guides/bvlos-4g/).

### Mogu li se još spojiti preko TCP-a 5760?

Ne. Od verzije v6.5.0 TCP 5760 je zatvoren, pa podatke dobivaju samo zemaljske stanice koje dodate. Dodajte svoje računalo kao odredište i koristite UDP.

### Radi li bez interneta?

Da. Veza s kontrolerom leta, telemetrija i video kreću pri uključivanju bez čekanja na internet, pa lokalna Wi-Fi mreža ili radijska veza rade. Aktivacija licence treba internet jednom. Nakon toga neuspjela provjera licence zbog prekinute veze ne isključuje uređaj.

## Licenca i račun

> Za aktivaciju drona treba vam licenca UAVcast-Pro. Kupite je u trgovini UAVmatrix.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/hr/checkout) · [Pogledajte pakete i cijene](https://uavmatrix.com/hr/products)

### Licenca se ne aktivira. Što sada?

Pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/hr/troubleshooting/license-activation-failed/). Uobičajeni uzroci su krivo upisan ključ, nema slobodnog mjesta za uređaj ili nema interneta na uređaju.

### Što se događa kad istekne licenca?

UAVcast-Pro se zaključava: web sučelje otvara samo stranicu **Aplikacija**, a telemetrija, video i ostale usluge stanu dok ne obnovite licencu. Obnovite je u trgovini prije datuma isteka, pa provjerite ključ na dronu. Pogledajte [Kad licenca istekne](https://docs.uavmatrix.com/hr/get-started/license-activation/#when-a-license-expires).

### Je li Fleet Manager uključen u moju licencu?

Da. Fleet Manager, uključujući njegov VPN, uključen je u vašu licencu UAVcast-Pro bez dodatne naknade.

### Zamijenio sam SD karticu. Trebam li novu licencu?

Ne, ali uređaj se smatra novim i zauzima mjesto. Odjavite stari unos gumbom **Odjavi registraciju** pod **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.

### Je li Fleet Manager zaseban proizvod?

Fleet Manager je web nadzorna ploča tvrtke UAVmatrix za upravljanje većim brojem dronova na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Uključen je u vašu licencu UAVcast-Pro. Prijavljujete se računom na uavmatrix.com, a svaki dron koji uparite treba aktivnu licencu UAVcast-Pro u vlasništvu člana vaše organizacije. Pogledajte [Fleet Manager](https://docs.uavmatrix.com/hr/fleet-manager/).

### Kako uparim dron s Fleet Managerom?

U UAVcast-Pro otvorite **Upravljanje flotom** i pritisnite gumb **Povežite se s Fleet Managerom**. U Fleet Manageru unesite 8-znamenkasti kod pod **Flota → Upari uređaj** u roku od 5 minuta. Pogledajte [Uparivanje prvog UAV-a](https://docs.uavmatrix.com/hr/fleet-manager/pair-uav/) i, ako ne uspije, [Kod za uparivanje nije valjan ili je istekao](https://docs.uavmatrix.com/hr/troubleshooting/pairing-code-invalid/).

## Ažuriranja i podaci

### Kako ažurirati UAVcast-Pro?

Idite na **Aplikacija → Ažuriraj aplikaciju**, odaberite verziju u polju **Odaberite verziju za ažuriranje** i pritisnite gumb **Ažuriraj sada**. Ako kartica pokazuje **Ponovno pokretanje na čekanju**, pritisnite gumb **Ponovno pokreni sada**. Možete i ponovno pokrenuti instalacijski program.

### Mogu li uvesti postavke iz verzije v4 ili v5?

Ne. Verzija v6 koristi novu bazu podataka, pa je nakon čiste instalacije treba ponovno postaviti. Unutar verzije v6 koristite **Aplikacija → Baza podataka → Sigurnosno kopiraj bazu podataka** i **Vrati bazu podataka** za prijenos postavki između instalacija.

### Može li UAVcast-Pro snimati video?

Da, od verzije v6.5.1. Snima kameru 1 i 2 s karte leta ili automatski dok je dron armiran, zajedno sa zapisom telemetrije. Pogledajte [Snimanje letova i pregled](https://docs.uavmatrix.com/hr/guides/recording-flight-review/).

### Gdje UAVcast-Pro čuva datoteke?

U mapi `/opt/uavcast-pro`: baza podataka `uavcast.db`, mape `logs/`, `recordings/` i `missions/`. Pogledajte [Usluge i datoteke](https://docs.uavmatrix.com/hr/reference/services-and-files/).

### Zaboravio sam lozinku administratora.

Web sučelje nema resetiranje lozinke. Drugi administrator može obrisati vaš korisnički račun pod **Korisnici** i ponovno ga stvoriti. Ako ste bili jedini administrator, oporavak nije samoposlužni: javite se na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s pojedinostima navedenima u [Zaboravljena lozinka administratora](https://docs.uavmatrix.com/hr/uavcast-pro/users/#forgot-the-admin-password).

### Gdje dobiti pomoć?

Prikupite zapise kako je opisano u [Prikupljanje zapisa za podršku](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) i pošaljite ih e-poštom na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, ili pitajte na [UAVmatrix Discordu](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/hr/troubleshooting/faq/
