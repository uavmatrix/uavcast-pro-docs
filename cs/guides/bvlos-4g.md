# Lety mimo vizuální dohled přes 4G

> Lety dronu přes 4G/LTE s UAVcast-Pro, mobilním modemem a vlastní VPN Tailscale nebo ZeroTier, s telemetrií a živým videem v QGroundControl nebo Mission Planner.

Tento návod vás provede od zkoušek na stole až k letu přes mobilní síť: telemetrie a živé video v QGroundControl nebo Mission Planner, kdekoli mají obě strany signál. Přes 4G dron nemá veřejnou adresu, na kterou by notebook dosáhl, proto se dron i notebook připojí do stejné VPN – vaší vlastní sítě Tailscale nebo ZeroTier – a žádná strana nepotřebuje veřejnou IP adresu ani přesměrování portů.

[Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/) zobrazuje a ovládá dron bez jakékoli VPN; tento návod je pro případ, kdy chcete navíc vlastní pozemní stanici.

**Čas:** asi hodina. **Co potřebujete:**

- Palubní počítač (Raspberry Pi 4 nebo 5, případně jinou [podporovanou desku](https://docs.uavmatrix.com/cs/reference/supported-hardware/)) s nainstalovaným [UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/installation/) a [aktivovanou licencí](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- Letový regulátor s MAVLinkem (ArduPilot nebo PX4), kabel USB pro data nebo zapojení TELEM.
- USB modem 4G/LTE a datovou SIM kartu. Vypněte PIN SIM karty v telefonu předem, ušetříte si starosti.
- Kameru, pokud chcete video.
- Notebook s QGroundControl nebo Mission Planner a [klienta Tailscale](https://tailscale.com/download) nebo ZeroTier.
- Vlastní tailnet Tailscale nebo síť ZeroTier, s účtem, pod kterým můžete zařízení přihlašovat.

> **Pravidla pro lety mimo přímou viditelnost**
>
> Lety mimo přímou viditelnost (BVLOS) vyžadují ve většině zemí povolení. UAVcast-Pro vám zajistí spojení. Schválení provozu, posouzení rizik a failsafe jsou vaše odpovědnost.

## Jak to spolu souvisí

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Dron posílá MAVLink a video H.264 na VPN adresu vašeho notebooku. VPN zpřístupní notebook přes 4G, jako kdyby oba byly ve stejné místní síti.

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

## 3. Zapnutí VPN na dronu

1. V UAVcast-Pro otevřete nastavení **Virtuální privátní síť** a nastavte **Zapnout VPN** na **Ano**.
2. Vyberte **Tailscale** nebo **ZeroTier** a přihlaste dron: u Tailscale použijte **Přihlášení přes web → Vygenerovat přihlašovací URL** nebo **Autorizační klíč**; u ZeroTier vložte své **ID sítě** a dron autorizujte ve svém řadiči ZeroTier.
3. Počkejte, až se v **Informace o VPN** zobrazí **Připojeno** s adresou `100.x.y.z` (Tailscale) nebo `10.x` (ZeroTier).

Podrobnosti: [Dosah na dron přes 4G s VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/) a [Vzdálený přístup přes Tailscale](https://docs.uavmatrix.com/cs/guides/remote-access-tailscale/).

## 4. Připojení notebooku do stejné VPN

1. Na notebook nainstalujte klienta Tailscale nebo ZeroTier a připojte se do stejného tailnetu nebo stejné sítě.
2. Zjistěte VPN adresu notebooku: `tailscale ip` (nebo v aplikaci Tailscale), případně adresu adaptéru ZeroTier.
3. Test: z notebooku spusťte `ping <drone VPN IP>`. Webové rozhraní dronu pak můžete otevřít na adrese `http://<drone VPN IP>/`.

## 5. Odesílání telemetrie a videa do notebooku

1. V UAVcast-Pro otevřete **Pozemní stanice** a vyberte **Přidat cíl**.
2. Do pole **Cílová IP adresa nebo hostitel** zadejte **VPN** adresu notebooku, ne jeho adresu Wi-Fi.
3. Nastavte porty telemetrie a videa. Výchozí jsou `14550` a `5600`. Zapněte **Zapnout telemetrii** a **Zapnout video**.
4. Na notebooku povolte ve firewallu příchozí UDP na těchto portech (příkazy najdete v [Žádné video, kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Spuštění kamery

1. Otevřete **Kamera → Nastavení kamery**, nastavte **Zapnout kameru?** na **Ano** a v poli **Vyberte kameru** zvolte kameru.
2. Pro LTE začněte s **Rozlišení** 1280×720, **Vyberte FPS** 15–20 a **Datový tok:** kolem 1000–1500 kbps.
3. Nastavení se ukládá hned při každé změně. Pokud kamera ještě neběží, stiskněte **Start**.

## 7. Otevření pozemní stanice

- **QGroundControl** se k UDP 14550 připojí sám. Pro video v nastavení videa nastavte **Zdroj** na **UDP h.264 Video Stream** a zadejte video port cíle.
- **Mission Planner**: vyberte **UDP**, stiskněte **Připojit** a zadejte port telemetrie cíle. Pro video nastavte zdroj GStreameru podle stránky [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/).

## 8. Test na 4G před letem

1. Vypněte Wi-Fi palubního počítače nebo odneste dron mimo její dosah, aby jedinou cestou byl modem.
2. Zkontrolujte přehled: **Mobilní síť** ve stavu Připojeno, **VPN** ve stavu Připojeno, **Pozemní stanice** ve stavu *Odesílá se* a **Video** spuštěné.
3. Sledujte spojení 10 minut na zemi, ideálně na místě vzletu. Hledejte zamrzání videa a mezery v telemetrii.
4. V **Řídicí jednotka → Připojení** zkontrolujte **Informace o failsafe GCS**. Pokud se zobrazí **Varování – failsafe vypnut**, zapněte GCS failsafe v letovém regulátoru (ArduPilot: `FS_GCS_ENABL` u Plane, `FS_GCS_ENABLE` u Copter; PX4: `NAV_DLL_ACT`) a zvolte jeho akci. Dron pak při výpadku spojení jedná sám.

> **Nahrávejte každý let**
>
> Zapněte **Nahrávat automaticky po zbrojení** v **Kamera → Nahrávky → Nastavení**. Dostanete video i telemetrický log každého letu pro pozdější vyhodnocení: [Nahrávání letů a jejich vyhodnocení](https://docs.uavmatrix.com/cs/guides/recording-flight-review/).

> **UAVnet se ruší**
>
> UAVnet, hostovaný řadič ZeroTier společnosti UAVmatrix, se ruší. Pokud vaše drony dnes používají síť UAVnet, přesuňte je do vlastní sítě Tailscale nebo ZeroTier podle postupu výše.

## Další kroky

- [Streamování do více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/)
- [Přidání RTK korekcí z NTRIP casteru](https://docs.uavmatrix.com/cs/guides/rtk-ntrip-caster/)
- Spravujete více dronů? [Zprovoznění flotily v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/cs/guides/bvlos-4g/
