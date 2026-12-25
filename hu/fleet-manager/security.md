# Biztonság és adatvédelem

> Hogyan védi a Fleet Manager a drónokat drónonkénti TLS-tanúsítványokkal, hogyan különíti el a szervezeteket privát WireGuard-VPN-eken, hogyan érvényesíti a szerepköröket, és hogyan tárolja az adatokat.

Ez az oldal azoknak szól, akiknek jóvá kell hagyniuk a Fleet Managert: biztonsági felelősöknek, informatikai és üzemeltetési vezetőknek.

## Drónkapcsolat

- **Drónonkénti kliens-tanúsítványok.** Párosításkor a Fleet Manager minden drónnak saját TLS-kliens-tanúsítványt ad. A drón ezzel csatlakozik a Fleet Manager MQTT-brókeréhez a **8883**-as porton, amely a bróker egyetlen nyilvános végpontja. Nincs közös jelszó.
- **Minden drón csak a saját témáit használhatja.** A tanúsítvány azonosítója a drón eszközazonosítója, a bróker pedig csak a saját témáira engedi a drónt publikálni és feliratkozni. Egy feltört drón nem tud más drónt olvasni vagy vezérelni.
- **Csak kimenő kapcsolat.** A drónok kifelé csatlakoznak a Fleet Managerhez. Nem kell bejövő portokat nyitnia a dróndon vagy annak hálózatán.
- **Rövid párosítási időablak.** A párosítási kódok 8 véletlen számjegyből állnak, 5 percig érvényesek, és csak egyszer használhatók fel. A kódellenőrzések számát korlátozza a rendszer (felhasználónként, percenként 10 ellenőrzés és 5 párosítási kísérlet). A drón tanúsítványát és VPN-kulcsát csak addig adják ki, amíg a drón először nem csatlakozik, és legkésőbb 15 perccel a kód lejárta után.
- **Tanúsítványfrissítések.** Ha a Fleet Manager szigorítja a tanúsítványrendszert, a régebbi drónokat **Újrapárosítás szükséges** jelzéssel látja el, ahelyett hogy csendben megbízna bennük.

## Szervezetenként privát VPN

- Minden szervezet saját hálózatot kap a Fleet Manager VPN-szerverén (`vpn-connect.uavmatrix.com`), amely saját üzemeltetésű, Tailscale-kompatibilis vezérlőszerver. Az eszközök közötti forgalom WireGuarddal, végpontok között titkosított. Egy szervezet eszközei nem látják más szervezetek eszközeit: a VPN-szerver minden szervezetre külön hozzáférési szabályt érvényesít. Ha a Fleet Manager nem tudja megerősíteni az elkülönítést, a hitelesítési kulcsot elrejti (*A VPN elkülönítése nem ellenőrizhető, ezért a hitelesítési kulcs rejtve van.*), és nem ad ki kulcsot.
- A csatlakozáshoz olyan hitelesítési kulcs kell, amelyet csak tulajdonosok és adminisztrátorok hozhatnak létre. A kulcsok 90 nap után lejárnak. A drónok a párosítás során, vagy a **Küldés a drónra** lehetőséggel automatikusan megkapják a kulcsot, és csak tulajdonosi vagy admin jóváhagyással.
- A **Hálózat** oldalon eltávolított eszköz kikerül a VPN-szerverből.

## Hozzáférés-szabályozás

- A bejelentkezés az UAVmatrix-fiókján keresztül történik. A Fleet Manager nem tárol jelszavakat.
- Szervezetenként három szerepkör van (Tulajdonos, Admin, Megfigyelő), amelyet a szerver minden műveletnél érvényesít. Lásd: [Szerepkörök és jogosultságok](https://docs.uavmatrix.com/hu/fleet-manager/team/roles-and-permissions/).
- Az SSH-terminál és az UAVcast-Pro távoli elérése csak tulajdonosok és adminisztrátorok számára érhető el.
- A meghívó linkek titkosítottak, egyszer használhatók, és 7 nap után lejárnak.
- Az UAVmatrix felfüggesztheti azokat a fiókokat vagy szervezeteket, amelyek megsértik a feltételeket. A felfüggesztett felhasználók a **A fiók felfüggesztve** vagy a **A szervezet felfüggesztve** üzenetet látják, az okkal és egy ügyfélszolgálati elérhetőséggel.

## A Fleet Manager által tárolt adatok

| Adat | Megőrzés |
| --- | --- |
| Telemetria (pozíció, magasság, sebesség, irány, akkumulátor, mód, élesítési állapot, GPS, szolgáltatásállapot), másodpercenként | A szervezet megőrzési beállítása szerint: 7 naptól 1 évig (alapértelmezés: 1 év). 7 nap után tömörítve. A drón eltávolításakor törlődik. |
| Mentett repülésnevek és időtartományok | Törlésig, vagy a drón eltávolításáig |
| A drónoknak küldött parancsok, azzal együtt, hogy ki küldte őket | A drón eltávolításáig |
| Tevékenységnapló (ki párosított, távolított el, hívott meg, módosított szerepkört) | Akkor is megmarad, ha drónokat vagy tagokat távolítanak el |
| Missziók | Törlésig, vagy a szervezet törléséig |
| Támogatási jegyek és a hozzájuk csatolt képernyőképek | A támogatás számára megőrzik |

A Fleet Manager nem tárol videót. A földi állomásokra menő videó és MAVLink a VPN-en keresztül, az Ön eszközei között utazik, a Fleet Manager pedig nem rögzíti őket.

A terminál és az UAVcast-Pro távoli proxyja a Fleet Manager titkosított kapcsolatán keresztül jut el a drónhoz. Tartalmukat nem tárolják.

A VPN-forgalom közvetlenül az eszközei között megy, ha a hálózatok ezt engedik. Ha nem (például szigorú NAT mögött vagy mobilszolgáltatónál), a Tailscale nyilvános relay-szervereire (DERP) esik vissza. A forgalom így is végpontok között, WireGuarddal titkosított marad. Az UAVmatrix nem üzemeltet relay-t.

## Harmadik felek

- **Térképek:** a térképcsempéket az Esri adja; a légtérréteget az OpenAIP szolgáltatja a Fleet Manageren keresztül.
- **FleetBot:** a csevegőüzenetek az Anthropichoz kerülnek, hogy választ generáljanak. A szervezet más adatait nem küldjük el. Lásd: [Támogatás és FleetBot](https://docs.uavmatrix.com/hu/fleet-manager/support/#ask-fleetbot).
- **Termékelemzés és hibajelentések:** a Fleet Manager a PostHogot használja a használati elemzéshez, például annak követésére, mely oldalakat nyitják meg és mely gombokat használják, valamint az alkalmazáshibák jelentéséhez.

Source: https://docs.uavmatrix.com/hu/fleet-manager/security/
