# Statusindikatorer och notiser

> Vad Fleet Managers indikatorer för offline, ingen MAVLink, GPS, failsafe och batteri betyder, samt systemmeddelanden, statussidan och larm.

Fleet Manager visar problem där du redan tittar: på kartan, i flottlistan och på varje drönares sida. Den här sidan listar varje indikator och vad du gör åt den.

## Indikatorer för drönare

| Indikator | Var | Betydelse | Det första du kontrollerar |
| --- | --- | --- | --- |
| **OFFLINE**, grått märke med klockmärke | Flotta, karta, drönarsidan | Inga data har tagits emot från UAVcast-Pro på 20 sekunder | Drönarens internetanslutning och port 8883. Se [Drönare offline i Fleet Manager](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/). |
| **INGEN MAVLINK**, orange ring med **!** | Karta | UAVcast-Pro är online men har inte fått några data från flygkontrollen på 10 sekunder | Flygkontrollens ström och kabel. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/). |
| Röd streckad ring, **INGEN GPS** | Karta | Inga satelliter eller ingen positionsfix | Antennens sikt mot himlen, GPS-kabeln. |
| Gul streckad ring, **SVAG GPS** | Karta | Färre än 6 satelliter eller bara 2D-fix | Vänta tills fler satelliter syns innan flygning. |
| Batteri i gult / rött | Flottkort | Under 50 % / under 20 % | Planera landningen. |
| **ARMERAD** | Drönarsidan, kontrollpanelen, kartans popup | Motorerna är armerade | Behandla farkosten som skarp. |
| **FAILSAFE** | Drönarsidan, kontrollpanelen | Flygkontrollen är i failsafe | Flygkontrollens meddelanden, som visas i kartans popup och under **Loggar**. |
| **GCS-failsafe** / **GCS-failsafe är inte aktiverad** | Drönarsidan, kontrollpanelen | Failsafe för markstationen har utlösts eller är inte konfigurerad | Ställ in `FS_GCS_ENABLE` innan BVLOS-flygningar. |
| **Ny parkoppling krävs** | Flotta, drönarsidan | Drönaren använder ett gammalt anslutningscertifikat | [Gör en ny parkoppling av drönaren](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signal** dålig | Kartans popup | Rundresan till drönaren tar över 600 ms, eller tre pingar har uteblivit | Mobiltäckning, eller en överbelastad datalänk. |

Indikatorerna uppdateras löpande så länge sidan är öppen. Fleet Manager kontrollerar var femte sekund om några drönare är offline.

![Närbild av kartan med markörer för OFFLINE, INGEN MAVLINK och SVAG GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Närbild av fyra markörer: en frisk drönare, en med OFFLINE och klockmärke, en med INGEN MAVLINK och orange ring och en med SVAG GPS och gul streckad ring.*

## Aktivitetslogg

Ändringar som ditt team gör (parkoppling, borttagning av drönare, strömbindningar, inbjudningar, rolländringar och VPN) loggas under **Senaste aktivitet** på [Instrumentpanelen](https://docs.uavmatrix.com/sv/fleet-manager/dashboard/), med vem som gjorde dem.

## Systemmeddelanden

När UAVmatrix har planerat underhåll eller en incident visas en banner överst på varje sida: blå för information, gul för en varning och röd för kritiskt. Om du stänger den döljs den tills du öppnar Fleet Manager i en ny webbläsarsession.

## Statussida

**System → Status** (sidan **Systemstatus**) visar om Fleet Manager fungerar som vanligt: **Alla system fungerar**, eller **Vi har just nu vissa problem** med **Aktiva incidenter**. **Tidigare incidenter** listar de senaste lösta med deras **Upplösning**. Kontrollera den först när många drönare blir offline samtidigt.

![Systemstatussidan med Alla system fungerar och en lista över tidigare incidenter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Systemstatus som visar Alla system fungerar och två tidigare incidenter markerade som Löst.*

## E-post- och webhook-larm

Fleet Manager skickar ännu inga e-post-, sms- eller webhook-larm för drönarhändelser (till exempel låg batterinivå eller att en drönare går offline). Håll kartan eller flottlistan öppen i kontrollrummet och lita på flygkontrollens egna failsafes för batteri och bortfall av datalänken.

Source: https://docs.uavmatrix.com/sv/fleet-manager/alerts-and-status/
