# Vysielať naživo

> Kde nájdete kľúč streamu na YouTube, kam ho vložiť v MavCraft GCS a ako začať vysielať naživo s HUD nad videom. Aj Twitch, Facebook, ľubovoľný server RTMP a SRT.

Funkcia **Vysielať naživo** posiela video z dronu s HUD nad ním priamo z MavCraftu na YouTube, Twitch, Facebook, na váš vlastný server alebo na prijímač vysielania. OBS ani iný program nepotrebujete.

Otvorte kartu **Video** na pravom okraji a otvorte sekciu **Vysielať naživo**.

## Vysielanie na YouTube

Z YouTube potrebujete jednu vec: svoj **kľúč streamu**. Hovorí YouTube, ku ktorému kanálu video patrí.

### 1. Skopírujte kľúč streamu

*Ilustrácia YouTube Studio: 1 tlačidlo Create vpravo hore s Go live v ponuke, 2 Stream v ponuke vľavo, 3 pole Stream key s tlačidlom Copy vedľa neho.*

*Ilustrácia Kde je kľúč streamu v YouTube Studio.*

1. V MavCraft kliknite v sekcii Vysielať naživo na **Otvoriť YouTube Studio** a prihláste sa do svojho kanála.
2. Vpravo hore kliknite na **Create** a potom na **Go live**.
3. V ponuke vľavo kliknite na **Stream**. Prvýkrát kliknite na **Create stream** a zadajte názov.
4. Vedľa **Stream key** kliknite na **Copy**.

Na tej stránke URL streamu nepotrebujete. MavCraft adresu YouTube už pozná a video posiela zašifrované.

> **Prvýkrát na tomto kanáli?**
>
> YouTube môže zapnutie živého vysielania trvať **až 24 hodín** a kanál musí byť overený. Urobte to deň pred tým, kedy to budete potrebovať. Pozri [Začíname so živým vysielaním](https://support.google.com/youtube/answer/2474026) v Pomocníkovi YouTube.

### 2. Vložte ho do MavCraft a vysielajte

![Sekcia Vysielať naživo s piatimi očíslovanými značkami: Streamovať na nastavené na YouTube, pole Kľúč streamu vyplnené bodkami, Odoslať nastavené na Video + HUD, bitová rýchlosť a oranžové tlačidlo Vysielať naživo](https://docs.uavmatrix.com/sk/img/mavcraft/settings/golive-youtube.webp)

1. Nastavte **Streamovať na** na **YouTube**.
2. Vložte kľúč do **Kľúč streamu** a stlačte **Enter**. Uloží sa do kľúčenky tohto počítača, takže to urobíte iba raz.
3. Vyberte, čo chcete **Odoslať**. Bežne **Video + HUD**.
4. Veľkosť a bitovú rýchlosť pri prvom pokuse nechajte tak, ako sú. Pozri [Kvalita obrazu](https://docs.uavmatrix.com/sk/mavcraft/settings/go-live/#quality).
5. Kliknite na **Vysielať naživo**.

### 3. Skontrolujte, že vysielate

![Spodná časť sekcie Vysielať naživo počas vysielania: tlačidlo Zastaviť stream a riadok s červenou bodkou, Naživo, 1280×720, 30 fps, 4,1 Mbit/s, GPU kodér, zvuk zapnutý](https://docs.uavmatrix.com/sk/img/mavcraft/settings/golive-live.webp)

Riadok pod tlačidlom zobrazí **Naživo**, keď YouTube video prijme. Trvá to niekoľko sekúnd.

Červený štítok **NAŽIVO** s časom vysielania zostáva na hornom paneli na každej stránke, takže nikdy nezabudnete, že je zapnutý. Kliknutím na neho sa vrátite k týmto nastaveniam.

![Štítok NAŽIVO s časom vysielania na hornom paneli](data:image/webp;base64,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)

YouTube Studio zobrazí obraz o niekoľko sekúnd neskôr. Ak je pri vašom streame vypnuté **auto-start**, stlačte aj **Go live** v YouTube Studio.

Keď skončíte, kliknite v MavCraft na **Zastaviť stream**.

> **Najprv to vyskúšajte v súkromí**
>
> Pred skúškou nastavte stream v YouTube Studio na **Private** alebo **Unlisted**. Diváci uvidia všetko, čo HUD zobrazuje.

> **Kľúč streamu nezverejňujte**
>
> Každý, kto má váš kľúč, môže vysielať na váš kanál. MavCraft uložený kľúč nikdy nezobrazuje a nikdy sa nezapisuje do súborov nastavení ani záznamov. Ak kľúč unikol, napríklad na snímke obrazovky, kliknite vedľa neho na **Reset** v YouTube Studio a nový vložte do MavCraft.

## Twitch, Facebook a ďalšie servery RTMP

![Sekcia Vysielať naživo s Streamovať na nastavené na RTMP, adresou servera začínajúcou rtmps://live.example.com/app a kľúčom streamu zobrazeným bodkami](https://docs.uavmatrix.com/sk/img/mavcraft/settings/golive-rtmp.webp)

1. Nastavte **Streamovať na** na **RTMP**.
2. Napíšte adresu **Server** z tabuľky nižšie.
3. Vložte **Kľúč streamu** a stlačte **Enter**.
4. Kliknite na **Vysielať naživo**.

Ak ste dostali jednu dlhú adresu s kľúčom na konci, vložte ju celú do **Server**. MavCraft kľúč presunie do jeho vlastného poľa.

| Služba | Server | Kde nájdete kľúč |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, ktorá je zobrazená vedľa kľúča | Live Producer › Streaming software |
| Vimeo, Wowza a ďalšie | Adresa RTMP alebo RTMPS v nastaveniach udalosti | Rovnaká stránka |
| Váš vlastný server MediaMTX alebo nginx-rtmp | `rtmp://192.168.1.10/live` | Ľubovoľný názov, napríklad `drone` |

Ak služba ponúka adresu začínajúcu na `rtmps://`, vyberte ju. Video sa potom na ceste šifruje.

## SRT, pre riadiace centrum alebo vysielateľa

SRT posiela stratené video znova, takže lepšie zvláda slabú sieť ako RTMP. Použite ho, keď to prijímač vyžaduje.

![Sekcia Vysielať naživo s Streamovať na nastavené na SRT: server 203.0.113.5:9000, ID streamu a heslo zobrazené bodkami a oneskorenie 200 ms](https://docs.uavmatrix.com/sk/img/mavcraft/settings/golive-srt.webp)

1. Nastavte **Streamovať na** na **SRT**.
2. Do **Server** napíšte hostiteľa a port prijímača, napríklad `203.0.113.5:9000`.
3. Vyplňte **ID streamu** a **Heslo**, ak ste ich dostali. Heslo má 10 až 79 znakov a šifruje stream.
4. Nastavte **Oneskorenie**. Použite približne štvornásobok času obehu k prijímaču a viac pri slabej sieti. Dobrý začiatok je 200 ms.
5. Kliknite na **Vysielať naživo**.

Do **Server** môžete vložiť aj celú adresu SRT. MavCraft z nej vyplní ostatné polia:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Ak chcete skúšať s [MediaMTX](https://mediamtx.org/) vo svojej sieti, použite server `192.168.1.10:8890` a ID streamu `publish:drone`. Potom na sledovanie otvorte `http://192.168.1.10:8888/drone` v prehliadači.

## Kvalita obrazu

| Vaše internetové pripojenie | Veľkosť | Snímková frekvencia | Bitová rýchlosť |
| --- | --- | --- | --- |
| Slabé 4G, približne 3 Mbit/s nahor | 480p | 25 | 1500 kbit/s |
| Bežné 4G alebo 5G, 6 Mbit/s nahor alebo viac | 720p | 30 | 4000 kbit/s (predvolené) |
| Rýchle, 12 Mbit/s nahor alebo viac | 1080p | 30 | 8000 kbit/s |

Ide o dobré východiská. Vaša rýchlosť nahrávania by mala byť približne jeden a pol násobok bitovej rýchlosti, pretože pripojenie nikdy nie je stabilné. YouTube má vlastný zoznam [odporúčaných bitových rýchlostí](https://support.google.com/youtube/answer/2853702).

- **Odoslať:** **Video + HUD** vykreslí prístroje na video. **Iba HUD** odošle prístroje bez obrazu z kamery. **Iba video** posiela vlastný stream kamery tak, ako je, a takmer nezaťažuje procesor.
- **HUD:** **Úplný** alebo **Minimálny** prístroje v streame. Vašu vlastnú obrazovku to nemení.
- **Zvuk:** posiela zvuk hlavného videa, aj keď sú vaše reproduktory vypnuté. Počas vysielania ho môžete prepnúť.

Ostatné nastavenia sú počas vysielania zamknuté. Ak ich chcete zmeniť, zastavte stream.

## Ak to nefunguje

| Správa | Čo robiť |
| --- | --- |
| **Čaká sa na video** | Hlavné video ešte nehrá. Spustite ho v [Video › Zdroj](https://docs.uavmatrix.com/sk/mavcraft/settings/video/#source). |
| **Server odmietol stream. Skontrolujte kľúč streamu** | Skopírujte kľúč znova. Overte, že je to kľúč pre tento kanál a že nebol resetovaný. |
| **Server stále ukončuje spojenie** | Kľúč je nesprávny, alebo živé vysielanie ešte nie je pre kanál zapnuté. |
| **Názov servera sa nenašiel** alebo **Server nie je dostupný** | Skontrolujte adresu servera a internetové pripojenie tohto počítača. Niektoré firemné siete blokujú port 1935 (RTMP). Skúste adresu `rtmps://`. |
| **Internetové pripojenie nestíha** | Znížte **Bitovú rýchlosť**, potom **Veľkosť**. |
| **Tento počítač nestíha vykresľovať stream** | Znížte **Veľkosť** alebo **Snímkovú frekvenciu**, alebo použite **Iba video**. |
| **Prijímač neodpovedá** (SRT) | Skontrolujte adresu a to, či prijímač beží a počúva na tomto porte UDP. |
| **Nesprávne heslo, alebo ho používa iba jedna strana** (SRT) | Na oboch stranách zadajte rovnaké heslo, alebo ho na oboch stranách nechajte prázdne. |
| **Znovu sa pripája** | Spojenie sa prerušilo. MavCraft sa pokúša pripojiť sám. |

Keď vysielate [ukážku](https://docs.uavmatrix.com/sk/mavcraft/connections/#demo), HUD má označenie **DEMO**, aby ho nikto nepovažoval za skutočný let.

Ak chcete obraz poslať namiesto toho programu vo vašej sieti, pozri [Výstup HUD](https://docs.uavmatrix.com/sk/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/go-live/
