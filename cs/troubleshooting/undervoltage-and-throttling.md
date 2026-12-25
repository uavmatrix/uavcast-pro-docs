# Podpětí a omezení výkonu

> UAVcast-Pro hlásí Napětí je příliš nízké nebo Zpomaleno? Dimenzujte napájení pro Pi, modem a kameru, opravte tenké kabely a chlazení a zastavte restarty.

Řádek **Napájení** na přehledu ukazuje varování, modem vypadává, spojení s řídicí jednotkou se resetuje, nebo se Pi restartuje za letu. U dronu způsobí poddimenzované napájení víc podivných chyb než jakékoli nastavení v softwaru.

![Karta stavu na přehledu s řádkem Napájení v sekci Systém, který ukazuje Stabilní](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Přehled → karta stavu. Řádek Napájení je v sekci Systém; zde ukazuje Stabilní. Varování tento text nahrazují, jak je uvedeno níže.*

| Řádek Napájení | Význam |
| --- | --- |
| **Stabilní** | Od startu žádné podpětí ani omezení výkonu |
| **Napětí je příliš nízké – použijte silnější napájecí zdroj** | Napětí napájení je právě teď pod tím, co Pi potřebuje |
| **Napětí od startu kleslo** | Stalo se to dříve, například při připojení modemu nebo při roztočení motorů |
| **Zpomaleno (teplem nebo napájením)** | Procesor běží pomaleji, aby se ochránil před teplem nebo nízkým napětím |

Údaje pocházejí z firmwaru Raspberry Pi, takže jsou dostupné jen na Raspberry Pi.

## Kontrola 1: Dimenzujte napájení na všechno, co je na něm

Pi napájí modem a USB kameru přes své USB porty. Modem 4G odebírá špičkový proud při připojení a když je signál slabý.

1. Použijte BEC nebo regulátor 5 V s výrazně vyšším jmenovitým proudem, než je celkový proud Pi, modemu, kamery a všeho ostatního na stejné větvi. Oficiální specifikace napájení Raspberry Pi uvádějí, co který model potřebuje.
2. Pi nikdy nenapájejte z portu TELEM nebo USB řídicí jednotky.
3. Pokud modem odebírá víc, než Pi dokáže propustit, napájejte modem přímo z regulátoru, přes napájený USB hub, nebo USB kabelem s odděleným napájením.

## Kontrola 2: Kabely a konektory

Tenké nebo dlouhé kabely při zátěži ztrácejí napětí. Použijte krátké, silné napájecí vodiče a kvalitní USB kabel pro modem. Kabel, který stačí pro nabíječku telefonu, může i tak při špičkovém proudu způsobit podpětí.

## Kontrola 3: Teplo

**Teplota** v **Informace o systému** ukazuje teplotu procesoru. Pi, které kóduje video v uzavřeném rámu na slunci, se zahřívá. Přidejte chladič nebo malý ventilátor a zajistěte v krytu proudění vzduchu. Pi 5 pro nepřetržité kódování potřebuje aktivní chlazení.

## Kontrola 4: Kontrola po opravě

**Napětí od startu kleslo** zůstává až do dalšího startu. Restartujte, na stole spusťte typickou misi (modem připojen, kamera streamuje) a ověřte, že řádek zůstává **Stabilní**.

## Pořád vidíte varování?

Soubor s logy obsahuje události napájení a USB z jádra v `diagnostics.txt`. [Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s fotkou zapojení napájení.

Související: [Hardwarové požadavky](https://docs.uavmatrix.com/cs/get-started/hardware-requirements/) · [Přehled](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/undervoltage-and-throttling/
