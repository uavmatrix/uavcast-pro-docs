# Dvě kamery: přepínání kanálem RC nebo dvojitý stream

> Připojte k UAVcast-Pro dvě kamery a přepínejte mezi nimi z RC vysílačky, nebo streamujte obě najednou v režimu dvojitého streamu. Nastavení, porty a CPU.

UAVcast-Pro zvládne dvě kamery, například přední kameru a kameru směřující dolů nebo zoom kameru. Můžete zvolit jeden ze dvou režimů:

|  | **Přepínání** (výchozí) | **Dvojitý stream** |
| --- | --- | --- |
| Co dostane pozemní stanice | Jeden video stream, který ukazuje kameru 1 nebo kameru 2 | Dva video streamy současně |
| Jak volíte | Odznaky kamer ve webovém rozhraní, nebo kanál RC | Obě kamery jsou vždy živě |
| Porty | **Port videa** | Kamera 1 na **Port videa**, kamera 2 na **Port videa (kamera 2)** (výchozí: Port videa + 1) |
| CPU a šířka pásma | Jedno kódování | Dvě kódování, zhruba dvojnásobný uplink |

## 1. Přidání druhé kamery

1. Připojte obě kamery. Fungují dvě kamery CSI na Pi 5, kamera CSI spolu s kamerou USB i dvě kamery USB.
2. Otevřete **Kamera → Nastavení kamery**. Pozice kamer ukazují **KAM 1** a **KAM 2**.
3. U druhé pozice klikněte na **Přidat kameru** a vyberte kameru.
4. V režimu přepínání se použije rozlišení a FPS z kamery 1 (zobrazí se hláška **Použije se rozlišení a FPS z kamery 1**). Pokud kamera 2 podporuje rozlišení kamery 1, zapněte **Použít rozlišení kamery 1**. Jinak kamera 2 použije vlastní rozlišení a přepočítá se na stejnou velikost.

Pokud kamera v seznamu chybí, viz [Kamera nebyla nalezena](https://docs.uavmatrix.com/cs/troubleshooting/camera-not-detected/).

## 2a. Přepínání kamer z vysílačky

1. V části **Přepínání kamer kanálem RC** zapněte **Povolit přepínání kamer kanálem RC**.
2. V **Kanál RC** vyberte volný kanál. Výchozí je kanál 7.
3. Přiřaďte dvoupolohový přepínač na vysílačce k tomuto kanálu.
4. Přepněte přepínač a sledujte **Aktuální PWM**. Pod 1500 µs se vybere kamera 1, nad 1500 µs kamera 2.

![Ovládací panel kamer se nastavením Zapnout kameru? na Ano, vyplněnou pozicí KAM 1 a prázdnou pozicí Přidat kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Ovládací panel kamer s jednou kamerou. Panel Přepínání kamer kanálem RC se zobrazí pod ním, až se přidá KAM 2 a dvojitý stream bude vypnutý.*

Dokud je přepínání kanálem RC zapnuté, odznaky kamer ve webovém rozhraní kamery nepřepínají. Chcete-li kamery znovu vybírat ručně, přepínání kanálem RC vypněte.

## 2b. Streamování obou kamer najednou

1. Zapněte **Dvojitý stream**. Odznak ukáže **Obě živě**.
2. Každá kamera má nyní vlastní rozlišení, FPS a datový tok v části **Nastavení pro jednotlivé kamery**.
3. Otevřete **Pozemní stanice**. Každý cíl má nyní pole **Port videa (kamera 2)**. Nechte ho prázdné a použije se **Port videa** + 1 (5601), nebo zadejte vlastní port.
4. Na pozemní stanici přijímejte druhý stream na tomto portu, například s druhým zdrojem videa v QGroundControl nebo s oknem GStreameru. Pro QGroundControl, Mission Planner a GStreamer na každém systému viz [Pozemní stanice a video](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/#set-up-the-receiving-side).

> **Hlídejte CPU**
>
> UAVcast-Pro kóduje video softwarově. Při dvou streamech sledujte **Zatížení systému**. Když se zobrazí, že CPU je blízko svého limitu, snižte rozlišení nebo datový tok jednoho streamu, nebo druhý stream vypněte. Pro dvojitý stream se doporučuje Raspberry Pi 4 nebo 5.

**Letová mapa** zobrazuje jedno video okno pro každý aktivní stream. Můžete je schovat jako záložky dole na mapě.

## Plánování portů

Při zapnutém dvojitém streamu používá každý cíl dva video porty. Zvuk (pokud je zapnuté **Posílat zvuk pozemním stanicím**) používá port videa + 2. Pokud přidáte další cíle na stejný počítač, vzdalte jejich video porty alespoň o tři, například 5600 a 5610.

## Nahrávání obou kamer

V části **Kamera → Nahrávky → Nastavení** funguje **Nahrávat kameru 2** jen při zapnutém dvojitém streamu. Viz [Nahrávání letů a jejich vyhodnocení](https://docs.uavmatrix.com/cs/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/cs/guides/dual-camera-rc-switching/
