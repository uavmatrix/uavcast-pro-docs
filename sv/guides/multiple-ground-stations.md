# Strömma till flera markstationer

> Skicka telemetri och live-video från en drönare till flera QGroundControl- eller Mission Planner-stationer med UAVcast-Pro, med observatörer som bara kan läsa.

En drönare, flera skärmar: en pilot i Mission Planner, en nyttolastoperatör i QGroundControl och en handledare som följer från kontoret. UAVcast-Pro skickar telemetri och video till varje mål du lägger till, och varje mål har egna reglage.

## Så fungerar det

Varje post under **Markstationer** är ett mål: en IPv4-adress plus en telemetriport och en videoport. UAVcast-Pro skickar:

- MAVLink-telemetri över UDP till **Telemetriport** (standard 14550) när **Aktivera telemetri** är på,
- H.264-video över RTP/UDP till **Videoport** (standard 5600) när **Aktivera video** är på,
- ingenting alls när **Aktivera slutpunkt** är av.

Kommandon från varje mål når flygkontrollen, om inte målet är **Endast läsning**.

## 1. Lägg till ett mål per station

1. Öppna **Markstationer** och klicka på **Lägg till mål** en gång för varje station.
2. Ge varje mål ett **Namn** som du känner igen i fältet, till exempel *Pilot – Mission Planner* och *Nyttolast – QGC*.
3. Ange varje dators IPv4-adress i **Mål-IP eller värd**. Över 4G använder du VPN-adresser.
4. Slå på **Aktivera telemetri** och **Aktivera video** där de behövs. En station som bara behöver telemetri sparar bandbredd om videon är av.

![Sidan Markstation med två målkort och knappen Lägg till mål](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Markstation med två målkort. Lägg till mål lägger till ett kort per station.*

## 2. Gör observatörer skrivskyddade

För den som ska titta men aldrig flyga slår du på **Endast läsning** för dennes mål. Stationen får fortfarande live-telemetri, men den kan inte ändra något i farkosten: kommandon, lägesbyten, armering, parameterskrivningar, uppdragsskrivningar och RC-överstyrningar från den blockeras. Detta gäller från UAVcast-Pro 6.5.3. I tidigare versioner blockerar Endast läsning inte parameterskrivningar. Markstationsprogrammet kan visa varningar i det här läget, eftersom vissa av dess förfrågningar (till exempel att hämta parametrar eller uppdraget) blir obesvarade.

> **Två piloter, en drönare**
>
> Utan Endast läsning kan varje station styra drönaren. Kom överens om vem som flyger, och gör alla andra stationer skrivskyddade.

## 3. Två stationer på en dator

Två program på samma dator kan inte lyssna på samma port. Lägg till två mål med samma IP och olika portar, till exempel:

| Mål | Telemetriport | Videoport |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Ställ sedan in det andra programmet att lyssna på de portarna. I QGroundControl lägger du till en UDP-kommunikationslänk på 14551 och sätter videons UDP-port till 5603.

Låt videoportarna ligga **3 från varandra** (5600, 5603, 5606 …). Varje mål använder sin videoport, plus videoport + 1 för den andra kameran i [dubbel ström](https://docs.uavmatrix.com/sv/guides/dual-camera-rc-switching/) och videoport + 2 för [ljud](https://docs.uavmatrix.com/sv/uavcast-pro/camera/audio/). Portar som ligger närmare varandra krockar så snart du slår på dubbel ström eller ljud.

## 4. Tänk på upplänken

Varje videomål är en egen kopia av strömmen. Tre videomål på 1500 kbps kräver ungefär 4.5 Mbit/s upplänk från drönaren. Över 4G skickar du video bara till de stationer som behöver den, eller sänker bitraten under **Kamera → Kamerainställningar**. **Översikt → Nätverkstrafik** visar vad modemet faktiskt skickar.

## 5. Kontrollera att varje station får data

På **Översikt** visar raden **Markstation** *Skickar till n · x paket/s*. **Anslutningskontroll** under **Flygkontroller → Anslutning** listar varje markstationsutgång och alla mål som utelämnats eftersom adressen är ogiltig.

## Med Fleet Manager

I Fleet Manager ansluter markstationer till organisationens VPN, och du kopplar dem till drönare med **Strömbindningar** på sidan **Nätverk**. Varje ytterligare drönare som kopplas till samma markstation får sitt eget block av portar. Se [Strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/
