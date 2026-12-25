# Flyg bortom synhåll över 4G

> Flyg en drönare över 4G/LTE med UAVcast-Pro, ett mobilmodem och Fleet Managers VPN. Telemetri och live-video går till QGroundControl eller Mission Planner.

Den här guiden tar dig från verkstadsbänken till en flygning över mobilnätet: telemetri och live-video i QGroundControl eller Mission Planner, var som helst där båda ändarna har mobil täckning. Den använder VPN:et som följer med [Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/) och ingår i din UAVcast-Pro-licens. Därför behöver ingen av sidorna någon publik IP-adress eller portvidarebefordran.

**Tid:** ungefär en timme. **Du behöver:**

- En följedator (Raspberry Pi 4 eller 5, eller ett annat [kort som stöds](https://docs.uavmatrix.com/sv/reference/supported-hardware/)) med UAVcast-Pro [installerat](https://docs.uavmatrix.com/sv/get-started/installation/) och [licensen aktiverad](https://docs.uavmatrix.com/sv/get-started/license-activation/).
- En MAVLink-flygkontroll (ArduPilot eller PX4), en USB-datakabel eller kabeldragning till TELEM-porten.
- Ett USB-4G/LTE-modem och ett SIM-kort för data. Inaktivera SIM-PIN-koden i en telefon först, det sparar krångel.
- En kamera, om du vill ha video.
- En bärbar dator med QGroundControl eller Mission Planner och [Tailscale-klienten](https://tailscale.com/download).
- En [Fleet Manager-organisation](https://docs.uavmatrix.com/sv/fleet-manager/set-up-organization/) där du är Ägare eller Administratör.

> **Regler för flygning bortom synhåll**
>
> Flygning bortom synhåll (BVLOS) kräver tillstånd i de flesta länder. UAVcast-Pro ger dig datalänken. Det operativa godkännandet, riskbedömningen och failsafe-funktionerna är ditt ansvar.

## Så hänger det ihop

```text
Flygkontroll ──USB/UART── UAVcast-Pro ──4G──► internet ──► bärbar dator
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetri och video på portarna i strömbindningen
```

Drönaren skickar MAVLink och H.264-video till din bärbara dators VPN-adress. VPN:et gör att den bärbara datorn går att nå över 4G, som om båda låg på samma lokala nätverk.

> **Vill du köra ett eget VPN?**
>
> Du kan använda ditt eget ZeroTier-nätverk eller Tailscale-tailnet i stället för Fleet Manager. Se [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/) och [Fjärråtkomst med Tailscale](https://docs.uavmatrix.com/sv/guides/remote-access-tailscale/). Steg 1, 2 och 7 till 9 nedan är likadana.

## 1. Anslut flygkontrollen

1. Anslut flygkontrollen till följedatorn med USB, eller koppla en TELEM-port (TX→RX, RX→TX, GND→GND) och aktivera MAVLink på den porten (`SERIALx_PROTOCOL = 2` på ArduPilot, `MAV_x_CONFIG` på PX4).
2. I UAVcast-Pro öppnar du **Flygkontroller → Anslutning**. Välj **USB** eller **UART / seriell** under **Länktyp**, och låt **Port** och **Baudrate** stå på **Automatisk**.
3. Vänta tills statusen **Ansluten** visas och en farkost syns under **Farkost**. Om den står kvar på **Ingen heartbeat** ser du [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/).

## 2. Ställ in modemet

1. Anslut modemet och öppna **Modem**.
2. Ställ in **Aktivera mobilmodem?** på **Ja** och välj **Modemtyp**: **HiLink** för modem som fungerar som ett USB-nätverkskort (till exempel Huawei E3372h), **Traditionellt (PPP)** för övriga.
3. Har modemet typen Traditionellt (PPP) lämnar du **Access Point Name (APN, valfritt)** tomt. UAVcast-Pro hittar APN:et för ditt SIM-kort och minns det.
4. Under **Modeminformation** väntar du på en mobiloperatör och en IPv4-adress.
5. Gå till **Nätverk** och välj **Modemprioritet (utomhusläge)**, så att trafiken går över modemet även när Wi-Fi finns i närheten.

Mer information finns på sidan [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/). Om modemet ansluter men inget laddas, se [Modemet är anslutet men har inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).

## 3. Slå på VPN:et i Fleet Manager

I Fleet Manager öppnar du **Nätverk**. Om det visar **Aktivera VPN-nätverk** väljer du det. Då skapas organisationens privata nätverk. Se [Nätverk och VPN](https://docs.uavmatrix.com/sv/fleet-manager/network/).

## 4. Parkoppla drönaren och lägg den på VPN:et

1. I UAVcast-Pro går du till **Hantering → Flotthantering** och väljer **Anslut till Fleet Manager**. Notera den åttasiffriga koden.
2. I Fleet Manager går du till **Flotta → Parkoppla enhet**, anger koden och bekräftar enheten.
3. I steget **VPN-anslutning** behåller du att **Aktivera VPN för den här drönaren** är ibockad och väljer **Slutför parkoppling**.
4. Drönaren visas under **Nätverk → Anslutna enheter** med typen **UAV** och en adress som `100.x.y.z`.

Hela genomgången finns på sidan [Lägg till din första drönare i Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/).

## 5. Lägg den bärbara datorn på VPN:et

1. Installera Tailscale på den bärbara datorn. Du behöver inget Tailscale-konto, eftersom Fleet Manager kör sin egen VPN-server.
2. I Fleet Manager, under **Nätverk → Enheter**, kopierar du **Anslutningskommando för GCS** under **Anslut en enhet** och kör det på den bärbara datorn som administratör (`sudo` på macOS och Linux).
3. Den bärbara datorn visas under **Anslutna enheter**. I kolumnen **Typ** väljer du **Konfigurera**, väljer **Markstation (GCS)** och väljer **Slutför konfigurationen**.
4. Testa: kör `ping <drone VPN IP>` från den bärbara datorn. Nu kan du öppna drönarens webbgränssnitt på `http://<drone VPN IP>/`.

Mer information och skärmbilder finns på sidan [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/).

## 6. Skicka telemetri och video till den bärbara datorn

1. I Fleet Manager går du till **Nätverk → Strömbindningar** och väljer **Lägg till bindning**.
2. Välj drönaren och den bärbara datorn och välj sedan **Skapa bindning**. Fleet Manager skickar målet till drönaren. Det syns på drönarens sida **Markstationer** med en molnikon.
3. Läs bindningens video- och telemetriportar i kolumnen **Portar**. För den första drönaren på en bärbar dator är det standardportarna `5600` och `14550`.
4. På den bärbara datorn tillåter du inkommande UDP på de portarna i brandväggen (kommandona finns i [Ingen video, kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Starta kameran

1. Öppna **Kamera → Kamerainställningar**, ställ in **Aktivera kamera?** på **Ja** och välj kameran i **Markera kamera**.
2. För LTE börjar du med **Upplösning** 1280×720, **Markera FPS** 15–20 och **Bitrate:** runt 1000–1500 kbps.
3. Inställningarna sparas när du ändrar dem. Klicka på **Start** om kameran inte körs ännu.

## 8. Öppna markstationen

- **QGroundControl** ansluter till UDP 14550 av sig själv. För video sätter du **Källa** till **UDP h.264 Video Stream** på bindningens videoport i videoinställningarna.
- **Mission Planner**: välj **UDP**, klicka på **Anslut** och ange bindningens telemetriport. För video ställer du in GStreamer-källan enligt beskrivningen på sidan [Mission Planner](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/mission-planner/).

## 9. Testa på 4G innan du flyger

1. Stäng av följedatorns Wi-Fi, eller för bort drönaren från den, så att modemet är den enda vägen.
2. Kontrollera översikten: **Mobilnät** ansluten, **VPN** ansluten, **Markstation** *Skickar*, **Video** igång.
3. Titta på länken i 10 minuter på marken, helst på startplatsen. Leta efter videofrysningar och luckor i telemetrin.
4. Under **Flygkontroller → Anslutning** kontrollerar du **Information om GCS-failsafe**. Om det visar **Varning – failsafe inaktiverad** aktiverar du GCS-failsafe i flygkontrollen (ArduPilot: `FS_GCS_ENABL` på Plane, `FS_GCS_ENABLE` på Copter; PX4: `NAV_DLL_ACT`) och väljer dess åtgärd, så att drönaren agerar på egen hand när länken bryts.

> **Spela in varje flygning**
>
> Slå på **Spela in automatiskt när armerad** under **Kamera → Inspelningar → Inställningar**. Då får du video och en telemetrilogg för varje flygning att granska senare: [Spela in flygningar och granska dem](https://docs.uavmatrix.com/sv/guides/recording-flight-review/).

> **UAVnet utfasas**
>
> UAVnet, UAVmatrix värdbaserade ZeroTier-kontroller, läggs ner till förmån för Fleet Manager. Om dina drönare använder ett UAVnet-nätverk i dag flyttar du dem till Fleet Manager-VPN:et enligt beskrivningen ovan.

## Nästa steg

- [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/)
- [Lägg till RTK-korrigeringar från en NTRIP-caster](https://docs.uavmatrix.com/sv/guides/rtk-ntrip-caster/)
- Har du flera drönare? [Anslut en flotta med Fleet Manager](https://docs.uavmatrix.com/sv/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/sv/guides/bvlos-4g/
