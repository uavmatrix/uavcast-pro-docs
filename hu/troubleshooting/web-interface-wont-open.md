# A webes felület telepítés után nem nyílik meg

> Nem nyitható meg az UAVcast-Pro a http://eszköz-ip címen telepítés után? Keresse meg a helyes címet, ellenőrizze az uavcast-web szolgáltatást, a szerverportot és a 80-as portot.

A telepítő befejeződött, de a `http://<device-ip>/` időtúllépéssel jár, a kapcsolatot elutasítja, vagy más program oldalát mutatja.

| Amit lát | Valószínű ok | Kezdje itt |
| --- | --- | --- |
| Időtúllépés, vagy az oldal sosem töltődik be | Rossz cím, vagy a számítógép más hálózaton van | [1. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/#check-1) |
| A kapcsolatot a rendszer elutasítja | A webes szolgáltatás nem fut | [2. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/#check-2) |
| Más webes oldal, például nginx vagy Apache | Valami más használja a 80-as portot | [3. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/#check-3) |
| Korábban működött, egy beállítás módosítása után leállt | A szerverport megváltozott | [4. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/#check-4) |
| Betölt, de minden oldal az Alkalmazás oldalra ugrik | Még nincs aktív licenc | [5. ellenőrzés](https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/#check-5) |

## 1. ellenőrzés: A megfelelő cím használata

A webes felület alapértelmezés szerint a **80-as porton** fut, így a cím egyszerűen `http://<device-ip>/`.

1. Keresse meg az eszköz IP-címét. A telepítő a végén kiírja. Az eszközön a `hostname -I` paranccsal is megnézheti.
2. Alapértelmezett gépnévvel rendelkező Raspberry Pi-n próbálja a `http://raspberrypi.local/` címet.
3. Használjon `http://`-t, ne `https://`-t. A webes felület nem szolgál ki HTTPS-t.
4. Győződjön meg róla, hogy a számítógép ugyanazon a hálózaton van, mint az eszköz, vagy ugyanazon a VPN-en. 4G-n a drón VPN-címét kell használni.

## 2. ellenőrzés: Fut a webes szolgáltatás?

Az eszközön futtassa:

```bash
sudo systemctl status uavcast-web
```

Ennek **active (running)** állapotot kell mutatnia. Ha nem, indítsa el, és nézze meg, miért állt le:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

A webes felületnek a háttérszolgáltatások is kellenek. Ezeket ugyanígy ellenőrizze: `uavcast-factory`, `mavlink-manager`, `uavcast-camera` és `redis-server`. A teljes lista itt található: [Szolgáltatások és fájlok](https://docs.uavmatrix.com/hu/reference/services-and-files/).

## 3. ellenőrzés: A 80-as port már foglalt

Ha az eszközön másik webszerver van telepítve, az foglalhatja a 80-as portot. Derítse ki, ki figyel rajta:

```bash
sudo ss -ltnp | grep ':80 '
```

Állítsa le és tiltsa le a másik szervert (például `sudo systemctl disable --now nginx`), majd indítsa újra az `uavcast-web` szolgáltatást.

## 4. ellenőrzés: A szerverport megváltozott

Az **Alkalmazás → Beállítások → Szerver port** beállítás a webes felületet egy másik portra helyezi át, és a cím `http://<device-ip>:<port>/` lesz. Ha nem emlékszik a portra, olvassa ki az eszközön:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## 5. ellenőrzés: Minden oldal az Alkalmazásra ugrik

Ez addig várható, amíg nincs aktív licenc az eszközön. Aktiválja a licencet az **Alkalmazás → Licenckezelő** részben. Ha ez nem sikerül, lásd: [A licenc nem aktiválódik](https://docs.uavmatrix.com/hu/troubleshooting/license-activation-failed/).

## 6. ellenőrzés: A telepítő nem fejeződött be

Ha az `uavcast-web` nem létezik (`Unit uavcast-web.service could not be found`), a telepítés korán megállt. Lásd: [A telepítés nem sikerül](https://docs.uavmatrix.com/hu/troubleshooting/installation-fails/).

## Még mindig nem sikerül?

Küldje el a `systemctl status uavcast-web` és a `journalctl -u uavcast-web --since yesterday` parancs kimenetét, valamint a `/opt/uavcast-pro/installer.log` fájlt a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre.

Kapcsolódó: [Az UAVcast-Pro telepítése](https://docs.uavmatrix.com/hu/get-started/installation/) · [Alkalmazásbeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/web-interface-wont-open/
