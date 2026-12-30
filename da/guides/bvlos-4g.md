# Flyv uden for synsvidde over 4G

> Flyv en drone over 4G/LTE med UAVcast-Pro, et mobilmodem og dit eget Tailscale- eller ZeroTier-VPN, med telemetri og live video i QGroundControl eller Mission Planner.

Denne guide tager en drone fra værkstedsbænken til en flyvning over mobilnettet: telemetri og live video i QGroundControl eller Mission Planner, overalt hvor begge ender har mobildækning. Over 4G har dronen ingen offentlig adresse, som din laptop kan nå, så dronen og laptoppen går ind i det samme VPN – dit eget Tailscale-tailnet eller ZeroTier-netværk – og ingen af siderne behøver en offentlig IP eller portvideresendelse.

[Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/) viser og styrer dronen uden VPN overhovedet. Denne guide er til, når du også vil have din egen jordstation oven på det.

**Tid:** cirka en time. **Du skal bruge:**

- En companion-computer (Raspberry Pi 4 eller 5, eller et andet [understøttet board](https://docs.uavmatrix.com/da/reference/supported-hardware/)) med UAVcast-Pro [installeret](https://docs.uavmatrix.com/da/get-started/installation/) og [licensen aktiveret](https://docs.uavmatrix.com/da/get-started/license-activation/).
- En MAVLink-flycontroller (ArduPilot eller PX4), og et USB-datakabel eller TELEM-ledninger.
- Et USB 4G/LTE-modem og et SIM-kort med data. Slå SIM-pinkoden fra i en telefon først, det sparer besvær.
- Et kamera, hvis du vil have video.
- En laptop med QGroundControl eller Mission Planner og [Tailscale-klienten](https://tailscale.com/download) eller ZeroTier.
- Dit eget Tailscale-tailnet eller ZeroTier-netværk, med en konto du kan logge enheder ind på.

> **Regler for flyvning uden for synsvidde**
>
> Flyvning uden for synsvidde (BVLOS) kræver en tilladelse i de fleste lande. UAVcast-Pro leverer forbindelsen. Den operationelle godkendelse, risikovurderingen og failsafes er dit ansvar.

## Sådan hænger det sammen

```text
Flycontroller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── dit VPN (Tailscale/ZeroTier) ────┘
                           telemetri og video til laptopens VPN-adresse
```

Dronen sender MAVLink og H.264-video til din laptops VPN-adresse. VPN’et gør laptoppen nåbar over 4G, som om de to var på samme lokale netværk.

## 1. Tilslut flycontrolleren

1. Sæt flycontrolleren i companion-computeren via USB, eller tilslut en TELEM-port (TX→RX, RX→TX, GND→GND), og aktivér MAVLink på den port (`SERIALx_PROTOCOL = 2` på ArduPilot, `MAV_x_CONFIG` på PX4).
2. I UAVcast-Pro åbner du **Flycontroller → Forbindelse**. Vælg **USB** eller **UART / Serial** under **Linktype**, og lad **Port** og **Baudrate** stå på **Automatisk**.
3. Vent på statussen **Forbundet** og et køretøj under **Køretøj**. Hvis den bliver stående på **Intet heartbeat**, se [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/).

## 2. Opsæt modemmet

1. Sæt modemmet i, og åbn **Modem**.
2. Sæt **Aktivér mobilmodem?** til **Ja**, og vælg **Modemtype**: **HiLink** til modemmer, der fungerer som USB-netværksadapter (for eksempel Huawei E3372h), og **Traditionel (PPP)** til resten.
3. Ved et traditionelt modem lader du **Access Point Name (valgfrit)** stå tomt. UAVcast-Pro finder APN’et for dit SIM-kort og husker det.
4. Under **Modemoplysninger** venter du, til der står en mobiloperatør og en IPv4-adresse.
5. Gå til **Netværk**, og vælg **Modemprioritet (udendørstilstand)**, så trafikken går over modemmet, også når der er Wi-Fi i nærheden.

Detaljer: [Mobilmodem](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/cellular-modem/). Hvis modemmet forbinder, men intet indlæses: [Modem forbundet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).

## 3. Sæt dronen på et VPN

1. I UAVcast-Pro åbner du **VPN**-indstillingerne og sætter **Aktivér VPN** til **Ja**.
2. Vælg **Tailscale** eller **ZeroTier**, og log dronen ind: for Tailscale bruger du **Weblogin → Generér login-URL** eller en **Auth-nøgle**; for ZeroTier indtaster du dit **Netværks-ID** og godkender dronen i din ZeroTier-controller.
3. Vent, til **VPN-oplysninger** viser **Forbundet** med en adresse på formen `100.x.y.z` (Tailscale) eller `10.x` (ZeroTier).

Detaljer: [Nå din drone over 4G med en VPN](https://docs.uavmatrix.com/da/uavcast-pro/connectivity/vpn/) og [Fjernadgang med Tailscale](https://docs.uavmatrix.com/da/guides/remote-access-tailscale/).

## 4. Sæt laptoppen på samme VPN

1. Installér Tailscale- eller ZeroTier-klienten på laptoppen, og tilslut det samme tailnet eller netværk.
2. Notér laptopens VPN-adresse: `tailscale ip` (eller Tailscale-appen), eller adressen på ZeroTier-adapteren.
3. Test: `ping <drone VPN IP>` fra laptoppen. Nu kan du åbne dronens webgrænseflade på `http://<drone VPN IP>/`.

## 5. Send telemetri og video til laptoppen

1. I UAVcast-Pro åbner du **Ground Control Stations** og vælger **Add Destination**.
2. I **Destination IP or Host** indtaster du laptopens **VPN**-adresse, ikke dens Wi-Fi-adresse.
3. Sæt telemetri- og videoportene. Standarderne er `14550` og `5600`. Slå **Telemetry** og **Video** til.
4. På laptoppen tillader du indgående UDP på de porte i firewallen (kommandoer i [Ingen video, tjek 3](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Start kameraet

1. Åbn **Kamera → Kameraindstillinger**, sæt **Aktivér kamera?** til **Ja**, og vælg kameraet i **Vælg kamera**.
2. Til LTE starter du med **Opløsning** 1280×720, **Vælg FPS** 15–20 og **Bitrate:** omkring 1000–1500 kbps.
3. Indstillinger gemmes, efterhånden som du ændrer dem. Tryk på **Start**, hvis kameraet ikke kører endnu.

## 7. Åbn jordstationen

- **QGroundControl** forbinder selv til UDP 14550. Til video sætter du **Kilde** til **UDP h.264 Video Stream** på destinationens videoport i videoindstillingerne.
- **Mission Planner**: Vælg **UDP**, tryk på **Forbind**, og indtast destinationens telemetriport. Til video indstiller du GStreamer-kilden som beskrevet på siden [Mission Planner](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/mission-planner/).

## 8. Test på 4G, før du flyver

1. Slå companion-computerens Wi-Fi fra, eller tag dronen væk fra den, så den eneste vej er modemmet.
2. Tjek dashboardet: **Mobil** forbundet, **VPN** forbundet, **Jordstation** *Sender* og **Video** kører.
3. Følg forbindelsen i 10 minutter fra jorden, helst på startstedet. Hold øje med frosne billeder i videoen og huller i telemetrien.
4. Under **Flycontroller → Forbindelse** tjekker du **GCS-failsafe-oplysninger**. Hvis der står **Advarsel – failsafe deaktiveret**, skal du aktivere GCS-failsafen i flycontrolleren (ArduPilot: `FS_GCS_ENABL` på Plane, `FS_GCS_ENABLE` på Copter; PX4: `NAV_DLL_ACT`) og vælge dens handling, så dronen selv reagerer, når forbindelsen ryger.

> **Optag hver flyvning**
>
> Slå **Optag automatisk, når armeret** til under **Kamera → Optagelser → Indstillinger**. Så får du video og en telemetrilog for hver flyvning til senere gennemgang: [Optag flyvninger og gennemgå dem](https://docs.uavmatrix.com/da/guides/recording-flight-review/).

> **UAVnet udfases**
>
> UAVnet, UAVmatrix’ hostede ZeroTier-controller, udfases. Hvis dine droner i dag bruger et UAVnet-netværk, flytter du dem til dit eget Tailscale- eller ZeroTier-netværk som beskrevet ovenfor.

## Næste skridt

- [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/)
- [Tilføj RTK-korrektioner fra en NTRIP-caster](https://docs.uavmatrix.com/da/guides/rtk-ntrip-caster/)
- Styrer du flere droner? [Onboarding af en flåde med Fleet Manager](https://docs.uavmatrix.com/da/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/da/guides/bvlos-4g/
