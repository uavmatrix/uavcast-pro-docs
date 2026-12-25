# Mga mensahe at alerto

> Piliin kung aling mga mensahe ang lalabas bilang pop-up sa MavCraft GCS, gaano katagal ang mga ito mananatili at ano ang bibigkasin. Magtakda ng antas ng babala para sa baterya at link, at gumawa ng sarili mong warning rule.

Itinatakda ng tab na **Mga alerto** sa kanang gilid kung paano ka nakakatanggap ng balita tungkol sa mga problema. Para sa computer na ito ang mga setting na ito. Hindi nila binabago ang ginagawa ng sasakyan. Para diyan, tingnan ang [Kaligtasan](https://docs.uavmatrix.com/fil/mavcraft/settings/safety/).

## Mga pop-up na mensahe

![Ang seksyong Mga pop-up na mensahe: pampili ng posisyon, laki ng teksto, ang pinakamababang antas na lumalabas bilang pop-up para sa mga mensahe ng app at para sa mga teksto ng autopilot, gaano katagal mananatili ang bawat antas, at button na Ipakita ang test na mensahe](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-popups.webp)

- **Posisyon** at **Laki ng teksto:** saan lalabas ang mga pop-up at gaano sila kalaki.
- **Lumalabas bilang pop-up ang mga mensahe ng app mula sa:** ang pinakamababang antas na lalabas bilang pop-up para sa mga mensahe ng MavCraft mismo.
- **Lumalabas bilang pop-up ang mga teksto ng autopilot mula sa:** ganoon din, para sa mga tekstong ipinapadala ng sasakyan.
- **Mananatili nang:** gaano katagal mananatili sa screen ang bawat antas. Ang **Hanggang isara** ay pinananatili ito roon.
- **Ipakita ang test na mensahe** ang nagpapakita sa iyo ng resulta.

Nakalista palagi sa panel ng mga mensahe ang lahat, kahit hindi ito lumalabas bilang pop-up. Laging lumalabas bilang pop-up ang mga alarm sa kaligtasan mula sa naka-arm na sasakyan.

## Panel ng mga mensahe

![Ang seksyong Panel ng mga mensahe: naka-on ang Pagsamahin ang mga ulit, pagsamahin ang ulit na darating sa loob ng 2 minuto, at naka-on ang Column na aktibo ngayon](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-panel.webp)

- **Pagsamahin ang mga ulit:** ang parehong teksto na muling dumating ay nagdaragdag sa counter sa halip na bagong hilera.
- **Pagsamahin ang ulit na darating sa loob ng:** gaano katagal maghihintay bago bigyan ng bagong hilera ang ulit.
- **Column na aktibo ngayon:** ipinapakita ang mga babala at error na nagpapatuloy pa rin.

## Pansamantalang pinatahimik

![Ang seksyong Pansamantalang pinatahimik na may isang mensahe, GPS 1: jamming detected, natitirang 15 minuto, at button na Alisin ang pagpapatahimik](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-silenced.webp)

Mag-right-click sa pop-up o sa hilera sa panel ng mga mensahe para patahimikin ito nang 1 minuto hanggang 1 oras, o para sa **flight na ito**. Nakalista pa rin ito sa panel ng mga mensahe, pero hindi ito lumalabas bilang pop-up o binibigkas. Nakalista rito ang mga pinatahimik na mensahe, kasama ang button para ibalik ang mga ito.

Habang naka-arm ang sasakyan, hanggang 5 minuto lang puwedeng patahimikin ang alarm sa kaligtasan.

## Naka-mute na teksto

![Ang seksyong Naka-mute na teksto na may isang teksto, EKF3 IMU0 is using GPS, isang button na I-unmute at I-reset ang mga setting ng mensahe](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-muted.webp)

Mananatiling tahimik ang naka-mute na teksto hanggang i-unmute mo ito. I-mute ang teksto mula sa hilera nito sa panel ng mga mensahe. Ibinabalik ng **I-reset ang mga setting ng mensahe** ang mga default.

## Boses

![Ang seksyong Boses: naka-on ang Bigkasin ang mga alerto, Boses na Ava English, volume, bilis ng pagsasalita, mga tono ng babala at button na Subukan](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-voice.webp)

- **Bigkasin ang mga alerto:** ino-on o ino-off ang boses.
- **Boses:** ang **Ava** ay isang naka-record na boses sa English. Kasama ito bilang libreng plugin. Ang **Default ng system** ay gumagamit ng boses ng computer mo.
- **I-record ang mga bagong pangalan at teksto:** sa unang beses na kailanganin ni Ava ang bagong pangalan o teksto, ipinapadala nang isang beses ang mga salitang iyon sa UAVmatrix para i-record, at nananatili sa computer na ito ang recording. Hindi naka-store ang teksto. I-off ito para walang ipadalang kahit ano.
- **Mga tono ng babala:** isang tono para sa babala, dalawa para sa kritikal.
- **Subukan** ay tumutugtog ng halimbawa.

## Anunsyo

![Ang seksyong Anunsyo: switch na on o off para sa pagbabago ng mode, pag-arm, waypoint, baterya, link, GPS, mga mensahe ng autopilot at trapiko, at mga tawag sa taas](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-announce.webp)

Piliin kung ano ang bibigkasin.

- **Bigkasin ang mga mensahe mula sa:** gaano kaseryoso dapat ang mensahe ng autopilot para mabasa nang malakas.
- **Mga tawag sa taas:** nagsasabi ng taas sa bawat ilang metro. Ang 0 ay pinapatay ito.
- **Ulat ng status:** nagsasabi ng taas, bilis at baterya sa bawat ilang segundo. Ang 0 ay pinapatay ito.

Laging binibigkas ang kritikal na baterya.

## Mga threshold ng babala

![Ang seksyong Mga threshold ng babala: mababang baterya 30 %, kritikal na baterya 15 %, mga boltahe, pagkakaiba ng cell, signal ng radyo, packet loss, taas at layo mula sa home](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-thresholds.webp)

Ang mga antas kung saan ka binabalaan ng MavCraft sa HUD, sa top bar, at sa boses. Ang 0 ay pinapatay ang isang tsek.

- Gamitin ang dalawang antas ng **boltahe** kapag hindi naka-calibrate ang porsyento ng baterya. Para sa buong pack ang mga ito.
- Ang **Babala sa pagkakaiba ng cell** ay nangangailangan ng baterya na nag-uulat ng bawat cell.
- Ang **Taas sa ibabaw ng home** at **Layo mula sa home** ay nagbababala lang. Hindi nila pinipigilan ang sasakyan. Para roon, gamitin ang [geofence](https://docs.uavmatrix.com/fil/mavcraft/settings/safety/#geofence).

## Mga warning rule

Gumawa ng sarili mong babala sa anumang value na ipinapadala ng sasakyan.

![Isang bukas na warning rule: value na Current, kapag higit sa 45 A, nang hindi bababa sa 3 s, sabihin ang Mataas na current, antas na Babala, pagkatapos ay Magsalita, Tunog at Mensahe, para sa aktibong sasakyan, ulitin kada 30 s](https://docs.uavmatrix.com/fil/img/mavcraft/settings/alerts-rule-open.webp)

1. I-click ang **Magdagdag ng patakaran**.
2. Piliin ang **Value**, halimbawa **Current**.
3. Sa **Kapag**, piliin ang higit sa o mas mababa sa at i-type ang limitasyon. Ang **Ngayon** ang nagpapakita ng value sa sandaling ito.
4. Ang **Hindi bababa sa** ay kung gaano katagal ito dapat tumagal. Ilang segundo lang ay nakaiiwas na sa maling alarm.
5. Sa **Sabihin**, i-type ang gusto mong marinig at makita.
6. Piliin ang **Antas** at kung ano ang dapat mangyari: **Magsalita**, **Tunog** o **Mensahe**.
7. I-click ang **Subukan** para subukan ito.

Ilang kapaki-pakinabang na rule:

| Rule | Value | Kapag | Hindi bababa sa |
| --- | --- | --- | --- |
| Mataas na current | Current | higit sa 45 A | 3 s |
| Malapit sa limitasyon sa taas | Altitude | higit sa 110 m | 1 s |
| Kakaunting satellite | Satellites | mas mababa sa 8 | 5 s |

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/messages-and-alerts/
