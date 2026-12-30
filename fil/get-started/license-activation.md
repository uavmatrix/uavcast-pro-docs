# Pag-license at activation

> Paano bumili ng UAVcast-Pro license, i-activate ito sa drone, tingnan ang device slot, mag-renew, at ilipat ito sa bagong Raspberry Pi o SD card sa pamamagitan ng pag-unregister sa lumang device.

Kailangan ng UAVcast-Pro ng activated na license key sa bawat drone. Bumibili ka ng license sa UAVmatrix store, ina-paste ang key sa **Application → Pamamahala ng License** sa drone, at pinipili ang **I-validate**. May bilang ng device slot ang bawat license. Ang pag-activate ng isang drone ay gumagamit ng isang slot. Ang pag-unregister nito ay nagpapalaya ng slot para sa ibang drone.

> Kailangan mo ng license ng UAVcast-Pro para ma-activate ang drone. Bumili ng isa sa UAVmatrix store.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

## Bumili ng license

Ibinebenta ang mga license sa [uavmatrix.com/products](https://uavmatrix.com/products/). Kasama sa bawat license ang mga update sa buong panahon nito at ang [Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/), kasama ang VPN nito para maabot ang drone sa 4G.

| Plan | Device slot | Bisa sa loob ng |
| --- | --- | --- |
| Basic | 1 | 1 taon |
| Silver | 2 | 1 taon |
| Gold | 4 | 2 taon |

Laging ipinapakita ng store page ang kasalukuyang plan at presyo. Walang libreng trial license.

Pagkatapos ng bayad, makakatanggap ka ng email ng kumpirmasyon ng order na may **license key**, na limang grupo ng apat na character.

Nasa store account mo rin ang key, sa ilalim ng **Mga License**, kasama ang device slot at petsa ng pag-expire.

> **Nagsisimula ang license period sa unang activation**
>
> Ang license na binili ngayon at na-activate sa susunod na buwan ay mag-e-expire isang period pagkatapos ng activation date, hindi ng purchase date.

## I-activate ang license sa drone

Kailangan ng drone ng internet access habang nag-a-activate ka (Wi-Fi, Ethernet o modem).

1. Buksan ang web interface ng UAVcast-Pro. Laging bumubukas sa **Application** ang device na walang license.
2. Sa **Pamamahala ng License**, i-paste ang key sa **Ilagay ang License Key**.
3. Piliin ang **I-validate**. Makikita mo ang *Matagumpay na na-activate ang license*, at mabubuksan ang natitirang bahagi ng sidebar.

![UAVcast-Pro na Pamamahala ng License na nagpapakita ng aktibong license na may registered name, mga pinapayagan at natitirang device, petsa ng pag-expire, at talaan ng mga na-activate na device](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Application → Pamamahala ng License pagkatapos ng activation. Mamarkahan ang kasalukuyang device bilang Kasalukuyan sa Mga na-activate na device.*

Ipinapakita ng **Mga detalye ng License**:

| Field | Ibig sabihin |
| --- | --- |
| **Nakarehistrong pangalan** | Ang store account kung saan kabilang ang license. |
| **Status ng License** | **Aktibo**, **Hindi aktibo** o **Nag-expire**. |
| **Mga pinapayagang device** | Kabuuang device slot. |
| **Mga natitirang device** | Mga bakanteng slot. |
| **Petsa ng activation** / **Petsa ng pag-expire** | Kailan nagsimula at kailan matatapos ang license period. |

Nakalista sa **Mga na-activate na device** ang bawat drone sa license na ito, kasama ang **Pangalan ng Device**, **Hostname** at **Petsa ng activation**. Mamarkahang **Kasalukuyan** ang drone na kinaroroonan mo. Piliin ang **I-edit** para bigyan ng pangalan ang device na madali mong makikilala.

### Mga error sa activation

| Mensahe | Gawin ito |
| --- | --- |
| *Naabot na ang maximum na activation. I-unregister muna ang isa pang device o i-upgrade ang license.* | Lahat ng slot ay nagagamit na. [I-unregister ang isang device](https://docs.uavmatrix.com/fil/get-started/license-activation/#unregister-a-device) o magdagdag ng slot. |
| *Hindi wastong license key* | Tingnan kung may typo o sobrang espasyo. Kopyahin ang key mula sa store account mo. |
| *Na-activate na ang license sa device na ito* | Wala kang kailangang gawin. May slot na ang device na ito (halimbawa pagkatapos mag-reinstall sa parehong SD card). |
| *Network error! Hindi makuha ang detalye ng license…* | Walang internet ang device. Tingnan ang **Mga network** at subukan ulit. |

## Paano sinusuri ang license

- Sinusuri ng drone ang license sa UAVmatrix license server tuwing **4 na oras**.
- Kapag hindi maabot ang server, pinananatili ng drone ang huling alam nitong status. Puwede kang lumipad nang walang internet connection. Walang nagla-lock habang offline ka.
- Kinikilala ang device sa pamamagitan ng CPU serial number nito at ng serial number ng boot disk nito (SD card o SSD). Ang pag-reinstall sa parehong Pi at parehong card ay nananatili sa parehong identity at slot. Ang bagong SD card o SSD ay binibilang bilang **bagong device**.
- Naka-encrypt ang license data sa drone gamit ang identity na iyon, kaya ang [database backup](https://docs.uavmatrix.com/fil/uavcast-pro/application-settings/#database) na ire-restore sa ibang hardware ay mangangailangan ng license na i-a-activate ulit.

## I-unregister ang device

Agad na napapalaya ng pag-unregister ang isang slot. Puwede mong i-unregister ang **anumang** device sa license mula sa **anumang** drone kung saan aktibo ang license, hindi lang ang drone na kinaroroonan mo.

1. Pumunta sa **Application → Pamamahala ng License → Mga na-activate na device**.
2. Hanapin ang device at piliin ang **I-unregister**. Makikita mo ang *Matagumpay na na-unregister ang device*.

Kapag na-unregister mo ang drone na ginagawa mo, mawawalan ito ng license at mai-lock ang web interface sa **Application** page hanggang ma-activate ulit ang key.

> **Hindi mo maaaring i-unregister sa store**
>
> Ipinapakita ng store ang mga nakarehistrong device, pero hindi nito kayang tanggalin ang mga ito. I-unregister mula sa UAVcast-Pro sa isa sa mga device ng license. Kung nawala o nabura ang lahat ng device sa license, mag-email sa [support@uavmatrix.com](mailto:support@uavmatrix.com) kasama ang license key mo.

## Ilipat sa bagong hardware

Gamitin ito kapag pinalitan mo ang Pi, pinalitan ang SD card, o inilipat mo mula sa test bench papunta sa aircraft.

1. Sa **lumang** device, pumunta sa **Application → Pamamahala ng License** at piliin ang **I-unregister** sa tabi nito. Gawin ito bago mo burahin ang card.
2. I-install ang UAVcast-Pro sa bagong hardware. Tingnan ang [Pag-install](https://docs.uavmatrix.com/fil/get-started/installation/).
3. I-activate ang parehong key sa bagong device.

Kung sira na ang lumang device, i-unregister ito mula sa ibang drone sa parehong license, o makipag-ugnayan sa support.

## Mag-renew o mag-upgrade

Mula sa store account mo, buksan ang license at piliin ang **Mga opsyon sa upgrade**:

- **Pahabain ang subscription** ay nagdaragdag ng isa pang period. Kung valid pa ang license, idinadagdag ang bagong period sa kasalukuyang petsa ng pag-expire. Kung nag-expire na, nagsisimula ito sa petsa ng renewal. Pareho pa rin ang key.
- **Magdagdag ng device** ay nagdaragdag ng slot sa license. Kailangang i-renew muna ang license na nag-expire na.
- **Upgrade tier** ay inililipat ang license sa plan na may mas maraming slot.

Makukuha ng drone ang bagong petsa ng pag-expire at mga slot sa susunod nitong check, sa loob ng 4 na oras. Para i-refresh agad, piliin ang **Palitan** sa **Pamamahala ng License**, ilagay ang parehong key, at piliin ang **I-validate**.

## Kapag nag-expire ang license

> **Nila-lock ng nag-expire na license ang UAVcast-Pro**
>
> Kapag nag-expire ang license, hindi na magagamit ang UAVcast-Pro sa alinman sa mga drone nito. Hindi ito patuloy na tatakbo sa naka-install na version.

Kapag iniulat ng license server na nag-expire na ang license, minamarkahan ng drone ang sarili nito bilang walang license. Sa web interface, **Application** lang ang nabubuksan, at humihinto ang telemetry, video, NTRIP at Dynamic DNS sa susunod na restart ng mga service nila. I-renew ang license bago ang petsa ng pag-expire para maiwasan ang downtime, at i-validate ulit ang key sa drone (o hintayin ang susunod nitong check, sa loob ng 4 na oras) para mabuksan ito.

## Mga license at Fleet Manager

Kasama ang Fleet Manager sa license mo ng UAVcast-Pro, at iisang license ang gamit nila. Maipapares lang ang drone sa isang organisasyon kung ang license nito ay pag-aari ng miyembro ng organisasyong iyon. Kung ibang email ang ginamit mo sa pagbili ng license kaysa sa ginagamit mong mag-sign in sa Fleet Manager, idagdag ang email na iyon sa Fleet Manager (tingnan ang [Mga license sa Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/licenses/)). Tingnan ang [I-pair ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/uavcast-pro/fleet-pairing/).

Mga problema sa activation: tingnan ang [Pumalya ang license activation](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/fil/get-started/license-activation/
