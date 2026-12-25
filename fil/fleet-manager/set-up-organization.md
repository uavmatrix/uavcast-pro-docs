# I-set up ang organisasyon mo

> Mag-sign in sa Fleet Manager gamit ang UAVmatrix account mo, gumawa ng organisasyong kinabibilangan ng mga drone at team mo, at magpalit, mag-rename o magbura nito.

Lahat ng nasa Fleet Manager ay kabilang sa isang organisasyon: mga drone, mission, VPN network, stream binding at miyembro ng team. Gumawa ng isa bago mo i-pair ang unang drone mo.

## Mag-sign in

Walang hiwalay na password ang Fleet Manager. Nag-sa-sign in ito gamit ang UAVmatrix account mo, ang parehong account na ginagamit mo sa [uavmatrix.com](https://uavmatrix.com/) para bumili at mamahala ng mga UAVcast-Pro license.

1. Pumunta sa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) at piliin ang **Mag-sign in** (o **Magsimula**).
2. Mag-sign in sa page ng UAVmatrix na mapupuntahan mo. Kung wala ka pang account, gumawa ka muna roon.
3. Babalik ka sa **Dashboard** ng Fleet Manager.

> **Mag-sign in gamit ang email na nagmamay-ari ng mga license mo**
>
> Tumatanggap lang ang Fleet Manager ng drone kapag pag-aari ng miyembro ng organisasyon ang UAVcast-Pro license nito, ayon sa email. Kapag ang account na binilhan mo ng mga license ang ginamit mo sa pag-sign in, makakaiwas ka sa support request sa hinaharap. Tingnan ang [Mga license at seat](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).

Ang mga detalye ng profile (pangalan, email, password) ay pinamamahalaan sa UAVmatrix account mo, hindi sa Fleet Manager. Nagli-link doon ang **Mga setting → Profile**.

## Gumawa ng organisasyon

1. Buksan ang organization switcher sa itaas ng sidebar at piliin ang **Gumawa ng organisasyon**. Kung wala ka pang organisasyon, may makikita ka ring **Wala pang organisasyon** sa mga page gaya ng **Fleet** at **Network**, kasama ang button na **Gumawa ng organisasyon**.
2. Maglagay ng **Pangalan ng organisasyon** (2 hanggang 50 character), halimbawa pangalan ng kompanya mo o "Survey Operations North". Magdagdag ng **Paglalarawan (opsyonal)** kung gusto mo.
3. Piliin ang **Gumawa**.

![Dialog na Gumawa ng organisasyon na may field na Pangalan ng organisasyon at Paglalarawan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialog na Gumawa ng organisasyon, napuno ng pangalan ng kompanya gaya ng Nordic Aerial Survey AS.*

Ikaw ang magiging **Owner** ng organisasyon. Gumagawa rin ang Fleet Manager ng pribadong VPN network para sa organisasyon sa likod ng eksena. Naka-off ito hanggang [i-enable mo ang VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/).

> **Isang organisasyon bawat owner**
>
> Puwedeng gumawa (magmay-ari) ng isang organisasyon ang bawat user. Kapag sumubok kang gumawa ng pangalawa, sasagot ang Fleet Manager ng **May organisasyon ka na**. Puwede ka pa ring maging Admin o Viewer sa kahit ilang organisasyon, halimbawa sa organisasyon ng customer o partner.

## Lumipat sa pagitan ng mga organisasyon

Kung kasapi ka sa higit sa isang organisasyon, nakalista ang mga ito sa switcher sa itaas ng sidebar, sa ilalim ng **Mga organisasyon**. Ang organisasyong pipiliin mo ang nagdidikta ng ipinapakita ng **Fleet**, **Mapa ng Fleet**, **Mga misyon**, **Network** at ng dashboard. Naaalala ng Fleet Manager ang pinili mo sa browser na ito.

![Nakabukas na organization switcher sa sidebar na naglilista ng dalawang organisasyon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Nakabukas ang organization switcher, nakalista ang Nordwind Aerial Services at Nordwind R&D Sandbox.*

## Palitan ang pangalan o burahin ang organisasyon

Pumunta sa **Mga setting → Mga organisasyon**. Nakalista sa tab ang mga organisasyong Owner o Admin ka.

- **Palitan ang pangalan o ang paglalarawan:** Owner o Admin. I-edit ang **Pangalan** o **Paglalarawan** at piliin ang **I-save ang mga pagbabago**.
- **Burahin:** Owner lang. Piliin ang **Burahin ang organisasyon** at kumpirmahin. Mabubura nito ang lahat ng drone, ang kasaysayan ng telemetry ng mga ito, mga mission, stream binding, at membership ng team, at hindi na ito mababawi.

![Tab na Mga organisasyon sa Settings na may pangalan, paglalarawan at button na Burahin ang organisasyon](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Mga setting → Mga organisasyon para sa Owner, na may I-save ang mga pagbabago at Burahin ang organisasyon.*

> **I-unpair muna ang mga drone bago burahin ang organisasyon**
>
> Hindi nito sinasabihan ang mga drone. Patuloy silang susubok kumonekta muli hanggang piliin mo ang **Idiskonekta sa Fleet** sa UAVcast-Pro sa bawat isa. Alisin muna ang mga drone sa kanilang UAV page (tingnan ang [Alisin o ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/)) para ma-unpair sila ng Fleet Manager para sa iyo.

Para ibigay ang organisasyon sa iba, [ilipat ang pagmamay-ari](https://docs.uavmatrix.com/fil/fleet-manager/team/#transfer-ownership).

## Susunod na hakbang

- [Magdagdag ng unang drone](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/)
- [Mag-imbita ng miyembro ng team](https://docs.uavmatrix.com/fil/fleet-manager/team/)

Source: https://docs.uavmatrix.com/fil/fleet-manager/set-up-organization/
