# Kaligtasan

> Itakda kung ano ang gagawin ng iyong ArduPilot o PX4 na sasakyan kapag mababa ang baterya, nawala ang radyo o ground station, at ang return altitude, bilis ng paglapag at geofence sa MavCraft GCS.

Itinatakda ng tab na **Kaligtasan** sa kanang gilid kung ano ang kusang gagawin ng sasakyan kapag may nangyaring mali. Ang mga setting na ito ay mga parameter sa sasakyan, kaya patuloy silang gumagana kahit sarado ang MavCraft.

Ipinapadala sa sasakyan ang value kapag binago mo ito. Makikita mo lang ang mga seksyon at setting na mayroon ang sasakyan mo. Ang mga larawan dito ay nagpapakita ng ArduPilot copter. Ang **Ipakita lahat ng parameter** ay bumubukas sa buong listahan sa Params.

> **Subukan muna bago ka magtiwala**
>
> Pagkatapos ng pagbabago, suriin ito sa lupa nang nakatanggal ang mga propeller, o lumipad muna sa [simulator](https://docs.uavmatrix.com/fil/mavcraft/simulator/).

## Baterya

![Ang seksyong Baterya: mababang boltahe na 14 V na may aksyong RTL, kritikal na boltahe na 13.2 V na may aksyong Land, naka-off ang mababang kapasidad at kapasidad na 5200 mAh](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-battery.webp)

May dalawang antas. Ang **Mababa** ay dapat mag-iwan ng sapat na lakas para lumipad pauwi. Ang **Kritikal** ay ang huling pagkakataon para makalapag.

- **Mababang boltahe** at **Mababang aksyon:** karaniwang **RTL**.
- **Kritikal na boltahe** at **Kritikal na aksyon:** karaniwang **Lumapag**.
- **Mababang kapasidad:** mababa rin ang turing kapag ganito kaunting mAh ang natitira. Ang 0 ay pinapatay ito.
- **Kapasidad:** ang laki ng baterya sa mAh.

Karaniwang panimula para sa LiPo ang 3.5 V kada cell para sa mababa, at 3.3 V para sa kritikal. Para sa 4 na cell, 14.0 V at 13.2 V ang mga ito. Tingnan ang data sheet ng baterya mo.

Sa PX4, nasa porsyento ang mga antas: **Mababa**, **Kritikal** at **Emergency threshold**.

## Radyo

![Ang seksyong Radyo: Aksyon ng radyo na RTL at Radyo PWM 975 µs](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-radio.webp)

Ang ginagawa ng sasakyan kapag nawala ang signal ng transmitter.

- **Aksyon ng radyo:** karaniwang **RTL**.
- **Radyo PWM:** ituturing na nawala ang signal kapag mas mababa sa value na ito ang throttle. Itakda ito nang hindi bababa sa 10 µs sa ibaba ng pinakamababang throttle mo, at mas mataas sa ipinapadala ng receiver kapag nawala na ang transmitter.

Sa PX4, ang **Timeout ng pagkawala ng radyo** ay kung gaano katagal dapat nawala ang signal.

## Link sa GCS

![Ang seksyong Link sa GCS: Aksyon ng GCS na RTL at GCS timeout na 5 segundo](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-gcs.webp)

Ang ginagawa ng sasakyan kapag hindi na nito naririnig ang MavCraft.

- **Aksyon ng GCS:** ang gagawin. I-on ito kapag lumilipad ka nang walang transmitter, halimbawa sa 4G.
- **GCS timeout:** ilang segundo ang paghihintay. Maaaring magkaroon ng maiikling puwang ang mobile network, kaya 5 segundo o higit pa ang nakaiiwas sa maling alarm.

> **tala**
>
> Kapag naka-on ito, mag-i-trigger din ng aksyon ang pagsara sa MavCraft o sa link nito habang lumilipad.

## EKF

![Ang seksyong EKF: Aksyon ng EKF na Lumapag at EKF threshold 0.8](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-ekf.webp)

Kinukuwenta ng EKF kung nasaan ang sasakyan. Kapag hindi na ito sigurado, halimbawa kapag masama ang GPS o nagulo ang compass, nagsisimula ang aksyong ito. Panatilihin ang threshold sa 0.8 maliban kung alam mo kung bakit ito babaguhin.

## Pagbalik

![Ang seksyong Pagbalik: taas ng pagbalik na 30 m, bilis ng pagbalik na 0, loiter sa home nang 5 segundo at bilis ng paglapag na 0.5 m/s](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-return.webp)

- **Taas ng pagbalik:** aakyat ang sasakyan sa taas na ito bago ito lumipad pauwi. Itakda ito nang mas mataas sa bawat puno, poste at gusali sa paligid mo.
- **Bilis ng pagbalik:** ang 0 ay gumagamit ng normal na bilis ng sasakyan.
- **Loiter sa home:** gaano katagal maghihintay sa ibabaw ng home bago ito lumapag.
- **Bilis ng paglapag:** ang bilis para sa huling bahagi ng paglapag.

## Geofence

![Ang seksyong Geofence: naka-on ang Fence, pinakamataas na taas na 100 m, radius na 300 m at aksyon ng fence na RTL o Lumapag](https://docs.uavmatrix.com/fil/img/mavcraft/settings/safety-fence.webp)

Limitasyong pinapatalikod ang sasakyan.

- **Fence:** naka-on o naka-off.
- **Pinakamataas na taas** at **Radius:** sinusukat mula sa home.
- **Aksyon ng fence:** ang mangyayari kapag umabot dito.

Para gumuhit ng mga lugar na papasukin at ipagbabawal sa mapa, gamitin ang tab na **Fence** sa [Plano](https://docs.uavmatrix.com/fil/mavcraft/plan/).

## Offboard (PX4)

![Ang seksyong Offboard sa isang PX4 na sasakyan: Aksyon sa pagkawala ng Offboard na Position mode](https://docs.uavmatrix.com/fil/img/mavcraft/settings/px4-offboard.webp)

Ang ginagawa ng PX4 na sasakyan kapag tumahimik ang companion computer na nagpapalipad dito sa Offboard mode.

## Ibang autopilot

May ilang flight controller na nag-uulat na sila ay ArduPilot o PX4, pero gumagamit ng sarili nilang pangalan ng parameter. Pagkatapos, inililista ng MavCraft ang mga parameter na mukhang may kinalaman sa kaligtasan. Basahin ang manual ng flight controller bago mo baguhin ang mga ito.

Source: https://docs.uavmatrix.com/fil/mavcraft/settings/safety/
