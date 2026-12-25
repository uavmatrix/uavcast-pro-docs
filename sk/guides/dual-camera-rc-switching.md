# Dve kamery: prepínanie cez RC alebo dvojitý stream

> Pripojte dve kamery k UAVcast-Pro a prepínajte medzi nimi z RC vysielačky, alebo streamujte obe naraz s dvojitým streamom. Nastavenie, porty a zaťaženie CPU.

UAVcast-Pro zvláda dve kamery, napríklad kameru vpredu a kameru smerom nadol alebo zoom kameru. Vyberiete si z dvoch režimov:

|  | **Prepínanie** (predvolené) | **Dvojitý stream** |
| --- | --- | --- |
| Čo dostane pozemná stanica | Jeden video stream, ktorý zobrazuje kameru 1 alebo kameru 2 | Dva video streamy naraz |
| Ako vyberiete | Odznaky kamier vo webovom rozhraní alebo kanál RC | Obe sú vždy živé |
| Porty | **Port videa** | Kamera 1 na **Port videa**, kamera 2 na **Port videa (kamera 2)** (predvolene: Port videa + 1) |
| CPU a šírka pásma | Jedno kódovanie | Dve kódovania, asi dvojnásobný uplink |

## 1. Pridajte druhú kameru

1. Pripojte obe kamery. Fungujú dve kamery CSI na Pi 5, kamera CSI a USB kamera, alebo dve USB kamery.
2. Otvorte **Kamera → Nastavenia kamery**. Pozície kamier zobrazujú **CAM 1** a **CAM 2**.
3. Na druhej pozícii kliknite na **Pridať kameru** a vyberte kameru.
4. V prepínacom režime sa použije **Použije sa rozlíšenie a FPS z kamery 1**. Ak kamera 2 podporuje rozlíšenie kamery 1, zapnite **Zhodné rozlíšenie s kamerou 1**; inak kamera 2 použije vlastné rozlíšenie a upraví sa na rovnaký rozmer.

Ak kamera chýba v zozname, pozrite si [Kamera sa nenašla](https://docs.uavmatrix.com/sk/troubleshooting/camera-not-detected/).

## 2a. Prepínanie kamier z vysielačky

1. V časti **Prepínanie kamier cez kanál RC** zapnite **Zapnúť prepínanie kamier cez kanál RC**.
2. V **Kanál RC** vyberte voľný kanál. Predvolený je kanál 7.
3. Na vysielačke namapujte dvojpolohový prepínač na tento kanál.
4. Prepnite prepínač a sledujte **Aktuálne PWM**: pod 1500 µs sa vyberie kamera 1, nad 1500 µs kamera 2.

![Ovládací panel kamery s nastavením Zapnúť kameru na Áno, vyplnenou pozíciou CAM 1 a prázdnym poľom Pridať kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Ovládací panel kamery s jednou kamerou. Panel Prepínanie kamier cez kanál RC sa zobrazí pod ním, až keď pridáte CAM 2 a dvojitý stream je vypnutý.*

Kým je prepínanie cez RC zapnuté, odznaky kamier vo webovom rozhraní kamery neprepínajú. Ak chcete kamery znova prepínať ručne, vypnite prepínanie cez RC.

## 2b. Streamovanie oboch kamier naraz

1. Zapnite **Dvojitý stream**. Odznak sa zmení na **Obe živé**.
2. Každá kamera má teraz vlastné rozlíšenie, FPS a bitovú rýchlosť v časti **Nastavenia pre jednotlivé kamery**.
3. Otvorte **Pozemné stanice**. Každý cieľ teraz zobrazuje **Port videa (kamera 2)**. Nechajte ho prázdny, aby sa použil **Port videa** + 1 (5601), alebo zadajte vlastný port.
4. Na pozemnej stanici prijmite druhý stream na tomto porte, napríklad druhým zdrojom videa v QGroundControl alebo oknom GStreamer. Pozrite si [Pozemné stanice a video](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/#set-up-the-receiving-side) pre QGroundControl, Mission Planner a GStreamer v každom operačnom systéme.

> **Sledujte CPU**
>
> UAVcast-Pro kóduje video softvérovo. Pri dvoch streamoch sledujte **Zaťaženie systému**. Ak sa zobrazí **CPU je blízko svojho limitu**, znížte rozlíšenie alebo bitovú rýchlosť jedného streamu, alebo druhý stream vypnite. Pre dvojitý stream odporúčame Raspberry Pi 4 alebo 5.

**Letová mapa** zobrazuje jedno okno videa pre každý aktívny stream. Môžete ich skryť ako karty v spodnej časti mapy.

## Plánovanie portov

So zapnutým dvojitým streamom používa každý cieľ dva video porty a zvuk (ak je zapnuté **Posielať zvuk pozemným staniciam**) používa port videa + 2. Ak pridáte ďalšie ciele na tom istom počítači, rozostavte ich video porty aspoň o tri, napríklad 5600 a 5610.

## Nahrávanie oboch kamier

V časti **Kamera → Nahrávky → Nastavenia** funguje **Nahrávať kameru 2** iba vtedy, keď je zapnutý dvojitý stream. Pozrite si [Nahrávanie letov a ich rozbor](https://docs.uavmatrix.com/sk/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/sk/guides/dual-camera-rc-switching/
