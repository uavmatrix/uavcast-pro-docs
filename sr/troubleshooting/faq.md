# Česta pitanja

> Kratki odgovori o hardveru UAVcast-Pro, LTE modemima, zemaljskim stanicama, portovima, radu bez interneta, licenci, ažuriranjima, snimanju i uparivanju u aplikaciji Fleet Manager.

## Hardver i podešavanje

### Treba li mi LTE modem?

Ne. UAVcast-Pro radi preko bilo koje IP veze: 4G/LTE, Wi-Fi ili Ethernet. Modem vam omogućava letenje van dometa Wi-Fi-ja. Mnogi piloti probaju na Wi-Fi-ju, a pre leta se prebacuju na modem u **Mreže → Prioritet mreže → Prioritet modema (režim na otvorenom)**.

### Koji računari mogu da pokreću UAVcast-Pro?

Svaka 64-bitna Linux ploča ili PC (arm64 ili amd64) sa Raspberry Pi OS-om, Debian-om ili Ubuntu-om: Raspberry Pi Zero 2 W, 3, 4 i 5, NVIDIA Jetson, Orange Pi i x86 mini PC-ovi. Raspberry Pi 4 ili 5 je dobar izbor za video. Pogledajte [Podržani hardver](https://docs.uavmatrix.com/sr/reference/supported-hardware/).

### Koji kontroleri leta su podržani?

Bilo koji kontroler leta koji govori MAVLink preko USB-a ili TELEM porta: ArduPilot (Copter, Plane, Rover, VTOL i ostali tipovi vozila) i PX4, na pločama iz porodica Pixhawk i Cube, Matek i sličnim. Telemetrija, video i prosleđivanje zemaljskim stanicama rade sa svakim od njih. Dugmad za režim leta na stranici Mapa leta i u aplikaciji Fleet Manager koriste nazive režima iz ArduPilot-a. Sa PX4 menjajte režime preko zemaljske stanice.

### Mogu li da se povežem preko USB porta kontrolera leta?

Može, i to je najjednostavnija opcija: priključite ga i ostavite **Port** na **Automatski**. Koristite kratak kabl koji prenosi podatke. Pogledajte [Nema MAVLink heartbeat-a](https://docs.uavmatrix.com/sr/troubleshooting/no-mavlink-heartbeat/) ako se ne pronađe.

## Zemaljske stanice i mreža

### Koje zemaljske stanice rade?

Bilo koji softver koji prima MAVLink preko UDP-a, uključujući QGroundControl, Mission Planner i MAVProxy. Video je H.264 preko RTP/UDP-a, koji QGroundControl i Mission Planner direktno reprodukuju. GStreamer i VLC takođe rade: pogledajte [Zemaljske stanice i video](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/).

### Mogu li više zemaljskih stanica da gledaju u isto vreme?

Mogu. Dodajte jedno odredište za svaki računar pod **Zemaljske stanice**, svako sa sopstvenim prekidačima za video i telemetriju. Koristite **Samo čitanje** za stanice koje treba samo da gledaju. Pogledajte [Slanje na više zemaljskih stanica](https://docs.uavmatrix.com/sr/guides/multiple-ground-stations/).

### Koje portove koristi UAVcast-Pro?

Podrazumevano telemetrija ide na UDP **14550**, a video na UDP **5600** na svakoj zemaljskoj stanici. Druga kamera koristi video port + 1, a zvuk video port + 2. Veb-interfejs je na portu **80**. Potpuna lista je u [Portovi i protokoli](https://docs.uavmatrix.com/sr/reference/ports-and-protocols/).

### Treba li mi prosleđivanje portova na ruteru?

Ne. Preko 4G-a stavite dron i zemaljsku stanicu u isti VPN: VPN mrežu aplikacije Fleet Manager (uključena je uz vašu licencu), ili sopstvenu Tailscale ili ZeroTier mrežu. Dron šalje telemetriju i video na VPN adresu zemaljske stanice. Pogledajte [Letenje van vidljivog dometa preko 4G-a](https://docs.uavmatrix.com/sr/guides/bvlos-4g/).

### Mogu li i dalje da se povežem preko TCP 5760?

Ne. Od verzije v6.5.0, TCP 5760 je zatvoren, pa podatke dobijaju samo zemaljske stanice koje dodate. Dodajte svoj računar kao odredište i koristite UDP.

### Radi li bez interneta?

Radi. Veza sa kontrolerom leta, telemetrija i video kreću čim se uređaj uključi, bez čekanja na internet, pa rade lokalna Wi-Fi mreža ili radio veza. Aktiviranje licence zahteva internet jednom. Posle toga, neuspešna provera licence zbog prekinute veze ne isključuje uređaj.

## Licenca i nalog

> Za aktivaciju drona potrebna vam je licenca za UAVcast-Pro. Kupite je u UAVmatrix prodavnici.
>
> [Kupi UAVcast-Pro](https://uavmatrix.com/sr-Latn/checkout) · [Pogledajte pakete i cene](https://uavmatrix.com/sr-Latn/products)

### Licenca se ne aktivira. Šta sad?

Pogledajte [Licenca se ne aktivira](https://docs.uavmatrix.com/sr/troubleshooting/license-activation-failed/). Uobičajeni uzroci su pogrešno unet ključ, nema slobodnog mesta za uređaj ili nema interneta na uređaju.

### Šta se dešava kad istekne licenca?

UAVcast-Pro se zaključava: veb-interfejs otvara samo stranicu **Aplikacija**, a telemetrija, video i ostali servisi staju dok ne obnovite licencu. Obnovite je u prodavnici pre datuma isteka, pa potvrdite ključ na dronu (Potvrdi). Pogledajte [Kada licenca istekne](https://docs.uavmatrix.com/sr/get-started/license-activation/#when-a-license-expires).

### Da li je aplikacija Fleet Manager uključena uz moju licencu?

Da. Aplikacija Fleet Manager, zajedno sa svojim VPN-om, uključena je uz licencu programa UAVcast-Pro bez dodatne naknade.

### Zamenio sam SD karticu. Treba li mi nova licenca?

Ne, ali uređaj se računa kao nov i zauzima mesto za uređaj. Poništite staru stavku u **Aplikacija → Upravljanje licencama → Aktivirani uređaji**.

### Da li je Fleet Manager poseban proizvod?

Fleet Manager je UAVmatrix-ova veb-kontrolna tabla za upravljanje većim brojem dronova na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Uključena je uz vašu licencu programa UAVcast-Pro. Prijavljujete se nalogom sa uavmatrix.com, a svaki dron koji uparite treba aktivnu licencu programa UAVcast-Pro u vlasništvu člana vaše organizacije. Pogledajte [Fleet Manager](https://docs.uavmatrix.com/sr/fleet-manager/).

### Kako da uparim dron u aplikaciji Fleet Manager?

U programu UAVcast-Pro otvorite **Upravljanje flotom** i pritisnite **Poveži se sa Fleet Manager-om**. U aplikaciji Fleet Manager unesite 8-cifreni kod pod **Flota → Upari uređaj** u roku od 5 minuta. Pogledajte [Uparivanje prvog drona](https://docs.uavmatrix.com/sr/fleet-manager/pair-uav/) i, ako ne uspe, [Kod za uparivanje nije ispravan ili je istekao](https://docs.uavmatrix.com/sr/troubleshooting/pairing-code-invalid/).

## Ažuriranja i podaci

### Kako da ažuriram UAVcast-Pro?

Idite na **Aplikacija → Ažuriraj aplikaciju**, izaberite verziju u polju **Izaberite verziju za ažuriranje** i pritisnite **Ažuriraj sada**. Ako kartica prikazuje **Ponovno pokretanje na čekanju**, pritisnite **Ponovo pokreni odmah**. Možete i ponovo da pokrenete instalater.

### Mogu li da uvezem podešavanja iz v4 ili v5?

Ne. Verzija v6 koristi novu bazu, pa je posle čiste instalacije podešavate ponovo. U okviru verzije v6 koristite **Aplikacija → Baza podataka → Napravi rezervnu kopiju baze podataka** i **Vrati bazu podataka** da prebacite podešavanja između instalacija.

### Može li UAVcast-Pro da snima video?

Može, od verzije v6.5.1. Snima kamere 1 i 2 na zahtev sa mape leta, ili automatski dok je dron armovan, zajedno sa zapisom telemetrije. Pogledajte [Snimanje letova i pregled](https://docs.uavmatrix.com/sr/guides/recording-flight-review/).

### Gde UAVcast-Pro čuva svoje fajlove?

U `/opt/uavcast-pro`: baza `uavcast.db`, `logs/`, `recordings/` i `missions/`. Pogledajte [Servisi i fajlovi](https://docs.uavmatrix.com/sr/reference/services-and-files/).

### Zaboravio sam lozinku administratora.

Veb-interfejs nema resetovanje lozinke. Drugi administrator može da obriše vaš korisnički nalog pod **Korisnici** i da ga ponovo napravi. Ako ste bili jedini administrator, oporavak se ne može obaviti sam: javite se na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sa podacima navedenim u [Zaboravljena lozinka administratora](https://docs.uavmatrix.com/sr/uavcast-pro/users/#forgot-the-admin-password).

### Gde da dobijem pomoć?

Prikupite zapise kako je opisano u [Zapisi za podršku](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) i pošaljite ih e-porukom na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, ili pitajte na [UAVmatrix Discord-u](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/sr/troubleshooting/faq/
