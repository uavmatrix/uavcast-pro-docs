# Hindi mag-activate ang license ng UAVcast-Pro

> Ayusin ang Hindi wastong license key, Naabot na ang pinakamataas na bilang ng activation, at Hindi na-activate ang license sa UAVcast-Pro: ang key, internet, bakanteng slot, at napalitang hardware.

Ilalagay mo ang key sa ilalim ng **Application → Pamamahala ng License**, pipindutin ang **I-validate**, at makakakuha ka ng error sa halip na **Matagumpay na na-activate ang license**. Hangga't walang aktibong license sa device na ito, ibinabalik ka ng bawat page sa **Application**.

> Kailangan mo ng license ng UAVcast-Pro para ma-activate ang drone. Bumili ng isa sa UAVmatrix store.
>
> [Bilhin ang UAVcast-Pro](https://uavmatrix.com/fil/checkout) · [Tingnan ang mga plano at presyo](https://uavmatrix.com/fil/products)

![Pahina ng Application, Pamamahala ng License na may field ng license key, Detalye ng License, at talahanayan ng Mga na-activate na device](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Application → Pamamahala ng License sa naka-activate na device: Detalye ng License at talahanayan ng Mga na-activate na device, na may markang Kasalukuyan ang device na ito.*

| Ano ang makikita mo | Malamang na sanhi | Magsimula sa |
| --- | --- | --- |
| Hindi wastong license key, o Hindi wastong format ng license key | Typo, sobrang space, o key ng ibang product | [Pagsusuri 1](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-1) |
| Naabot na ang pinakamataas na bilang ng activation | Ginagamit na ang lahat ng device slot ng key | [Pagsusuri 2](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-2) |
| Gumana dati, humihingi ulit pagkatapos ng bagong SD card o bagong board | Itinuturing na bagong device ang device | [Pagsusuri 3](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-3) |
| Hindi na-activate ang license, o walang nangyayari | Walang internet, o maling oras sa device | [Pagsusuri 4](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-4) |
| Hindi makakonekta sa license service | Hindi tumatakbo ang background service ng UAVcast-Pro | [Pagsusuri 5](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-5) |
| Status ng License: Expired | Naubos na ang time-limited na license | [Pagsusuri 6](https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/#check-6) |

## Suriin 1: Ang key mismo

1. Kopyahin ang key mula sa order e-mail mo, o mula sa account mo sa [uavmatrix.com](https://uavmatrix.com/), at i-paste ito sa field na **License Key**. Ang pag-type nito nang mano-mano ang pinakakaraniwang pinagmumulan ng error.
2. Tiyaking walang space bago o pagkatapos ng key.
3. Pindutin ang **I-validate**.

## Suriin 2: Magbakante ng device slot

Bawat license ay may nakatakdang bilang ng device (**Mga pinapayagang device**). Kapag 0 ang **Mga natitirang device**, mabibigo ang activation na may **Naabot na ang pinakamataas na bilang ng activation. I-deactivate muna ang ibang device o i-upgrade ang iyong license.**

1. Sa anumang device kung saan aktibo ang license, buksan ang **Application → Pamamahala ng License → Mga na-activate na device**.
2. Hanapin ang device na hindi mo na ginagamit at pindutin ang **I-unregister**. Agad na nagbabakante ang slot.
3. I-activate ang bagong device.

Kung wala kang maabot na naka-activate na device, makipag-ugnayan sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang license key, at puwede nilang magbakante ng slot. Para magdagdag ng slot, bumili ng mas maraming device para sa license sa [uavmatrix.com](https://uavmatrix.com/).

## Suriin 3: Napalitan mo ang SD card o board

Nakatali ang license sa hardware, kasama ang storage device. Ang bagong SD card, bagong SSD, o bagong board ay binibilang bilang bagong device at kumukuha ng bagong slot. I-unregister ang lumang entry sa **Mga na-activate na device** bago o pagkatapos lumipat, gaya ng sa suriin 2. Ang **Na-activate na ang license sa device na ito** ay hindi error: aktibo na rito ang key.

## Suriin 4: Internet access at oras

Kumokonekta ang activation sa license server ng UAVmatrix sa pamamagitan ng HTTPS (port 443), kaya kailangan ng device ng gumaganang internet sa sandaling iyon.

1. Sa device, patakbuhin ang `curl -I https://uavmatrix.com`. Dapat HTTP response ang makuha mo, hindi timeout.
2. Kung cellular modem ang gamit mo, tiyaking may internet ito talaga: [Naka-konekta ang modem pero walang internet](https://docs.uavmatrix.com/fil/troubleshooting/modem-no-internet/).
3. Tingnan ang petsa gamit ang `date`. Hindi makakapagbukas ng HTTPS connection ang device na mali ang orasan. Ang mga board na walang real-time clock ay nagtatakda ng oras mula sa internet pagkatapos mag-boot, kaya maghintay ng isang minuto pagkatapos mag-boot at subukan ulit.

## Suriin 5: Hindi makakonekta sa license service

Ibig sabihin ng mensaheng ito, hindi maabot ng web interface ang sarili nitong background service ng UAVcast-Pro, hindi ang internet. I-restart ito at subukan ulit:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Kung hindi ito nananatiling **active (running)**, [mangolekta ng log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Pamamahala ng License**.

## Suriin 6: Expired na license

Ipinapakita ng mga detalye ng license ang **Status ng License:** at **Petsa ng pag-expire**. Kailangang i-renew ang expired na license sa [uavmatrix.com](https://uavmatrix.com/).

> **64-bit na operating system**
>
> Gumagana lang ang UAVcast-Pro v6 sa 64-bit na OS. Kung nakarating ka rito, maayos ang OS; sa 32-bit na OS, huminto na ang installer sa *No installation candidate*.

## Hindi pa rin gumagana?

[I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) na may napiling **Pamamahala ng License**. Nasa mga ito ang response code mula sa license server, halimbawa `code 550` para sa walang bakanteng slot. Ipadala ang mga ito kasama ang unang apat at huling apat na karakter ng key mo sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Gumagamit ng Fleet Manager? Ang license na maayos na nag-a-activate ay maaari pa ring tanggihan kapag nagpa-pair. Tingnan ang [Di-wastong o nag-expire na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/).

Kaugnay: [I-activate ang license mo](https://docs.uavmatrix.com/fil/get-started/license-activation/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/license-activation-failed/
