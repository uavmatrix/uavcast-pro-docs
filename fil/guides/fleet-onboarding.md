# I-onboard ang fleet ng mga drone gamit ang Fleet Manager

> Magplano ng mga license, pagkatapos pangalanan, ipa-pair at ikonekta ang 20+ na drone ng UAVcast-Pro sa UAVmatrix Fleet Manager, kasama ang mga team role, VPN ng organisasyon at mga stream binding.

Ginagabayan ka ng gabay na ito sa pagdadala ng fleet ng, halimbawa, 20 drone sa [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/) sa isang hakbangan: mga license, pagpapangalan, pagpa-pair, VPN ng organisasyon, at pagkonekta ng ground station sa mga drone. Ipinapalagay nito na may UAVcast-Pro na ang bawat drone, nakakonekta ang flight controller nito at may internet access.

## 1. Planuhin ang mga license

Dalawang patakaran ang nagpapasya kung maipapa-pair ang isang drone:

- **Kailangan ng bawat drone ng aktibong UAVcast-Pro license** sa device. Puwedeng sakupin ng isang license ang ilang drone: ang bilang ng **Pinapayagang device** nito ang bilang ng slot. Para sa 20 drone, kailangan mo ng 20 slot sa kabuuan, sa isa o higit pang license.
- **Dapat pag-aari ng miyembro ng organisasyong ipapa-pair mo ang license.** Itinutugma ng Fleet Manager ang email address ng store account na bumili ng license sa mga email address ng mga miyembro. Kung ibang account ang bumili ng mga license, imbitahan ang account na iyon sa organisasyon, o humingi ng tulong sa support para idagdag ang email ng bumili sa user mo.

Suriin ito bago ang araw ng pagpapa-pair: ang drone na license ay pag-aari ng hindi miyembro ay tatanggihan na may **Hindi pag-aari ng sinumang miyembro ng organisasyong ito ang lisensya**.

## 2. I-set up ang organisasyon at team

1. Mag-sign in sa [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) gamit ang uavmatrix.com account mo at gumawa ng organisasyon. Tingnan ang [I-set up ang organisasyon](https://docs.uavmatrix.com/fil/fleet-manager/set-up-organization/).
2. Sa ilalim ng **Team**, imbitahan ang mga tao mo. Maaaring magpa-pair, mag-kontrol at mag-alis ng drone ang mga Owner at Admin; Viewer ay manonood lang. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/).
3. Hatiin ang gawain ng pagpapa-pair sa dalawa o tatlong Admin kung marami kang drone. Puwedeng gumawa ng 5 pagpapa-pair kada minuto ang bawat user; pinipigilan ng limitasyon ang brute-force na panghuhula, at pinapabagal din nito ang isang taong magpapa-pair ng 20 drone nang sunod-sunod.

## 3. Pangalanan ang bawat drone bago ipa-pair

Ang pangalang mayroon ang drone sa UAVcast-Pro ang magiging pangalan nito sa Fleet Manager. Magkasundo sa isang pattern, halimbawa `SURVEY-01` … `SURVEY-20`, at lagyan ng label ang mga airframe ayon dito.

Sa bawat drone, buksan ang UAVcast-Pro → **Fleet Management** at punan ang **Pangalan ng Device**. Kapag walang pangalan, lalabas ang drone gamit ang hostname nito. Puwede mo itong palitan ng pangalan sa Fleet Manager pagkatapos.

## 4. I-pair ang bawat drone

Ulitin para sa bawat drone. Kapag dalawang browser window ang magkatabi (ang UAVcast-Pro ng drone at ang Fleet Manager), mga isang minuto ang bawat isa.

1. Sa UAVcast-Pro, buksan ang **Fleet Management** at pindutin ang **Ikonekta sa Fleet Manager**. Lalabas ang 8-digit na **Pairing Code**. Mag-e-expire ito pagkalipas ng 5 minuto.
2. Sa Fleet Manager, pumunta sa **Fleet → I-pair ang device**.
3. **Pumili ng organisasyon**, pagkatapos **Ilagay ang pairing code**.
4. **Kumpirmahin ang device**: tingnan ang pangalan, hostname, architecture at bersyon ng UAVcast, para siguradong ang drone na nasa isip mo ang ipinapa-pair mo.
5. **Koneksyon ng VPN**: lagyan ng tsek ang **I-enable ang VPN para sa UAV na ito** kung dapat maabot ng mga ground station ang drone sa VPN ng organisasyon. Kung gumagamit na ng Tailscale ang drone, inililipat ito ng **Palitan ng network ng Fleet Manager ang kasalukuyang VPN** sa network ng organisasyon.
6. **Tapusin ang pagpa-pair**. Sa UAVcast-Pro, magiging **Konektado** ang **Fleet Connection**.

![Wizard ng pagpapa-pair sa Fleet Manager sa hakbang na Kumpirmahin ang device, na nagpapakita ng pangalan ng UAV, hostname, architecture at bersyon ng UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Fleet → I-pair ang device, hakbang na Kumpirmahin ang device.*

Mga error at ibig sabihin ng mga ito: [Di-wasto o expired na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/). Nakasaad ang buong wizard sa [Pag-pair ng unang UAV mo](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

## 5. Suriin ang fleet

Buksan ang **Fleet**. Dapat nakalista ang bawat drone bilang online. Sa **Fleet Map**, lumilitaw ang bawat drone sa GPS position nito kapag may fix na ang flight controller nito. Ang drone na nagpapakitang **Offline** ay hindi nag-ulat nang 20 segundo: tingnan ang [Offline ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/).

## 6. Ikonekta ang mga ground station

1. Pumunta sa **Network** at pindutin ang **I-enable ang VPN network** kung hindi pa naka-on ang VPN ng organisasyon.
2. Pindutin ang **Magkonekta ng device**, piliin ang **Ground Control Station (GCS)** at kopyahin ang **Command ng koneksyon ng GCS**. Patakbuhin ito sa terminal **sa laptop ng ground station**, na may naka-install na Tailscale. Huwag itong i-paste sa UAVcast-Pro.
3. Lalabas ang laptop sa ilalim ng **Mga ground station** kapag nakakonekta na ito.
4. Sa ilalim ng **Mga stream binding**, pindutin ang **Magdagdag ng stream binding** at i-link ang bawat drone sa ground station na dapat tumanggap nito. Dapat online ang drone, dahil itinutulak ng Fleet Manager dito ang destination.
5. Ang bawat binding ay may sariling bloke ng port sa ground station na iyon: ang unang drone ay gumagamit ng mga default, 5600 (video) at 14550 (telemetry), at ang bawat susunod na drone ay kumukuha ng susunod na bakanteng bloke. I-set up ang software ng ground station gamit ang mga port na nakasaad sa bawat binding.

![Pahina ng Network sa Fleet Manager na may mga stream binding na nag-uugnay sa ilang drone sa iisang ground station, na may awtomatikong itinalagang port](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Network → Mga stream binding: ipinapakita ng bawat binding ang ground station nito at ang video at telemetry port nito.*

Mga detalye: [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/) at [Mga stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/).

> **Dual stream at audio**
>
> Bawat binding ay may sariling bloke ng port sa ground station, na may puwang para sa ikalawang camera ng drone at audio pagkatapos ng video port nito, kaya maraming drone ang maaaring magbahagi ng iisang ground station.

## 7. Araw-araw na paggamit

- **Kailangang i-pair muli**: kapag ipinakita ng Fleet Manager ang badge na ito, i-pair muli ang drone nang isang beses mula sa UAVcast-Pro. Pinapanatili nito ang pangalan at kasaysayan nito. Tingnan ang [Alisin o ilipat ang UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).
- **Kapag pinalitan ang SD card o board ng drone**, walang nabubuksang espasyo mag-isa: i-unregister ang lumang device sa ilalim ng **Application → Pamamahala ng License → Mga na-activate na device** sa anumang drone na gumagamit ng parehong license, saka i-pair ang bago.
- **Remote na trabaho sa drone**: may terminal, log at mga aksyon gaya ng reboot ang pahina ng detalye ng UAV sa Fleet Manager. Tingnan ang [Mga detalye ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/fil/guides/fleet-onboarding/
