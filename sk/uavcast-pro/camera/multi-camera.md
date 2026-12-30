# Dve kamery: prepínanie cez RC a dvojitý stream

> Pripojte k UAVcast-Pro dve kamery a prepínajte medzi nimi z vysielačky RC alebo streamujte obe naraz do QGroundControl alebo Mission Planner na samostatných portoch UDP.

UAVcast-Pro zvláda dve kamery, napríklad prednú FPV kameru a kameru smerujúcu nadol alebo gimbalovú kameru. Používať ich môžete dvoma spôsobmi:

- **Prepínanie**: jeden stream a vy určujete, ktorá kamera ho napája, z webového rozhrania alebo z kanála RC na vysielačke. Využíva prenosové pásmo a procesor jedného streamu.
- **Dvojitý stream**: obe kamery streamujú naraz, každá na vlastný port UDP, každá s vlastným rozlíšením, FPS a bitovou rýchlosťou. Využíva dvojnásobné prenosové pásmo a procesor.

Podporované kombinácie: CSI + USB, dve USB kamery alebo dve CSI kamery na doskách s dvoma konektormi pre kamery (Raspberry Pi 5, nosné dosky Compute Module).

## Pridanie druhej kamery

1. Otvorte **Kamera → Nastavenia kamery**. Skontrolujte, či má **CAM 1** kameru.
2. Vyberte **Pridať kameru** vedľa CAM 1 a zvoľte druhú kameru. Zobrazí sa v políčku **CAM 2**.
3. Kliknutím na políčko nastavte túto kameru ako aktívnu (*Kliknutím prepnete na kameru 2*).

V režime prepínania obe kamery používajú rozlíšenie a snímkovú frekvenciu kamery 1 (*Použije sa rozlíšenie a FPS z kamery 1*). Ak kamera 2 túto veľkosť nepodporuje, použije svoje natívne rozlíšenie a zmení sa jej veľkosť (škáluje sa), pokiaľ pri kamere, ktorá to podporuje, nezapnete **Zhodné rozlíšenie s kamerou 1**.

## Prepínanie kamier z vysielačky RC

**Prepínanie kamier cez kanál RC** sa zobrazí, keď sú nastavené dve kamery a dvojitý stream je vypnutý.

1. Na vysielačke priraďte dvojpolohový prepínač voľnému kanálu, napríklad kanálu 7. V Mission Planner alebo na **Letová mapa → Rádio** skontrolujte, či sa kanál pohybuje približne medzi 1000 a 2000 µs.
2. V časti **Prepínanie kamier cez kanál RC** zapnite **Zapnúť prepínanie kamier cez kanál RC**.
3. Vyberte **Kanál RC**.
4. Prepnite prepínač a sledujte **Aktuálne PWM**. Pod 1500 sa zvolí kamera 1, nad 1500 kamera 2.

![Ovládací panel kamier s obsadeným CAM 1 a prázdnym políčkom Pridať kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Políčka kamier: CAM 1 je obsadené a Pridať kameru je pre druhú kameru. Prepínanie kamier cez kanál RC sa zobrazí, keď sú obe políčka obsadené a dvojitý stream je vypnutý.*

Keď je prepínanie cez RC zapnuté, kliknutie na políčko kamery nič neurobí: riadi vysielačka. Ak chcete kamery vyberať ručne, prepínanie cez RC vypnite.

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť prepínanie kamier cez kanál RC** | Vypnuté | Zapnuté, vypnuté |  |
| **Kanál RC** | Kanál 7 | Kanál 1–18 | Číta sa zo vstupu RC riadiacej jednotky letu. |
| Bod prepnutia | 1500 µs | pevný | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Streamovanie oboch kamier naraz (dvojitý stream)

1. Keď máte nastavené dve kamery, zapnite na stránke Kamera **Dvojitý stream**. Odznak zobrazí **Obe živé**.
2. V časti **Nastavenia pre jednotlivé kamery** nastavte rozlíšenie, FPS a bitovú rýchlosť pre každú kameru.
3. Na [pozemných riadiacich staniciach](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/) má teraz každý cieľ **Port videa (kamera 2)**. Nechajte ho prázdny, ak chcete použiť **Port videa** + 1 (`5601`), alebo zadajte iný port. Ak je na jednom počítači viac cieľov, rozostupy portov videa nastavte po 3 (`5600`, `5603` …), aby kamera 2 a zvuk nezasiahli port iného cieľa.
4. Na pozemnej stanici nastavte druhý prijímač videa pre tento port.

Kamera 1 ide na **Port videa** každej pozemnej stanice (predvolene `5600`), kamera 2 na **Port videa (kamera 2)** (predvolene `5601`).

QGroundControl zobrazuje naraz jeden video stream. Ak chcete sledovať kameru 2, spustite druhý prijímač, napríklad druhú inštanciu QGroundControl na porte 5601, Mission Planner so zdrojom GStreamer na porte 5601 alebo priamo GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Sledujte procesor a spojenie**
>
> Dva streamy zdvojnásobia záťaž kodéra aj prenosové pásmo. Sledujte **Zaťaženie systému** (*CPU je blízko limitu. Znížte rozlíšenie alebo bitovú rýchlosť jedného streamu, alebo vypnite druhý stream.*) a celková bitová rýchlosť nech zostáva ďaleko pod kapacitou vášho mobilného uplinku. Bežné rozdelenie je 1280x720 pri 1500 kbps pre hlavnú kameru a 854x480 pri 600 kbps pre druhú.

Letová mapa zobrazuje jedno okno videa pre každý aktívny stream. Nahrávky môžu obsahovať obe kamery: pozrite si **Nahrávať kameru 2** v časti [Nahrávky](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/).

## Riešenie problémov

- **Druhá kamera chýba v zozname**: dve CSI kamery potrebujú dosku s dvoma portmi pre kamery. Na Raspberry Pi reštartujte po inštalácii UAVcast-Pro: inštalátor zväčší pamäťový pool kamery (CMA), aby mohli bežať dve kamery naraz.
- **Obraz kamery 2 je roztiahnutý**: v režime prepínania sa kamera 2 prispôsobuje rozlíšeniu kamery 1. Použite kamery s rovnakým pomerom strán alebo zapnite **Zhodné rozlíšenie s kamerou 1**.
- **Prepínač nič nerobí**: skontrolujte **Aktuálne PWM**. *Žiadny signál* znamená, že riadiaca jednotka letu na tomto kanáli nehlási vstup RC.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/
