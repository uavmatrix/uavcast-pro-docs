# Slovník

> Jednoduché vysvetlenia pojmov v dokumentácii UAVcast-Pro a Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Výška nad zemou (tu: nad miestom štartu) a nad strednou hladinou mora. UAVcast-Pro tieto pojmy používa od verzie v6.5.0 a nahrádzajú pojmy REL a MSL.

### APN (názov prístupového bodu)

Názov brány operátora, cez ktorú sa mobilný modem pripája. UAVcast-Pro ho zistí automaticky, keď je pole **Názov prístupového bodu (APN, voliteľné)** prázdne.

### ArduPilot

Open-source firmvér autopilota pre multikoptéry, lietadlá, VTOL, rovery a lode. UAVcast-Pro funguje s ArduPilot aj s každou inou riadiacou jednotkou letu MAVLink, napríklad PX4. Jeho tlačidlá letových režimov používajú názvy režimov ArduPilot.

### Autentifikačný kľúč

Kľúč Tailscale, ktorý prihlási zariadenie do tailnetu bez prehliadača. Fleet Manager používa autentifikačné kľúče na to, aby pozemné stanice pripojil do VPN organizácie.

### Bitová rýchlosť

Koľko bitov za sekundu produkuje video kodér. Musí sa zmestiť do odchádzajúceho pripojenia (uplinku) vášho spojenia, s rezervou.

### Kamera CSI

Kamera pripojená na konektor pre plochý kábel na Raspberry Pi, napríklad Camera Module 3.

### Cieľ

V UAVcast-Pro položka pozemnej stanice v časti **Pozemné stanice**: IP adresa s portom telemetrie a portom videa.

### Dvojitý stream

Streamovanie dvoch kamier na pozemnú stanicu súčasne, na dvoch video portoch.

### Fleet Manager

Webová nástenka UAVmatrix na sledovanie a ovládanie mnohých dronov UAVcast-Pro v jednej organizácii.

### GCS (pozemná riadiaca stanica)

Softvér, a počítač, na ktorom beží, na sledovanie a riadenie dronu: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Nastavenie riadiacej jednotky letu, ktoré prinúti dron konať samostatne (návrat, pristátie, krúženie), keď prestane počuť pozemnú stanicu.

### GGA

Veta NMEA s vašou polohou. VRS a NTRIP casteri s najbližším mountpointom ju potrebujú, aby pre vašu polohu vypočítali korekcie.

### H.264

Kompresný formát videa, ktorý posiela UAVcast-Pro. Každá bežná pozemná stanica ho dokáže dekódovať.

### Heartbeat

Správa MAVLink, ktorú riadiaca jednotka letu posiela približne raz za sekundu a hovorí „som tu“. *Žiadny heartbeat* znamená, že spojenie neprenáša čitateľný MAVLink.

### Modem HiLink

USB modem s vstavaným smerovačom, ktorý sa pripája sám a Linux ho vidí ako sieťový adaptér.

### Injektor

Prijímač UAVcast-Pro (HTTP, UDP alebo sériový), ktorý mení vaše vlastné hodnoty senzorov na správy MAVLink `NAMED_VALUE_FLOAT`.

### Kľúčový snímok

Úplný video snímok, od ktorého môže dekodér začať. Častejšie kľúčové snímky sa rýchlejšie zotavia zo straty paketov. Nastavuje sa v **Rýchlosť obnovy streamu**.

### MAVLink

Protokol správ medzi riadiacimi jednotkami letu a pozemnými stanicami.

### Mountpoint

Pomenovaný prúd korekcií na NTRIP casteri, zvyčajne viazaný na jednu základňovú stanicu alebo na službu VRS.

### MQTT

Protokol správ, ktorým drony komunikujú s Fleet Manager, šifrovaný cez TLS na porte 8883.

### NTRIP / NTRIP caster

Protokol a server na prenos korekcií GNSS cez internet.

### Párovací kód

8-miestny kód, ktorý UAVcast-Pro zobrazí pri pripájaní dronu k Fleet Manager. Platí 5 minút a iba raz.

### Iba na čítanie (cieľ)

Cieľ pozemnej stanice, ktorý prijíma telemetriu, ale nemôže nič meniť na drone: príkazy, zmeny režimov a zápisy parametrov a misií z neho sú blokované. Platí od UAVcast-Pro 6.5.3; v starších verziách Iba na čítanie neblokuje zápisy parametrov.

### Iba na čítanie (používateľ)

Rola používateľa UAVcast-Pro, ktorá si môže prezerať stránky, ale nemôže meniť nastavenia ani ovládať dron.

### RTCM3

Štandardný formát správ pre korekcie GNSS.

### RTK, RTK Float, RTK Fixed

Polohovanie v reálnom čase s korekciami. Float je približné riešenie; Fixed je riešenie s presnosťou na centimetre.

### RTP / UDP

Prenosový protokol, ktorý UAVcast-Pro používa pre video a telemetriu: rýchly, bez opakovaných prenosov, vďaka čomu je latencia nízka.

### SERIALx_PROTOCOL / SERIALx_BAUD

Parametre ArduPilot, ktoré určujú, akým protokolom sériový port hovorí (2 = MAVLink2) a akou rýchlosťou.

### Priradenie streamu

Vo Fleet Manager spojenie, ktoré posiela video a telemetriu jedného dronu na jednu pozemnú stanicu na vlastných portoch.

### sysid / compid

ID systému MAVLink (ktoré vozidlo) a ID komponentu (ktorá časť vozidla). Riadiaca jednotka letu má zvyčajne sysid 1, compid 1.

### Tailnet

Súkromná sieť Tailscale.

### Tailscale

VPN založená na WireGuard. UAVcast-Pro sa môže pripojiť k vášmu tailnetu alebo k sieti organizácie Fleet Manager.

### UAVnet

Hostovaný radič siete ZeroTier od UAVmatrix na uavnet.uavmatrix.com. Ruší sa v prospech VPN služby Fleet Manager; existujúci používatelia by mali prejsť na Fleet Manager.

### VRS (virtuálna referenčná stanica)

Služba korekcií, ktorá vypočíta korekcie pre vašu polohu zo siete základňových staníc. Potrebuje, aby sa GGA odosielala smerom nahor.

### ZeroTier

Peer-to-peer VPN. UAVcast-Pro sa môže pripojiť k vašej vlastnej sieti ZeroTier.

Source: https://docs.uavmatrix.com/sk/reference/glossary/
