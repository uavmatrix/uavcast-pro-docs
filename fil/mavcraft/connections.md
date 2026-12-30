# Mga koneksyon

> Ikonekta ang MavCraft GCS sa pamamagitan ng USB, UDP o TCP, o sa UAVcast drone sa 4G o 5G gamit ang Connect ID nito. Magdagdag ng sasakyan, mag-save ng fleet at subukan ang demo.

Buksan ang drawer na **Mga koneksyon** sa pag-click sa link chip sa top bar. Ipinapakita nito kung ano ang nakakonekta sa iyo, at dito ka rin kumokonekta, nagdadagdag ng sasakyan, at sumusubok ng demo.

![Ang drawer na Mga koneksyon, nakakonekta sa UDP link](https://docs.uavmatrix.com/fil/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dalawang paraan para kumonekta

Dalawang tab ang seksyong **Kumonekta**:

- **Lokal:** sasakyang malapit sa iyo, sa pamamagitan ng USB, telemetry radio, Wi-Fi o network port sa computer na ito.
- **UAVcast 4G/5G:** drone na may UAVcast-Pro kahit saan sa internet, sa 4G o 5G, nang walang port forwarding at walang VPN.

## Ikonekta ang local link

![Ang panel na Kumonekta sa Lokal tab: button na Hanapin ang sasakyan, checkbox na Kumonekta pagbukas ng app, at Manual na koneksyon na may mga pagpipiliang Serial, UDP at TCP, isang listen port, at button na Kumonekta](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Buksan ang **Mga koneksyon** at manatili sa tab na **Lokal**.

2. Pindutin ang **Hanapin ang sasakyan**. Naghahanap ang MavCraft ng sasakyan sa UDP 14550, sa TCP 5760, at sa mga USB autopilot o telemetry radio. I-on ang **Kumonekta pagbukas ng app** kung gusto mong mangyari ito tuwing bubuksan ang app.

3. O pumili ng link sa ilalim ng **Kamakailan**, o buksan ang **Manual na koneksyon** at piliin ang uri:

   - **Serial:** piliin ang port at ang baud rate (mula 9600 hanggang 921600).
   - **UDP:** ang listen port (14550 ang karaniwan).
   - **TCP:** ang host at port. Nakikinig ang simulator sa TCP 5760.

## Kumonekta sa UAVcast drone (4G/5G)

Una, sa drone:

![Ang pahina ng UAVcast-Pro na Mga ground station: naka-on ang Direktang link switch, at may button na Kopyahin ang kahon ng Connect ID](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Sa UAVcast-Pro, buksan ang **Mga ground station**.
2. I-on ang **Direktang link**, at kopyahin ang **Connect ID** ng drone. 64 na character ito, gamit ang mga digit na 0 hanggang 9 at ang mga letrang a hanggang f.

Pagkatapos, sa MavCraft:

![Ang panel na Switch link na may napiling UAVcast 4G/5G tab: kahon ng Connect ID, field ng Pangalan, naka-disable na button na Magdagdag ng sasakyan, at ang link na Ipakita ang Connect ID ng computer na ito](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Buksan ang **Mga koneksyon** at piliin ang tab na **UAVcast 4G/5G**.
2. I-paste ang Connect ID. Bigyan ng pangalan ang drone kung gusto mo, saka piliin ang **Kumonekta**.
3. Lalabas ang **Naghihintay ng pag-apruba** at isang approval code mula sa MavCraft. Sa UAVcast-Pro, sa ilalim ng **Mga ground station › Direktang link**, i-type ang code na ito sa kahilingan at payagan ito.

![Ang approval prompt ng UAVcast-Pro: may kahilingan mula sa MavCraft na kumonekta, may anim na kahon ng code para sa 6-digit na code, at mga button na Tanggihan, Payagan ang view lang at Payagan](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Kapag pinayagan mo, kusang magsisimula ang telemetry at video. Ipinapakita ng chip kung **Direkta** o **Relay** ang daan. Ginagamit lang ang relay kapag may humaharang sa direktang daan, at naka-encrypt ang link sa alinmang paraan.

Kung kailangan mo ng code, makukuha mo rin ang sarili mong Connect ID ng computer na ito gamit ang **Ipakita ang Connect ID ng computer na ito**. Pumayag lang sa kahilingang nagpapakita ng code na inaasahan mo, dahil maaaring pekein ang mga pangalan.

> **tala**
>
> Para i-on ang Direktang link sa drone, kailangan ng admin account sa UAVcast-Pro. Mananatiling naka-off ang link sa drone na walang ganoon.

## Magdagdag ng sasakyan

Pindutin ang **Magdagdag ng sasakyan** para magpalipad ng higit sa isang sasakyan nang sabay. Mananatiling nakakonekta ang mga sasakyang nakakonekta na. Ang bago ay sasali sa fleet nang mag-isa sa sarili nitong link: isang Connect ID sa UAVcast tab, o UDP port, TCP address o USB port sa Lokal tab.

Kailangan ng sariling link ang bawat sasakyan. Kapag iisa ang system ID ng dalawang sasakyan, mag-aalok ang MavCraft na bigyan ng bagong ID ang isa sa kanila, at magre-restart ang autopilot ng drone na iyon. Dapat naka-disarm muna ang drone.

## Ang status card

![Ang status card habang nakakonekta: label na Nakakonekta na may button na Idiskonekta, button na i-save at Magdagdag ng sasakyan, at isang UDP link row na may ⋯ menu](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Ipinapakita ng status card sa itaas kung ilang link ang bukas, at ilang sasakyan ang OK, naghihintay o nawala. Bawat link ay isang row:

- **I-filter ang mga sasakyan** ang humahanap ng sasakyan ayon sa pangalan o link.
- Ang **⋯** menu sa isang row ay naglalaman ng mga aksyon ng link na iyon, gaya ng pagkopya ng Connect ID o pagsasara ng link.
- **I-double-click** ang pangalan para palitan ang pangalan nito.
- **Idiskonekta lahat** ay nagsasara ng bawat link.

## Mga naka-save na fleet

![Ang seksyong Mga naka-save na fleet na may fleet na pinangalanang Koponan sa survey, tatlong link, at mga button para i-save ito sa file, burahin ito at buksan ito, at Buksan ang fleet file](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-fleets.webp)

Pinapanatili ng **Mga naka-save na fleet** ang isang set ng link sa ilalim ng isang pangalan, para sabay mong mabuksan ang ilang sasakyan. Ikonekta ang mga drone mo, saka pindutin ang save button sa tabi ng **Magdagdag ng sasakyan**. I-click ang **Buksan** para makakonekta ulit sa lahat ng iyon, o i-save ang fleet sa file at buksan ito sa ibang computer.

## Ang posisyon mo

![Ang seksyong Ang posisyon mo: source na GPS sa serial/USB, serial port, baud 9600, Wala pang fix, at Nawala ang posisyon pagkalipas ng 3 segundo](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-position.webp)

Sinasabi nito sa MavCraft kung nasaan **ka**. Kailangan ito ng follow-me at ng antenna tracker. Pumili ng **Source**:

- **GPS sa serial/USB:** isang GPS receiver na nakasaksak sa computer na ito.
- **NMEA sa TCP** o **UDP:** isang phone app na nagbabahagi ng GPS nito sa Wi-Fi.
- **Lokasyon ng computer na ito:** madali, pero madalas tumpak lang sa loob ng sampung metro.

Ang **Nawala ang posisyon pagkalipas ng** ay ang tagal na hihintayin ng follow-me ang bagong posisyon bago huminto at manatili ang sasakyan.

## Demo

![Ang seksyong Demo ng drawer na Mga koneksyon: button na Simulan ang demo mode at button na nagbubukas ng higit pang simulator, may maikling paglalarawan](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

Sinisimulan ng **Demo** ang apat na simulated na drone na kusang lumilipad sa isang mission, may video, babala at simulated na air traffic. Walang hinahawakang totoong hardware dito. Puwede mong kunin ang kontrol anumang oras: magpalit ng mode, mag-arm, o mag-upload ng mission. Kapag may nakakonektang totoong sasakyan, natatapos ang demo.

- **Simulan ang demo mode** ay nagsisimula ng apat-na-drone na demo.
- Sa ilalim ng **Higit pang simulator** puwede kang magsimula ng isang ArduCopter o PX4 simulator, isang swarm ng 2 hanggang 20 copter, o isang lobo o paglipad ng rocket.
- Para sa swarm, piliin ang bilang ng copter, ang layout sa lupa (linya, grid o bilog) at ang pagitan ng bawat isa, mula 3 hanggang 50 m.

Ipinapakita ng demo ang sarili nito saan man ito tumatakbo. Ihinto ito mula sa parehong lugar.

## Advanced

**Advanced** ang naglalaman ng mga setting na halos hindi binabago ng karamihan.

### Ground station

![Ang mga setting ng Ground station: MAVLink System ID 255, naka-on ang Emit heartbeat, naka-off ang View lang sa device na ito](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink System ID:** ang ID na ipinapadala ng app na ito, mula 1 hanggang 255. Ang 255 ang karaniwang ground station ID. Gumamit ng iba kapag dalawang ground station ang kumokontrol sa iisang sasakyan.
- **Emit heartbeat:** ipinapaalam sa sasakyan na may ground station. Kailangan ito ng [GCS failsafe](https://docs.uavmatrix.com/fil/mavcraft/settings/safety/#gcs-link).
- **View lang sa device na ito:** pinipigilan ang app na ito sa pagpapadala ng anumang nagbabago sa sasakyan. Sa simpleng UDP o TCP link, MavCraft lang ang nagpapatupad nito, hindi ang sasakyan.

### MAVLink forwarding

![Ang mga setting ng MAVLink forwarding: naka-off ang I-enable at host name na localhost:14445](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-forwarding.webp)

Ipinapasa nito ang lahat ng ipinapadala ng sasakyan sa ibang programa, halimbawa QGroundControl o sarili mong script. I-type ang address at port ng programa sa **Pangalan ng host**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Ang mga setting ng Cursor-on-Target: naka-on ang Ipadala ang mga sasakyan, address 239.2.3.1:6969, callsign UAV at naka-Ipakita bilang Friendly](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-cot.webp)

Ipinapakita ang mga sasakyan mo sa mapa sa ATAK, WinTAK at iTAK.

1. I-on ang **Ipadala ang mga sasakyan**.
2. Panatilihin ang address na `239.2.3.1:6969` kung nasa iisang network ang mga TAK device. Kung hindi, i-type ang address ng isang TAK device, o ng UDP input ng isang TAK server.
3. Piliin ang **Callsign**. Idinadagdag dito ang ID ng sasakyan, halimbawa UAV-1.

### Telemetry rates

![Ang mga setting ng Telemetry rates: Rates na Auto, mga 3.7 kB/s mula sa sasakyan](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-rates.webp)

Gaano kadalas ipinapadala ng sasakyan ang data nito. **Auto** ang tama sa karamihan ng link. Piliin ang **Custom** para sa mabagal na radio, at ibaba ang mga rate hanggang magkasya ang tantiya. Ang radio na nasa 57600 baud ay kayang magdala ng mga 5 kB/s. Iniiwan ng **Sasakyan** ang mga rate ayon sa pagkakaayos ng sasakyan.

### Pag-sign ng mensahe

![Ang mga setting ng message signing: field ng passphrase na may Gumawa ng key at Random na key, ang key, Ipadala ang key sa sasakyan, Alisin ang key sa sasakyan, I-sign ang aking mga link at Tanggapin ang mga hindi naka-sign na mensahe](https://docs.uavmatrix.com/fil/img/mavcraft/settings/link-signing.webp)

Kapag naka-on ang signing, ang ground station lang na may parehong key ang makakapag-utos sa sasakyan.

1. Kumonekta sa link na pinagkakatiwalaan mo, gaya ng USB.
2. I-type ang passphrase at i-click ang **Gumawa ng key**, o i-click ang **Random na key**.
3. I-click ang **Ipadala ang key sa sasakyan**.
4. I-on ang **I-sign ang aking mga link** at kumonekta ulit.

Ang parehong passphrase ay nagbibigay ng parehong key sa Mission Planner. Ingatan ang kopya nito. Kung mawala mo ang key, kumonekta sa ArduPilot na sasakyan sa USB, na gumagana kahit walang key, at doon alisin ang key.

Source: https://docs.uavmatrix.com/fil/mavcraft/connections/
