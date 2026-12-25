# Lety mimo vizuální dohled přes 4G

> Lety dronu přes 4G/LTE s UAVcast-Pro, mobilním modemem a VPN aplikace Fleet Manager, s telemetrií a živým videem v QGroundControl nebo Mission Planner.

Tento návod vás provede od zkoušek na stole až k letu přes mobilní síť: telemetrie a živé video v QGroundControl nebo Mission Planner, kdekoli mají obě strany signál. Používá VPN, která je součástí [Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/) a je zahrnuta ve vaší licenci UAVcast-Pro. Žádná strana tak nepotřebuje veřejnou IP adresu ani přesměrování portů.

**Čas:** asi hodina. **Co potřebujete:**

- Palubní počítač (Raspberry Pi 4 nebo 5, případně jinou [podporovanou desku](https://docs.uavmatrix.com/cs/reference/supported-hardware/)) s nainstalovaným [UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/installation/) a [aktivovanou licencí](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- Letový regulátor s MAVLinkem (ArduPilot nebo PX4), kabel USB pro data nebo zapojení TELEM.
- USB modem 4G/LTE a datovou SIM kartu. Vypněte PIN SIM karty v telefonu předem, ušetříte si starosti.
- Kameru, pokud chcete video.
- Notebook s QGroundControl nebo Mission Planner a [klienta Tailscale](https://tailscale.com/download).
- [Organizaci v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/set-up-organization/), ve které jste vlastník nebo správce.

> **Pravidla pro lety mimo přímou viditelnost**
>
> Lety mimo přímou viditelnost (BVLOS) vyžadují ve většině zemí povolení. UAVcast-Pro vám zajistí spojení. Schválení provozu, posouzení rizik a failsafe jsou vaše odpovědnost.

## Jak to spolu souvisí

```text
Řídicí jednotka ──USB/UART── UAVcast-Pro ──4G──► internet ──► notebook
                                    │                               │
                                    └──── VPN Fleet Manager ────────┘
                  telemetrie a video na portech přiřazení streamu
```

Dron posílá MAVLink a video H.264 na VPN adresu vašeho notebooku. VPN zpřístupní notebook přes 4G, jako kdyby oba byly ve stejné místní síti.

> **Raději provozujete vlastní VPN?**
>
> Místo Fleet Manageru můžete použít vlastní síť ZeroTier nebo tailnet Tailscale. Viz [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/) a [Vzdálený přístup přes Tailscale](https://docs.uavmatrix.com/cs/guides/remote-access-tailscale/). Kroky 1, 2 a 7 až 9 níže zůstávají stejné.

## 1. Připojení řídicí jednotky

1. Připojte řídicí jednotku k palubnímu počítači přes USB, nebo zapojte port TELEM (TX→RX, RX→TX, GND→GND) a na tomto portu zapněte MAVLink (`SERIALx_PROTOCOL = 2` u ArduPilotu, `MAV_x_CONFIG` u PX4).
2. V UAVcast-Pro otevřete **Řídicí jednotka → Připojení**. V nastavení **Typ spojení** vyberte **USB** nebo **UART / sériový**. Položky **Port** a **Přenosová rychlost** nechte na **Automaticky**.
3. Počkejte, až se zobrazí stav **Připojeno** a v poli **Vozidlo** vozidlo. Pokud zůstane stav **Žádný heartbeat**, podívejte se na [Žádný heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/).

## 2. Nastavení modemu

1. Zapojte modem a otevřete **Modem**.
2. Nastavte **Zapnout mobilní modem?** na **Ano** a vyberte **Typ modemu**: **HiLink** pro modemy, které fungují jako síťový adaptér USB (například Huawei E3372h), **Klasický (PPP)** pro ostatní.
3. U klasického modemu nechte pole **Přístupový bod (APN, nepovinné)** prázdné. UAVcast-Pro najde APN pro vaši SIM kartu a zapamatuje si ho.
4. V části **Informace o modemu** počkejte, až se zobrazí operátor a adresa IPv4.
5. Přejděte do **Sítě** a vyberte **Priorita modemu (venkovní režim)**. Data pak půjdou přes modem, i když je poblíž Wi-Fi.

Podrobnosti najdete na stránce [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/). Pokud se modem připojí, ale nic se nenačte, viz [Modem je připojen, ale nemá internet](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).

## 3. Zapnutí VPN v aplikaci Fleet Manager

V aplikaci Fleet Manager otevřete **Síť**. Pokud se zobrazí **Zapnout síť VPN**, vyberte ji. Vznikne soukromá síť vaší organizace. Viz [Síť a VPN](https://docs.uavmatrix.com/cs/fleet-manager/network/).

## 4. Párování dronu a připojení do VPN

1. V UAVcast-Pro přejděte na **Správa → Správa flotily** a vyberte **Připojit k Fleet Manager**. Zapište si 8místný kód.
2. V aplikaci Fleet Manager přejděte na **Flotila → Spárovat zařízení**, zadejte kód a potvrďte zařízení.
3. V kroku **Připojení VPN** nechte zaškrtnuté **Zapnout VPN pro tento dron** a vyberte **Dokončit párování**.
4. Dron se objeví v **Síť → Připojená zařízení** s typem **UAV** a adresou `100.x.y.z`.

Celý postup: [Přidání prvního dronu do aplikace Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

## 5. Připojení notebooku do VPN

1. Na notebook nainstalujte Tailscale. Účet Tailscale nepotřebujete, protože aplikace Fleet Manager provozuje vlastní VPN server.
2. V aplikaci Fleet Manager otevřete **Síť → Zařízení**, v části **Připojit zařízení** zkopírujte **Příkaz pro připojení GCS** a spusťte ho na notebooku jako správce (`sudo` na macOS a Linuxu).
3. Notebook se objeví v **Připojená zařízení**. Ve sloupci **Typ** vyberte **Nastavit**, zvolte **Pozemní stanice (GCS)** a vyberte **Dokončit nastavení**.
4. Test: z notebooku spusťte `ping <drone VPN IP>`. Webové rozhraní dronu pak otevřete na adrese `http://<drone VPN IP>/`.

Podrobnosti a snímky obrazovky: [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

## 6. Odesílání telemetrie a videa do notebooku

1. V aplikaci Fleet Manager přejděte na **Síť → Přiřazení streamů** a vyberte **Přidat přiřazení**.
2. Vyberte dron a notebook a potom zvolte **Vytvořit přiřazení**. Aplikace Fleet Manager pošle cíl na dron. Ten se pak objeví na stránce dronu **Pozemní stanice** s ikonou cloudu.
3. Porty videa a telemetrie přiřazení najdete ve sloupci **Porty**. U prvního dronu na notebooku jsou to výchozí hodnoty `5600` a `14550`.
4. Na notebooku povolte ve firewallu příchozí UDP na těchto portech (příkazy najdete v [Žádné video, kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Spuštění kamery

1. Otevřete **Kamera → Nastavení kamery**, nastavte **Zapnout kameru?** na **Ano** a v poli **Vyberte kameru** zvolte kameru.
2. Pro LTE začněte s **Rozlišení** 1280×720, **Vyberte FPS** 15–20 a **Datový tok:** kolem 1000–1500 kbps.
3. Nastavení se ukládá hned při každé změně. Pokud kamera ještě neběží, stiskněte **Start**.

## 8. Otevření pozemní stanice

- **QGroundControl** se k UDP 14550 připojí sám. Pro video v nastavení videa nastavte **Zdroj** na **UDP h.264 Video Stream** a zadejte video port přiřazení.
- **Mission Planner**: vyberte **UDP**, stiskněte **Připojit** a zadejte port telemetrie přiřazení. Pro video nastavte zdroj GStreameru podle stránky [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/).

## 9. Test na 4G před letem

1. Vypněte Wi-Fi palubního počítače nebo odneste dron mimo její dosah, aby jedinou cestou byl modem.
2. Zkontrolujte přehled: **Mobilní síť** ve stavu Připojeno, **VPN** ve stavu Připojeno, **Pozemní stanice** ve stavu *Odesílá se* a **Video** spuštěné.
3. Sledujte spojení 10 minut na zemi, ideálně na místě vzletu. Hledejte zamrzání videa a mezery v telemetrii.
4. V **Řídicí jednotka → Připojení** zkontrolujte **Informace o failsafe GCS**. Pokud se zobrazí **Varování – failsafe vypnut**, zapněte GCS failsafe v letovém regulátoru (ArduPilot: `FS_GCS_ENABL` u Plane, `FS_GCS_ENABLE` u Copter; PX4: `NAV_DLL_ACT`) a zvolte jeho akci. Dron pak při výpadku spojení jedná sám.

> **Nahrávejte každý let**
>
> Zapněte **Nahrávat automaticky po zbrojení** v **Kamera → Nahrávky → Nastavení**. Dostanete video i telemetrický log každého letu pro pozdější vyhodnocení: [Nahrávání letů a jejich vyhodnocení](https://docs.uavmatrix.com/cs/guides/recording-flight-review/).

> **UAVnet se ukončuje**
>
> UAVnet, hostovaný řadič ZeroTier společnosti UAVmatrix, se ruší ve prospěch aplikace Fleet Manager. Pokud vaše drony dnes používají síť UAVnet, přesuňte je do VPN aplikace Fleet Manager podle postupu výše.

## Další kroky

- [Streamování do více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/)
- [Přidání RTK korekcí z NTRIP casteru](https://docs.uavmatrix.com/cs/guides/rtk-ntrip-caster/)
- Spravujete více dronů? [Zprovoznění flotily v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/cs/guides/bvlos-4g/
