# Flyg bortom synhåll över 4G

> Flyg en drönare över 4G/LTE med UAVcast-Pro, ett mobilmodem och ditt eget Tailscale- eller ZeroTier-VPN. Telemetri och live-video går till QGroundControl eller Mission Planner.

Den här guiden tar dig från verkstadsbänken till en flygning över mobilnätet: telemetri och live-video i QGroundControl eller Mission Planner, var som helst där båda ändarna har täckning. Över 4G har drönaren ingen publik adress som din bärbara dator kan nå, så drönaren och den bärbara datorn ansluter till samma VPN, ditt eget Tailscale-tailnet eller ZeroTier-nätverk, och ingen av sidorna behöver en publik IP-adress eller portvidarebefordran.

[Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/) visar och styr drönaren utan något VPN alls. Den här guiden är till för när du också vill ha en egen markstation ovanpå det.

**Tid:** ungefär en timme. **Du behöver:**

- En följedator (Raspberry Pi 4 eller 5, eller ett annat [kort som stöds](https://docs.uavmatrix.com/sv/reference/supported-hardware/)) med UAVcast-Pro [installerat](https://docs.uavmatrix.com/sv/get-started/installation/) och [licensen aktiverad](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- En MAVLink-flygkontroll (ArduPilot eller PX4), en USB-datakabel eller kabeldragning till TELEM-porten.
- Ett USB-4G/LTE-modem och ett SIM-kort för data. Inaktivera SIM-PIN-koden i en telefon först, det sparar krångel.
- En kamera, om du vill ha video.
- En bärbar dator med QGroundControl eller Mission Planner, och [Tailscale-klienten](https://tailscale.com/download) eller ZeroTier.
- Ditt eget Tailscale-tailnet eller ZeroTier-nätverk, med ett konto du kan logga in enheter på.

> **Regler för flygning bortom synhåll**
>
> Flygning bortom synhåll (BVLOS) kräver tillstånd i de flesta länder. UAVcast-Pro ger dig datalänken. Det operativa godkännandet, riskbedömningen och failsafe-funktionerna är ditt ansvar.

## Så hänger delarna ihop

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drönaren skickar MAVLink och H.264-video till din bärbara dators VPN-adress. VPN:et gör att den bärbara datorn går att nå över 4G, som om båda låg på samma lokala nätverk.

## 1. Anslut flygkontrollen

1. Anslut flygkontrollen till följedatorn med USB, eller koppla en TELEM-port (TX→RX, RX→TX, GND→GND) och aktivera MAVLink på den porten (`SERIALx_PROTOCOL = 2` på ArduPilot, `MAV_x_CONFIG` på PX4).
2. I UAVcast-Pro öppnar du **Flygkontroller → Anslutning**. Välj **USB** eller **UART / seriell** under **Länktyp**, och låt **Port** och **Baudrate** stå på **Automatisk**.
3. Vänta tills statusen **Ansluten** visas och en farkost syns under **Farkost**. Om den står kvar på **Ingen heartbeat** ser du [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/).

## 2. Ställ in modemet

1. Anslut modemet och öppna **Modem**.
2. Ställ in **Aktivera mobilmodem?** på **Ja** och välj **Modemtyp**: **HiLink** för modem som fungerar som ett USB-nätverkskort (till exempel Huawei E3372h), **Traditionellt (PPP)** för övriga.
3. För modemet av typen Traditionellt (PPP) lämnar du **Access Point Name (APN, valfritt)** tomt. UAVcast-Pro hittar APN:et för ditt SIM-kort och minns det.
4. Under **Modeminformation** väntar du på en mobiloperatör och en IPv4-adress.
5. Gå till **Nätverk** och välj **Modemprioritet (utomhusläge)**, så att trafiken går över modemet även när Wi-Fi finns i närheten.

Mer information finns på sidan [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/). Om modemet ansluter men inget laddas, se [Modemet är anslutet men har inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).

## 3. Lägg drönaren på ett VPN

1. I UAVcast-Pro öppnar du inställningarna för **VPN** och ställer in **Aktivera VPN** på **Ja**.
2. Välj **Tailscale** eller **ZeroTier** och logga in drönaren: för Tailscale använder du **Webbinloggning → Skapa inloggnings-URL** eller en **Autentiseringsnyckel**; för ZeroTier anger du ditt **Nätverks-ID** och godkänner drönaren i din ZeroTier-kontroller.
3. Vänta tills **VPN-information** visar **Ansluten** med en adress som `100.x.y.z` (Tailscale) eller `10.x` (ZeroTier).

Mer information finns på sidorna [Nå din drönare över 4G med ett VPN: Tailscale eller ZeroTier](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/) och [Fjärråtkomst med Tailscale](https://docs.uavmatrix.com/sv/guides/remote-access-tailscale/).

## 4. Lägg den bärbara datorn på samma VPN

1. Installera Tailscale- eller ZeroTier-klienten på den bärbara datorn och anslut till samma tailnet eller nätverk.
2. Anteckna den bärbara datorns VPN-adress: `tailscale ip` (eller Tailscale-appen), eller adressen på ZeroTier-adaptern.
3. Testa: kör `ping <drone VPN IP>` från den bärbara datorn. Nu kan du öppna drönarens webbgränssnitt på `http://<drone VPN IP>/`.

## 5. Skicka telemetri och video till den bärbara datorn

1. I UAVcast-Pro öppnar du **Ground Control Stations** och väljer **Lägg till mål**.
2. I **Mål-IP eller värd** anger du den bärbara datorns **VPN**-adress, inte dess Wi-Fi-adress.
3. Ange telemetri- och videoportarna. Standardportarna är `14550` och `5600`. Slå på **Aktivera telemetri** och **Aktivera video**.
4. På den bärbara datorn tillåter du inkommande UDP på de portarna i brandväggen (kommandona finns i [Ingen video, kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Starta kameran

1. Öppna **Kamera → Kamerainställningar**, ställ in **Aktivera kamera?** på **Ja** och välj kameran i **Markera kamera**.
2. För LTE börjar du med **Upplösning** 1280×720, **Markera FPS** 15–20 och **Bitrate:** runt 1000–1500 kbps.
3. Inställningarna sparas när du ändrar dem. Klicka på **Start** om kameran inte körs ännu.

## 7. Öppna markstationen

- **QGroundControl** ansluter till UDP 14550 av sig själv. För video sätter du **Källa** till **UDP h.264 Video Stream** på målets videoport i videoinställningarna.
- **Mission Planner**: välj **UDP**, klicka på **Anslut** och ange målets telemetriport. För video ställer du in GStreamer-källan enligt beskrivningen på sidan [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/).

## 8. Testa på 4G innan du flyger

1. Stäng av följedatorns Wi-Fi, eller ta bort drönaren från det, så att modemet är den enda vägen.
2. Kontrollera instrumentpanelen: **Mobilnät** ansluten, **VPN** ansluten, **Markstation** *Skickar*, **Video** igång.
3. Titta på länken i 10 minuter på marken, helst på startplatsen. Leta efter videofrysningar och luckor i telemetrin.
4. Under **Flygkontroller → Anslutning** kontrollerar du **Information om GCS-failsafe**. Om det visar **Varning – failsafe inaktiverad** aktiverar du GCS-failsafe i flygkontrollen (ArduPilot: `FS_GCS_ENABL` på Plane, `FS_GCS_ENABLE` på Copter; PX4: `NAV_DLL_ACT`) och väljer dess åtgärd, så att drönaren agerar på egen hand när länken bryts.

> **Spela in varje flygning**
>
> Slå på **Spela in automatiskt när armerad** under **Kamera → Inspelningar → Inställningar**. Då får du video och en telemetrilogg för varje flygning att granska senare: [Spela in flygningar och granska dem](https://docs.uavmatrix.com/sv/guides/recording-flight-review/).

> **UAVnet läggs ner**
>
> UAVnet, UAVmatrix värdbaserade ZeroTier-kontroller, läggs ner. Om dina drönare använder ett UAVnet-nätverk i dag flyttar du dem till ditt eget Tailscale- eller ZeroTier-nätverk enligt beskrivningen ovan.

## Nästa steg

- [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/)
- [Lägg till RTK-korrigeringar från en NTRIP-caster](https://docs.uavmatrix.com/sv/guides/rtk-ntrip-caster/)
- Hanterar du flera drönare? [Lägg till en flotta med Fleet Manager](https://docs.uavmatrix.com/sv/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/sv/guides/bvlos-4g/
