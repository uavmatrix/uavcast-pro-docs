# Slovníček pojmů

> Srozumitelné vysvětlení pojmů z dokumentace UAVcast-Pro a Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Výška nad zemí (zde: nad místem vzletu) a nad střední hladinou moře. UAVcast-Pro tyto pojmy používá od verze 6.5.0 místo REL a MSL.

### APN (přístupový bod operátora)

Název brány operátora, přes kterou se mobilní modem připojuje. UAVcast-Pro ho zjistí automaticky, když je pole **Přístupový bod (APN, nepovinné)** prázdné.

### ArduPilot

Open-source firmware autopilota pro multikoptéry, letadla, VTOL, rovery a lodě. UAVcast-Pro funguje s ArduPilotem i s libovolnou jinou řídicí jednotkou s MAVLinkem, například PX4. Tlačítka letových režimů používají názvy režimů ArduPilotu.

### Autorizační klíč

Klíč Tailscale, který přihlásí zařízení do tailnetu bez prohlížeče. Fleet Manager používá autorizační klíče k tomu, aby připojil pozemní stanice do VPN organizace.

### Datový tok

Kolik bitů za sekundu vytvoří enkodér videa. Musí se vejít do odchozí rychlosti vašeho připojení s rezervou.

### Kamera CSI

Kamera připojená k plochému konektoru Raspberry Pi, například Camera Module 3.

### Cíl

V UAVcast-Pro položka pozemní stanice v sekci **Pozemní stanice**: IP adresa s portem telemetrie a portem videa.

### Dvojitý stream

Streamování dvou kamer na pozemní stanici současně, na dvou portech videa.

### Fleet Manager

Webový přehled UAVmatrix pro sledování a řízení více dronů UAVcast-Pro v jedné organizaci.

### GCS (pozemní řídicí stanice)

Software a počítač, na kterém běží, pomocí kterého sledujete a řídíte dron: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Nastavení řídicí jednotky, které způsobí, že dron se sám rozhodne (návrat, přistání, loiter), když přestane slyšet pozemní stanici.

### GGA

Věta NMEA s vaší polohou. VRS a NTRIP castery s nejbližším mountpointem ji potřebují k výpočtu korekcí pro vaši polohu.

### H.264

Formát komprese videa, který UAVcast-Pro posílá. Každá běžná pozemní stanice ho umí dekódovat.

### Heartbeat

Zpráva MAVLink, kterou řídicí jednotka posílá zhruba jednou za sekundu se sdělením „Jsem tady“. *Žádný heartbeat* znamená, že spojením nejde žádný čitelný MAVLink.

### Modem HiLink

USB modem s vestavěným routerem, který se připojí sám a Linuxu se jeví jako síťový adaptér.

### Injektor

Posluchač UAVcast-Pro (HTTP, UDP nebo sériový), který převádí hodnoty vašich senzorů na zprávy MAVLink `NAMED_VALUE_FLOAT`.

### Klíčový snímek

Úplný snímek videa, od kterého může dekodér začít. Častější klíčové snímky se po ztrátě paketů obnoví rychleji. Nastavuje se pomocí **Rychlost obnovy streamu**.

### MAVLink

Komunikační protokol mezi řídicími jednotkami a pozemními stanicemi.

### Mountpoint

Pojmenovaný proud korekcí na NTRIP casteru, obvykle svázaný s jednou základnovou stanicí nebo službou VRS.

### MQTT

Komunikační protokol, který drony používají pro spojení s Fleet Manager, šifrovaný přes TLS na portu 8883.

### NTRIP / NTRIP caster

Protokol a zároveň server pro streamování korekcí GNSS přes internet.

### Párovací kód

Osmimístný kód, který UAVcast-Pro zobrazí, když připojujete dron k Fleet Manager. Platí 5 minut a jen jednou.

### Jen ke čtení (cíl)

Cíl pozemní stanice, který přijímá telemetrii, ale nemůže na vozidle nic změnit: příkazy, změny režimů a zápisy parametrů a misí z něj jsou blokovány. Platí od UAVcast-Pro 6.5.3. U starších verzí Jen ke čtení neblokuje zápisy parametrů.

### Jen ke čtení (uživatel)

Role uživatele v UAVcast-Pro, která může prohlížet stránky, ale nemůže měnit nastavení ani řídit dron.

### RTCM3

Standardní formát zpráv pro korekce GNSS.

### RTK, RTK Float, RTK Fixed

Polohování v reálném čase s korekcemi. Float je přibližné řešení, Fixed je řešení na úrovni centimetrů.

### RTP / UDP

Přenosový protokol, který UAVcast-Pro používá pro video a telemetrii. Je rychlý a neopakuje přenos, což udržuje latenci nízko.

### SERIALx_PROTOCOL / SERIALx_BAUD

Parametry ArduPilotu, které určují, jakým protokolem sériový port mluví (2 = MAVLink2), a jakou rychlostí.

### Přiřazení streamu

Ve Fleet Manager spojení, které posílá video a telemetrii jednoho dronu na jednu pozemní stanici na jejích vlastních portech.

### sysid / compid

ID systému MAVLink (které vozidlo) a ID komponenty (která jeho část). Řídicí jednotka má obvykle sysid 1, compid 1.

### Tailnet

Soukromá síť Tailscale.

### Tailscale

VPN založená na WireGuardu. UAVcast-Pro se může připojit k vašemu tailnetu nebo k síti organizace Fleet Manager.

### UAVnet

Hostovaný řadič sítě ZeroTier od UAVmatrix na adrese uavnet.uavmatrix.com. Ruší se ve prospěch VPN Fleet Manager. Stávající uživatelé by měli přejít na Fleet Manager.

### VRS (virtuální referenční stanice)

Služba korekcí, která počítá korekce pro vaši polohu ze sítě základnových stanic. Vyžaduje GGA upstream.

### ZeroTier

VPN typu peer-to-peer. UAVcast-Pro se může připojit k vaší vlastní síti ZeroTier.

Source: https://docs.uavmatrix.com/cs/reference/glossary/
