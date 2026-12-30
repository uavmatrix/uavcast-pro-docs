# Fleet Manager

> UAVmatrix Fleet Manager sleduje každý dron s UAVcast-Pro na jedné živé mapě. Nabízí vzdálené ovládání, mise, připojení k pozemním stanicím a role v týmu.

UAVmatrix Fleet Manager je webová aplikace na [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) pro řízení mnoha dronů z jednoho místa. Každý dron s UAVcast-Pro lze spárovat s vaší organizací. Potom ho uvidíte na živé mapě, otevřete jeho terminál, posíláte mu příkazy, nahráváte mise a směrujete jeho video a telemetrii na pozemní stanice, které piloti používají.

![Nástěnka aplikace Fleet Manager s kartami statistik, seznamem stavu dronů a nedávnou aktivitou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nástěnka: karty statistik, seznam stavu dronů a nedávná aktivita několika členů týmu.*

## Co s ním můžete dělat

[Přidání prvního dronuSpárujte dron s UAVcast-Pro osmimístným kódem asi za dvě minuty.](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/)[Sledování flotily naživoVšechny drony na jedné mapě, se stavovými kroužky, stopou za posledních 5 minut a režimem sledování.](https://docs.uavmatrix.com/cs/fleet-manager/map/)[Vzdálené řízení dronůLetové režimy, armování a odarmování, mise a předletová kalibrace z prohlížeče.](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/)[Připojení pozemní staniceLétejte z MavCraftu přes přímé spojení dronu, nebo z QGroundControl či Mission Planner přes vlastní VPN.](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/)[Pozvání týmuRole Vlastník, Správce a Pozorovatel pro každou organizaci.](https://docs.uavmatrix.com/cs/fleet-manager/team/)[Plánování misíKreslete body trasy, ukládejte mise pro organizaci a nahrajte je do libovolného dronu.](https://docs.uavmatrix.com/cs/fleet-manager/missions/)

## Jak to spolu souvisí

Fleet Manager nikdy nekomunikuje s řídicí jednotkou přímo. To dělá UAVcast-Pro na palubním počítači dronu, který udržuje jedno šifrované spojení s Fleet Manager:

1. **Párování.** UAVcast-Pro si od Fleet Manager vyžádá párovací kód. Vy ho zadáte do Fleet Manager. Fleet Manager potom dronu předá jeho vlastní klientský certifikát.
2. **Řídicí kanál.** Dron se připojuje k MQTT brokeru aplikace Fleet Manager přes TLS na portu **8883**, ověřený tímto certifikátem. Telemetrie, heartbeaty, příkazy, relace terminálu a vzdálený přístup k webovému rozhraní UAVcast-Pro jdou všechny tímto spojením. Funguje přes NAT i mobilní sítě, protože dron se vždy připojuje směrem ven.
3. **Pozemní řídicí software (volitelné).** Pokud chcete dron létat i ze software na vlastním počítači, MavCraft se připojí přes přímé spojení dronu a QGroundControl nebo Mission Planner přes vlastní VPN dronu. Fleet Manager k zobrazení a ovládání dronu nic z toho nepotřebuje. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

## Pojmy

| Pojem | Co znamená ve Fleet Manager |
| --- | --- |
| **Organizace** | Vaše firma nebo tým. Drony, mise a členové patří do jedné organizace. Každý uživatel může vlastnit jednu organizaci a být členem libovolného počtu dalších. |
| **UAV / dron** | Dron (nebo rover, loď či jiné vozidlo) s UAVcast-Pro, spárovaný vždy s jednou organizací. Fleet Manager ho pozná podle ID zařízení, které UAVcast-Pro odvozuje ze sériového čísla procesoru palubního počítače a ze spouštěcího disku, takže si zachová identitu i přes restarty a změny sítě. |
| **Párování** | Propojení dronu s organizací osmimístným kódem, který zobrazuje UAVcast-Pro. Kód platí 5 minut. |
| **Pozemní stanice (GCS)** | Notebook nebo počítač s MavCraft, QGroundControl, Mission Planner nebo podobným programem, který přijímá video a telemetrii dronu. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/). |
| **Connect ID** | Kód, který identifikuje přímé spojení dronu. Vložte ho do MavCraftu, abyste mohli dron létat bez VPN. |
| **Role** | **Vlastník**, **Správce** nebo **Pozorovatel**, nastavené pro každou organizaci. Pozorovatelé mohou sledovat; správci a vlastník mohou párovat, ovládat a nastavovat. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/). |
| **Licence a místa** | Každý spárovaný dron potřebuje aktivní licenci UAVcast-Pro, kterou vlastní člen organizace. Členové týmu neobsazují místa. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/). |
| **Stav a upozornění** | Upozornění na online, offline, bez MAVLink a GPS na mapě a v seznamu flotily, plus systémová hlášení. Viz [Stavové indikátory a upozornění](https://docs.uavmatrix.com/cs/fleet-manager/alerts-and-status/). |

## Co potřebujete

Fleet Manager je součástí vaší licence UAVcast-Pro: žádné samostatné předplatné, žádná další místa.

> Aplikace Fleet Manager je součástí licence UAVcast-Pro. Každý spárovaný dron potřebuje jednu licenci.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

- Účet UAVmatrix (stejný, s nímž nakupujete licence na [uavmatrix.com](https://uavmatrix.com/)).
- Alespoň jeden palubní počítač s nainstalovaným UAVcast-Pro a aktivovanou licencí. Viz [Instalace](https://docs.uavmatrix.com/cs/get-started/installation/) a [Aktivace licence](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- Připojení k internetu na dronu s povoleným odchozím HTTPS (443) a TCP **8883**.

## Začněte zde

1. [Nastavení organizace](https://docs.uavmatrix.com/cs/fleet-manager/set-up-organization/)
2. [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/)
3. [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/)
4. [Pozvání týmu](https://docs.uavmatrix.com/cs/fleet-manager/team/)

Source: https://docs.uavmatrix.com/cs/fleet-manager/
