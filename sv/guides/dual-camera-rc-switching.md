# Två kameror: RC-byte eller dubbel ström

> Anslut två kameror till UAVcast-Pro och byt mellan dem med din RC-sändare, eller strömma båda samtidigt med dubbel ström. Inställning, portar och processor.

UAVcast-Pro hanterar två kameror, till exempel en framåtriktad kamera och en nedåtriktad eller zoomkamera. Du väljer mellan två lägen:

|  | **Växling** (standard) | **Dubbel ström** |
| --- | --- | --- |
| Vad markstationen får | En videoström som visar kamera 1 eller kamera 2 | Två videoströmmar samtidigt |
| Så väljer du | Kameraknapparna i webbgränssnittet eller en RC-kanal | Båda är alltid live |
| Portar | **Videoport** | Kamera 1 på **Videoport**, kamera 2 på **Videoport (kamera 2)** (standard: Videoport + 1) |
| Processor och bandbredd | En kodning | Två kodningar, ungefär dubbel upplänk |

## 1. Lägg till den andra kameran

1. Anslut båda kamerorna. Två CSI-kameror på en Pi 5, en CSI- och en USB-kamera, eller två USB-kameror fungerar alla.
2. Öppna **Kamera → Kamerainställningar**. Kameraplatserna visar **KAM 1** och **KAM 2**.
3. Klicka på **Lägg till kamera** på den andra platsen och välj kameran.
4. **Upplösning och FPS från kamera 1 används** i växlingsläget. Om kamera 2 klarar kamera 1:s upplösning slår du på **Matcha kamera 1:s upplösning**. Annars använder kamera 2 sin egen upplösning och skalas så att den passar.

Om en kamera saknas i listan, se [Kamera hittas inte](https://docs.uavmatrix.com/sv/troubleshooting/camera-not-detected/).

## 2a. Byt kamera från sändaren

1. Under **Kamerabyte via RC-kanal** slår du på **Aktivera kamerabyte via RC-kanal**.
2. Välj en ledig kanal i **RC-kanal**. Standard är kanal 7.
3. Tilldela en tvålägesswitch på sändaren till den kanalen.
4. Flytta switchen och titta på **Aktuell PWM**: under 1500 µs väljs kamera 1, över 1500 µs väljs kamera 2.

![Kamerapanelen med Aktivera kamera? inställd på Ja, KAM 1 ifylld och en tom plats för Lägg till kamera](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Kamerapanelen med en kamera. Panelen Kamerabyte via RC-kanal visas under den först när KAM 2 har lagts till och dubbel ström är av.*

Så länge RC-byte är på byter inte kameraknapparna i webbgränssnittet kamera. Stäng av RC-bytet om du vill välja kamera för hand igen.

## 2b. Strömma båda kamerorna samtidigt

1. Slå på **Dubbel ström**. Märket visar **Båda live**.
2. Varje kamera har nu egen upplösning, FPS och bitrate under **Inställningar per kamera**.
3. Öppna **Markstationer**. Varje mål visar nu **Videoport (kamera 2)**. Lämna den tom för att använda **Videoport** + 1 (5601), eller ange en port.
4. På markstationen tar du emot den andra strömmen på den porten, till exempel med en andra videokälla i QGroundControl eller ett GStreamer-fönster. Se [Markstationer och video](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/#set-up-the-receiving-side) för QGroundControl, Mission Planner och GStreamer på alla operativsystem.

> **Håll koll på processorn**
>
> UAVcast-Pro kodar video i programvara. Med två strömmar ska du hålla koll på **Systemlast**. När det står **Processorn är nära sin gräns** sänker du upplösningen eller bitraten för en av strömmarna, eller stänger av den andra strömmen. Vi rekommenderar en Raspberry Pi 4 eller 5 för dubbel ström.

**Flygkarta** visar ett videofönster per aktiv ström. Du kan dölja dem som flikar längst ner på kartan.

## Portplanering

Med dubbel ström på använder varje mål två videoportar, och ljud (om **Skicka ljud till markstationer** är på) använder videoport + 2. Om du lägger till fler mål på samma dator ska deras videoportar ligga minst tre från varandra, till exempel 5600 och 5610.

## Inspelning av båda kamerorna

Under **Kamera → Inspelningar → Inställningar** fungerar **Spela in kamera 2** bara när dubbel ström är på. Se [Spela in flygningar och granska dem](https://docs.uavmatrix.com/sv/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/sv/guides/dual-camera-rc-switching/
