# Rychlý start

> Připojte řídicí jednotku s MAVLinkem k UAVcast-Pro a získejte telemetrii a živé video v Mission Planneru nebo QGroundControl, nejdřív v místní síti, pak přes 4G/LTE.

Tento návod vezme dron s nainstalovaným UAVcast-Pro k živé telemetrii a videu v Mission Planneru nebo QGroundControl. Nejdřív to uděláte v místní síti, kde se může pokazit méně věcí, a pak přejdete na 4G/LTE. Místní část trvá asi 10 minut.

## Před začátkem

- UAVcast-Pro nainstalované a zařízení restartované. Viz [Instalace](https://docs.uavmatrix.com/cs/get-started/installation/).
- Váš licenční klíč. Viz [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/).
- Řídicí jednotka připojená k palubnímu počítači přes USB nebo port TELEM a napájená.
- Připojená kamera (volitelné).
- Notebook s Mission Planner nebo QGroundControl ve **stejné síti** jako dron. Zapište si IP adresu notebooku (`ipconfig` ve Windows, `ip a` v Linuxu, **Nastavení systému → Síť** v macOS).

## 1. Aktivujte licenci

> Pro aktivaci dronu potřebujete licenci UAVcast-Pro. Koupíte ji v obchodě UAVmatrix.
>
> [Koupit UAVcast-Pro](https://uavmatrix.com/cs/checkout) · [Zobrazit tarify a ceny](https://uavmatrix.com/cs/products)

1. V prohlížeči otevřete `http://<drone-ip>`. Dostanete se na **Aplikace**.
2. Vložte klíč do pole **Zadejte licenční klíč** a vyberte **Ověřit**.

Boční panel se odemkne. Teď přejděte na **Uživatelé**, vyberte **Přidat uživatele** a vytvořte účet správce, aby webové rozhraní nebylo otevřené každému v síti.

## 2. Připojte řídicí jednotku

1. Přejděte na **Řídicí jednotka → Připojení**.
2. V poli **Typ spojení** vyberte **USB** nebo **UART / Serial** podle zapojení.
3. Nechte **Port** i **Přenosová rychlost** na **Automaticky**.
4. Pokud stavový panel ukazuje **Spojení zastaveno**, vyberte **Připojit**.
5. Počkejte, až se stav změní na **Připojeno**. **Informace MAVLink** se vyplní typem vozidla, letovým režimem, GPS a baterií a horní lišta ukáže **FC připojen**.

![Stránka Řídicí jednotka → Připojení s připojením přes USB, kontrolou spojení se čtyřmi úspěšnými kroky a inspektorem MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Řídicí jednotka → Připojení s funkčním spojením přes USB.*

Zaseklo na **Čeká se na zařízení**, **Zjišťuje se přenosová rychlost** nebo **Žádný heartbeat**? Vyberte **Automaticky zjistit** a přečtěte si panel **Kontrola spojení**. Ukáže první chybu. Více v [Řídicí jednotka](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/).

## 3. Pošlete telemetrii a video do notebooku

1. Přejděte na **Pozemní stanice**. Je tam už jedna prázdná karta cíle.
2. Zadejte **Název**, například `Laptop`.
3. Do pole **Cílová IP adresa nebo hostitel** zadejte IPv4 adresu notebooku, například `192.168.1.20`, a stiskněte Enter. Zelená fajfka znamená, že je uloženo.
4. Nechte **Port telemetrie** na `14550` a **Port videa** na `5600`.
5. Zapněte přepínač **Zapnout telemetrii**.
6. Zapněte přepínač **Zapnout video**, pokud máte kameru.

Pole se ukládají hned, jak z nich přejdete jinam. Tlačítko pro uložení tu není.

## 4. Spusťte kameru

Pokud kameru nemáte, tento krok přeskočte.

1. Přejděte na **Kamera → Nastavení kamery**.
2. Nastavte **Zapnout kameru?** na **Ano**.
3. Klikněte na slot **KAM 1** a vyberte kameru, například *Raspberry Pi Camera - imx708 (CSI)* nebo svou USB webkameru.
4. V části **Nastavení kamery** vyberte **Rozlišení**. Začněte s `1280x720`, nebo s nejbližší velikostí, kterou kamera nabízí.
5. Nechte **Vyberte FPS** na **Auto** a **Datový tok** na `0` (auto).
6. V části **Nastavení streamu** zaškrtněte **Zapnout živý náhled?** a vyberte **Start**. **Živý náhled** zobrazí obraz.

## 5. Otevřete pozemní stanici

**QGroundControl**

QGroundControl ve výchozím nastavení naslouchá na UDP 14550, takže se dron objeví sám během několika sekund.

Pro video klikněte na ikonu **Q** → **Application Settings** → **Video** (ve starších verzích sekce **Video** v **General**). Nastavte **Source** na **UDP h.264 Video Stream** a nechte výchozí UDP port `5600`. Video se zobrazí v zobrazení Fly.

**Mission Planner**

V pravém horním rohu zvolte **UDP**, vyberte **Connect** a potvrďte port `14550`.

![Zobrazení Flight Data v Mission Planneru připojené přes UDP: v pravém horním rohu je box spojení s UDP, spojením UDP14550-1-QUADRO a tlačítkem DISCONNECT, HUD ukazuje DISARMED, Unhealthy AHRS a GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner připojený přes UDP 14550: box spojení (vpravo nahoře) ukazuje spojení a tlačítko DISCONNECT. Testovací sestava bez GPS, proto na HUD Unhealthy AHRS a GPS: No Fix.*

Pro video klikněte pravým tlačítkem na HUD → **Video** → **Set GStreamer Source** a vložte:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Úplné návody se snímky a opravami: [Mission Planner](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/android/) a GStreamer pro [Windows](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-linux/) nebo [macOS](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/gstreamer-macos/).

> **Firewall ve Windows**
>
> Windows blokuje příchozí UDP, pokud aplikace nepožádala o výjimku. Pokud telemetrie nebo video nedorazí, povolte Mission Planner nebo QGroundControl ve firewallu pro **privátní a veřejné** sítě, nebo otevřete UDP 14550 a 5600.

Máte telemetrii a video v místní síti. Na řádku **Pozemní stanice** na přehledu se zobrazí *Odesílá · … paketů/s*.

## 6. Létejte přes 4G/LTE

Přes mobilní síť dron nemá adresu, kterou by notebook dosáhl, proto se obě strany připojí do stejné VPN. VPN Fleet Manager je součástí vaší licence.

1. Připojte modem. Na stránce **Modem** nastavte **Typ modemu** na **HiLink** nebo **Klasický (PPP)**. Pole **Přístupový bod (APN, nepovinné)** nechte prázdné: UAVcast-Pro APN najde sám. Viz [Mobilní modem](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/cellular-modem/).
2. Přihlaste se do [Fleet Manager](https://fleet-manager.uavmatrix.com/), otevřete **Síť** a pokud ještě není zapnutá, vyberte **Zapnout síť VPN**.
3. Spárujte dron: v UAVcast-Pro přejděte na **Správa → Správa flotily → Připojit k Fleet Manager**, pak zadejte kód ve Fleet Manager v **Flotila → Spárovat zařízení**. Nechte zaškrtnuté **Zapnout VPN pro tento dron**.
4. Připojte notebook do VPN: nainstalujte Tailscale a spusťte **Příkaz pro připojení GCS** ze stránky **Síť** ve Fleet Manager. Potom označte notebook jako **Pozemní stanice (GCS)**.
5. V **Síť → Přiřazení streamů** přidejte přiřazení z dronu do notebooku. Fleet Manager pošle cíl do dronu a ve sloupci **Porty** uvidíte, na kterých portech naslouchat.
6. Na stránce **Sítě** vyberte **Priorita modemu (venkovní režim)**, aby provoz šel přes modem, když Wi-Fi vypadne.

Celý postup: [Lety mimo dohled přes 4G](https://docs.uavmatrix.com/cs/guides/bvlos-4g/). Už provozujete vlastní síť Tailscale nebo ZeroTier? Připojte do ní místo toho dron i notebook a jako cíl použijte VPN IP adresu notebooku. Viz [VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/).

> **Před letem přes LTE nastavte failsafe GCS**
>
> Mobilní spojení vypadávají. Ujistěte se, že řídicí jednotka má nastavený failsafe GCS (`FS_GCS_ENABLE` u ArduPilotu, `NAV_DLL_ACT` u PX4). Horní lišta ukazuje **Failsafe GCS zapnut** nebo **Failsafe GCS vypnut**.

## Další kroky

- [Dvě kamery, přepínání RC a dvojitý stream](https://docs.uavmatrix.com/cs/uavcast-pro/camera/multi-camera/)
- [Nahrávejte každý let na dronu](https://docs.uavmatrix.com/cs/uavcast-pro/camera/recordings/)
- [Korekce RTK přes 4G pomocí NTRIP](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/)
- [Spárujte dron s Fleet Manager](https://docs.uavmatrix.com/cs/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/cs/get-started/quick-start/
