# Zvuk

> Pridajte zvuk z USB mikrofónu alebo z vstavaného mikrofónu webkamery do živého náhľadu UAVcast-Pro a posielajte ho pozemným staniciam ako Opus alebo AAC cez RTP na porte videa + 2.

UAVcast-Pro dokáže pridať zvuk z USB mikrofónu alebo z vstavaného mikrofónu USB kamery. Zvuk sa kóduje ako Opus alebo AAC, čo zaťažuje procesor a prenosové pásmo len minimálne. Vždy sa prehráva v živom náhľade a môžete ho navyše posielať pozemným staniciam ako samostatný stream RTP. Nájdete ho v karte **Zvuk** na stránke **Kamera → Nastavenia kamery**.

## Zapnutie zvuku

1. Pripojte USB mikrofón alebo použite webkameru so vstavaným mikrofónom.
2. Na stránke **Kamera → Nastavenia kamery** zapnite **Zvuk**.
3. Nechajte **Zvukové zariadenie** na **Auto (mikrofón kamery, ak je k dispozícii)**, alebo vyberte zariadenie. Ak chcete otestovať cestu bez mikrofónu, použite **Testovací tón (mikrofón nie je potrebný)**.
4. Sledujte indikátor. **Zvuk beží** s pohybujúcim sa ukazovateľom úrovne znamená, že sa zvuk zachytáva.
5. V **Živom náhľade** zrušte stlmenie prehrávača. Prehliadače spúšťajú náhľad so stlmeným zvukom.

![Karta Zvuk na stránke Kamera s vypnutým prepínačom Zvuk a stavom Zvuk vypnutý](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Zvuk, vypnuté. Zapnite ho, ak chcete vybrať mikrofón a bitovú rýchlosť.*

Chybný mikrofón nikdy nepreruší video. Namiesto toho indikátor zobrazí **Chyba zvuku** s dôvodom.

## Posielanie zvuku pozemným staniciam

Zapnite **Posielať zvuk pozemným staniciam**. UAVcast-Pro potom pošle samostatný stream RTP každej pozemnej stanici, ktorá prijíma video, na jej **porte videa + 2**. Pri predvolenom porte videa ide o `5602`. Dve cieľové stanice na tom istom počítači preto potrebujú porty videa vzdialené aspoň o 3, napríklad `5600` a `5603`.

QGroundControl a Mission Planner zvuk ignorujú. Prehrajte ho pomocou GStreameru:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Stream je Opus s 48 kHz a typom payloadu RTP 97. VLC ho dokáže prehrať pomocou súboru SDP, ktorý opisuje tieto hodnoty.

## Výber Opus alebo AAC

> **poznámka**
>
> Nastavenie **Formát** vyžaduje UAVcast-Pro verzie 6.6.5 alebo novšej.

**Formát** určuje, ako sa zvuk kóduje. Nechajte **Opus**, pokiaľ prijímač Opus nepodporuje. Veľa streamovacích serverov ho nepodporuje, vtedy zvoľte **AAC**. Pridáva o niečo väčšie oneskorenie.

Streamovacie servery a rekordéry dostanú obraz aj zvuk v jednom streame, keď ho [stiahnu cez RTSP](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Tento príkaz odovzdá video H.264 a zvuk AAC RTMP serveru bez ich opätovného kódovania:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Keď je zapnuté **Posielať zvuk pozemným staniciam**, AAC ide na ten istý port ako Opus, s typom payloadu 98. Prehrajte ho pomocou GStreameru:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ide o AAC-LC s 48 kHz, stereo, odoslané ako `mpeg4-generic` (RFC 3640). Zodpovedajúce [riadky SDP](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/vlc-and-rtsp/) sú na stránke o VLC.

- MavCraft prehrá oba formáty. Najprv ho aktualizujte: staršie verzie nerozpoznajú AAC cez UDP ani priame spojenie.
- **Živý náhľad** na stránke Kamera má zvuk pri oboch formátoch. Prehliadače nedokážu prehrať AAC cez WebRTC, takže stránka mediálneho servera na porte 8889 je pri AAC bez zvuku.

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zvuk** | Vypnuté | Zapnuté, vypnuté | Zmena ľubovoľného nastavenia zvuku reštartuje službu kamery. |
| **Zvukové zariadenie** | **Auto (mikrofón kamery, ak je k dispozícii)** | Auto, zistené zachytávacie zariadenia, **Testovací tón (mikrofón nie je potrebný)** | Uložené zariadenie, ktoré je odpojené, sa zobrazí ako *(nepripojené)*. |
| **Formát** | **Opus** | Opus, AAC | AAC je určené pre streamovacie servery a prehrávače bez podpory Opus. Vyžaduje verziu 6.6.5 alebo novšiu. |
| **Bitová rýchlosť** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | Pre reč a hluk motora stačí 32–64 kbps. |
| **Posielať zvuk pozemným staniciam** | Vypnuté | Zapnuté, vypnuté | RTP (Opus alebo AAC) na port videa + 2 každej cieľovej stanice so zapnutým videom. |

## Riešenie problémov

- *Nenašlo sa zariadenie na zachytávanie zvuku*: pripojte USB mikrofón alebo kameru s vstavaným mikrofónom. Na dronu `arecord -l` vypíše zachytávacie zariadenia.
- **Žiadny signál**: zariadenie je otvorené, ale ticho. Skontrolujte tlačidlo stlmenia na mikrofóne alebo skúste **Testovací tón**.
- Zvuk je v náhľade, ale nie na pozemnej stanici: skontrolujte, či je zapnuté **Posielať zvuk pozemným staniciam**, či má cieľ zapnuté **Zapnúť video** a či váš prijímač počúva na porte videa + 2 a očakáva zvolený **Formát**.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/
