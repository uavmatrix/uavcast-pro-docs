# Glosaryo

> Simpleng paliwanag ng mga termino sa docs ng UAVcast-Pro at Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Altitude sa ibabaw ng lupa (dito: sa itaas ng takeoff point) at sa itaas ng mean sea level. Ginagamit ng UAVcast-Pro ang mga terminong ito mula v6.5.0, kapalit ng REL at MSL.

### APN (Access Point Name)

Ang pangalan ng gateway ng mobile operator na dinadaanan ng cellular modem. Awtomatikong nade-detect ito ng UAVcast-Pro kapag walang laman ang **Access Point Name (Opsyonal)**.

### ArduPilot

Open-source na autopilot firmware para sa multicopter, eroplano, VTOL, rover at bangka. Gumagana ang UAVcast-Pro sa ArduPilot at sa anumang ibang MAVLink flight controller, gaya ng PX4. Ginagamit ng mga flight-mode button nito ang mga pangalan ng mode ng ArduPilot.

### Auth key

Tailscale key na nagpapa-log in ng device sa isang tailnet nang walang browser. Gumagamit ang Fleet Manager ng auth key para ilagay ang mga ground station sa VPN ng organisasyon.

### Bitrate

Ilang bit kada segundo ang ginagawa ng video encoder. Kailangan itong magkasya sa uplink ng koneksyon mo, at may sapat na puwang pa.

### CSI camera

Camera na nakakabit sa ribbon-cable connector ng Raspberry Pi, gaya ng Camera Module 3.

### Destination

Sa UAVcast-Pro, isang entry ng ground station sa ilalim ng **Mga ground station**: isang IP address na may telemetry port at video port.

### Dual stream

Pag-stream ng dalawang camera sa ground station nang sabay, sa dalawang video port.

### Fleet Manager

Web dashboard ng UAVmatrix para magmonitor at kumontrol ng maraming drone ng UAVcast-Pro sa iisang organisasyon.

### GCS (ground control station)

Ang software, at ang computer na pinapatakbuhan nito, na ginagamit mo para magmonitor at mag-utos sa drone: QGroundControl, Mission Planner, MAVProxy.

### GCS failsafe

Setting ng flight controller na nagpapakilos sa drone nang mag-isa (bumalik, lumapag, o mag-loiter) kapag tumigil itong makarinig sa ground station.

### GGA

Isang NMEA sentence na may posisyon mo. Kailangan ito ng VRS at ng NTRIP caster na nakabase sa pinakamalapit na mountpoint para makalkula ang correction para sa lokasyon mo.

### H.264

Ang video compression format na ipinapadala ng UAVcast-Pro. Kayang i-decode ito ng lahat ng karaniwang ground station.

### Heartbeat

Ang MAVLink message na ipinapadala ng flight controller mga isang beses kada segundo para sabihing “Nandito ako”. Ang *Walang heartbeat* ay nangangahulugang walang nababasang MAVLink ang link.

### HiLink modem

Isang USB modem na may built-in na router. Kusa itong kumokonekta at lumalabas sa Linux bilang network adapter.

### Injector

Isang listener ng UAVcast-Pro (HTTP, UDP o serial) na ginagawang MAVLink `NAMED_VALUE_FLOAT` message ang sarili mong sensor value.

### Keyframe

Buong video frame na kayang simulan ng decoder. Mas madalas na keyframe ay mas mabilis makabawi mula sa packet loss. Itakda gamit ang **Bilis ng Pagbawi ng Stream**.

### MAVLink

Ang messaging protocol sa pagitan ng flight controller at ground station.

### Mountpoint

Isang pinangalanang correction stream sa NTRIP caster, karaniwang nakatali sa isang base station o VRS service.

### MQTT

Ang messaging protocol na ginagamit ng mga drone para makipag-usap sa Fleet Manager, naka-encrypt gamit ang TLS sa port 8883.

### NTRIP / NTRIP caster

Isang protocol, at ang server nito, para sa pag-stream ng GNSS correction sa internet.

### Pairing code

Ang 8-digit na code na ipinapakita ng UAVcast-Pro kapag ikinonekta mo ang drone sa Fleet Manager. Bisa sa loob ng 5 minuto, isang beses lang magagamit.

### Read only (destination)

Destination ng ground station na tumatanggap ng telemetry pero hindi nakakapagbago ng anuman sa sasakyan: hinaharangan ang mga command, pagpalit ng mode, at pagsulat ng parameter at misyon mula rito. Nalalapat ito mula UAVcast-Pro 6.5.3. Sa mas naunang bersyon, hindi hinaharangan ng Read only ang pagsulat ng parameter.

### Read only (user)

Role ng user sa UAVcast-Pro na nakakakita ng mga page pero hindi nakakapagpalit ng settings o nakakakontrol sa drone.

### RTCM3

Ang standard na format ng message para sa GNSS correction.

### RTK, RTK Float, RTK Fixed

Real-time kinematic positioning na may correction. Ang Float ay tinatayang solusyon; ang Fixed ay solusyon na nasa antas ng sentimetro.

### RTP / UDP

Ang transport na ginagamit ng UAVcast-Pro para sa video at telemetry: mabilis, walang retransmission, kaya mababa ang latency.

### SERIALx_PROTOCOL / SERIALx_BAUD

Mga parameter ng ArduPilot na nagtatakda kung anong protocol ang sinasalita ng serial port (2 = MAVLink2) at gaano ito kabilis.

### Stream binding

Sa Fleet Manager, link na nagpapadala ng video at telemetry ng isang drone sa isang ground station, sa sarili nitong mga port.

### sysid / compid

MAVLink system ID (aling sasakyan) at component ID (aling bahagi nito). Karaniwang sysid 1, compid 1 ang flight controller.

### Tailnet

Isang pribadong Tailscale network.

### Tailscale

VPN na nakabase sa WireGuard. Puwedeng sumali ang UAVcast-Pro sa tailnet mo, o sa network ng organisasyon ng Fleet Manager.

### UAVnet

Hosted na ZeroTier network controller ng UAVmatrix sa uavnet.uavmatrix.com. Itinitigil na ito bilang kapalit ng Fleet Manager VPN. Dapat lumipat sa Fleet Manager ang mga kasalukuyang user.

### VRS (virtual reference station)

Correction service na kumakalkula ng correction para sa posisyon mo mula sa network ng mga base station. Kailangan ng GGA upstream.

### ZeroTier

Peer-to-peer na VPN. Puwedeng sumali ang UAVcast-Pro sa sarili mong ZeroTier network.

Source: https://docs.uavmatrix.com/fil/reference/glossary/
