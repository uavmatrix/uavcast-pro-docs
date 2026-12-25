# Underspenning og CPU-strupning

> UAVcast-Pro varsler For lav spenning eller Redusert hastighet? Dimensjoner strømforsyningen for Pi, modem og kamera, fiks tynne kabler og kjøling, og stopp omstarter.

Dashbordets rad **Strømforsyning** viser en advarsel, modemet faller ut, forbindelsen til flykontrolleren tilbakestilles, eller Pi-en starter på nytt under flyging. På en drone forårsaker en for liten strømforsyning flere rare feil enn noen programinnstilling.

![Statuskortet på dashbordet med raden Strømforsyning under System, som viser Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashbord → statuskortet. Raden Strømforsyning ligger under System; her står det Stabil. Advarsler erstatter den teksten, som listet under.*

| Strømforsyning | Betydning |
| --- | --- |
| **Stabil** | Ingen underspenning eller strupning siden oppstart |
| **For lav spenning – bruk en sterkere strømforsyning** | Forsyningsspenningen er under det Pi-en trenger akkurat nå |
| **Spenningen falt etter oppstart** | Det skjedde tidligere, for eksempel da modemet koblet seg til, eller da motorene ble satt i gang |
| **Redusert hastighet (varme eller strøm)** | CPU-en går saktere for å beskytte seg mot varme eller lav spenning |

Målingene kommer fra Raspberry Pi-fastvaren, så de finnes bare på en Raspberry Pi.

## Sjekk 1: Dimensjoner forsyningen for alt som er koblet til

Pi-en forsyner modemet og USB-kameraet gjennom USB-portene sine. Et 4G-modem trekker maksimal strøm når det kobler seg til, og når signalet er svakt.

1. Bruk en 5 V BEC eller regulator som er dimensjonert godt over den totale strømmen til Pi-en, modemet, kameraet og alt annet på samme forsyningslinje. De offisielle strømforsyningsspesifikasjonene fra Raspberry Pi viser hva hver modell trenger.
2. Forsyn aldri Pi-en fra flykontrollerens TELEM- eller USB-port.
3. Hvis modemet trekker mer enn Pi-en kan levere videre, forsyn modemet direkte fra regulatoren, gjennom en USB-hub med egen strømforsyning, eller en USB-kabel med egen strøm.

## Sjekk 2: Kabler og kontakter

Tynne eller lange kabler mister spenning under belastning. Bruk korte, tykke strømledninger og en god USB-kabel til modemet. En kabel som er god nok for en mobillader, kan likevel gi underspenning ved maksimal strøm.

## Sjekk 3: Varme

**Temperatur** under **Systeminformasjon** viser CPU-temperaturen. En Pi som koder video inne i en lukket flykropp i sola, blir varm. Legg til en kjøleribbe eller en liten vifte, og gi kabinettet luftstrøm. En Pi 5 trenger aktiv kjøling for kontinuerlig koding.

## Sjekk 4: Sjekk etter utbedringen

**Spenningen falt etter oppstart** står der til neste oppstart. Start på nytt, kjør et vanlig oppdrag på benken (modem tilkoblet, kamera som strømmer), og bekreft at raden fortsatt er **Stabil**.

## Ser du fortsatt advarsler?

Loggnedlastingen inneholder strøm- og USB-hendelser fra kjernen i `diagnostics.txt`. [Last ned loggene](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/) og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med et bilde av strømkablingen din.

Se også: [Maskinvarekrav](https://docs.uavmatrix.com/nb/get-started/hardware-requirements/) · [Dashbord](https://docs.uavmatrix.com/nb/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/undervoltage-and-throttling/
