# Fleet Manager FAQ

> Mga sagot sa karaniwang tanong tungkol sa Fleet Manager: limitasyon ng drone, license, VPN, ground station, ArduPilot at PX4, retention ng data at paglipat ng drone.

### Ano ang kailangan para magamit ang Fleet Manager?

Isang UAVmatrix account, at mga drone na may UAVcast-Pro at naka-activate na license. Dapat pagmamay-ari ng isang miyembro ng organisasyon mo ang license ng bawat drone. Tingnan ang [Mga license at seat](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).

### May dagdag na bayad ba ang Fleet Manager?

Wala. Kasama ang Fleet Manager sa license mo sa UAVcast-Pro. Walang hiwalay na subscription, at libre ang mga miyembro ng team.

### Ilang drone ang kaya kong i-manage?

Walang limitasyon ang Fleet Manager mismo. Kailangan ng bawat drone ng sarili nitong activation ng UAVcast-Pro license, kaya sumusunod ang bilang ng drone sa mga license at device slot na pagmamay-ari mo.

### Kailangan ba ng license ang mga miyembro ng team?

Hindi. Mag-imbita ng maraming Admin at Viewer hangga't kailangan mo. Tingnan ang [Mag-imbita ng miyembro ng team](https://docs.uavmatrix.com/fil/fleet-manager/team/).

### Anong mga role ang mayroon?

**Owner**, **Admin** at **Viewer**. Walang “Member” na role. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/).

### Saan galing ang pairing code?

Sa drone. Sa UAVcast-Pro, buksan ang **Pamamahala ng Fleet → Ikonekta sa Fleet Manager**. Magpapakita ito ng 8-digit na code na valid nang 5 minuto. I-type mo ito sa Fleet Manager sa ilalim ng **Fleet → I-pair ang device**. Tingnan ang [Magdagdag ng unang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

### Gumagana ba ang Fleet Manager sa 4G/LTE?

Oo. Palabas na kumokonekta ang drone sa Fleet Manager sa TCP 8883, kaya gumagana ito sa likod ng NAT ng mobile operator nang walang public IP. Hindi dapat hinaharangan ng mobile operator ang port 8883.

### Kailangan ko ba ng VPN?

Kailangan lang para magpadala ng video at telemetry mula sa mga drone papunta sa mga ground station sa pamamagitan ng Fleet Manager. Gumagana nang wala ito ang mapa, telemetry, command, mission, terminal at remote access sa UAVcast-Pro. Tingnan ang [Network at VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/).

### Puwede bang tumanggap ng ilang drone ang isang ground station?

Oo. Bawat [stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/) ay may sariling hanay ng port sa ground station na iyon, at may puwang para sa pangalawang camera at audio. Ang unang drone ay gumagamit ng 5600 / 14550.

### Puwede ko bang gamitin pa rin ang sarili kong ZeroTier o Tailscale network?

Oo, kung hindi mo kailangan ang stream binding ng Fleet Manager. Puwede mong tanggihan ang VPN habang nagpe-pair. Kung tatanggapin mo, ililipat sa network ng organisasyon mo ang drone na nasa Tailscale network na. Ang drone na nasa ZeroTier ay mananatili sa ZeroTier network nito at sasali rin sa network ng organisasyon; aalisin lang sa ZeroTier kapag na-unpair mo ang drone.

### Gumagana ba ito sa ArduPilot at PX4?

Gumagana ang Fleet Manager sa anumang MAVLink flight controller na kinakausap ng UAVcast-Pro, ArduPilot man o PX4: pareho ang live map, telemetry, status, terminal at stream binding. Ginagamit ng mga flight-mode control ang mga mode ng ArduPilot para sa Copter, Plane, Rover at Sub, at sumusunod ang listahan ng mission command sa pangalan ng ArduPilot. Kaya sa PX4, magpalit ng mode at magplano ng mission sa ground station mo.

### Kaya ko bang lumipad ng drone gamit lang ang Fleet Manager?

Kaya ng Fleet Manager na magpalit ng mode, i-arm, at i-start, i-pause at i-stop ang mga mission. Hindi ito ginawa para sa manual na kontrol gamit ang stick. Laging may piloto na may hawak ng kontrol gamit ang ground station o RC transmitter, at sundin ang lokal na regulasyon.

### Gaano katagal itinatago ang history ng flight?

Hanggang 1 taon bilang default. Puwedeng paikliin ng mga Owner at Admin hanggang 7, 14, 30, 60 o 90 araw, o 6 na buwan. Tingnan ang [History ng flight](https://docs.uavmatrix.com/fil/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Puwede ko bang i-export ang mga flight log?

Hindi pa sa ngayon. Ipinapakita ng Fleet Manager ang replay ng mga lipad sa mapa, pero hindi ito nag-e-export ng file at hindi nag-iimbak ng `.tlog`, DataFlash o video.

### Nagpapadala ba ng alerto sa email ang Fleet Manager?

Hindi pa. Live na ipinapakita ang status sa mapa, listahan ng fleet at mga UAV page. Tingnan ang [Mga status indicator at notification](https://docs.uavmatrix.com/fil/fleet-manager/alerts-and-status/).

### Ano ang mangyayari kapag nawala ang connection ng drone?

Pagkatapos ng 20 segundong walang data, ipapakitang **OFFLINE** ang drone, at kusa itong kukonekta muli kapag bumalik ang link nito. Ang sariling failsafe ng flight controller ang magpapasya kung ano ang gagawin ng sasakyan. Hindi nagpapadala ng anumang command ang Fleet Manager kapag nawala ang connection.

### Paano ko ililipat ang drone sa ibang organisasyon?

Alisin ito sa kasalukuyang organisasyon (mabubura nito ang history nito doon), pagkatapos i-pair sa bago. Tingnan ang [Alisin o ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).

### Bumili ako ng license gamit ang ibang email. Ano na ang gagawin?

Imbitahan ang email na iyon sa organisasyon, o humingi sa support na idagdag ito bilang extra license email sa account mo. Tingnan ang [Mga license na binili gamit ang ibang email](https://docs.uavmatrix.com/fil/fleet-manager/licenses/#licenses-bought-with-another-email).

### May mobile app ba?

May [Lite View](https://docs.uavmatrix.com/fil/fleet-manager/lite-view/) na angkop sa telepono, sa browser.

### Ligtas ba ang data ko?

Bawat drone ay may sariling TLS client certificate, bawat organisasyon ay may sariling naka-encrypt na VPN, at ipinapatupad sa server ang mga role. Tingnan ang [Seguridad at privacy](https://docs.uavmatrix.com/fil/fleet-manager/security/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/faq/
