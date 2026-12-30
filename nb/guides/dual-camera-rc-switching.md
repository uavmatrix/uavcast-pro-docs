# To kameraer: RC-bytte eller dobbel strøm

> Koble to kameraer til UAVcast-Pro og bytt mellom dem med RC-senderen, eller strøm begge samtidig med dobbel strøm. Oppsett, porter og CPU.

UAVcast-Pro håndterer to kameraer, for eksempel et framoverkamera og et kamera som ser nedover eller et zoomkamera. Du velger mellom to moduser:

|  | **Bytte** (standard) | **Dobbel strøm** |
| --- | --- | --- |
| Hva bakkestasjonen får | En videostrøm, som viser kamera 1 eller kamera 2 | To videostrømmer samtidig |
| Slik velger du | Kamerabrikkene i nettgrensesnittet, eller en RC-kanal | Begge er alltid direkte |
| Porter | **Videoport** | Kamera 1 på **Videoport**, kamera 2 på **Videoport (Kamera 2)** (standard: Videoport + 1) |
| CPU og båndbredde | Én koding | To kodinger, omtrent dobbelt så mye opplink |

## 1. Legg til det andre kameraet

1. Koble til begge kameraene. To CSI-kameraer på en Pi 5, et CSI-kamera og et USB-kamera, eller to USB-kameraer fungerer alle.
2. Åpne **Kamera → Kamerainnstillinger**. Kameraplassene viser **KAM 1** og **KAM 2**.
3. Klikk på **Legg til kamera** i den andre plassen, og velg kameraet.
4. **Oppløsning og FPS fra Kamera 1 brukes** i bytte-modus. Hvis kamera 2 støtter oppløsningen til kamera 1, slår du på **Samsvar med Kamera 1-oppløsning**. Ellers bruker kamera 2 sin egen oppløsning og skaleres til å passe.

Hvis et kamera mangler i listen, se [Kamera ikke funnet](https://docs.uavmatrix.com/nb/troubleshooting/camera-not-detected/).

## 2a. Bytt kamera fra senderen

1. Under **Bytte med RC-kanal** slår du på **Aktiver kamerabytte med RC-kanal**.
2. Velg en ledig kanal i **RC-kanal**. Standard er kanal 7.
3. Tilordne en bryter med to posisjoner på senderen til den kanalen.
4. Flytt bryteren og se på **Gjeldende PWM**: under 1500 µs velger kamera 1, over 1500 µs velger kamera 2.

![Kamerakontrollpanel med Aktiver kamera satt til Ja, KAM 1 fylt ut og en tom plass for Legg til kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kamerakontrollpanel med ett kamera. Panelet Bytte med RC-kanal vises under det først når KAM 2 er lagt til og dobbel strøm er av.*

Når RC-bytte er på, bytter ikke kamerabrikkene i nettgrensesnittet kamera. Slå av RC-bytte for å velge kamera for hånd igjen.

## 2b. Strøm begge kameraene samtidig

1. Slå på **Dobbel strøm**. Brikken viser **Begge direkte**.
2. Under **Innstillinger per kamera** kan du sette oppløsning, FPS og bitrate for hvert kamera.
3. Åpne **Bakkestasjoner**. Hvert mål viser nå **Videoport (Kamera 2)**. La den stå tom for å bruke **Videoport** + 1 (5601), eller skriv inn en port.
4. På bakkestasjonen mottar du den andre strømmen på den porten, for eksempel med en ekstra videokilde i QGroundControl eller et GStreamer-vindu. Se [Bakkestasjoner og video](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/#set-up-the-receiving-side) for QGroundControl, Mission Planner og GStreamer på alle operativsystemer.

> **Hold øye med CPU-en**
>
> UAVcast-Pro koder video i programvare. Med to strømmer må du følge med på **Systembelastning**. Når det står **CPU nærmer seg grensen**, senker du oppløsningen eller bitraten til én av strømmene, eller slår av den andre strømmen. En Raspberry Pi 4 eller 5 anbefales for dobbel strøm.

**Flykartet** viser ett videovindu per aktiv strøm. Du kan skjule dem som faner nederst på kartet.

## Portplanlegging

Med dobbel strøm slått på bruker hvert mål to videoporter, og lyd (hvis **Send lyd til bakkestasjoner** er på) bruker videoport + 2. Hvis du legger til flere mål på samme datamaskin, bør videoportene ligge minst tre fra hverandre, for eksempel 5600 og 5610.

## Ta opp begge kameraene

Under **Kamera → Opptak → Innstillinger** fungerer **Ta opp kamera 2** bare når dobbel strøm er på. Se [Ta opp flyginger og gå gjennom dem](https://docs.uavmatrix.com/nb/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/nb/guides/dual-camera-rc-switching/
