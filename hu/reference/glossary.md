# Szószedet

> Közérthető magyarázatok az UAVcast-Pro és a Fleet Manager dokumentációjának kifejezéseihez: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

A talajszint feletti (itt: a felszállási ponttól mért) és a tengerszint feletti magasság. Az UAVcast-Pro a 6.5.0-s verziótól használja ezeket a kifejezéseket, a REL és az MSL helyett.

### APN (hozzáférési pontnév)

A mobilszolgáltató átjárójának neve, amelyen keresztül a mobilmodem csatlakozik. Az UAVcast-Pro automatikusan felismeri, ha a **Hozzáférési pontnév (opcionális)** mező üres.

### ArduPilot

Nyílt forráskódú autopilóta-firmware multikopterekhez, repülőgépekhez, VTOL-okhoz, roverekhez és hajókhoz. Az UAVcast-Pro ArduPilottal és bármely más MAVLink-repülésvezérlővel működik, például PX4-gyel. A repülésimód-gombjai az ArduPilot módneveit használják.

### Hitelesítési kulcs

Olyan Tailscale-kulcs, amely böngésző nélkül jelentkezteti be az eszközt egy tailnetbe. A Fleet Manager a hitelesítési kulcsokkal teszi a földi állomásokat a szervezet VPN-jére.

### Bitráta

Másodpercenként hány bitet állít elő a videókódoló. Be kell férnie a kapcsolat felmenő sávszélességébe, tartalékkal együtt.

### CSI-kamera

A Raspberry Pi szalagkábeles csatlakozójára kötött kamera, például a Camera Module 3.

### Célállomás

Az UAVcast-Pro szoftverben a **Földi állomások** alatti földi állomás-bejegyzés: IP-cím telemetriaporttal és videóporttal.

### Kettős adatfolyam

Két kamera egyidejű streamelése a földi állomásra, két videóporton.

### Fleet Manager

Az UAVmatrix webes irányítópultja, amellyel egy szervezeten belül több UAVcast-Pro szoftveres drón figyelhető és irányítható.

### GCS (földi irányítóállomás)

A szoftver, és a számítógép, amelyen fut, amellyel a drónt figyeli és vezérli: QGroundControl, Mission Planner, MAVProxy.

### GCS failsafe

Repülésvezérlő-beállítás, amelynek hatására a drón önállóan lép (visszatér, leszáll vagy loiterel), ha nem hallja tovább a földi állomást.

### GGA

A pozíciót tartalmazó NMEA-mondat. A VRS-szerverek és a legközelebbi csatlakozási pontot használó NTRIP-szerverek ehhez számítják ki a korrekciókat az adott helyre.

### H.264

Az UAVcast-Pro által küldött videótömörítési formátum. Minden elterjedt földi állomás tudja dekódolni.

### Heartbeat

A MAVLink-üzenet, amelyet a repülésvezérlő körülbelül másodpercenként küld, hogy jelezze: „Itt vagyok”. A *No heartbeat* azt jelenti, hogy a kapcsolat nem szállít olvasható MAVLinket.

### HiLink-modem

USB-modem beépített routerrel, amely magától csatlakozik, és Linuxon hálózati adapterként jelenik meg.

### Injektor

Az UAVcast-Pro egyik figyelője (HTTP, UDP vagy soros), amely a saját szenzorértékeket MAVLink `NAMED_VALUE_FLOAT` üzenetekké alakítja.

### Kulcskocka

Teljes videókocka, amelyről a dekódoló elindulhat. A gyakoribb kulcskockák gyorsabban épülnek fel csomagvesztés után. Az **Adatfolyam-helyreállítási sebesség** beállítással adható meg.

### MAVLink

A repülésvezérlők és a földi állomások közötti üzenetküldési protokoll.

### Csatlakozási pont

Egy elnevezett korrekciós adatfolyam egy NTRIP-szerveren, általában egy bázisállomáshoz vagy egy VRS-szolgáltatáshoz kötve.

### MQTT

Az üzenetküldési protokoll, amelyen a drónok a Fleet Managerrel kommunikálnak, TLS-sel titkosítva, a 8883-as porton.

### NTRIP / NTRIP-szerver

Protokoll, valamint az ehhez tartozó szerver GNSS-korrekciók internetes továbbítására.

### Párosítási kód

A 8 számjegyű kód, amelyet az UAVcast-Pro megjelenít, amikor drónt csatlakoztat a Fleet Managerhez. 5 percig érvényes, és csak egyszer használható.

### Csak olvasható (célállomás)

Olyan földi állomás-célállomás, amely telemetriát kap, de nem módosíthat semmit a járművön: a belőle érkező parancsokat, módváltásokat, paraméter- és misszióírásokat a rendszer blokkolja. Ez az UAVcast-Pro 6.5.3-tól érvényes; a korábbi verziókban a Csak olvasható nem blokkolja a paraméterírást.

### Csak olvasható (felhasználó)

Az UAVcast-Pro egyik felhasználói szerepe, amely megtekintheti az oldalakat, de nem módosíthat beállításokat, és nem irányíthatja a drónt.

### RTCM3

A GNSS-korrekciók szabványos üzenetformátuma.

### RTK, RTK Float, RTK Fixed

Valós idejű kinematikus pozícionálás korrekciókkal. A Float közelítő megoldás, a Fixed a centiméteres pontosságú megoldás.

### RTP / UDP

Az átvitel, amelyet az UAVcast-Pro a videóhoz és a telemetriához használ: gyors, nincs újraküldés, ami alacsonyan tartja a késleltetést.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot-paraméterek, amelyek megadják, milyen protokollt beszél egy soros port (2 = MAVLink2), és milyen gyorsan.

### Adatfolyam-hozzárendelés

A Fleet Managerben olyan kapcsolat, amely egy drón videóját és telemetriáját saját portokon egy földi állomásnak küldi.

### sysid / compid

A MAVLink-rendszerazonosító (melyik jármű) és a komponensazonosító (a jármű melyik része). A repülésvezérlő általában sysid 1, compid 1.

### Tailnet

Privát Tailscale-hálózat.

### Tailscale

WireGuard-alapú VPN. Az UAVcast-Pro csatlakozhat a saját tailnetjéhez vagy a Fleet Manager szervezeti hálózatához.

### UAVnet

Az UAVmatrix üzemeltetett ZeroTier-hálózati vezérlője, az uavnet.uavmatrix.com címen. Megszüntetése folyamatban van, a Fleet Manager VPN váltja; a meglévő felhasználóknak át kell állniuk a Fleet Managerre.

### VRS (virtuális referenciaállomás)

Korrekciós szolgáltatás, amely bázisállomások hálózatából számítja ki a korrekciókat az adott pozícióra. A GGA felfelé küldését igényli.

### ZeroTier

Peer-to-peer VPN. Az UAVcast-Pro csatlakozhat a saját ZeroTier-hálózatához.

Source: https://docs.uavmatrix.com/hu/reference/glossary/
