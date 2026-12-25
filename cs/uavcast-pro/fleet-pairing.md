# Párování s Fleet Manager

> Připojte dron s UAVcast-Pro k UAVmatrix Fleet Manager: získejte párovací kód na dronu, zadejte ho ve Fleet Manageru, zkontrolujte spojení a přejmenujte nebo zrušte párování.

Párování připojí dron s UAVcast-Pro k vaší organizaci v [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/), cloudovém přehledu vaší flotily. Po spárování dron udržuje šifrované spojení s Fleet Manager ověřené certifikátem a po restartu nebo změně sítě se znovu připojí sám. Párování začnete na dronu a dokončíte ho v aplikaci Fleet Manager. Trvá to asi dvě minuty.

## Před začátkem

- UAVcast-Pro s **aktivovanou licencí** na dronu. Bez ní je párování odmítnuto (*Nenalezena žádná platná licence. Nejprve aktivujte licenci.*).
- Uživatel **správce** v UAVcast-Pro. **Správa flotily** je skrytá pro uživatele jen pro čtení.
- Účet v aplikaci Fleet Manager s rolí **Vlastník** nebo **Správce** v organizaci. Licence dronu musí patřit členovi této organizace.
- Internet na dronu, s povoleným odchozím TCP **8883** (MQTT přes TLS) a HTTPS (443).

## Spárování dronu

1. Na webovém rozhraní dronu přejděte na **Správa → Správa flotily**.
2. Vyberte **Připojit k Fleet Manager**. Dron si od Fleet Manager vyžádá kód a zobrazí **Párovací kód** s odpočtem **Platnost vyprší za**, potom *Čeká se, až Manager potvrdí spárování...*.
3. V jiné záložce se přihlaste na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) a přejděte na **Flotila → Spárovat zařízení**.
4. Zadejte kód z dronu a potvrďte, že údaje o zařízení (název hostitele, architektura, verze UAVcast-Pro) odpovídají dronu, který máte před sebou.
5. Dokončete kroky v aplikaci Fleet Manager (volba VPN a název).
6. Zpět na dronu se stránka přepne na **Připojení k Fleet** se stavem **Připojeno**.

![Karta Připojit k Fleet Manager s tlačítkem Připojit k Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Správa → Správa flotily na dronu, který ještě není spárovaný. Výběr Připojit k Fleet Manager nahradí tuto kartu osmimístným Párovacím kódem a odpočtem Platnost vyprší za.*

> **Kód platí 5 minut**
>
> Pokud vyprší dřív, než ho zadáte, vyberte znovu **Připojit k Fleet Manager** a získáte nový kód.

Část v aplikaci Fleet Manager, včetně organizací, VPN a toho, co dělat s dronem, jakmile je ve flotile, popisuje [Přidání prvního dronu do aplikace Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

## Po spárování

Karta **Připojení k Fleet** zobrazuje:

| Pole | Význam |
| --- | --- |
| **Připojeno** / **Odpojeno** | Zda dron právě komunikuje s aplikací Fleet Manager. |
| **Název zařízení** | Název zobrazený v aplikaci Fleet Manager. Upravit ho můžete tady, nebo v aplikaci Fleet Manager. *Spravováno přes Fleet Manager* znamená, že název je nastaven tam. |
| **Název hostitele**, **ID zařízení** | Podle čeho Fleet Manager tento dron pozná. |
| **URL Manageru** | Instance Fleet Manageru, se kterou je dron spárovaný. |
| **Naposledy připojeno** | Kdy se dron naposledy připojil k Fleet Manager. |

Co Fleet Manager od dronu dostává: živou telemetrii (poloha, baterie, GPS, stav letu), stav systému UAVcast-Pro a vzdálené ovládání služeb. Cíle pozemní stanice, které Fleet Manager vytvoří přes vazby streamů, se objeví na [Pozemních stanicích](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/) s ikonou cloudu.

Pokud chcete dron později připojit k VPN vaší organizace, použijte záložku **Fleet Manager** v [Virtuální privátní síti](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/).

## Zrušení párování

1. Přejděte na **Správa → Správa flotily**.
2. Vyberte **Odpojit od Fleet** a potvrďte.

Tím se zruší párování a certifikáty dronu. Chcete-li dron znovu použít v aplikaci Fleet Manager, spárujte ho znovu s novým kódem. Odeberte dron z flotily i v aplikaci Fleet Manager, aby v seznamu nezůstal jako offline.

## Řešení problémů

| Příznak | Co zkontrolovat |
| --- | --- |
| *Nenalezena žádná platná licence. Nejprve aktivujte licenci.* | Aktivujte licenci na stránce **Aplikace**. Viz [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/). |
| Fleet Manager hlásí, že licenci nevlastní člen organizace | Licence byla koupena e-mailem, který není členem organizace. Přidejte ten e-mail v aplikaci Fleet Manager (viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/)), nebo pozvěte ten účet do organizace. |
| Kód vypršel | Vyberte znovu **Připojit k Fleet Manager**. |
| Spárováno, ale stav zůstává **Odpojeno** | Dron se nedostane k Fleet Manager na TCP 8883. Některé sítě ho blokují. Zkontrolujte internetové připojení dronu a firewall. |

Další pomoc: [Neplatný párovací kód](https://docs.uavmatrix.com/cs/troubleshooting/pairing-code-invalid/) a [Dron offline v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/
