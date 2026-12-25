# Seguridad at privacy

> Paano pinoprotektahan ng Fleet Manager ang mga drone gamit ang TLS certificate ng bawat drone, hinihiwalay ang mga organisasyon sa sariling WireGuard VPN, ipinatutupad ang mga role at iniimbak ang data.

Para ito sa mga taong kailangang aprubahan ang Fleet Manager: security officer, IT at operations manager.

## Koneksyon ng drone

- **Certificate ng client para sa bawat drone.** Sa pagpa-pair, naglalabas ang Fleet Manager ng sarili nitong TLS client certificate para sa bawat drone. Ginagamit ito ng drone para kumonekta sa MQTT broker ng Fleet Manager sa port **8883**, ang tanging public listener ng broker. Walang shared na password.
- **Sariling topic lang ang magagamit ng bawat drone.** Ang identity ng certificate ay ang device ID ng drone, at pinapayagan lang ng broker ang drone na mag-publish at mag-subscribe sa sarili nitong mga topic. Hindi mababasa o makokontrol ng isang nakompromisong drone ang iba.
- **Palabas lang.** Palabas kumokonekta ang mga drone sa Fleet Manager. Hindi mo kailangang magbukas ng inbound port sa drone o sa network nito.
- **Maikling pairing window.** Ang pairing code ay 8 random na digit, valid nang 5 minuto, at magagamit nang isang beses. Limitado ang bilang ng pagsusuri ng code: 10 pagsusuri at 5 pagpa-pair kada user kada minuto. Ibinibigay lang ang certificate at VPN key ng drone hanggang sa unang pagkakakonekta nito, at hindi lalampas sa 15 minuto pagkatapos mag-expire ang code.
- **Mga upgrade ng certificate.** Kapag hinigpitan ng Fleet Manager ang scheme ng certificate, mamarkahan ang mas lumang drone ng **Kailangang i-pair muli** sa halip na tahimik na pagkatiwalaan.

## Pribadong VPN bawat organisasyon

- Bawat organisasyon ay may sariling network sa VPN server ng Fleet Manager (`vpn-connect.uavmatrix.com`), isang self-hosted na control server na tugma sa Tailscale. Naka-encrypt end-to-end ang trapiko sa pagitan ng mga device gamit ang WireGuard. Hindi nakikita ng mga device ng isang organisasyon ang mga device ng iba: may hiwalay na access rule ang VPN server para sa bawat organisasyon. Kapag hindi makumpirma ng Fleet Manager ang paghihiwalay na ito, itatago nito ang auth key (*Hindi makumpirma ang paghihiwalay ng VPN, kaya nakatago ang auth key.*) sa halip na magbigay ng key.
- Kailangan ng auth key para sumali, at mga Owner at Admin lang ang makakagawa nito. Nag-e-expire ang mga key pagkalipas ng 90 araw. Awtomatikong natatanggap ng mga drone ang key sa pagpapa-pair o sa **Push to Drone**, at kapag may pahintulot lang ng Owner o Admin.
- Ang pag-alis ng device sa **Network** ay inaalis din ito sa VPN server.

## Kontrol sa access

- Dumadaan ang pag-sign in sa UAVmatrix account mo. Hindi nag-iimbak ng password ang Fleet Manager.
- Tatlong role kada organisasyon (Owner, Admin, Viewer), ipinatutupad sa server para sa bawat aksyon. Tingnan ang [Mga role at pahintulot](https://docs.uavmatrix.com/fil/fleet-manager/team/roles-and-permissions/).
- Limitado sa Owner at Admin ang SSH terminal at remote access sa UAVcast-Pro.
- Naka-encrypt ang mga link ng imbitasyon, isang beses lang magagamit, at nag-e-expire pagkalipas ng 7 araw.
- Puwedeng i-suspend ng UAVmatrix ang mga account o organisasyong lumalabag sa mga tuntunin. Makikita ng mga suspendidong user ang **Suspendido ang account** o **Suspendido ang organisasyon**, kasama ang dahilan at contact sa support.

## Datos na iniimbak ng Fleet Manager

| Datos | Itinatago |
| --- | --- |
| Telemetry (posisyon, altitude, bilis, heading, baterya, mode, armed state, GPS, service status), kada segundo | Ayon sa retention setting ng organisasyon: 7 araw hanggang 1 taon (default ang 1 taon). Kino-compress pagkalipas ng 7 araw. Binubura kapag naalis ang drone. |
| Mga pangalan ng naka-save na lipad at saklaw ng oras | Hanggang mabura, o maalis ang drone |
| Mga command na ipinadala sa mga drone, kasama kung sino ang nagpadala | Hanggang maalis ang drone |
| Log ng aktibidad (sino ang nag-pair, nag-alis, nag-imbita, nagpalit ng role) | Nananatili kapag naalis ang mga drone o miyembro |
| Mga misyon | Hanggang mabura, o mabura ang organisasyon |
| Mga support ticket at ang kanilang screenshot | Itinatago para sa support |

Hindi nag-iimbak ng video ang Fleet Manager. Dumadaan ang video at MAVLink papunta sa ground station sa VPN sa pagitan ng mga device mo, at hindi ito nire-record ng Fleet Manager.

Dumadaan sa naka-encrypt na connection ng Fleet Manager papunta sa drone ang terminal at ang remote proxy ng UAVcast-Pro. Hindi naiimbak ang laman ng mga ito.

Direktang dumadaan sa pagitan ng mga device mo ang trapiko ng VPN kapag pinapayagan ito ng mga network. Kapag hindi (halimbawa sa mahigpit na NAT o sa mobile operator), bumabagsak ito sa public relay server ng Tailscale (DERP). Naka-encrypt end-to-end pa rin ito gamit ang WireGuard sa alinmang kaso. Hindi nagpapatakbo ng relay ang UAVmatrix.

## Mga third party

- **Mapa:** nagmumula sa Esri ang map tile. Ang airspace layer ay mula sa OpenAIP sa pamamagitan ng Fleet Manager.
- **FleetBot:** ipinapadala ang mga mensahe sa chat sa Anthropic para makabuo ng sagot. Walang ibang bagay mula sa organisasyon mo ang ipinapadala. Tingnan ang [Support at FleetBot](https://docs.uavmatrix.com/fil/fleet-manager/support/#ask-fleetbot).
- **Product analytics at error report:** gumagamit ang Fleet Manager ng PostHog para sa usage analytics, gaya ng kung aling page ang binubuksan at kung aling button ang ginagamit, at para mag-ulat ng error ng app.

Source: https://docs.uavmatrix.com/fil/fleet-manager/security/
