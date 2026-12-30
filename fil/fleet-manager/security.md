# Seguridad at privacy

> Paano pinoprotektahan ng Fleet Manager ang mga drone gamit ang TLS certificate ng bawat drone, hinihiwalay ang mga organisasyon sa sariling WireGuard VPN, ipinatutupad ang mga role kada organisasyon at iniimbak ang data.

Para ito sa mga taong kailangang aprubahan ang Fleet Manager: security officer, IT at operations manager.

## Koneksyon ng drone

- **Certificate ng client para sa bawat drone.** Sa pagpa-pair, naglalabas ang Fleet Manager ng sarili nitong TLS client certificate para sa bawat drone. Ginagamit ito ng drone para kumonekta sa MQTT broker ng Fleet Manager sa port **8883**, ang tanging public listener ng broker. Walang shared na password.
- **Sariling topic lang ang magagamit ng bawat drone.** Ang identity ng certificate ay ang device ID ng drone, at pinapayagan lang ng broker ang drone na mag-publish at mag-subscribe sa sarili nitong mga topic. Hindi mababasa o makokontrol ng isang nakompromisong drone ang iba.
- **Palabas lang.** Palabas kumokonekta ang mga drone sa Fleet Manager. Hindi mo kailangang magbukas ng inbound port sa drone o sa network nito.
- **Maikling pairing window.** Ang pairing code ay 8 random na digit, valid nang 5 minuto, at magagamit nang isang beses. Limitado ang bilang ng pagsusuri ng code: 10 pagsusuri at 5 pagpa-pair kada user kada minuto. Ibinibigay lang ang certificate ng drone hanggang sa unang pagkakakonekta nito, at hindi lalampas sa 15 minuto pagkatapos mag-expire ang code.
- **Mga upgrade ng certificate.** Kapag hinigpitan ng Fleet Manager ang scheme ng certificate, mamarkahan ang mas lumang drone ng **Kailangang i-pair muli** sa halip na tahimik na pagkatiwalaan.

## Pag-abot sa mga drone mula sa ground station

- Hindi na nagpapatakbo ng sarili nitong VPN ang Fleet Manager. Kumokonekta ang ground station sa drone sa pamamagitan ng direct link ng drone o sa sariling VPN ng drone. Tingnan ang [Ikonekta ang ground station](https://docs.uavmatrix.com/fil/fleet-manager/connect-gcs/).
- Naaaprubahan ang direct link kada drone, sa mismong drone sa UAVcast-Pro, kaya hindi kailanman maaabot ng ground station ng isang organisasyon ang drone ng iba.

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

Hindi nag-iimbak ng video ang Fleet Manager. Direktang dumadaan sa pagitan ng mga device mo ang video at MAVLink papunta sa ground station, sa direct link ng drone o sa sarili mong VPN, at hindi ito nire-record ng Fleet Manager.

Dumadaan sa naka-encrypt na connection ng Fleet Manager papunta sa drone ang terminal at ang remote proxy ng UAVcast-Pro. Hindi naiimbak ang laman ng mga ito.

## Mga third party

- **Mapa:** nagmumula sa Esri ang map tile. Ang airspace layer ay mula sa OpenAIP sa pamamagitan ng Fleet Manager.
- **FleetBot:** ipinapadala ang mga mensahe sa chat sa Anthropic para makabuo ng sagot. Walang ibang bagay mula sa organisasyon mo ang ipinapadala. Tingnan ang [Support at FleetBot](https://docs.uavmatrix.com/fil/fleet-manager/support/#ask-fleetbot).
- **Product analytics at error report:** gumagamit ang Fleet Manager ng PostHog para sa usage analytics, gaya ng kung aling page ang binubuksan at kung aling button ang ginagamit, at para mag-ulat ng error ng app.

Source: https://docs.uavmatrix.com/fil/fleet-manager/security/
