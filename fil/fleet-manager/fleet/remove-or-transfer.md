# I-re-pair, alisin o ilipat ang drone

> I-re-pair ang drone kapag hinihingi ito ng Fleet Manager, alisin ito sa organisasyon mo, ilipat sa ibang organisasyon o palitan ang companion computer nito.

Iisang organisasyon lang ang kinabibilangan ng drone sa bawat pagkakataon. Sakop ng pahinang ito ang tatlong bagay na ginagawa mo sa umiiral na drone: i-pair ulit ito, alisin ito, at ilipat ito sa iba.

## I-re-pair ang drone

Nire-renew ng pag-re-pair ang connection certificate ng drone. Pinananatili ng drone ang record nito sa Fleet Manager: nananatili ang pangalan, telemetry history, naka-save na lipad at stream binding.

Kailangan ito kapag:

- Nagpapakita ang Fleet Manager ng **Kailangang i-pair muli** sa drone, o ang banner na **Kailangang i-pair muli ang UAV na ito** sa pahina nito. Lumipat na ang Fleet Manager sa mas bago at mas mahigpit na certificate, at lumang certificate pa rin ang drone na ito.
- May pumili ng **Idiskonekta sa Fleet** sa UAVcast-Pro.

![Pahina ng UAV na may banner na Kailangang i-pair muli ang UAV na ito](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Pahina ng UAV na may banner na Kailangang i-pair muli ang UAV na ito, na nagpapaliwanag sa mga hakbang na Idiskonekta at Ikonekta sa Fleet Manager.*

1. Sa interface ng UAVcast-Pro ng drone, buksan ang **Pamamahala ng Fleet** at piliin ang **Idiskonekta sa Fleet**. Kumpirmahin ang **Idiskonekta sa Fleet?** Kung nakikita na sa pahina ang **Ikonekta sa Fleet Manager**, laktawan ito.
2. Piliin ang **Ikonekta sa Fleet Manager** para makakuha ng bagong 8-digit na code.
3. Sa Fleet Manager, pumunta sa **Fleet → I-pair ang device**, piliin ang **parehong organisasyon** at ilagay ang code. Sundin ang wizard gaya ng nasa [Magdagdag ng unang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

Huwag munang alisin ang drone sa Fleet Manager. Kapag inalis ito, mabubura ang history nito; ang pag-re-pair ang nagpapanatili nito.

## Alisin ang drone

Gamitin ito kapag tinanggal na sa serbisyo ang drone, naibenta o lilipat sa ibang organisasyon. Owner at Admin lang.

1. Buksan ang [pahina ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/) ng drone at piliin ang **Alisin**.
2. Kumpirmahin ang **Burahin ang UAV**.

Kapag online ang drone, unang sinasabihan ng Fleet Manager ang UAVcast-Pro na i-unpair ito, at naghihintay ng sagot nang hanggang 5 segundo. Pagkatapos, ipapakita ulit ng UAVcast-Pro ang **Ikonekta sa Fleet Manager** at iiwan ang VPN ng organisasyon.

Kapag offline ang drone o hindi sumasagot, magtatanong ang **Hindi tumutugon ang UAVcast** kung ituloy. Inaalis lang ng **Burahin pa rin** ang drone sa Fleet Manager. Pagkatapos, sa susunod na maabot mo ang drone, ikaw mismo ang pumili ng **Idiskonekta sa Fleet** sa UAVcast-Pro. Hanggang doon, iisipin pa rin nitong naka-pair ito.

![Dialog ng pagkumpirma ng Burahin ang UAV na nagbababala na aalisin ang telemetry at command history](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialog ng Burahin ang UAV para sa isang retiradong airframe, na nagbababala na tuluyang mabubura ang lahat ng telemetry data at command history.*

### Ano ang nabubura kapag inalis

| Nabubura | Nananatili |
| --- | --- |
| Ang record ng drone at ang pangalan nito | Mga entry sa **Kamakailang aktibidad** |
| Lahat ng naka-save na telemetry at history ng lipad, kasama ang mga naka-save na lipad | Mga naka-save na misyon (pag-aari ng organisasyon ang mga ito) |
| History ng command at mga stream binding | Ang license ng UAVcast-Pro, na mananatiling naka-activate sa drone |
| Ang VPN device ng drone |  |

> **Hindi na ito mababawi**
>
> Walang export ng history ng lipad bago mo alisin ang drone. Kung kailangan mo ang data, i-replay o i-record muna ang kailangan mo mula sa [History ng lipad](https://docs.uavmatrix.com/fil/fleet-manager/map/flight-history/).

## Ilipat ang drone sa ibang organisasyon

Walang button na "transfer" ang Fleet Manager para sa iisang drone, dahil nananatili ang history sa organisasyong nag-record nito. Para ilipat ang drone:

1. Sa kasalukuyang organisasyon, [alisin ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Mabubura ang history nito doon.
2. Siguraduhing ang may-ari ng UAVcast-Pro license ng drone ay miyembro ng bagong organisasyon. Tingnan ang [License](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).
3. Sa bagong organisasyon, [i-pair ang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

Kapag sinubukan mong i-pair ang drone na kabilang pa sa ibang organisasyon, hihinto ang Fleet Manager sa **Naka-pair na ang UAV na ito sa isang organisasyon**. Ang Owner o Admin lang ng organisasyong iyon ang makakapagpalaya nito.

Kung ililipat mo ang **buong fleet** kasama ang history nito (halimbawa kapag naibenta ang kumpanya), panatilihin ang organisasyon at [ilipat ang pagmamay-ari](https://docs.uavmatrix.com/fil/fleet-manager/team/#transfer-ownership) sa bagong owner sa halip.

## Palitan ang companion computer

Tinutukoy ng Fleet Manager ang drone sa pamamagitan ng device ID na kinakalkula ng UAVcast-Pro mula sa CPU serial number ng companion computer at sa boot disk nito (SD card o SSD). Ang bagong companion computer, o bagong SD card o SSD sa parehong computer, ay lalabas bilang **bagong** drone. Ang muling pag-install ng UAVcast-Pro sa parehong board at disk ay nagpapanatili ng parehong device ID.

1. Alisin ang lumang drone sa Fleet Manager (o itago ito hanggang hindi mo na kailangan ang history nito).
2. I-install ang UAVcast-Pro sa bagong computer at i-activate ang license. Tingnan ang [I-activate ang license mo](https://docs.uavmatrix.com/fil/get-started/license-activation/).
3. I-pair ito bilang bagong drone at gawin ulit ang mga stream binding nito.

Source: https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/
