# Řešení problémů

> Oprava chybějícího videa, heartbeatu MAVLink, problémů s modemem a VPN, chyb licence a párování s aplikací Fleet Manager. Začněte od toho, co vidíte, a postupujte podle kontrol.

Začněte od příznaku. Každá stránka níže uvádí pravděpodobné příčiny v pořadí, v jakém se objevují v terénu, s očíslovanými kontrolami, které používají přesné názvy z rozhraní UAVcast-Pro a aplikace Fleet Manager.

> **Nejdřív zkontrolujte přehled**
>
> Otevřete **Přehled** v UAVcast-Pro. Karta stavu shrne dron jedním řádkem (**Všechny systémy v pořádku**, nebo počet problémů a varování) a má řádek pro **Řídicí jednotku**, **Pozemní stanici**, **Mobilní síť**, **VPN**, **Korekce RTK**, **Video** a **Napájení**. První červený řádek je obvykle místo, kde začít.

![Přehled UAVcast-Pro s kartou stavu ukazující 2 problémy: GPS bez fixu a VPN nepřipojena](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Přehled → karta stavu. Řádky s problémem jsou červené a počítají se do odznaku problémů, zde GPS (bez fixu) a VPN (nepřipojeno).*

## Najděte svůj příznak

| Co vidíte | Pravděpodobná příčina | Kam jít |
| --- | --- | --- |
| Telemetrie funguje, ale oblast videa v QGroundControl nebo Mission Planner je černá | Pro danou pozemní stanici je vypnuté **Zapnout video**, špatná IP adresa, nebo firewall | [Žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/) |
| Video zamrzá, je šedé nebo má zpoždění několik sekund | Datový tok je pro spojení příliš vysoký, nebo jsou klíčové snímky příliš daleko od sebe | [Trhavé, zpožděné nebo šedé video přes 4G](https://docs.uavmatrix.com/cs/troubleshooting/choppy-or-delayed-video/) |
| Stránka Řídicí jednotka hlásí **Žádný heartbeat**, **Čeká se na zařízení** nebo **Zjišťuje se přenosová rychlost** | Kabel, zapojení, port nebo přenosová rychlost | [Chybí heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro zobrazuje řídicí jednotku jako **Připojeno**, pozemní stanice čeká na spojení | Telemetrie se do pozemní stanice neposílá, nebo pozemní stanice neposlouchá | [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/) |
| **Žádné kamery nejsou k dispozici** v **Vyberte kameru** | Chybí softwarový balík pro kameru CSI, vadný pásový kabel nebo USB kamera není vidět | [Kamera není rozpoznána](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/) |
| **Neplatný licenční klíč**, **Dosažen maximální počet aktivací** nebo **Aktivace licence se nezdařila** | Chybný klíč, žádné volné místo pro zařízení, nebo žádný internet | [Licenci nelze aktivovat](https://docs.uavmatrix.com/cs/troubleshooting/license-activation-failed/) |
| Modem ukazuje signál a operátora, ale nic se nenačte | APN, priorita sítí nebo data na SIM kartě | [Modem 4G je připojen, ale bez internetu](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/) |
| Prohlížeč se po instalaci nedostane na `http://<device-ip>/` | Špatná adresa, služba neběží, nebo se změnil port | [Webové rozhraní se neotevře](https://docs.uavmatrix.com/cs/troubleshooting/web-interface-wont-open/) |
| Instalátor skončí chybou | 32bitový systém, žádný internet, nebo málo místa na disku | [Instalace selže](https://docs.uavmatrix.com/cs/troubleshooting/installation-fails/) |
| ZeroTier nebo Tailscale hlásí připojení, ale dron nejde pingnout ani otevřít | Člen není autorizovaný, špatná síť, nebo pozemní stanice není ve VPN | [VPN je připojena, ale na dron nelze dosáhnout](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/) |
| Stav NTRIP není **Přijímají se korekce**, nebo se řešení nikdy nedostane na **RTK pevný** | Nastavení casteru, GGA, nebo přijímač, který neumí RTK | [Korekce RTK nedorazí](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/) |
| **Napětí je příliš nízké – použijte silnější napájecí zdroj** nebo **Zpomaleno (teplem nebo napájením)** | Slabý napájecí zdroj nebo kabel, přehřátí | [Podpětí a omezení výkonu](https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/) |
| Dron je v aplikaci Fleet Manager **Offline** | Dron nemá internet, je blokovaný port MQTT, nebo je nutné nové párování | [Dron je v aplikaci Fleet Manager offline](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/) |
| **Neplatný párovací kód**, **Platnost tohoto párovacího kódu vypršela** nebo **Licenci nevlastní žádný člen této organizace** | Kód je špatně napsán nebo starý, nebo licenci vlastní někdo mimo organizaci | [Párovací kód je neplatný nebo vypršel](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/) |

## Pořád se nedaří?

1. [Shromážděte soubory logů](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/). Stažený archiv obsahuje snímek `diagnostics.txt` s vaším nastavením a hardwarem, takže se podpora nebude muset ptát.
2. Pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s verzí UAVcast-Pro, hardwarem, který používáte, a tím, co jste už zkusili. Můžete se také zeptat na [Discordu UAVmatrix](https://discord.gg/xwqMTXh).

Stručné odpovědi najdete v [Častých dotazech](https://docs.uavmatrix.com/cs/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/cs/troubleshooting/
