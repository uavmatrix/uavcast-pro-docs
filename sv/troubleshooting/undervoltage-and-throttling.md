# Låg spänning och nedstrypning

> UAVcast-Pro varnar för Spänningen är för låg eller Saktad ner? Dimensionera strömförsörjningen för Pi, modem och kamera, åtgärda tunna kablar och kylning och stoppa omstarter.

Raden **Strömförsörjning** i översikten visar en varning, modemet kopplar ner, länken till flygkontrollen startar om, eller Pi:n startar om under flygning. På en drönare orsakar en underdimensionerad strömförsörjning fler konstiga fel än någon programinställning.

![Statuskortet i översikten med raden Strömförsörjning under System, som visar Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Översikt → statuskort. Raden Strömförsörjning finns under System. Här står det Stabil. Varningar ersätter den texten, enligt listan nedan.*

| Raden Strömförsörjning | Betydelse |
| --- | --- |
| **Stabil** | Ingen låg spänning eller nedstrypning sedan start |
| **Spänningen är för låg – använd en starkare strömförsörjning** | Matningsspänningen ligger under vad Pi:n behöver just nu |
| **Spänningen sjönk sedan start** | Det hände tidigare, till exempel när modemet anslöt eller motorerna startade |
| **Saktad ner (värme eller ström)** | CPU:n går långsammare för att skydda sig mot värme eller låg spänning |

Värdena kommer från Raspberry Pi:s firmware, så de finns bara på en Raspberry Pi.

## Dimensionera strömförsörjningen för allt som är kopplat till den

Pi:n matar modemet och USB-kameran via sina USB-portar. Ett 4G-modem drar sin högsta ström när det ansluter och när signalen är svag.

1. Använd en 5 V BEC eller spänningsregulator med god marginal över den totala strömmen för Pi:n, modemet, kameran och allt annat på samma matning. Raspberry Pi:s officiella specifikationer för strömförsörjning visar vad varje modell behöver.
2. Driv aldrig Pi:n från flygkontrollens TELEM- eller USB-port.
3. Om modemet drar mer än Pi:n klarar av att släppa igenom, matar du modemet direkt från regulatorn, via en USB-hubb med egen strömförsörjning eller en USB-kabel med separat ström.

## Kablar och kontakter

Tunna eller långa kablar tappar spänning under belastning. Använd korta, grova strömkablar och en bra USB-kabel till modemet. En kabel som duger till en telefonladdare kan ändå ge låg spänning vid högsta ström.

## Värme

**Temperatur** under **Systeminformation** visar CPU-temperaturen. En Pi som kodar video i en sluten flygram i solen blir het. Montera en kylfläns eller en liten fläkt, och ge höljet luftflöde. En Pi 5 behöver aktiv kylning för kontinuerlig kodning.

## Kontrollera efter åtgärden

**Spänningen sjönk sedan start** finns kvar till nästa start. Starta om, kör ett typiskt uppdrag på bänken (modem anslutet, kamera som strömmar) och kontrollera att raden står kvar på **Stabil**.

## Ser du fortfarande varningar?

Loggnedladdningen innehåller ström- och USB-händelser från kärnan i `diagnostics.txt`. [Ladda ner loggarna](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) och skicka dem till **[support@uavmatrix.com](mailto:support@uavmatrix.com)** tillsammans med ett foto på din strömkabeldragning.

Relaterat: [Hårdvarukrav](https://docs.uavmatrix.com/sv/get-started/hardware-requirements/) · [Översikt](https://docs.uavmatrix.com/sv/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/
