# I-onboard ang fleet ng mga drone gamit ang Fleet Manager

> Magplano ng mga license, pagkatapos pangalanan, ipa-pair at ikonekta ang 20+ na drone ng UAVcast-Pro sa UAVmatrix Fleet Manager, kasama ang mga team role at mga ground station.

Ginagabayan ka ng gabay na ito sa pagdadala ng fleet ng, halimbawa, 20 drone sa [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/fil/fleet-manager/) sa isang hakbangan: mga license, pagpapangalan, pagpa-pair, at pagkonekta ng ground station sa mga drone. Ipinapalagay nito na may UAVcast-Pro na ang bawat drone, nakakonekta ang flight controller nito at may internet access.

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
5. **Tapusin ang pagpa-pair**. Sa UAVcast-Pro, magiging **Konektado** ang **Fleet Connection**.

![Wizard ng pagpapa-pair sa Fleet Manager sa hakbang na Kumpirmahin ang device, na nagpapakita ng pangalan ng UAV, hostname, architecture at bersyon ng UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Fleet → I-pair ang device, hakbang na Kumpirmahin ang device.*

Mga error at ibig sabihin ng mga ito: [Di-wasto o expired na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/). Nakasaad ang buong wizard sa [Pag-pair ng unang UAV mo](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/).

## 5. Suriin ang fleet

Buksan ang **Fleet**. Dapat nakalista ang bawat drone bilang online. Sa **Fleet Map**, lumilitaw ang bawat drone sa GPS position nito kapag may fix na ang flight controller nito. Ang drone na nagpapakitang **Offline** ay hindi nag-ulat nang 20 segundo: tingnan ang [Offline ang drone sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/).

## 6. Ikonekta ang mga ground station

Mismong ipinapakita ng Fleet Manager ang bawat drone sa live na mapa kasama ang telemetry at kontrol, nang walang VPN at walang kailangang i-set up. Para lumipad ng drone mula sa ground control software sa computer ng operator:

- **MavCraft:** kopyahin ang **Connect ID** ng drone mula sa **Connect GCS** sa Fleet Manager at i-paste ito sa MavCraft. Ina-approve ng operator ang koneksyon sa drone, sa UAVcast-Pro sa ilalim ng **Ground Control Stations → Direct link**. Walang VPN, walang port forwarding.
- **QGroundControl o Mission Planner:** i-set up ang sariling Tailscale o ZeroTier VPN ng drone sa UAVcast-Pro, ilagay ang laptop sa parehong network, at idagdag ito bilang destination sa page na **Ground Control Stations** ng drone, na may sarili nitong mga port.

Mga detalye: [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).

## 7. Araw-araw na paggamit

- **Kailangang i-pair muli**: kapag ipinakita ng Fleet Manager ang badge na ito, i-pair muli ang drone nang isang beses mula sa UAVcast-Pro. Pinapanatili nito ang pangalan at kasaysayan nito. Tingnan ang [Alisin o ilipat ang UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).
- **Kapag pinalitan ang SD card o board ng drone**, walang nabubuksang espasyo mag-isa: i-unregister ang lumang device sa ilalim ng **Application → Pamamahala ng License → Mga na-activate na device** sa anumang drone na gumagamit ng parehong license, saka i-pair ang bago.
- **Remote na trabaho sa drone**: may terminal, log at mga aksyon gaya ng reboot ang pahina ng detalye ng UAV sa Fleet Manager. Tingnan ang [Mga detalye ng UAV](https://docs.uavmatrix.com/fil/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/fil/guides/fleet-onboarding/
