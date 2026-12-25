# Drönaren är offline i Fleet Manager

> Parkopplad drönare visar Offline eller Ny parkoppling krävs i Fleet Manager? Kontrollera drönarens internet, utgående port 8883, Flotthantering i UAVcast-Pro och licensen.

Drönaren är parkopplad, men Fleet Manager visar den som **Offline** (grå på flottans karta), telemetrin står still, eller så har den en märkning för **Ny parkoppling krävs**.

Fleet Manager markerar en drönare som offline när den inte har hört något från den på 20 sekunder. Drönaren pratar med Fleet Manager över en krypterad MQTT-anslutning, via sin egen internetanslutning.

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Offline, och Flotthantering i UAVcast-Pro säger Frånkopplad | Drönaren har inget internet, eller port 8883 är blockerad | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Märket Ny parkoppling krävs, eller drönaren måste parkopplas om | Drönaren har ett gammalt certifikat | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline direkt efter att du installerade om eller nollställde UAVcast-Pro | Parkopplingen togs bort på drönaren | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, men ingen position eller batteri | Flygkontrollen är inte ansluten till UAVcast-Pro | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Drönarens anslutning till Fleet Manager

1. Öppna UAVcast-Pro på drönaren och gå till **Flotthantering**. **Fleet-anslutning** visar **Ansluten** eller **Frånkopplad**, och **Senast ansluten**.
2. Om den är **Frånkopplad** kontrollerar du att drönaren har internet: raden **Mobilnät** i översikten, eller `curl -I https://fleet-manager.uavmatrix.com` på enheten. Åtgärda anslutningen först med [Modem anslutet, inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).
3. Drönaren måste kunna öppna en **utgående TCP-anslutning på port 8883** (MQTT över TLS). En del företagsnätverk, offentligt Wi-Fi och vissa IoT-SIM-abonnemang tillåter bara webbportar. Prova ett annat nätverk eller be leverantören att öppna 8883.
4. Kontrollera datum och tid på enheten med `date`. Anslutningen använder certifikat, och de fungerar inte på en enhet med fel klocka.
5. Kontrollera att licensen på drönaren fortfarande är aktiv (**Applikation → Licenshantering**).

## Ny parkoppling krävs

Fleet Manager ändrade hur drönare ansluter, och drönare som parkopplades före den ändringen måste parkopplas en gång till. Inget går förlorat: drönaren behåller sitt namn och sin historik, och du behöver inte ta bort den i Fleet Manager.

1. I UAVcast-Pro på drönaren öppnar du **Flotthantering** och trycker på **Koppla från Fleet**, och bekräftar sedan.
2. Tryck på **Anslut till Fleet Manager**. En 8-siffrig **Parkopplingskod** visas med en nedräkning.
3. I Fleet Manager går du till **Flotta → Parkoppla enhet**, väljer organisationen och anger koden.

## Drönaren har tappat parkopplingen

En ominstallation med databasnollställning, **Nollställ databasen**, eller **Koppla från Fleet** tar bort parkopplingen på drönaren, så den slutar rapportera. Parkoppla den igen som i kontroll 2. Parkoppling till samma organisation återanvänder den befintliga drönarposten.

## Online, men ingen telemetri

Position, batteri och flygläge kommer från flygkontrollen. Om drönaren är online men fälten är tomma hör inte UAVcast-Pro flygkontrollen. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/).

## Fortfarande offline?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) från drönaren med **Alla loggar** valt och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med drönarens namn och organisationen. Fler problem med Fleet Manager tas upp i [Felsökning i Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/troubleshooting/).

Relaterat: [Parkoppling med Fleet Manager i UAVcast-Pro](https://docs.uavmatrix.com/sv/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/drone-offline-fleet-manager/
