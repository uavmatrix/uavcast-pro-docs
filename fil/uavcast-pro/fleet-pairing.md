# I-pair sa Fleet Manager

> Ikonekta ang drone na may UAVcast-Pro sa UAVmatrix Fleet Manager: kunin ang pairing code sa drone, ilagay ito sa Fleet Manager, tingnan ang koneksyon, palitan ang pangalan o i-unpair.

Ikinokonekta ng pairing ang drone na may UAVcast-Pro sa organisasyon mo sa [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/), ang cloud dashboard ng fleet mo. Kapag naka-pair na, nananatili ang drone sa isang naka-encrypt na koneksyon sa Fleet Manager na gumagamit ng certificate authentication, at awtomatiko itong muling kumokonekta pagkatapos ng reboot o pagbabago ng network. Sa drone mo sinisimulan ang pairing at sa Fleet Manager ito tinatapos. Mga dalawang minuto lang ito.

## Bago ka magsimula

- UAVcast-Pro na may **na-activate na license** sa drone. Tatanggihan ang pairing kung wala nito (*Walang nakitang valid na license. Pakiusap, i-activate muna ang license mo.*).
- Isang **admin** na user sa UAVcast-Pro. Nakatago ang **Pamamahala ng fleet** para sa mga read-only na user.
- Isang Fleet Manager account na may **Owner** o **Admin** na role sa organisasyon. Dapat kabilang sa organisasyong iyon ang license ng drone.
- May internet ang drone, at pinapayagan ang outbound TCP **8883** (MQTT over TLS) at HTTPS (443).

## I-pair ang drone

1. Sa web interface ng drone, pumunta sa **Pamamahala → Pamamahala ng fleet**.
2. Piliin ang **Ikonekta sa Fleet Manager**. Hihingi ang drone ng code sa Fleet Manager at ipapakita ang **Pairing Code** na may countdown na **Mag-e-expire sa**, saka *Naghihintay na kumpirmahin ng Manager ang pagpares...*.
3. Sa ibang tab, mag-sign in sa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) at pumunta sa **Fleet → I-pair ang device**.
4. Ilagay ang code mula sa drone, at tingnan kung tugma ang mga detalye ng device (hostname, architecture, bersyon ng UAVcast-Pro) sa drone na nasa harap mo.
5. Tapusin ang mga hakbang sa Fleet Manager, gaya ng pagpili ng VPN at pangalan.
6. Bumalik sa drone. Lilipat ang page sa **Koneksyon sa Fleet** na may status na **Konektado**.

![Card na Ikonekta sa Fleet Manager na may button na Ikonekta sa Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Pamamahala → Pamamahala ng fleet sa drone na hindi pa naka-pair. Kapag pinili ang Ikonekta sa Fleet Manager, mapapalitan ng 8-digit na Pairing Code at countdown na Mag-e-expire sa ang card na ito.*

> **Valid ang code sa loob ng 5 minuto**
>
> Kung mag-expire ito bago mo ilagay, piliin ulit ang **Ikonekta sa Fleet Manager** para sa bagong code.

Tinalakay sa [Idagdag ang unang drone mo sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/) ang panig ng Fleet Manager, kasama ang mga organisasyon, VPN, at kung ano ang gagawin sa drone kapag nasa fleet na ito.

## Pagkatapos ng pairing

Ipinapakita ng card na **Koneksyon sa Fleet** ang:

| Field | Ibig sabihin |
| --- | --- |
| **Konektado** / **Nadiskonekta** | Kung kausap ng drone ang Fleet Manager ngayon. |
| **Pangalan ng Device** | Ang pangalang makikita sa Fleet Manager. I-edit ito dito o sa Fleet Manager. Ang *Pinamamahalaan ng Fleet Manager* ay nangangahulugang doon nakatakda ang pangalan. |
| **Hostname**, **Device ID** | Kung paano tinutukoy ng Fleet Manager ang drone na ito. |
| **URL ng Manager** | Ang instance ng Fleet Manager na naka-pair sa drone. |
| **Huling Nakakonekta** | Kailan huling nakarating ang drone sa Fleet Manager. |

Kinukuha ng Fleet Manager mula sa drone ang live telemetry (posisyon, baterya, GPS, flight state), status ng sistema ng UAVcast-Pro, at remote na kontrol sa service. Lalabas ang mga destination ng ground station na ginawa ng Fleet Manager sa pamamagitan ng stream binding sa [Ground Control Stations](https://docs.uavmatrix.com/fil/uavcast-pro/ground-stations/) na may cloud icon.

Kung gusto mong isali ang drone sa VPN ng organisasyon mo sa susunod, gamitin ang tab na **Fleet Manager** sa [Virtual Private Network](https://docs.uavmatrix.com/fil/uavcast-pro/connectivity/vpn/).

## I-unpair

1. Pumunta sa **Pamamahala → Pamamahala ng fleet**.
2. Piliin ang **Idiskonekta sa Fleet** at kumpirmahin.

Inaalis nito ang pairing at ang mga certificate ng drone. Para magamit ulit ang drone sa Fleet Manager, i-pair ulit ito gamit ang bagong code. Alisin din ang drone sa fleet mo sa Fleet Manager, para hindi ito manatiling nakalista bilang offline.

## Pag-troubleshoot

| Sintomas | Tingnan |
| --- | --- |
| *Walang nakitang valid na license. Pakiusap, i-activate muna ang license mo.* | I-activate ang license sa **Application**. Tingnan ang [Licensing at activation](https://docs.uavmatrix.com/fil/get-started/license-activation/). |
| Sinasabi ng Fleet Manager na ang license ay hindi pag-aari ng miyembro ng organisasyon | Binili ang license gamit ang email na hindi miyembro. Idagdag ang email na iyon sa Fleet Manager (tingnan ang [Mga license](https://docs.uavmatrix.com/fil/fleet-manager/licenses/)), o imbitahan ang account na iyon sa organisasyon. |
| Nag-expire ang code | Piliin ulit ang **Ikonekta sa Fleet Manager**. |
| Naka-pair, pero nananatiling **Nadiskonekta** ang status | Hindi maabot ng drone ang Fleet Manager sa TCP 8883. Hinaharangan ito ng ilang network. Tingnan ang internet connection at firewall ng drone. |

Iba pang tulong: [Hindi valid ang pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/) at [Offline ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/
