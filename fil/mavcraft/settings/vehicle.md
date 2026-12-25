# Mga drawer na Sasakyan, Mga output at Preflight

> I-arm ang sasakyan, lumipad, baguhin ang flight mode at suriin ang kalusugan nito sa MavCraft GCS. Igalaw ang servo at relay, patakbuhin ang RC aux function, at itakda ang preflight checklist.

Ang tatlong tab na ito sa kanang gilid ay tungkol sa sasakyang nasa harap mo.

## Mga aksyon

![Ang seksyong Mga aksyon ng drawer ng Sasakyan: I-slide para i-arm, Mag-arm at lumipad 10 m, Mag-arm at simulan ang mission, RTL, Lumapag, Taas ng takeoff 10 m, at Ground speed na may button na Itakda](https://docs.uavmatrix.com/fil/img/mavcraft/settings/vehicle-actions.webp)

- **I-slide para i-arm:** i-drag ang handle hanggang sa dulo. I-slide ulit para i-disarm.
- **Mag-arm at lumipad:** nag-a-arm at umaakyat sa **Taas ng takeoff** na itinakda mo sa ibaba ng mga button.
- **Mag-arm at simulan ang mission:** lumilipad sa mission na nasa sasakyan.
- **RTL** ay bumabalik sa home. **Lumapag** ay lumalapag kung nasaan ang sasakyan.
- **Ground speed:** binabago ang bilis habang lumilipad.

> **panganib**
>
> Puwedeng magsimula ang mga motor sa sandaling naka-arm ang sasakyan. Panatilihing malayo ang mga tao sa mga propeller, at tanggalin ang mga propeller kapag sinusubukan mo sa bench.

## Mga flight mode

![Ang seksyong Mga flight mode na may isang button kada mode, gaya ng Stabilize, Guided, Loiter at RTL](https://docs.uavmatrix.com/fil/img/mavcraft/settings/vehicle-modes.webp)

I-click ang isang mode para lumipat dito. Ipinapakita ng listahan ang mga mode na mayroon ang sasakyang ito. Habang naka-arm ang sasakyan, nagtatanong muna ang MavCraft bago ito lumipat sa mode na nangangailangan ng stick ng piloto.

## Kalusugan

![Ang seksyong Kalusugan: RC OK, EKF variance 0.10, vibration, CPU load at link quality, na may magagandang value sa berde](https://docs.uavmatrix.com/fil/img/mavcraft/settings/vehicle-health.webp)

- **EKF variance:** gaano kasigurado ang autopilot sa posisyon nito. Maganda ang berde. Nagbababala ang ArduPilot sa 0.8.
- **Vibration:** sa tatlong axis, sa m/s². Manatili sa ibaba ng 30.
- **CPU load** ng flight controller.
- **Link:** mga mensahe kada segundo, at ilan ang nawala.

## Setup at calibration

![Ang seksyong Setup at calibration na may mga button para sa bawat setup page, at I-reboot ang sasakyan](https://docs.uavmatrix.com/fil/img/mavcraft/settings/vehicle-setup.webp)

Bawat button ay nagbubukas ng page sa **Setup**, gaya ng frame, compass, radyo at motor test. Ang **I-reboot ang sasakyan** ay nagre-restart ng flight controller. Gumagana lang ito kapag naka-disarm ang sasakyan.

## Mga output

Ginagalaw ng tab na **Mga output** ang mga servo at binubuksan-sinasara ang mga relay nang manu-mano, para sa gripper, ilaw o camera trigger.

> **babala**
>
> Ang mga output na nagpapaandar ng motor o control surface ay puwedeng gumalaw sa sasakyan. Itinatago sila ng MavCraft hanggang i-click mo ang **+4 motor outputs**, at nagtatanong ito bago magpadala ng anuman sa mga ito o habang naka-arm ang sasakyan. Tanggalin ang mga propeller bago ka mag-test.

### Servo output

![Ang seksyong Servo output: isang hilera kada output na may mga button na Mababa, Gitna, Mataas at Toggle. Ang output 9 ay pinangalanang Gripper at ang output 10 ay Lights](https://docs.uavmatrix.com/fil/img/mavcraft/settings/outputs-servos.webp)

- **Mababa**, **Gitna** at **Mataas** ay nagpapadala ng PWM value na iyon. Ang **Toggle** ay pumupunta sa Mababa o Mataas, alinman ang mas malayo.
- I-click ang lapis para **pangalanan ang output** at itakda ang Mababa at Mataas na value nito. Nagsisimula ang mga ito sa 1100 at 1900 µs, at naka-save para sa sasakyang ito.
- Ang ArduPilot ay nagpapahintulot lang na galawin ang mga output na hindi nakatalaga, RC passthrough, gripper o sprayer. Ang iba ay minamarkahang **ginagamit**.

### Relay

![Ang seksyong Relay na may isang relay na pinangalanang Spotlight at mga button na Off, On at Toggle](https://docs.uavmatrix.com/fil/img/mavcraft/settings/outputs-relays.webp)

Isang hilera para sa bawat relay na naka-set up sa sasakyan. I-click ang lapis para pangalanan ang mga ito.

Walang relay sa listahan? Itakda ang function at pin ng relay sa Params, halimbawa:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Mga aux function

![Ang seksyong Mga aux function na may mga hilera para sa Camera Trigger, Gripper, Fence Enable at Relay2 On/Off, bawat isa ay may Mababa, Gitna at Mataas](https://docs.uavmatrix.com/fil/img/mavcraft/settings/outputs-aux.webp)

Pinapatakbo ang isa sa mga RC aux function ng ArduPilot nang walang switch sa transmitter. Pumili ng function sa listahan, saka i-click ang **Mababa**, **Gitna** o **Mataas** na parang inilipat mo ang switch. I-click ang **+** para magdagdag ng hilera. Naka-save para sa sasakyang ito ang mga hilera.

### Output ng PX4

![Ang seksyong Offboard actuators sa PX4 na sasakyan: Actuator 1 sa MAIN 5 at Actuator 2 sa MAIN 6, may Mababa, Gitna at Mataas](https://docs.uavmatrix.com/fil/img/mavcraft/settings/px4-actuators.webp)

Sa PX4, puwede mong galawin ang mga output na nakatakda sa **Offboard Actuator Set 1** hanggang **6**. Itakda muna ang function na iyon sa ilalim ng **Setup › Actuators**. Ipinapakita ng **Mga live na output** ang value ng bawat output sa sandaling ito.

## Preflight

Ipinapakita ng tab na **Preflight** ang checklist mo, na may hiwalay na listahan para sa copter, plane, VTOL at rover. Pinipili ng MavCraft ang listahang akma sa nakakonektang sasakyan. Ang counter sa itaas ay nagpapakita kung ilang item ang pumasa.

### Mga tsek ng autopilot

![Ang seksyong Mga tsek ng autopilot: Hindi maaaring i-arm, kasama ang Compass not calibrated sa pula at link na Ayusin](https://docs.uavmatrix.com/fil/img/mavcraft/settings/preflight-autopilot.webp)

Ang sinasabi mismo ng autopilot tungkol sa pag-arm. Kung hindi ito makapag-arm, nakalista rito ang bawat dahilan, at binubuksan ng **Ayusin** ang page kung saan mo ito maaayos.

### Mga awtomatikong tsek

![Ang seksyong Awtomatiko: GPS fix, satellite, baterya, EKF at iba pang tsek na may berde, dilaw o pulang tuldok, ang value sa ngayon at ang limitasyon](https://docs.uavmatrix.com/fil/img/mavcraft/settings/preflight-automatic.webp)

Binabasa ito ng MavCraft mula sa sasakyan. Ang berde ay pumasa, ang pula ay hindi pumasa, at ang dilaw ay ibig sabihing wala pang impormasyon. Ang grey na numero sa kanan ay ang limitasyon. I-click ang lapis sa itaas ng drawer para baguhin ang mga limitasyon, o para magdagdag at magtanggal ng mga tsek.

### Manu-manong tsek

![Ang seksyong Manu-manong tsek: isang listahan ng checkbox, gaya ng Naka-secure at walang sira ang mga propeller, at Nakatali pababa ang baterya](https://docs.uavmatrix.com/fil/img/mavcraft/settings/preflight-manual.webp)

Mga bagay na ikaw lang ang nakakakita. Lagyan sila ng tsek habang naglalakad ka sa paligid ng sasakyan. Nabubura ang mga tsek pagkatapos ng bawat flight. Gamitin ang lapis para magsulat ng sarili mong item.

### Mga opsyon

![Ang seksyong Mga opsyon na naka-on ang Magbabala kapag nag-a-arm](https://docs.uavmatrix.com/fil/img/mavcraft/settings/preflight-options.webp)

Ang **Magbabala kapag nag-a-arm** ay nagtatanong muna kapag nag-slide ka para mag-arm habang may bukas pang item. Hindi nito kailanman pinipigilan ang pag-arm.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/vehicle/
