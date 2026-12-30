# Översikt

> Läs UAVcast-Pro:s översikt för att kontrollera flygkontrollen, GPS, batteri, länken till markstationen, mobilnät, VPN, RTK, video och Raspberry Pi:s ström, temperatur och strypning.

Översikten är din checklista före flygning för följedatorn. Ett statuskort visar om flygkontrollen, GPS:en, batteriet, länken till markstationen, modemet, VPN:en, RTK, videon och strömförsörjningen är friska, med en sammanfattning som *Alla system normala* eller *2 problem*. Under det hittar du systeminformation, nätverkstrafik, minne och lagring. Öppna **Översikt** i sidofältet.

![UAVcast-Pro:s översikt med statuskortet som visar 2 problem, systeminformation med temperatur och diagrammet för nätverkstrafik](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Översikten på en enhet på labbbänken: två problem (ingen GPS-fix och VPN inte ansluten), systeminformation och nätverkstrafik.*

## Statuskort

Kortet har tre grupper. Varje rad har en färgad prick: grön är bra, gul är en varning och röd är ett problem.

| Rad | Exempelvärden | Vad du gör om den inte är grön |
| --- | --- | --- |
| **Flygkontroller** | *Armerad*, *Avarmerad*, *Länk stoppad*, *Ansluter…* | Se [Flygkontroller](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/). |
| **GPS** | *3D-fix · 14 satelliter*, *RTK fixed*, *Ingen fix*, *Ingen GPS* | Vänta på fix utomhus, eller kontrollera GPS:ens kabeldragning. |
| **Batteri** | spänning och procent | Ladda batteriet eller kontrollera batterimonitorns inställning i flygkontrollen. |
| **Markstation** | *Skickar till 2 · 16 paket/s*, *Skickar inte*, *1 konfigurerad · väntar på flygkontrollern*, *Ingen konfigurerad* | Se [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/). |
| **Mobilnät** | operatör och signal, *Inget modem hittat* | Se [Mobilmodem](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Ansluten*, *Inte ansluten*, *Avstängd* | Se [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/). |
| **RTK-korrigeringar** | *Ansluter…*, *Fel – kontrollera inställningarna*, *Avstängd* | Se [NTRIP / RTK](https://docs.uavmatrix.com/sv/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Kör*, *Stoppad*, *Avstängd* | Se [Kamera](https://docs.uavmatrix.com/sv/uavcast-pro/camera/). |
| **Dynamisk DNS** | *Kör*, *Avstängd* | Se [Dynamisk DNS](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/dynamic-dns/). |
| **Strömförsörjning** | *Stabil*, *Spänningen är för låg – använd en starkare strömförsörjning*, *Saktad ner (värme eller ström)*, *Spänningen sjönk sedan start* | Se [Ström och temperatur](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/#power-and-temperature). |

*Tjänsten misslyckades – startar om* på valfri rad betyder att tjänsten kraschade och startas om automatiskt. Om det fortsätter att visas laddar du ner loggarna från **Applikation → Loggning**.

## Ström och temperatur

På en Raspberry Pi visar **Systeminformation** **Effekt**, **CPU-strypning** och **Temperatur**:

- **Spänningen är för låg – använd en starkare strömförsörjning**: Pi:n har för låg spänning just nu. Det ger USB-återställningar, så modemet eller flygkontrollen kan tappa anslutningen. Åtgärda strömförsörjningen innan du flyger.
- **Spänningen sjönk sedan start**: det har hänt någon gång sedan start. Ofta orsakas det av modemets sändningstoppar.
- **Saktad ner (värme eller ström)**: CPU:n är strypt. Videokodningen drabbas först. Sätt på en kylfläns eller se till att luften cirkulerar, eller åtgärda strömförsörjningen.

Temperaturstapeln blir röd när Pi:n närmar sig gränsen för strypning.

## Övriga kort

| Kort | Visar |
| --- | --- |
| **Systeminformation** | **Operativsystem**, **Hårdvara** (CPU och kärnor), **Drifttid**, ström och **Temperatur**. |
| **Nätverkstrafik** | Totalt mottagen och skickad data samt hastigheter per gränssnitt. Välj **Senaste 50** till **Senaste 1000** mätvärden. Bra för att se hur mycket videon använder på modemet. |
| **Minnesanvändning** | **Totalt**, **Använt** och **Ledigt**. Data samlas in var tionde sekund. |
| **Lagring** | **Totalt**, **Använt** och **Ledigt** per partition. |

Diagrammen behöver några minuters data efter start innan de visar något.

## Guidad rundtur

Första gången du öppnar webbgränssnittet erbjuds en rundtur som visar dig de viktigaste sidorna. Du kan **Hoppa över rundturen** eller välja **Visa aldrig igen**. Starta den igen från **Applikation → Inställningar → Ta en rundtur**.

Mer om strömproblem: [För låg spänning och strypning](https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/
