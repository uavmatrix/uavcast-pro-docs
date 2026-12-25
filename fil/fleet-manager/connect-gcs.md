# Ikonekta ang ground station

> Sumali ang laptop na may QGroundControl o Mission Planner sa VPN ng organisasyon mo gamit ang isang Tailscale command, at tumanggap ng video at telemetry ng drone.

Ang ground station (GCS) ang laptop o PC kung saan pinapatakbo ng piloto ang QGroundControl, Mission Planner, o katulad nito. Para matanggap ang video at telemetry ng drone sa pamamagitan ng Fleet Manager, sumasali ang ground station sa pribadong VPN ng organisasyon mo. Pagkatapos, ikaw ang magpapasya kung aling mga drone ang mag-i-stream dito, gamit ang [stream binding](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/).

Mga limang minuto ang kailangan para sa bawat ground station.

## Bago ka magsimula

- **Role na Owner o Admin.** Nakikita ng mga Viewer ang page na **Network**, pero hindi ang auth key o ang connection command. Hindi rin sila makakapag-enable ng VPN o makakapag-configure ng device. Ang makikita nila ay *Humingi ng tulong sa Owner o Admin ng organisasyong ito para ikonekta ang bagong device sa VPN.*
- **Naka-enable ang VPN** para sa organisasyon. Kung **I-enable ang VPN network** ang nakikita mo sa **Network**, piliin muna iyon. Tingnan ang [Network at VPN](https://docs.uavmatrix.com/fil/fleet-manager/network/).
- **Admin rights sa ground station** na computer, para mai-install ang Tailscale at mapatakbo ang isang command.
- Kahit isang drone na [naka-pair](https://docs.uavmatrix.com/fil/fleet-manager/pair-uav/) at nakasali na sa VPN.

> **Sariling VPN server ang Fleet Manager**
>
> Ginagamit ng network ng organisasyon ang Tailscale client, pero sa sarili nitong control server ng Fleet Manager ito dumadaan, hindi sa tailscale.com account. Hindi mo kailangang mag-sign up sa Tailscale. Kung nasa ibang Tailscale network na ang computer, ililipat ito ng command sa ibaba sa network ng organisasyon mo.

## Sumali ang ground station sa VPN

1. **I-install ang Tailscale** sa ground station mula sa [tailscale.com/download](https://tailscale.com/download) (Windows, macOS o Linux).

2. **Kopyahin ang connection command.** Sa Fleet Manager, buksan ang **Network**, manatili sa tab na **Mga device** at hanapin ang **Magkonekta ng device**. Sa ilalim ng **Command ng koneksyon ng GCS**, kopyahin ang command. Ganito ang itsura nito:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Card na Magkonekta ng device na may babalang GCS computer lang at ang tailscale up command](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Network → Mga device → Magkonekta ng device, may babalang GCS computer lang at ang copy button sa tabi ng command (naka-blur ang auth key).*

   > **Para sa ground station lang**
   >
   > Huwag i-paste ang command na ito sa UAVcast-Pro o patakbuhin sa drone. Sumasali ang mga drone sa VPN habang nagpe-pair, o sa **Push to Drone** sa parehong page.

3. **Patakbuhin ang command bilang administrator.**

   - Windows: buksan ang **Terminal** o **PowerShell** na may **Run as administrator**, at i-paste ang command.
   - macOS at Linux: i-paste ito sa terminal, na may `sudo` sa unahan.

   Kapag bumalik ang command nang walang error, nasa network na ang computer. Ipinapakita ng `tailscale status` ang mga drone at iba pang device na nakikita nito.

4. **Hanapin ang computer sa Mga konektadong device.** Bumalik sa Fleet Manager. Lalabas ang computer sa **Mga konektadong device** kasama ang hostname at `100.x.y.z` na address nito. Piliin ang **I-sync** kung hindi ito lumitaw sa loob ng ilang segundo. Ang bagong device ay may uring **Hindi alam**, at may banner na nagsasabi kung ilang device ang kailangan pang i-configure.

5. **Markahan ito bilang ground station.** Sa column na **Uri**, piliin ang **I-configure**. Piliin ang **Ground Control Station (GCS)**, piliin ang **Magpatuloy**, at pagkatapos ang **Tapusin ang setup**.

   ![Device setup wizard na nagtatanong: Anong uri ng device ito? May napiling Ground Control Station](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialog na I-configure: Anong uri ng device ito? Napili ang Ground Control Station (GCS) para sa laptop na may pangalang ops-laptop-03.*

Mayroon nang badge na **GCS** ang computer, at lumalabas ito sa listahang **Ground station** kapag nagdagdag ka ng stream binding.

> **Pangalanan ang ground station ayon sa tao o posisyon**
>
> Gamitin ang **Palitan ang pangalan** sa actions menu ng device (ang button na **⋯**) para bigyan ito ng pangalang gaya ng "Field laptop – Team North". Mas madaling basahin ang mga listahan ng binding kapag malaki ang fleet.

## Simulan ang pagtanggap ng drone

1. Pumunta sa **Network → Mga stream binding** at piliin ang **Magdagdag ng binding**.

2. Piliin ang **Drone** at ang **Ground Station**, pagkatapos piliin ang **Gumawa ng binding**. Dapat online ang drone.

3. Basahin ang mga port sa column na **Mga port**, halimbawa `5600 / 14550`.

4. Sa ground control software mo, makinig sa mga port na iyon:

   - **QGroundControl:** awtomatikong kumokonekta ang telemetry sa UDP 14550. Para sa video, buksan ang **Application Settings → Video** (sa ilalim ng **General** sa mas lumang bersyon), itakda ang **Source** sa **UDP h.264 Video Stream** at ang UDP port sa video port ng binding (**UDP URL** `0.0.0.0:<port>` sa kasalukuyang mga bersyon). Para sa iba pang drone, magdagdag ng UDP link sa telemetry port ng bawat binding sa ilalim ng **Application Settings → Comm Links**.
   - **Mission Planner:** piliin ang **UDP** sa drop-down ng connection, piliin ang **Connect** at ilagay ang telemetry port.

Para sa mas detalyadong impormasyon, kasama ang maraming drone sa iisang ground station: [Stream bindings](https://docs.uavmatrix.com/fil/fleet-manager/network/stream-bindings/) at [Mag-stream sa maraming ground station](https://docs.uavmatrix.com/fil/guides/multiple-ground-stations/).

## Ang auth key

Naglalaman ang command ng reusable na key para sa network ng organisasyon mo. Valid ito nang 90 araw at puwedeng gamitin sa kahit ilang ground station. Puwedeng piliin ng mga Owner at Admin ang refresh button sa **Magkonekta ng device** para gumawa ng bagong key. Nananatiling konektado ang mga ground station na nakasali na. Kung ang card ay nagsasabing **Walang available na wastong auth key. Gumawa ng bagong key para magkonekta ng mga device.**, nag-expire na ang key. Gumawa ng bago.

## Alisin ang ground station

Sa **Network → Mga device**, buksan ang actions menu ng device at piliin ang **Alisin ang device**. Inaalis nito ang device sa VPN at binubura ang mga stream binding nito. Para ikonekta ulit ito, patakbuhin muli ang connection command.

## Pag-troubleshoot

- **Hindi natapos o nag-time out ang command:** tingnan kung naaabot ng computer ang `https://vpn-connect.uavmatrix.com` at hindi pa expired ang key.
- **Konektado ang ground station pero walang telemetry o video:** tingnan kung may binding, naka-on ang **Video** at **Telemetry**, at nakikinig ang ground station software sa mga port ng binding. Madalas hinaharangan ng Windows firewall ang inbound UDP para sa bagong app. Tingnan ang [Walang telemetry sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-telemetry-in-gcs/) at [Walang video sa ground station](https://docs.uavmatrix.com/fil/troubleshooting/no-video-in-gcs/).
- **Hindi maabot ang drone sa VPN:** tingnan ang [Konektado sa VPN pero hindi maabot ang drone](https://docs.uavmatrix.com/fil/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/
