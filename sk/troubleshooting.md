# Riešenie problémov

> Riešenie problémov: žiadne video, žiadny MAVLink heartbeat, problémy s modemom a VPN, chyby licencie a párovanie s Fleet Manager. Začnite od toho, čo vidíte.

Začnite od príznaku, ktorý vidíte. Každá stránka nižšie uvádza pravdepodobné príčiny v poradí, v akom sa vyskytujú v praxi, a číslované kontroly s presnými názvami z rozhrania UAVcast-Pro a Fleet Manager.

> **Najprv skontrolujte Dashboard**
>
> Otvorte **Dashboard** v UAVcast-Pro. Karta stavu zhrnie stav dronu na jednom riadku (**Všetky systémy v poriadku** alebo počet problémov a upozornení) a má riadok pre každú z týchto položiek: **Riadiaca jednotka letu**, **Pozemná stanica**, **Mobilné dáta**, **VPN**, **Korekcie RTK**, **Video** a **Napájanie**. Prvý červený riadok je zvyčajne miesto, kde treba začať.

![Dashboard v UAVcast-Pro s kartou stavu, ktorá ukazuje 2 problémy: GPS bez určenia polohy a VPN nepripojená](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard → karta stavu. Riadky s problémom sa sfarbia na červeno a započítajú sa do odznaku s počtom problémov, tu GPS (bez určenia polohy) a VPN (nepripojená).*

## Nájdite svoj príznak

| Čo vidíte | Pravdepodobná príčina | Kam ísť |
| --- | --- | --- |
| Telemetria funguje, ale oblasť videa v QGroundControl alebo Mission Planner je čierna | **Zapnúť video** je pre túto pozemnú stanicu vypnuté, IP adresa je zlá, alebo blokuje firewall | [Žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/) |
| Video zamŕza, sivé škvrny alebo oneskorenie o niekoľko sekúnd | Bitová rýchlosť je pre spojenie príliš vysoká alebo sú kľúčové snímky od seba príliš ďaleko | [Trhavé alebo oneskorené video](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/) |
| Stránka Riadiaca jednotka letu zobrazí **Žiadny heartbeat**, **Čaká sa na zariadenie** alebo **Zisťuje sa prenosová rýchlosť** | Kábel, zapojenie, port alebo prenosová rýchlosť | [Žiadny MAVLink heartbeat](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro zobrazuje riadiacu jednotku letu ako **Pripojené**, pozemná stanica čaká na spojenie | Telemetria sa do pozemnej stanice neposiela alebo pozemná stanica nepočúva | [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/) |
| **Nie sú dostupné žiadne kamery** v **Vybrať kameru** | Chýba softvér kamery CSI, plochý kábel alebo USB kamera sa nezistila | [Kamera sa nezistila](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/) |
| **Neplatný licenčný kľúč**, **Dosiahnutý maximálny počet aktivácií** alebo **Aktivácia licencie zlyhala** | Zlý kľúč, žiadny voľný slot pre zariadenie alebo žiadny internet | [Licenciu sa nedarí aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/) |
| Modem ukazuje signál a operátora, ale nič sa nenačíta | APN, priorita siete alebo dáta na SIM | [Modem bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/) |
| Prehliadač sa po inštalácii nedostane na `http://<device-ip>/` | Zlá adresa, služba nebeží alebo sa zmenil port | [Webové rozhranie sa neotvára](https://docs.uavmatrix.com/sk/troubleshooting/web-interface-wont-open/) |
| Inštalátor sa zastaví s chybou | 32-bitový systém, žiadny internet alebo málo miesta na disku | [Inštalácia zlyháva](https://docs.uavmatrix.com/sk/troubleshooting/installation-fails/) |
| ZeroTier alebo Tailscale hlási pripojenie, ale dron nereaguje na ping ani sa neotvára | Člen nie je autorizovaný, zlá sieť alebo pozemná stanica nie je vo VPN | [VPN nedosiahne dron](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/) |
| Stav NTRIP nie je **Streamujú sa korekcie** alebo sa fix nikdy nedostane na **RTK fixed** | Nastavenia casteru, GGA alebo prijímač, ktorý nevie RTK | [Korekcie RTK neprichádzajú](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/) |
| **Napätie je príliš nízke – použite silnejší zdroj napájania** alebo **Spomalené (teplo alebo napájanie)** | Slabý zdroj alebo kábel, prehrievanie | [Podpätie a škrtenie](https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/) |
| Dron je v Fleet Manager **Offline** | Dron nemá internet, je blokovaný port MQTT alebo treba znova spárovať | [Dron je offline v Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/) |
| **Neplatný párovací kód**, **Platnosť tohto párovacieho kódu vypršala** alebo **Licenciu nevlastní žiadny člen tejto organizácie** | Kód je zle napísaný alebo starý, alebo licenciu vlastní niekto mimo organizácie | [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/) |

## Stále to nefunguje?

1. [Zozbierajte súbory záznamov](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/). Stiahnutý archív obsahuje snímku nastavení a hardvéru v súbore `diagnostics.txt`, takže podpora sa ich nemusí pýtať.
2. Pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s verziou UAVcast-Pro, hardvérom, ktorý používate, a tým, čo ste už vyskúšali. Môžete sa opýtať aj v [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Krátke odpovede na najčastejšie otázky nájdete v [častých otázkach](https://docs.uavmatrix.com/sk/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/sk/troubleshooting/
