# Mga stream binding

> I-route ang video at MAVLink mula sa anumang drone papunta sa anumang ground station sa VPN, paano itinatalaga ng Fleet Manager ang mga UDP port, at setup ng QGC at Mission Planner.

Sinasabihan ng stream binding ang drone na ipadala ang video at telemetry nito sa isang ground station sa pamamagitan ng VPN ng organisasyon mo. Puwedeng mag-stream ang isang drone sa ilang ground station, at puwedeng tumanggap ang isang ground station ng ilang drone. Pinipili ng Fleet Manager ang mga port para hindi magbanggaan ang mga stream.

## Bago ka magsimula

- [Naka-enable ang VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/#enable-vpn) at nasa VPN ang drone (uring **UAV** sa **Mga konektadong device**).
- Naka-[konekta at naka-configure bilang **GCS**](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/) ang ground station.
- Role na **Owner o Admin**.
- Online ang drone. Agad ipinapadala ng Fleet Manager ang mga bagong destination sa UAVcast-Pro at naghihintay ng kumpirmasyon nito.

## Magdagdag ng binding

1. Pumunta sa **Network → Mga stream binding** at piliin ang **Magdagdag ng binding**.
2. Sa **Magdagdag ng stream binding**, piliin ang **Drone** at ang **Ground station**.
3. Piliin ang **Gumawa ng binding**.

![Dialog na Magdagdag ng stream binding na may mga selector ng drone at ground station at tala tungkol sa awtomatikong port](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialog na Magdagdag ng stream binding na may napiling drone at ground station, at ang tala na awtomatikong itinatalaga ang mga port.*

Lumalabas ang binding sa talaan na naka-on ang **Video** at **Telemetry** at ang **Mga port** nito (video / telemetry). Nagsisimulang magpadala ang UAVcast-Pro sa loob ng ilang segundo.

Kung hindi kinumpirma ng drone sa loob ng 15 segundo, kakanselahin ng Fleet Manager ang binding na may **Hindi naipadala ang configuration sa drone - maaaring offline ito**. Tiyakin na online ang drone at subukan ulit.

## Paano itinatalaga ang mga port

Binibilang ang mga port **bawat ground station**. Nakakakuha ang bawat binding ng sarili nitong bloke ng UDP port sa ground station na iyon, kaya hindi kailanman nagka-overlap ang mga drone:

- isang **video** port para sa camera 1, kasunod ang puwang para sa **camera 2** (dual stream) at **audio**, na ipinapadala ng UAVcast-Pro sa mga susunod na port pagkatapos ng video port;
- isang **telemetry** port para sa MAVLink.

Ang unang binding sa isang ground station ay gumagamit ng mga default, video **5600** at telemetry **14550**. Ang mga susunod na binding ay nakakakuha ng susunod na libreng bloke.

May ilang epekto na dapat malaman:

- **Nagsisimula sa mga default ang bawat ground station.** Puwedeng magkaiba ng port ang iisang drone sa dalawang laptop, depende sa iba pang tinatanggap ng bawat laptop.
- **Muling ginagamit ang mga napalayang port.** Kapag inalis ang binding, napapalaya ang bloke nito para sa susunod na bagong binding sa laptop na iyon.
- **Hindi sumusunod sa drone ang mga port.** Maaaring mabigyan ng ibang port ang binding kapag inalis at idinagdag ulit ito. Laging basahin ang kolum na **Mga port** bago i-set up ang software ng ground station.
- Itinatalaga ng Fleet Manager ang mga port at hindi ito maaaring i-edit sa app.
- Nananatili ang **Port ng Video (Camera 2)** na itinakda nang manwal sa drone kapag ina-update ng Fleet Manager ang mga destination nito, sa UAVcast-Pro 6.5.3 lang. Sa mas naunang bersyon, buburahin ito ng susunod na update.

## I-set up ang software ng ground station

Gamitin ang mga port mula sa kolum na **Mga port** ng binding. Dumarating ang stream mula sa VPN address ng drone.

**QGroundControl**

- **Telemetry:** nakikinig ang QGroundControl sa UDP 14550 bilang default, kaya kusang kumokonekta ang unang drone. Para sa mas maraming drone, buksan ang **Application Settings → Comm Links**, magdagdag ng link na uring **UDP** na may telemetry port ng binding, at ikonekta ito.
- **Video:** sa **Application Settings → Video** (sa ilalim ng **General** sa mas lumang bersyon), itakda ang **Source** sa **UDP h.264 Video Stream** at ang UDP port sa video port ng binding (**UDP URL** `0.0.0.0:<port>` sa kasalukuyang mga bersyon). Iisang video lang ang ipinapakita ng QGroundControl sa bawat pagkakataon; para mapanood ang ilang drone, magpatakbo ng pangalawang instance o gumamit ng video player para sa iba.

**Mission Planner**

- **Telemetry:** sa connection drop-down sa kanang itaas, piliin ang **UDP**, piliin ang **Connect** at ilagay ang telemetry port ng binding. Para sa maraming drone, kumonekta nang isang beses bawat port; inililista ng Mission Planner ang bawat sasakyan ayon sa system ID.
- **Video:** i-right-click ang HUD, piliin ang **Video → Set GStreamer Source** at ilagay ang pipeline na nakikinig sa video port ng binding. Tingnan ang [Mission Planner](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/mission-planner/) para sa eksaktong pipeline.

> **Bigyan ang bawat drone ng sariling MAVLink system ID**
>
> Kapag tumatanggap ang isang ground station ng ilang drone, kailangan ng bawat flight controller ng natatanging `SYSID_THISMAV` (ArduPilot) o `MAV_SYS_ID` (PX4). Kung hindi, pinaghahalo sila ng ground station.

Higit pa tungkol sa pagpapatakbo ng maraming sasakyan mula sa isang station: [Mag-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/).

## I-pause o alisin ang binding

- I-off ang **Video** o **Telemetry** sa talaan para ihinto ang stream na iyon nang hindi nawawala ang binding o ang mga port nito. Gawin ito habang online ang drone, para matanggap nito ang pagbabago.
- Piliin ang icon ng basurahan para alisin ang binding. Mapapalaya ang mga port para sa susunod na binding sa ground station na iyon.

Gamitin ang search box at ang filter na **Katayuan ng video** (**Lahat ng video**, **Naka-on ang video**, **Naka-off ang video**) para mahanap ang mga binding sa malaking fleet.

![Talaan ng Mga stream binding na naglilista ng mga drone, ground station, mga switch ng video at telemetry at mga port](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Tab na Mga stream binding: bawat binding ay naglilista ng drone nito, ground station, mga switch ng Video at Telemetry, at mga port nito.*

## Mga binding sa pahina ng UAV

Inililista ng [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/#connected-ground-stations) ng bawat drone ang mga ground station nito sa ilalim ng **Mga konektadong ground station**, na may parehong mga switch at **I-pause** / **Ituloy**. Ang **Magdagdag ng GCS** doon ay gumagawa ng binding sa parehong paraan gaya ng **Magdagdag ng binding** dito, gamit ang susunod na libreng port sa ground station na iyon.

## Walang dumarating na stream?

Tingnan ang [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/) at [Walang video sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/). Karaniwang sanhi ang firewall sa laptop na humaharang sa papasok na UDP, ang software ng ground station na nakikinig sa maling port, o ang stream na naka-off sa binding.

Source: https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/
