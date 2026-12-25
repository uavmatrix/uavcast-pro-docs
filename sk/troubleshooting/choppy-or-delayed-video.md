# Trhavé, oneskorené alebo šedé video cez 4G

> Oprava trhania, šedých škvŕn a oneskorenia videa v UAVcast-Pro cez LTE alebo VPN: nastavte bitovú rýchlosť, rozlíšenie, FPS a Rýchlosť obnovy streamu podľa spojenia.

Obraz prichádza, ale trhá sa, zamŕza, zanecháva šedé bloky cez obrazovku alebo beží o sekundy neskôr. Takmer vždy stream žiada viac, než spojenie zvládne, alebo kodér posiela kľúčové snímky tak zriedka, že sa obraz po stratených paketoch nedokáže obnoviť.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Šedé alebo zelené škvrny, ktoré sa o sekundu-dve vyčistia | Stratené pakety a príliš málo kľúčových snímkov na obnovu | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/#check-2) |
| Na Wi-Fi plynulé, cez LTE trhá alebo zamŕza | Bitová rýchlosť je vyššia, než zvláda mobilný uplink | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/#check-1) |
| Trhá sa aj v lokálnej sieti | Limit CPU na drone alebo pozemná stanica nestíha dekódovať | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video je o sekundy za dronom | Pozeráte náhľad v prehliadači alebo pozemná stanica ukladá do vyrovnávacej pamäte | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/#check-4) |

## Kontrola 1: Znížte bitovú rýchlosť a rozlíšenie

Mobilný uplink je oveľa pomalší než sťahovanie a mení sa, keď sa dron pohybuje medzi bunkami. Začnite nízko a postupne zvyšujte.

1. Prejdite na **Kamera → Nastavenia kamery**.
2. Nastavte **Rozlíšenie** na 1280×720 alebo nižšie.
3. Nastavte **Vyberte FPS** na 15 alebo 20.
4. Posuňte posúvač **Bitová rýchlosť:** na približne 1000–1500 kbps. `0` znamená automaticky.
5. Nastavenia sa ukladajú hneď pri zmene a kamera ich použije.
6. Preleťte alebo prejdite trasu, na ktorej vám záleží. Ak obstojí, zvyšujte vždy len jednu hodnotu.

![Karta Nastavenia kamery s Rozlíšenie, Vyberte FPS, Bitová rýchlosť a Rýchlosť obnovy streamu](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Nastavenia kamery: Rozlíšenie, Vyberte FPS, Bitová rýchlosť a Rýchlosť obnovy streamu sú hodnoty, ktoré treba doladiť podľa uplinku.*

> **Koľko zvládne spojenie?**
>
> **Dashboard → Sieťová prevádzka** ukazuje živú rýchlosť TX pre každé rozhranie. Ak modemové rozhranie zostáva na rovnakom strope bez ohľadu na nastavenú bitovú rýchlosť, ten strop je vaším uplinkom.

## Kontrola 2: Nastavte rýchlejšiu obnovu streamu

Šedé prekrytia pochádzajú zo stratených paketov. Dekodér dokáže obraz opraviť až pri ďalšom kľúčovom snímku. **Rýchlosť obnovy streamu** určuje, ako často sa kľúčové snímky posielajú.

1. V **Kamera → Nastavenia kamery** nájdite **Rýchlosť obnovy streamu**.
2. Posúvajte posúvač z **Auto** smerom k **Veľmi rýchla**: menej snímkov medzi kľúčovými snímkami obraz opraví skôr, ale spotrebuje viac šírky pásma. Smerom k **Šetrenie šírky pásma** šírku pásma ušetríte, ale obnovuje sa pomaly. Text pod posúvačom (napríklad *Vhodné pre VPN/WiFi*) hovorí, na čo je každá poloha vhodná.
3. Uložte a porovnajte. Ak je spojenie veľmi pomalé, skombinujte rýchlejšiu obnovu s nižšou bitovou rýchlosťou (kontrola 1).

Pri **Auto** posiela UAVcast-Pro jeden kľúčový snímok za sekundu (jeden na každých *FPS* snímkov, alebo na každých 30 snímkov, keď je FPS nastavené na auto).

## Kontrola 3: Pozrite sa na zaťaženie CPU

UAVcast-Pro kóduje H.264 softvérovo. Na Raspberry Pi Zero 2 W alebo pri dvoch kamerách streamujúcich naraz sa CPU môže minúť.

1. Otvorte **Kamera → Nastavenia kamery** a pozrite sa na kartu **Zaťaženie systému**.
2. Ak sa zobrazí **CPU je blízko limitu. Znížte rozlíšenie alebo bitovú rýchlosť.**, urobte presne to.
3. Pri zapnutom **Dvojitý stream** znížte rozlíšenie alebo bitovú rýchlosť jedného streamu, alebo druhý stream vypnite.
4. Na **Dashboard** skontrolujte v časti **Napájanie**, či nehlási **Spomalené (teplo alebo napájanie)**. Procesor s obmedzeným výkonom kóduje pomalšie. Pozrite si [Podpätie a škrtenie](https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/).

## Kontrola 4: Vedzte, ktorý stream sledujete

**Živý náhľad** v prehliadači a okno videa na **Letová mapa** idú cez zabudovaný mediálny server, ktorý pridáva oneskorenie. Slúžia na nastavovanie, nie na lietanie. Stream do pozemnej stanice ide priamo cez UDP a má oveľa nižšiu latenciu.

Ak zaostáva samotná pozemná stanica:

- V QGroundControl skontrolujte, či je v nastaveniach videa zapnutý režim nízkej latencie.
- V pipeline GStreamer použite `sync=false` na video sink, ako v [testovacom príkaze](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/#check-5).
- Cez VPN sa uistite, že ZeroTier alebo Tailscale spájajú dron priamo, a nie cez server. Tailscale ukazuje, že sa používa relé, v časti **Relé** na stránke **Virtuálna privátna sieť**.

## Kontrola 5: Skontrolujte signál mobilnej siete

Otvorte **Modem** a pozrite sa na **Kvalita signálu** a **Technológia** v časti **Informácie o modeme**. Slabý signál alebo návrat z LTE na 3G obmedzí uplink. Oddiaľte modem od riadiacej jednotky letu, regulátorov ESC a napájacích vodičov, alebo použite modem s externými anténami.

## Stále to trhá?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) (**Server kamery**, posledných 30 minút) a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s modelom kamery, rozlíšením, FPS, bitovou rýchlosťou a typom spojenia, ktoré používate pri lete.

Súvisiace: [Nastavenia kamery](https://docs.uavmatrix.com/sk/uavcast-pro/camera/) · [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/choppy-or-delayed-video/
