# Undervoltage at throttling

> Nagbababala ang UAVcast-Pro ng Masyadong mababa ang boltahe o Pinabagal? Piliin ang tamang power supply para sa Pi, modem, at camera, ayusin ang manipis na cable at cooling, at pigilan ang mga reset.

Nagpapakita ng babala ang row na **Suplay ng kuryente** sa dashboard, nadidiskonekta ang modem, nagre-reset ang flight controller link, o nagre-reboot ang Pi habang lumilipad. Sa drone, mas maraming kakaibang aberya ang dulot ng kulang na power supply kaysa sa anumang setting ng software.

![Status card ng dashboard na may row na Suplay ng kuryente sa ilalim ng System, nagbabasang Stable](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashboard → status card. Nasa ilalim ng System ang row na Suplay ng kuryente; dito ay Stable ang nakasulat. Pinapalitan ng mga babala ang text na iyon, ayon sa nakalista sa ibaba.*

| Row ng Suplay ng kuryente | Ibig sabihin |
| --- | --- |
| **Stable** | Walang undervoltage o throttling mula nang mag-boot |
| **Masyadong mababa ang boltahe - gumamit ng mas malakas na power supply** | Mas mababa sa kailangan ng Pi ang boltahe ng supply sa sandaling ito |
| **Bumaba ang boltahe mula nang mag-start** | Nangyari ito nang mas maaga, halimbawa nang kumonekta ang modem o nang magsimulang umikot ang mga motor |
| **Pinabagal (init o kuryente)** | Mas mabagal ang takbo ng CPU para protektahan ang sarili mula sa init o mababang boltahe |

Galing ang mga reading sa Raspberry Pi firmware, kaya available lang ang mga ito sa Raspberry Pi.

## Suriin 1: Piliin ang tamang supply para sa lahat ng nakakabit dito

Pinapagana ng Pi ang modem at USB camera sa pamamagitan ng mga USB port nito. Kumukuha ng pinakamataas na current ang 4G modem kapag kumokonekta ito at kapag mahina ang signal.

1. Gumamit ng 5 V BEC o regulator na may rating na higit sa kabuuang current ng Pi, modem, camera, at anumang iba pa sa parehong rail. Nakalista sa opisyal na spec ng Raspberry Pi power supply kung ano ang kailangan ng bawat model.
2. Huwag kailanman paganahin ang Pi mula sa TELEM o USB port ng flight controller.
3. Kung mas maraming current ang kinukuha ng modem kaysa kayang ipasa ng Pi, paganahin ang modem nang direkta mula sa regulator, sa pamamagitan ng powered USB hub, o USB cable na may hiwalay na power.

## Suriin 2: Mga cable at connector

Nawawalan ng boltahe ang manipis o mahahabang cable kapag may karga. Gumamit ng maikli at makapal na power lead at magandang USB cable para sa modem. Ang cable na sapat para sa phone charger ay maaari pa ring magdulot ng undervoltage sa pinakamataas na current.

## Suriin 3: Init

Ipinapakita ng **Temperatura** sa ilalim ng **Impormasyon ng System** ang temperatura ng CPU. Nag-iinit nang husto ang Pi na nagve-video encoding sa loob ng saradong airframe na nasisikatan ng araw. Maglagay ng heat sink o maliit na fan, at bigyan ng airflow ang enclosure. Kailangan ng Pi 5 ng active cooling para sa tuloy-tuloy na encoding.

## Suriin 4: Tingnan pagkatapos ng ayos

Nananatili ang **Bumaba ang boltahe mula nang mag-start** hanggang sa susunod na boot. I-reboot, patakbuhin ang karaniwang misyon sa bench (nakakonekta ang modem, nagsi-stream ang camera), at kumpirmahing nananatiling **Stable** ang row.

## Nakikita pa rin ang mga babala?

Kasama sa log download ang power at USB event mula sa kernel sa `diagnostics.txt`. [I-download ang mga log](https://docs.uavmatrix.com/fil/troubleshooting/collect-logs/) at ipadala ang mga ito sa **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kasama ang larawan ng power wiring mo.

Kaugnay: [Mga kinakailangan sa hardware](https://docs.uavmatrix.com/fil/get-started/hardware-requirements/) · [Dashboard](https://docs.uavmatrix.com/fil/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/fil/troubleshooting/undervoltage-and-throttling/
