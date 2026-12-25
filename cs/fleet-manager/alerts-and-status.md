# Stavové indikátory a upozornění

> Co znamenají indikátory offline, bez MAVLink, GPS, failsafe a baterie v aplikaci Fleet Manager, a také systémová hlášení, stránka stavu a upozornění.

Fleet Manager zobrazuje problémy tam, kde se už díváte: na mapě, v seznamu flotily a na stránce každého dronu. Tato stránka popisuje každý indikátor a to, co s ním dělat.

## Indikátory dronu

| Indikátor | Kde | Význam | Co zkontrolovat jako první |
| --- | --- | --- | --- |
| **OFFLINE**, šedá značka s odznakem hodin | Flotila, mapa, stránka dronu | Od UAVcast-Pro 20 sekund nepřišla žádná data | Internetové spojení dronu a port 8883. Viz [Dron offline v aplikaci Fleet Manager](https://docs.uavmatrix.com/cs/troubleshooting/drone-offline-fleet-manager/). |
| **BEZ MAVLINK**, oranžový kroužek s **!** | Mapa | UAVcast-Pro je online, ale 10 sekund nemá data z řídicí jednotky | Napájení a kabel řídicí jednotky. Viz [Žádný heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/). |
| Červený čárkovaný kroužek, **BEZ GPS** | Mapa | Žádné satelity, nebo žádný fix | Výhled antény na oblohu, kabel GPS. |
| Žlutý čárkovaný kroužek, **SLABÉ GPS** | Mapa | Méně než 6 satelitů, nebo jen 2D fix | Před letem počkejte, až bude víc satelitů. |
| Baterie žlutě / červeně | Karty flotily | Pod 50 % / pod 20 % | Naplánujte přistání. |
| **ARMOVÁNO** | Stránka dronu, ovládací panel, vyskakovací okno na mapě | Motory jsou armované | S dronem zacházejte, jako by byl pod proudem. |
| **FAILSAFE** | Stránka dronu, ovládací panel | Řídicí jednotka je ve failsafe | Zprávy řídicí jednotky, zobrazené ve vyskakovacím okně na mapě a v části **Logy**. |
| **GCS FAILSAFE** / **GCS failsafe není zapnutý** | Stránka dronu, ovládací panel | Failsafe pozemní stanice byl spuštěn, nebo není nastavený | Před lety BVLOS nastavte `FS_GCS_ENABLE`. |
| **Nutné nové párování** | Flotila, stránka dronu | Dron používá starý certifikát připojení | [Znovu spárujte dron](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signál** slabý | Vyskakovací okno na mapě | Odezva dronu nad 600 ms, nebo tři zmeškané pingy | Mobilní pokrytí, nebo přetížené spojení. |

Indikátory se během otevřené stránky aktualizují živě. Fleet Manager kontroluje offline drony každých 5 sekund.

![Detail mapy se značkami pro offline, bez MAVLink a slabé GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Detail čtyř značek: zdravý dron, jeden OFFLINE s odznakem hodin, jeden BEZ MAVLINK s oranžovým kroužkem a jeden SLABÉ GPS se žlutým čárkovaným kroužkem.*

## Záznam aktivity

Změny, které váš tým provede (párování, odebírání dronů, přiřazení streamů, pozvánky, změny rolí, VPN), se zapisují do části **Nedávná aktivita** na [Nástěnce](https://docs.uavmatrix.com/cs/fleet-manager/dashboard/) spolu s tím, kdo je provedl.

## Systémová hlášení

Když UAVmatrix plánuje údržbu nebo má incident, nahoře na každé stránce se zobrazí proužek: modrý pro informaci, jantarový pro varování a červený pro kritický stav. Když ho zavřete, zmizí, dokud znovu neotevřete aplikaci Fleet Manager v nové relaci prohlížeče.

## Stránka stavu

**Systém → Stav** (stránka **Stav systému**) ukazuje, jestli aplikace Fleet Manager funguje normálně: buď **Všechny systémy jsou v provozu**, nebo **Máme určité potíže** s částí **Aktivní incidenty**. Část **Minulé incidenty** obsahuje poslední vyřešené incidenty a jejich **Rozlišení**. Když najednou přejde do offline hodně dronů, zkontrolujte to jako první.

![Stránka Stav systému s hlášením Všechny systémy jsou v provozu a seznamem minulých incidentů](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Stav systému s hlášením Všechny systémy jsou v provozu a dvěma minulými incidenty označenými jako Vyřešeno.*

## Upozornění e-mailem a přes webhook

Fleet Manager zatím neposílá upozornění e-mailem, SMS ani přes webhook na události dronů (například slabá baterie nebo dron, který přejde do offline). Mapu nebo seznam flotily nechte otevřené v řídicím středisku a při ztrátě baterie nebo spojení se spolehněte na vlastní failsafe řídicí jednotky.

Source: https://docs.uavmatrix.com/cs/fleet-manager/alerts-and-status/
