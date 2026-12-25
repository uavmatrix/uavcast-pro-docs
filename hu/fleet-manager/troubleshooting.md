# Fleet Manager hibaelhárítás

> Gyakori Fleet Manager-problémák javítása: párosítási hibák, PÁROSÍTÁS állapotban ragadt vagy offline drónok, újrapárosítás szükséges, hiányzó adatfolyamok és sikertelen parancsok.

Induljon attól, amit lát. Minden sor a megoldáshoz vezet, akár lent, akár a közös [hibaelhárítási](https://docs.uavmatrix.com/hu/troubleshooting/) oldalakon.

| Amit lát | Valószínű ok | Ide menjen |
| --- | --- | --- |
| **Érvénytelen párosítási kód**, **Ez a párosítási kód lejárt**, **Ezt a párosítási kódot már felhasználták** | Elírás, 5 percnél régebbi kód, vagy a kódot már felhasználták | [Érvénytelen vagy lejárt párosítási kód](https://docs.uavmatrix.com/hu/troubleshooting/pairing-code-invalid/) |
| **A licenc a szervezet egyik tagjának sem a tulajdona** | A licencet olyan e-mail-címmel vásárolták, amely nem tag | [Más e-mail-címmel vásárolt licencek](https://docs.uavmatrix.com/hu/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Ez az UAV már párosítva van egy szervezettel** | A drón még másik szervezethez tartozik | [Drón áthelyezése](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| Az UAVcast-Pro a **Nem található érvényes licenc** vagy az **Érvénytelen vagy inaktív licenc** üzenetet mutatja | A licenc nincs aktiválva a drónon, lejárt, vagy vissza lett térítve | [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/) |
| Nincs **Eszköz párosítása** gomb | Ön megfigyelő | [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/) |
| A drón **PÁROSÍTÁS** állapotban ragadt | A drón még nem csatlakozott a brókerhez | [PÁROSÍTÁS állapotban ragadt](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#stuck-on-pairing) |
| A drón **OFFLINE** | Nincs internet, a 8883-as port blokkolva van, vagy nem fut az UAVcast-Pro | [Drón offline állapot a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/) |
| **Újrapárosítás szükséges** | Régi kapcsolati tanúsítvány | [A drón újrapárosítása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NINCS MAVLINK** a térképen | Az UAVcast-Pro nem kap adatot a repülésvezérlőtől | [Nincs MAVLink heartbeat](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/) |
| A hozzárendelés sikertelen: **Nem sikerült elküldeni a konfigurációt a drónnak – lehet, hogy offline** | A drón offline, vagy 15 másodpercen belül nem erősítette meg | [A hozzárendelés nem mentődik](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#binding-wont-save) |
| Van hozzárendelés, de nincs telemetria vagy videó a földi állomáson | Tűzfal, rossz port, vagy ki van kapcsolva az adatfolyam | [Nincs adatfolyam a földi állomáson](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| A földi állomás csatlakozott a VPN-hez, de nem éri el a drónt | Eszköztípus, a drón nincs a VPN-en, vagy az UDP blokkolva van | [A VPN csatlakozott, de a drón nem érhető el](https://docs.uavmatrix.com/hu/troubleshooting/vpn-cant-reach-drone/) |
| A parancsok nem működnek, vagy **UAVcast-frissítés szükséges** | A drón offline, megfigyelő szerepkör, vagy régi UAVcast-Pro | [A parancsok nem működnek](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#commands-fail) |
| **A kérés időtúllépés miatt megszakadt. Lehet, hogy az UAVcast nem érhető el.** az UAVcast-Pro szoftver távoli megnyitásakor | Lassú kapcsolat a proxyn keresztül | [A proxy lassú vagy hiányos](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| A meghívó e-mail nem érkezett meg | Spamszűrő, vagy rossz e-mail-cím | [A meghívó nem érkezett meg](https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/#invitation-not-received) |

## PÁROSÍTÁS állapotban ragadt

A **PÁROSÍTÁS** azt jelenti, hogy a Fleet Manager elfogadta a kódot, és a drón első heartbeat-üzenetére vár MQTT-n keresztül.

1. Nézze meg az UAVcast-Pro **Flottakezelés** oldalát. Ha még mindig a **Várakozás a Manager párosítás-megerősítésére...** üzenet látszik, a drón nem kérte le a tanúsítványát. Ellenőrizze, hogy van-e internetkapcsolata.

2. Ellenőrizze a drónról a kimenő TCP 8883-as portot:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Ha ugyanarról a drónról egy **régebbi** kódot adott meg (például miután kétszer választotta a **Csatlakozás a Fleet Managerhez** gombot), az UAVcast-Pro már nem erre vár. Ha megjelenik, válassza a **Lecsatlakozás a Fleetről** lehetőséget, kérjen új kódot, és párosítsa újra ugyanabba a szervezetbe. A drón megtartja a rekordját.

A drónnak a kód lejárta után 15 perce van a tanúsítványa lekérésére. Ezután párosítsa újra.

## A hozzárendelés nem mentődik

A Fleet Manager csak azután menti el a hozzárendelést, hogy a drón megerősítette. Ellenőrizze, hogy a drón **ONLINE** állapotot mutat-e, majd próbálja újra. Ha a drón online, de a hozzárendelések továbbra is hibáznak, lehet, hogy a drón nincs a VPN-en. Ilyenkor nézze meg a **Hálózat → Csatlakoztatott eszközök** listában, hogy a **Típus** oszlopban **UAV** szerepel-e, vagy használja a **Küldés a drónra** lehetőséget.

## Nincs adatfolyam a földi állomáson

1. A **Hálózat → Adatfolyam-hozzárendelések** oldalon ellenőrizze, hogy a **Videó** és a **Telemetria** be van-e kapcsolva, és jegyezze fel a **Portok** értékeit.
2. Ellenőrizze, hogy a földi irányítószoftver pontosan ezeken a portokon figyel-e. Egy laptopon csak az első drón használja az 5600 / 14550 portokat, minden további drónnak saját portjai vannak.
3. Engedélyezze a bejövő UDP-forgalmat ezeken a portokon a laptop tűzfalában. Windowson engedélyezze a QGroundControlt vagy a Mission Plannert a **Private** és a **Public** hálózatokon.
4. Futtassa a `tailscale status` parancsot a laptopon, és ellenőrizze, hogy a drón szerepel-e a listában.

Részletek: [Nincs telemetria a földi irányítóállomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-telemetry-in-gcs/) és [Nincs videó a földi irányítóállomáson](https://docs.uavmatrix.com/hu/troubleshooting/no-video-in-gcs/).

## A parancsok nem működnek

- A drónnak **ONLINE** állapotban kell lennie.
- Parancsot csak tulajdonosok és adminok küldhetnek. A megfigyelők nem látják a parancsgombokat, és a szerver elutasítja a parancsaikat.
- Az élesítéshez, a lefegyverzéshez és a repülés előtti kalibráláshoz az UAVcast-Pro 6.3.0_rc13 vagy újabb verziója kell. [Frissítse az UAVcast-Pro szoftvert](https://docs.uavmatrix.com/hu/get-started/updating/).
- A repülésvezérlő visszautasíthat egy parancsot, például ha az élesítést a sikertelen előzetes ellenőrzések miatt nem engedi. Olvassa el az üzenetét a térképi felugró ablakban vagy a **Naplók** fülön.

## A proxy lassú vagy hiányos

A **Megnyitás proxyn át** minden oldalkérést a drón kapcsolatán visz át, kérésenként 30 másodperccel, és nem viszi át az élő (WebSocket) funkciókat. Gyenge mobilkapcsolatnál várja meg, amíg az oldal betöltődik, vagy csatlakozzon a VPN-hez, és használja a **Megnyitás VPN-en át** lehetőséget. Lásd: [Az UAVcast-Pro szoftver távoli megnyitása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remote-uavcast/).

## A meghívó nem érkezett meg

Kérje meg a személyt, hogy nézze meg a spam mappát. A **Csapat** oldalon nézze meg a **Függőben lévő meghívók** alatti e-mail-címet. Ha hibás, vonja vissza a **Visszavonás** gombbal, és hívja meg újra. A meghívók 7 nap után lejárnak.

## Még mindig elakadt

Nyisson jegyet a támogatási gombon keresztül, képernyőképpel, vagy írjon az [support@uavmatrix.com](mailto:support@uavmatrix.com) címre. Adja meg a drón nevét és eszközazonosítóját (az UAV-oldalán). Küldje el e-mailben az UAVcast-Pro naplócsomagot (ZIP) a [support@uavmatrix.com](mailto:support@uavmatrix.com) címre, a jegyszámával együtt, mivel a jegyhez csak kép csatolható. Lásd: [Támogatás](https://docs.uavmatrix.com/hu/fleet-manager/support/) és [Naplók gyűjtése](https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/hu/fleet-manager/troubleshooting/
