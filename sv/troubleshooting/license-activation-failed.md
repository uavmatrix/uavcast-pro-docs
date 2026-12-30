# Licensen aktiveras inte

> Åtgärda Invalid license key, Maximum activations reached och License activation failed i UAVcast-Pro: nyckeln, internet, lediga enhetsplatser och utbytt hårdvara.

Du anger nyckeln under **Applikation → Licenshantering**, trycker på **Validera** och får ett fel i stället för **Licensen aktiverades**. Så länge det inte finns en aktiv licens på enheten skickas du tillbaka till **Applikation** från varje sida.

> Du behöver en UAVcast-Pro-licens för att aktivera drönaren. Köp en i UAVmatrix-butiken.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

![Sidan Applikation, Licenshantering med fältet för licensnyckel, Licensuppgifter och tabellen Aktiverade enheter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Applikation → Licenshantering på en aktiverad enhet: Licensuppgifter och tabellen Aktiverade enheter, där den här enheten är markerad som Aktuell.*

| Vad du ser | Trolig orsak | Börja vid |
| --- | --- | --- |
| Invalid license key, eller ogiltigt format på licensnyckeln | Stavfel, extra mellanslag eller en nyckel för en annan produkt | [Kontroll 1](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-1) |
| Maximalt antal aktiveringar är nått | Alla enhetsplatser för nyckeln används | [Kontroll 2](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-2) |
| Fungerade förut, men frågar igen efter nytt SD-kort eller nytt kort | Enheten räknas som en ny enhet | [Kontroll 3](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-3) |
| Licensaktiveringen misslyckades, eller inget händer | Inget internet, eller fel tid på enheten | [Kontroll 4](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-4) |
| Kan inte ansluta till licenstjänsten | Bakgrundstjänsten i UAVcast-Pro körs inte | [Kontroll 5](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-5) |
| Licensstatus: Utgången | En licens med tidsbegränsning har gått ut | [Kontroll 6](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/#check-6) |

## Själva nyckeln

1. Kopiera nyckeln från orderbekräftelsen eller ditt konto på [uavmatrix.com](https://uavmatrix.com/) och klistra in den i fältet **Licensnyckel**. Att skriva av den för hand är den vanligaste felkällan.
2. Kontrollera att det inte finns några mellanslag före eller efter nyckeln.
3. Tryck på **Validera**.

## Frigör en enhetsplats

Varje licens tillåter ett fast antal enheter (**Tillåtna enheter**). När **Återstående enheter** är 0 misslyckas aktiveringen med **Maximalt antal aktiveringar är nått. Avaktivera först en annan enhet eller uppgradera din licens.**

1. På valfri enhet där licensen är aktiv öppnar du **Applikation → Licenshantering → Aktiverade enheter**.
2. Hitta enheten du inte längre använder och tryck på **Avregistrera**. Platsen frigörs direkt.
3. Aktivera den nya enheten.

Om du inte kommer åt någon aktiverad enhet kontaktar du **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med licensnyckeln, så kan de frigöra en plats. För att lägga till platser köper du fler enheter till licensen på [uavmatrix.com](https://uavmatrix.com/).

## Du bytte SD-kort eller kort

Licensen är kopplad till hårdvaran, inklusive lagringsenheten. Ett nytt SD-kort, en ny SSD eller ett nytt kort räknas som en ny enhet och tar en ny plats. Avregistrera den gamla posten i **Aktiverade enheter** före eller efter bytet, som i kontroll 2. **Licensen är redan aktiverad på den här enheten** är inget fel: nyckeln var redan aktiv här.

## Internetåtkomst och tid

Aktiveringen kontaktar licensservern hos UAVmatrix över HTTPS (port 443), så enheten behöver fungerande internet just då.

1. Kör `curl -I https://uavmatrix.com` på enheten. Du ska få ett HTTP-svar, inte en tidsgräns.
2. Om du använder ett mobilmodem kontrollerar du att det faktiskt har internet: [Modem anslutet, inget internet](https://docs.uavmatrix.com/sv/troubleshooting/modem-no-internet/).
3. Kontrollera datumet med `date`. En enhet med fel klocka kan inte öppna HTTPS-anslutningar. Kort utan realtidsklocka ställer tiden från internet efter start, så vänta en minut efter start och försök igen.

## Kan inte ansluta till licenstjänsten

Meddelandet betyder att webbgränssnittet inte kan nå UAVcast-Pros egen bakgrundstjänst, inte internet. Starta om den och försök igen:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Om den inte håller sig **active (running)**, [samla in loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Licenshantering** valt.

## Utgången licens

Licensuppgifterna visar **Licensstatus:** och **Utgångsdatum:**. En utgången licens måste förnyas på [uavmatrix.com](https://uavmatrix.com/).

> **64-bitars operativsystem**
>
> UAVcast-Pro v6 körs bara på ett 64-bitars OS. Om du har kommit hit är OS:et i sin ordning. På ett 32-bitars OS avbryter installationsprogrammet redan med *No installation candidate*.

## Fortfarande fel?

[Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) med **Licenshantering** valt. De innehåller svarskoden från licensservern, till exempel `code 550` för inga lediga platser. Skicka dem tillsammans med de fyra första och fyra sista tecknen i din nyckel till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Använder du Fleet Manager? En licens som aktiveras utan problem kan ändå nekas vid parkoppling. Se [Parkopplingskoden är ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/).

Relaterat: [Aktivera din licens](https://docs.uavmatrix.com/sv/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/
