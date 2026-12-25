# To kameraer: bytte med RC-kanal og dobbel strøm

> Koble to kameraer til UAVcast-Pro og bytt mellom dem fra RC-senderen, eller strøm begge samtidig til QGroundControl eller Mission Planner på egne UDP-porter.

UAVcast-Pro håndterer to kameraer, for eksempel et fremoverrettet FPV-kamera og et nedoverrettet kamera eller gimbalkamera. Du kan bruke dem på to måter:

- **Bytte**: én strøm, og du velger hvilket kamera som mater den, fra nettgrensesnittet eller fra en RC-kanal på senderen. Bruker båndbredden og CPU-en til én strøm.
- **Dobbel strøm**: begge kameraene strømmer samtidig, hver til sin egen UDP-port, hver med egen oppløsning, FPS og bitrate. Bruker dobbelt så mye båndbredde og CPU.

Støttede kombinasjoner: CSI + USB, to USB-kameraer, eller to CSI-kameraer på kort med to kamerakontakter (Raspberry Pi 5, kortbærere for Compute Module).

## Legg til det andre kameraet

1. Gå til **Kamera → Kamerainnstillinger**. Kontroller at **KAM 1** har et kamera.
2. Velg **Legg til kamera** ved siden av KAM 1, og velg det andre kameraet. Det vises i plassen **KAM 2**.
3. Klikk på en plass for å gjøre det kameraet aktivt (*Klikk for å bytte til Kamera 2*).

I bytte-modus deler begge kameraene oppløsningen og bildefrekvensen til Kamera 1 (*Oppløsning og FPS fra Kamera 1 brukes*). Hvis KAM 2 ikke støtter den størrelsen, bruker det sin egen opprinnelige oppløsning og skaleres. Unntaket er om du slår på **Samsvar med Kamera 1-oppløsning** for et kamera som støtter det.

## Bytt kamera fra RC-senderen

**Bytte med RC-kanal** vises når to kameraer er satt opp og dobbel strøm er av.

1. På senderen tilordner du en bryter med to posisjoner til en ledig kanal, for eksempel kanal 7. Kontroller i Mission Planner, eller under **Flykart → Radio**, at kanalen beveger seg mellom cirka 1000 og 2000 µs.
2. Under **Bytte med RC-kanal** slår du på **Aktiver kamerabytte med RC-kanal**.
3. Velg **RC-kanal**.
4. Vend bryteren og følg med på **Gjeldende PWM**. Under 1500 velges Kamera 1, over 1500 velges Kamera 2.

![Kamerakontrollpanel med KAM 1 fylt ut og en tom plass for Legg til kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kameraplassene: KAM 1 i bruk og Legg til kamera for det andre kameraet. Bytte med RC-kanal vises når begge plassene er fylt og dobbel strøm er av.*

Når bytte med RC er på, gjør det ingenting å klikke på en kameraplass: senderen har kontrollen. Slå av bytte med RC for å velge kamera for hånd.

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Aktiver kamerabytte med RC-kanal** | Av | På, av |  |
| **RC-kanal** | Kanal 7 | Kanal 1–18 | Leses fra flykontrollerens RC-inngang. |
| Bytepunkt | 1500 µs | fast | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |

## Strøm begge kameraene samtidig (dobbel strøm)

1. Når to kameraer er satt opp, slår du på **Dobbel strøm** på Kamera-siden. Merket viser **Begge direkte**.
2. Under **Innstillinger per kamera** setter du oppløsning, FPS og bitrate for hvert kamera.
3. På [Bakkestasjoner](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/) har hver destinasjon nå **Videoport (Kamera 2)**. La den stå tom for å bruke **Videoport** + 1 (`5601`), eller skriv inn en annen port. Med flere destinasjoner på samme datamaskin setter du videoportene 3 fra hverandre (`5600`, `5603` …), slik at kamera 2 og lyden ikke havner på en annen destinasjons port.
4. Sett opp en andre videomottaker på bakkestasjonen for den porten.

Kamera 1 går til hver bakkestasjons **Videoport** (standard `5600`), og Kamera 2 til **Videoport (Kamera 2)** (standard `5601`).

QGroundControl viser én videostrøm om gangen. For å se Kamera 2 kjører du en andre mottaker, for eksempel en andre QGroundControl-instans på port 5601, Mission Planner med en GStreamer-kilde på 5601, eller GStreamer direkte:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Følg med på CPU-en og forbindelsen**
>
> To strømmer dobler kodingsbelastningen og båndbredden. Hold øye med **Systembelastning** (*CPU-en er nær grensen. Senk oppløsning/bitrate for en strøm, eller slå av den andre strømmen.*) og hold den samlede bitraten godt innenfor mobilforbindelsen. En vanlig fordeling er 1280x720 med 1500 kbps for hovedkameraet og 854x480 med 600 kbps for det andre.

Flykart viser ett videovindu per aktiv strøm. Opptak kan inkludere begge kameraene: se **Ta opp kamera 2** i [Opptak](https://docs.uavmatrix.com/nb/uavcast-pro/camera/recordings/).

## Feilsøking

- **Andre kamera mangler i listen**: to CSI-kameraer krever et kort med to kameraporter. På en Raspberry Pi må du starte på nytt etter installasjonen av UAVcast-Pro. Installasjonsprogrammet utvider minnepoolen for kameraer (CMA), slik at to kameraer kan kjøre samtidig.
- **Bildet fra Kamera 2 er strukket**: i bytte-modus skaleres Kamera 2 til oppløsningen til Kamera 1. Bruk kameraer med samme sideforhold, eller slå på **Samsvar med Kamera 1-oppløsning**.
- **Bytte gjør ingenting**: sjekk **Gjeldende PWM**. *Ingen signal* betyr at flykontrolleren ikke rapporterer RC-inngang på den kanalen.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/camera/multi-camera/
