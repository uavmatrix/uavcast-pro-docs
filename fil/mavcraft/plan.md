# Plan view

> Gumawa ng mission sa Plan view ng MavCraft GCS, isulat ito sa sasakyan, simulan o ituloy ito, tingnan ang stats nito, magdagdag ng survey pattern at fence, at i-cache ang mapa nito para sa offline na paglipad.

Dito ka gumagawa ng mission: ang mga waypoint, takeoff, land at return item na lilipad ng sasakyan. Buksan ito sa pamamagitan ng **Plano** button sa kaliwang rail.

> **Alpha na software**
>
> Nasa alpha pa ang MavCraft GCS. Tingnan ang bawat mission sa mapa at sa listahan bago mo ito isulat, at subukan muna ito sa simulator.

## Pangkalahatang-ideya

![Ang Plan view: ang mapa sa itaas na may mission na iginuhit sa satellite image ng Mestia, Georgia, at ang listahan ng mission sa panel sa ibaba, kasama ang button na Isulat at mga tab na Misyon, Fence at Rally sa toolbar](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Puno ng mapa ang itaas ng screen. Tumatakbo sa ibaba ang **listahan ng mission**: isang row bawat item, na may command, mga parameter nito, posisyon, altitude at frame, at distansya, gradient, bearing at tinatayang oras mula sa item na nasa unahan nito. Laging nandoon ang unang row, ang **Home**.

Puwede kang magplano nang walang sasakyan. Magdagdag, ilipat at i-save ang mga waypoint kahit walang nakakonekta. Ang **Basahin** at **Isulat** ay nangangailangan ng sasakyang nakikita ng MavCraft, kaya naka-grey out ang mga ito hangga’t walang kumokonekta. Ang planong nabago mo ay nagpapakita ng markang **Hindi pa na-save**.

## Gumawa ng mission

- **Magdagdag ng waypoint:** i-click ang mapa. Ilalagay ang waypoint sa dulo ng mission, sa default na altitude at frame na nakatakda sa toolbar.
- **Magdagdag ng ibang item:** gamitin ang **+Takeoff**, **+Waypoint**, **+Land** o **+RTL** sa toolbar, o ang **+** button sa isang row para magdagdag ng item pagkatapos nito.
- **I-edit ang row:** baguhin ang command nito sa listahan, o i-type ang mga value nito sa row.
- **Ayusin ang pagkakasunod:** i-drag ang row sa pamamagitan ng grip nito papunta sa bagong puwesto sa listahan. Puwede mo ring piliin ang row at gamitin ang **Ilipat pataas** at **Ilipat pababa** na arrow.
- **Burahin:** piliin ang row at pindutin ang **Delete**, o gamitin ang delete button sa row.

Laging nananatiling una ang **Home**. Ang waypoint sa 0° 0° ay walang posisyon: minamarkahan ito ng MavCraft bilang ganoon, dahil ilalagay ito ng ArduPilot bilang “kung nasaan ang sasakyan ngayon”. I-click ang marker ng row na iyon, saka i-drag ito sa puwestong gusto mo.

## Isulat ang mission sa sasakyan

![Malapitang tanaw ng mga row ng mission list, na may chip na Naisulat na sa sasakyan 1, mga button na Basahin at Isulat sa itaas, at mga column na Command, P1 hanggang P4, Lat, Lon at Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Pindutin ang **Isulat** sa toolbar para ipadala ang mission sa nakakonektang sasakyan. Ang **Basahin** ay kabaligtaran: ini-load nito ang mission ng sasakyan sa mapa.

![Ang Plan toolbar na may mga tab na Misyon, Fence at Rally, berdeng chip na nagsasabing Naisulat na sa sasakyan 1, 6 na item, 7:16 PM, at mga button na Basahin at Isulat](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Sinasabi ng chip sa tabi ng mga button kung ano ang mayroon ang sasakyan:

- **Isinusulat sa sasakyan, may progress bar:** ipinapadala na ang mga item. Binibilang ng chip ang mga ito habang ipinapadala.
- **Naisulat na sa sasakyan, may bilang ng item at oras:** nasa sasakyan na ang planong ito.
- **Hindi pa nasa sasakyan:** nagbago na ang planong nasa screen mula nang maisulat o mabasa ito. Pindutin ang **Isulat** para ipadala ito.
- **May ibang plano:** pinalitan ang plano ng sasakyan mula sa ibang ground station o script. Basahin ito, o isulat ang planong ito.
- **Hindi naisulat, may dahilan:** tinanggihan ng sasakyan ang isang item. Sinasabi ng dahilan kung ano ang mali, halimbawa "invalid item" o "its altitude frame is not supported". I-click ang mensahe para piliin ang item na tungkol dito, baguhin ito, at isulat ulit.

## Simulan ang mission

Simulan ang nakasulat na mission mula sa seksyong **Mga Aksyon** ng **Sasakyan** drawer sa Fly view. Humihingi ng kumpirmasyon ang Start mission bago ito tumakbo. Ang **Mag-arm at simulan ang mission** ay nag-a-arm muna sa sasakyan kung hindi pa ito naka-arm.

- **Ituloy ang mission:** kung huminto ang sasakyan sa kalagitnaan, halimbawa pagkatapos ng RTL o paglapag, nag-aalok ang card na **Ituloy ang mission** sa Fly view na magpatuloy mula sa waypoint na pipiliin mo. I-step ang waypoint gamit ang arrow, saka magpatuloy. Kung wala pang naabot na waypoint, sinasabi ng card na magsisimula ang mission sa simula.
- **Ikansela ang landing:** habang naka-arm ang sasakyan, nasa AUTO at lumilipad sa landing item, lumalabas ang **Ikansela ang landing**. Umaakyat ang sasakyan sa abort altitude ng landing at lumilipad ulit sa landing. Para lang ito sa ArduPlane at QuadPlane.
- **Baguhin ang bilis:** puwedeng baguhin ng Fly view ang cruise speed habang nasa ere. Tinatanggap ito ng ArduPlane sa AUTO, GUIDED o AVOID_ADSB. Tinatanggap ito ng Copter sa AUTO, GUIDED, RTL, FOLLOW o AVOID_ADSB. Humihingi ng kumpirmasyon ang pagtaas ng bilis na 5 m/s o higit pa.
- **Orbit dito:** i-right-click ang isang punto sa mapa at piliin ang **Orbit dito…** para itakda ang radius, direksyon, bilis at altitude nito. Kailangan nito ng lumilipad na sasakyang kayang umikot.

## Istatistika ng mission

Ang bilang ng item sa dulo ng toolbar ay nagbubukas ng mission stats panel (ang tooltip nito ay nagsasabing "Ipakita ang mission stats"). Kinakalkula nito kung ano ang kailangan ng mission bago mo ito lipadin.

![Ang grupong Oras ng lipad ng mission stats panel: kabuuan 12:23, cruise 11:18, climb 0:12, descent 0:53, hold at delay 0:00, at return home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Oras ng lipad:** ang kabuuan, at kung gaano karami rito ang cruise, climb, descent, hold at delay, at ang return home.
- **Ruta:** ang distansya, kung gaano karami rito ang nilalakbay pauwi, ang pinakamalayong punto mula sa home, at ang taas sa itaas ng home at sa itaas ng lupa.
- **Baterya:** ang nagamit na charge at ang natitira pagdating sa landing. Kailangan ito ng battery capacity na nakatakda sa **Setup › Baterya**. Ang average current ay galing sa mga flight ng sasakyang ito na isang minuto o mas matagal, o puwede mong i-type ang sarili mong halaga.
- **Iba pa:** ang bilang ng photo item, kung paano nagtatapos ang mission, at ang climb at descent rates.

Kailangan ng terrain elevation, na nakatakda sa ilalim ng **Mga Setting ng Mapa**, ang taas sa ibabaw ng lupa. Kung wala ito, binibilang ng MavCraft ang taas ng terrain bilang taas sa itaas ng home.

## Survey, fence at rally

- **+Survey:** nagdadagdag ng survey pattern. Ang **Grid** ay lumilipad ng mga lane pabalik-balik sa isang lugar. Ang **Corridor** ay lumilipad ng mga lane sa kahabaan ng kalsada, ilog o linya ng kuryente. Ang **Structure** ay lumilipad ng mga singsing sa paligid ng gusali o tore, layer kada layer. Ang uri ng sasakyang hindi kayang lumipad ng survey mission ay nagpapakitang hindi available ang mga opsyong ito.
- **Fence:** ginuguhit ng **Fence** tab ang keep-in at keep-out na mga lugar at bilog. Ang keep-in area ay kung saan dapat manatili ang sasakyan. Ang keep-out area ay kung saan hindi ito dapat pumunta. Itakda kung ano ang gagawin ng sasakyan sa fence sa **Kaligtasan** drawer. Tingnan ang [Mga settings drawer](https://docs.uavmatrix.com/fil/mavcraft/settings/).
- **Rally:** ang **Rally** tab ay nagdadagdag ng rally point. I-click ang mapa para ilagay ang bawat isa.

![Ang Fence tab ng Plan toolbar, na may mga button na Basahin at Isulat, ang apat na button na Keep-in area, Keep-in circle, Keep-out area at Keep-out circle, at mensaheng wala pang zone na nakatakda](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Ang Fence at Rally tab ay may sariling mga button na **Basahin**, **Isulat**, **I-load** at **I-save**.

## I-cache ang mission na ito para sa offline na gamit

Dina-download ng **I-cache ang mission na ito** (ang cloud icon sa toolbar) ang map tile at terrain sa paligid ng mission, para malipad mo ito nang walang internet. Ipinapakita ng tuldok sa button kung naka-cache ang lugar (berde) o bahagi lang (amber). Ipinapakita ng offline preflight item, sa ilalim ng **Plano › I-cache ang mission na ito**, kung ano ang nawawala.

Source: https://docs.uavmatrix.com/fil/mavcraft/plan/
