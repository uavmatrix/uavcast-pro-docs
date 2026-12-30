# Di-wastong o nag-expire na pairing code

> Ayusin ang Di-wastong pairing code, Nag-expire na ang pairing code na ito, at ang license na hindi pag-aari ng organisasyon kapag nagpa-pair ng UAV sa Fleet Manager.

Inilagay mo ang code mula sa UAVcast-Pro sa wizard na **I-pair ang device** ng Fleet Manager, at tinanggihan ito.

Ganito ang takbo ng pag-pair: ipinapakita ng UAVcast-Pro ang code, at ita-type mo ito sa Fleet Manager. May 8 digit ang code at valid ito sa loob ng 5 minuto.

![Wizard na Pag-pair ng UAV sa Fleet Manager na may error toast na Nag-expire na ang pairing code na ito](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Tinatanggihan ng Fleet Manager ang code: lumalabas ang error bilang toast sa hakbang ng Pairing Code. Dito, Nag-expire na ang pairing code na ito.*

| Error sa Fleet Manager | Sanhi | Ayos |
| --- | --- | --- |
| **Dapat 8 digit ang pairing code** / **Maglagay ng wastong 8-digit na code** | Kulang ang digit, o may mga letra | [Suriin 1](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-1) |
| **Di-wastong pairing code** | Maling type, o code na hindi kailanman umiral | [Suriin 1](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-1) |
| **Nag-expire na ang pairing code na ito** | Lumampas nang 5 minuto | [Suriin 2](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-2) |
| **Nagamit na ang pairing code na ito** | Isang beses lang gumagana ang code | [Suriin 2](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-2) |
| **Hindi pag-aari ng sinumang miyembro ng organisasyong ito ang lisensya** | Ang license ng drone ay pag-aari ng account sa labas ng organisasyon | [Suriin 3](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-3) |
| **Hindi wastong license key** / **Nag-expire na ang lisensya** / **Na-refund na ang lisensya** | Hindi valid sa store ang license ng drone | [Suriin 4](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-4) |
| **Naka-pair na ang UAV na ito sa isang organisasyon** | Naka-pair ito sa ibang organisasyon | [Suriin 5](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/#check-5) |
| **Masyadong maraming pagsubok. Maghintay ng isang minuto at subukan muli.** | Limit ng rate pagkatapos ng paulit-ulit na pagsubok | Maghintay ng isang minuto |

## Suriin 1: I-type ang kasalukuyang code

1. Sa UAVcast-Pro, pumunta sa **Pamamahala ng fleet** at pindutin ang **Ikonekta sa Fleet Manager**.
2. Kopyahin ang 8 digit na nasa ilalim ng **Pairing Code**.
3. Sa Fleet Manager, pumunta sa **Fleet → I-pair ang device**, piliin ang organisasyon, at ilagay ang code sa ilalim ng **Ilagay ang pairing code**.

## Suriin 2: Kumuha ng bagong code

Valid ang code sa loob ng 5 minuto at isang beses lang gumagana. Kapag umabot sa zero ang **Mag-e-expire sa**, pindutin ulit ang **Ikonekta sa Fleet Manager** sa UAVcast-Pro para sa bagong code. Kung hindi makakuha ng code ang UAVcast-Pro, ipapakita nito ang *Hindi makakonekta sa Fleet Manager. Pakisuri ang internet connection mo.* Ayusin muna ang internet ng drone.

## Suriin 3: License na pag-aari ng taong wala sa organisasyon

Tumatanggap lang ang Fleet Manager ng drone na ang UAVcast-Pro license ay binili ng miyembro ng organisasyong pinapa-pairan mo. Ang pagtutugma ay ginagawa batay sa e-mail address ng store account na nagmamay-ari ng license.

Ayusin ito sa isa sa mga sumusunod na paraan:

- Imbitahan sa organisasyon (**Team**) ang account na bumili ng license, saka mag-pair ulit.
- Mag-pair sa organisasyong may miyembrong nagmamay-ari ng license.
- Kung binili ang license gamit ang ibang e-mail address mo, hilingin sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** na idagdag ang address na iyon bilang license e-mail sa user mo sa Fleet Manager.

Tingnan ang [Mga license sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).

## Suriin 4: Hindi valid ang license

Buksan ang **Application → Pamamahala ng License** sa drone at suriin ang **Status ng License**. Kailangang i-renew ang expired o na-refund na license sa [uavmatrix.com](https://uavmatrix.com/). Kung walang aktibong license ang mismong UAVcast-Pro, hindi ito makakahiling ng code (*Walang nakitang valid na license. Mag-activate muna ng license mo.*): tingnan ang [Hindi mag-activate ang license](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/).

## Suriin 5: Naka-pair na sa ibang lugar

Isang organisasyon lang ang kinabibilangan ng UAV. Para ilipat ito, alisin muna ito sa lumang organisasyon. Ang pag-pair ulit sa parehong organisasyon ay pinapayagan at pinapanatili ang history ng UAV. Tingnan ang [Alisin o ilipat ang UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).

## Tinatanggihan pa rin?

Ipadala ang eksaktong text ng error, ang hostname ng UAV, at ang pangalan ng organisasyon sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Kaugnay: [Pag-pair ng Fleet Manager sa UAVcast-Pro](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/) · [I-pair ang unang UAV mo](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/
