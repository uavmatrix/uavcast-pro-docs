# Magdagdag ng unang drone

> I-pair ang drone na may UAVcast-Pro sa organisasyon mo gamit ang 8-digit na pairing code, piliin ang VPN access at tingnan ang drone nang live sa fleet map.

Ang pagpa-pair ay nag-uugnay ng isang drone na may UAVcast-Pro sa organisasyon mo. Pagkatapos ng pairing, nananatiling konektado ang drone sa Fleet Manager sa pamamagitan ng certificate, at kusa itong kumokonekta muli pagkatapos ng reboot o pagpalit ng network. Isang beses mo lang ipa-pair ang bawat drone, at mga dalawang minuto lang ito.

Dalawang browser tab ang gagamitin mo: ang web interface ng UAVcast-Pro ng drone, at ang Fleet Manager. Panatilihing bukas ang dalawa.

## Bago ka magsimula

- **Naka-install ang UAVcast-Pro na may naka-activate na license.** Hindi magsisimula ang pagpa-pair ng UAVcast-Pro kung wala nito, at ipapakita nito ang **Walang nakitang valid na license. I-activate muna ang license mo.** Tingnan ang [I-activate ang license mo](https://docs.uavmatrix.com/fil/get-started/license-activation/).
- **Pag-aari ng isang miyembro ng organisasyon mo ang license.** Itinutugma ng Fleet Manager ang email ng may-ari ng license sa UAVmatrix store sa mga email ng mga miyembro mo. Tingnan ang [Mga license at seat](https://docs.uavmatrix.com/fil/fleet-manager/licenses/).
- **Role na Owner o Admin** sa organisasyon. Hindi makikita ng mga Viewer ang **I-pair ang device**. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/).
- **Internet sa drone** sa pamamagitan ng Ethernet, Wi-Fi o cellular modem, may outbound HTTPS (TCP 443) at bukas na TCP **8883**. Dala ng port 8883 ang naka-encrypt na MQTT connection papunta sa Fleet Manager.
- **Kasalukuyang UAVcast-Pro 6 na release.** Nagsisimula ang pagpa-pair sa **Pamamahala → Pamamahala ng Fleet** sa UAVcast-Pro. Kailangan ng UAVcast-Pro 6.3.0_rc13 o mas bago ang pag-arm, pag-disarm at pre-flight calibration mula sa Fleet Manager. Mamarkahan ng Fleet Manager ng version badge ang mas lumang drone.

## I-pair ang drone

1. **Kumuha ng pairing code sa UAVcast-Pro.** Buksan ang web interface ng drone. Sa sidebar, sa ilalim ng **Pamamahala**, piliin ang **Pamamahala ng Fleet**, pagkatapos **Ikonekta sa Fleet Manager**. Magpapakita ang UAVcast-Pro ng 8-digit na **Pairing code**, ang countdown na **Mag-e-expire sa**, at ang **Naghihintay na kumpirmahin ng Manager ang pagpares...**

   ![Card na Ikonekta sa Fleet Manager sa UAVcast-Pro na may button na Ikonekta sa Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Pamamahala ng Fleet bago ang pagpa-pair. Kapag pinili ang Ikonekta sa Fleet Manager, lalabas ang 8-digit na code, ang countdown na Mag-e-expire sa at ang Naghihintay na kumpirmahin ng Manager ang pagpares...*

   > **Valid ang code nang 5 minuto**
   >
   > Kung maubos ang countdown bago mo ito mailagay, piliin ulit ang **Ikonekta sa Fleet Manager**. Laging i-type ang code na nasa screen ngayon, dahil naghihintay lang ang UAVcast-Pro sa pinakabagong code nito.

2. **Buksan ang Pair Device sa Fleet Manager.** Pumunta sa **Fleet** at piliin ang **I-pair ang device**. Bubukas ang wizard na **I-pair ang UAV**.

3. **Piliin ang organisasyon.** Sa hakbang na **Organisasyon**, piliin ang organisasyong dapat kabilangan ng drone at piliin ang **Magpatuloy**. Ang listahan ay nagpapakita lang ng mga organisasyong Owner o Admin ka. Kung isa lang ang meron ka, pipiliin ito ng Fleet Manager at lalaktawan ang hakbang na ito.

4. **Ilagay ang code.** Sa hakbang na **Pairing code**, i-type ang 8 digit at piliin ang **Magpatuloy**. Hahanapin ng Fleet Manager ang code at lilipat sa **Kumpirmahin ang device**.

   ![Wizard na I-pair ang UAV sa hakbang na Pairing code na may nailagay na 8-digit na code](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Fleet → I-pair ang device, hakbang na Pairing code, na may progress bar na nagpapakitang tapos na ang Organisasyon.*

5. **Kumpirmahin ang device.** Tingnan ang detalyeng ipinadala ng UAVcast-Pro: **Pangalan**, **Hostname**, **OS**, **Architecture** at **Version ng UAVcast**. Siguraduhing tugma ang mga ito sa drone sa harap mo, pagkatapos piliin ang **Tapusin ang pagpa-pair**. Kung naka-enable ang VPN ng organisasyon mo, ang button ay magsasabing **Magpatuloy**, at ang susunod na hakbang ay ang VPN.

   ![Hakbang na Kumpirmahin ang device na nagpapakita ng pangalan, hostname, OS, architecture at bersyon ng UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Hakbang na Kumpirmahin ang device: tiyaking tugma ang pangalan, hostname, OS, architecture at Version ng UAVcast sa drone sa harap mo.*

6. **Piliin ang VPN access (kung naka-enable lang ang VPN).** Lumalabas ang hakbang na **VPN Connection** kapag [naka-enable ang VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/) ng organisasyon. Kapag naka-on ang VPN, direktang makakatanggap ang mga ground station sa network ng organisasyon mo ng video at telemetry ng drone na ito, sa pamamagitan ng 4G, Wi-Fi o satellite, nang walang port forwarding.

   - **I-enable ang VPN para sa UAV na ito** ay naka-tick bilang default. Sasali ang UAVcast-Pro sa VPN ng organisasyon mo kaagad pagkatapos ng pagpapa-pair.
   - Kung nasa Tailscale network na ang drone, magpapakita ang Fleet Manager ng **May natukoy na kasalukuyang VPN connection** kasama ang server at IP ng network na iyon. Magiging **Palitan ng network ng Fleet Manager ang kasalukuyang VPN** ang checkbox, at hindi ito naka-tick. I-tick lang ito kung gusto mong umalis ang drone sa kasalukuyang network nito.

   Piliin ang **Tapusin ang pagpa-pair**.

   ![Hakbang ng VPN Connection na naka-tick ang checkbox na I-enable ang VPN para sa UAV na ito](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Hakbang ng VPN Connection, kasama ang tatlong nakalistang benepisyo at naka-tick ang I-enable ang VPN para sa UAV na ito.*

   > **Maaaring maputol ng pagpalit ng VPN ang SSH session mo**
   >
   > Kung papalitan mo ang kasalukuyang koneksyon sa Tailscale at dumadaan doon ang kasalukuyang SSH o browser session mo papunta sa drone, mapuputol ang session na iyon. Kumonekta sa drone sa local network bago ka magpatuloy, o gamitin ang bago nitong VPN address pagkatapos.

7. **Pangalanan ang drone.** Lalabas ang **Tapos na ang pagpa-pair!** kasama ang field na **Pangalan ng UAV**. I-type ang pangalang makikilala ng team mo sa mapa, gaya ng tail number ng airframe o "Survey-14", at piliin ang **I-save**. Masi-sync ang pangalan sa UAVcast-Pro kapag online ang drone. Piliin ang **Tingnan ang UAV** para buksan ang page nito.

   ![Screen na Tapos na ang pagpa-pair! na may field na Pangalan ng UAV at button na Tingnan ang UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Tapos na ang pagpa-pair! na may Pangalan ng UAV na ini-edit bilang tail number.*

Samantala, sinusuri ng UAVcast-Pro ang Fleet Manager tuwing 5 segundo, at tinatanggap ang certificate ng drone at mga setting ng connection nito (at ang VPN key, kung pinili mo ang VPN). Lumilipat sa **Konektado** ang Pamamahala ng Fleet page nito.

## Tingnan ang connection

Lalabas ang drone sa **Fleet** at sa **Mapa ng Fleet** sa loob ng ilang segundo. Ito ang ipinapakita ng badge nito:

| Badge | Ibig sabihin |
| --- | --- |
| **NAGPE-PAIR** | Naglabas na ang Fleet Manager ng certificate at naghihintay sa unang heartbeat ng drone. |
| **ONLINE** | Konektado ang drone. Nagpapadala ang UAVcast-Pro ng heartbeat kada 5 segundo. |
| **OFFLINE** | Walang natanggap sa loob ng 20 segundo. Ipinapakita ng card kung kailan ito huling nakita. |

Kung nanatili sa **NAGPE-PAIR** ang badge o naging **OFFLINE**, tingnan mula sa drone kung naaabot nito ang Fleet Manager sa port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Ang linyang nagtatapos sa `succeeded!` ay nangangahulugang bukas ang port. Ang anumang iba pa ay nagtuturo sa firewall, o sa mobile operator na humaharang sa port. Tingnan ang [Drone offline sa Fleet Manager](https://docs.uavmatrix.com/fil/troubleshooting/drone-offline-fleet-manager/).

## Magpadala ng video at telemetry sa ground station

Hindi nagsisimula ng anumang stream ang pagpa-pair. Para lumipad mula sa QGroundControl o Mission Planner, [ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/) sa VPN at magdagdag ng [stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/). Binibigyan ng Fleet Manager ang bawat binding ng sarili nitong hanay ng port (video, puwang para sa camera 2 at audio, at telemetry), kaya sabay-sabay na makakapag-stream ang ilang drone papunta sa iisang ground station. Ang unang drone ay gumagamit ng mga default na 5600 at 14550. Basahin ang iba mula sa column na **Mga port** ng binding.

## Kung pumalya ang pagpa-pair

| Mensahe | Sanhi at solusyon |
| --- | --- |
| **Di-wastong pairing code** | Walang ganoong code. Suriin ang mga digit, o kumuha ng bagong code sa UAVcast-Pro. |
| **Nag-expire na ang pairing code na ito** | Lumipas na ang mahigit 5 minuto. Piliin ulit ang **Ikonekta sa Fleet Manager** sa UAVcast-Pro. |
| **Nagamit na ang pairing code na ito** | Nagamit na ang code, ikaw man o ang kasamahan mo. Tingnan ang **Fleet** para sa drone bago ka mag-pair ulit. |
| **Hindi pag-aari ng sinumang miyembro ng organisasyong ito ang lisensya** | Ang license sa drone ay nasa email na hindi miyembro. Imbitahan ang taong iyon, o humingi sa support na idagdag ang email sa account mo. Tingnan ang [Mga license na binili gamit ang ibang email](https://docs.uavmatrix.com/fil/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Nag-expire na ang lisensya** / **Na-refund na ang lisensya** | Hindi na aktibo ang license sa drone. I-renew ito, o mag-activate ng ibang license sa UAVcast-Pro. |
| **Naka-pair na ang UAV na ito sa isang organisasyon** | Ibang organisasyon ang pinagmamayan ng drone. Kailangan muna itong alisin doon. Tingnan ang [Alisin o ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/). |
| **Masyadong maraming pagsubok. Maghintay ng isang minuto at subukan muli.** | Lumampas sa 10 pagsusuri ng code o 5 pagpa-pair sa loob ng isang minuto. Maghintay ng isang minuto. |

Mas maraming sanhi at pagsusuri: [Di-wastong o expired na pairing code](https://docs.uavmatrix.com/fil/troubleshooting/pairing-code-invalid/).

## Ipa-pair ulit ang parehong drone

Kapag ipina-pair mo ulit ang drone sa **parehong** organisasyon, napapanatili ang pangalan, kasaysayan ng telemetry at stream binding nito, at nire-renew lang ang certificate nito. Kailangan ito pagkatapos mong piliin ang **Idiskonekta sa Fleet** sa UAVcast-Pro, o kapag nagpakita ang Fleet Manager ng **Kailangang i-pair muli**. Tingnan ang [I-pair muli ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/
