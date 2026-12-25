# Idi uživo

> Gde se nalazi ključ prenosa za YouTube, gde ga nalepiti u MavCraft GCS i kako krenuti uživo sa HUD-om preko videa. Takođe Twitch, Facebook, bilo koji RTMP server i SRT.

**Idi uživo** šalje video drona, sa HUD-om iscrtanim preko njega, direktno iz MavCraft-a na YouTube, Twitch, Facebook, vaš server ili prijemnik za emitovanje. Ne treba vam OBS ni drugi program.

Otvorite karticu **Video** na desnoj ivici i otvorite odeljak **Idi uživo**.

## Strim na YouTube

Za YouTube treba vam jedna stvar: **ključ prenosa**. On kaže YouTube-u kom kanalu video pripada.

### 1. Kopirajte ključ prenosa

*Ilustracija YouTube Studio: 1 dugme Create u gornjem desnom uglu sa stavkom Go live u meniju, 2 Stream u meniju levo, 3 polje Stream key sa dugmetom Copy pored njega.*

*Ilustracija Gde se nalazi ključ prenosa u YouTube Studiju.*

1. U MavCraft-u kliknite **Otvori YouTube Studio** u odeljku Idi uživo i prijavite se na svoj kanal.
2. Kliknite **Create** u gornjem desnom uglu, pa **Go live**.
3. Kliknite **Stream** u meniju levo. Prvi put kliknite **Create stream** i unesite naslov.
4. Pored **Stream key**, kliknite **Copy**.

Ne treba vam URL prenosa sa te stranice. MavCraft već zna adresu YouTube-a i šalje video šifrovan.

> **Prvi put na ovom kanalu?**
>
> YouTube može da treba **do 24 sata** da uključi strimovanje uživo, a kanal mora biti potvrđen. Uradite ovo dan ranije, pre nego što vam zatreba. Pogledajte [Počnite sa strimovanjem uživo](https://support.google.com/youtube/answer/2474026) u YouTube pomoći.

### 2. Nalepite u MavCraft i krenite uživo

![Odeljak Idi uživo sa pet numerisanih oznaka: Prenos na postavljen na YouTube, polje Ključ prenosa popunjeno tačkicama, Pošalji postavljen na Video + HUD, protok i narandžasto dugme Idi uživo](https://docs.uavmatrix.com/sr/img/mavcraft/settings/golive-youtube.webp)

1. Postavite **Prenos na** na **YouTube**.
2. Nalepite ključ u **Ključ prenosa** i pritisnite **Enter**. Čuva se u skladištu ključeva ovog računara, pa to radite samo jednom.
3. Izaberite šta da šaljete pod **Pošalji**. **Video + HUD** je uobičajen izbor.
4. Za prvi pokušaj ostavite veličinu i protok kakvi jesu. Pogledajte [Kvalitet slike](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/#quality).
5. Kliknite **Idi uživo**.

### 3. Proverite da ste uživo

![Dno odeljka Idi uživo dok se strimuje: dugme Zaustavi prenos i red sa crvenom tačkom, Uživo, 1280×720, 30 fps, 4.1 Mbit/s, GPU enkoder, zvuk uključen](https://docs.uavmatrix.com/sr/img/mavcraft/settings/golive-live.webp)

Red ispod dugmeta pokazuje **Uživo** kad YouTube prihvati video. To traje nekoliko sekundi.

Crveni čip **UŽIVO** sa vremenom emitovanja ostaje u gornjoj traci na svakoj stranici, pa nikad ne zaboravite da je uključen. Kliknite na njega da se vratite na ova podešavanja.

![Čip UŽIVO sa vremenom emitovanja u gornjoj traci](data:image/webp;base64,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)

YouTube Studio prikazuje sliku nekoliko sekundi kasnije. Ako je **auto-start** isključen za vaš prenos, pritisnite i **Go live** u YouTube Studiju.

Kad završite, kliknite **Zaustavi prenos** u MavCraft-u.

> **Prvo probajte privatno**
>
> Pre probe postavite prenos na **Private** ili **Unlisted** u YouTube Studiju. Gledaoci vide sve što HUD prikazuje.

> **Čuvajte ključ prenosa u tajnosti**
>
> Svako ko ima vaš ključ može da strimuje na vaš kanal. MavCraft nikad ne prikazuje sačuvani ključ, i nikad se ne upisuje u datoteke podešavanja ni u zapise. Ako je ključ procurio, na primer na snimku ekrana, kliknite **Reset** pored njega u YouTube Studiju i nalepite novi u MavCraft.

## Twitch, Facebook i drugi RTMP serveri

![Odeljak Idi uživo sa Prenos na postavljenim na RTMP, adresom servera koja počinje sa rtmps://live.example.com/app i ključem prenosa prikazanim tačkicama](https://docs.uavmatrix.com/sr/img/mavcraft/settings/golive-rtmp.webp)

1. Postavite **Prenos na** na **RTMP**.
2. Upišite adresu **Server** iz tabele ispod.
3. Nalepite **Ključ prenosa** i pritisnite **Enter**.
4. Kliknite **Idi uživo**.

Ako ste dobili jednu dugu adresu sa ključem na kraju, nalepite sve u **Server**. MavCraft prebacuje ključ u njegovo polje.

| Servis | Server | Gde se nalazi ključ |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** prikazan pored ključa | Live Producer › Streaming software |
| Vimeo, Wowza i drugi | RTMP ili RTMPS adresa u podešavanjima događaja | Ista stranica |
| Vaš MediaMTX ili nginx-rtmp server | `rtmp://192.168.1.10/live` | Bilo koje ime, na primer `drone` |

Izaberite adresu koja počinje sa `rtmps://` kad je servis nudi. Video se tada šifruje na putu.

## SRT, za komandni centar ili emitera

SRT ponovo šalje izgubljeni video, pa se bolje snalazi na lošoj mreži od RTMP-a. Koristite ga kad ga prijemnik traži.

![Odeljak Idi uživo sa Prenos na postavljenim na SRT: server 203.0.113.5:9000, ID prenosa i lozinka prikazani tačkicama i kašnjenje 200 ms](https://docs.uavmatrix.com/sr/img/mavcraft/settings/golive-srt.webp)

1. Postavite **Prenos na** na **SRT**.
2. U **Server** upišite adresu i port prijemnika, na primer `203.0.113.5:9000`.
3. Popunite **ID prenosa** i **Lozinka** ako ste ih dobili. Lozinka ima 10 do 79 znakova i šifruje prenos.
4. Postavite **Kašnjenje**. Koristite oko četiri puta vreme povratnog puta do prijemnika, a više na lošoj mreži. 200 ms je dobar početak.
5. Kliknite **Idi uživo**.

Možete nalepiti i celu SRT adresu u **Server**. MavCraft iz nje popunjava ostala polja:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Da biste probali sa [MediaMTX](https://mediamtx.org/) na sopstvenoj mreži, koristite server `192.168.1.10:8890` i ID prenosa `publish:drone`. Zatim otvorite `http://192.168.1.10:8888/drone` u pregledaču da gledate.

## Kvalitet slike

| Internet veza | Veličina | Brzina kadrova | Protok |
| --- | --- | --- | --- |
| Slab 4G, oko 3 Mbit/s uplink | 480p | 25 | 1500 kbit/s |
| Normalan 4G ili 5G, 6 Mbit/s uplink ili više | 720p | 30 | 4000 kbit/s (podrazumevano) |
| Brza, 12 Mbit/s uplink ili više | 1080p | 30 | 8000 kbit/s |

Ovo su dobre polazne tačke. Brzina slanja treba da bude oko jedan i po put veća od protoka, jer veza nikad nije stabilna. YouTube ima svoju listu [preporučenih protoka](https://support.google.com/youtube/answer/2853702).

- **Pošalji:** **Video + HUD** iscrtava instrumente na video. **Samo HUD** šalje instrumente bez slike kamere. **Samo video** prosleđuje sopstveni tok kamere takav kakav jeste, što troši gotovo nimalo procesora.
- **HUD:** **Potpuno** ili **Minimalno** instrumenti u strimu. Ovo ne menja vaš ekran.
- **Zvuk:** šalje zvuk glavnog videa, čak i kad su vaši zvučnici isključeni. Možete ga menjati dok ste uživo.

Ostala podešavanja su zaključana dok ste uživo. Zaustavite strim da biste ih menjali.

## Ako ne radi

| Poruka | Šta da radite |
| --- | --- |
| **Čeka se video** | Glavni video još ne radi. Pokrenite ga pod [Video › Izvor](https://docs.uavmatrix.com/sr/mavcraft/settings/video/#source). |
| **Server je odbio prenos. Proverite ključ prenosa** | Ponovo kopirajte ključ. Proverite da je to ključ za ovaj kanal i da nije resetovan. |
| **Server stalno zatvara vezu** | Ključ je pogrešan, ili strimovanje uživo još nije uključeno za kanal. |
| **Ime servera nije pronađeno** ili **Ne mogu da dosegnem server** | Proverite adresu servera i internet vezu ovog računara. Neke firmine mreže blokiraju port 1935 (RTMP). Probajte adresu `rtmps://`. |
| **Internet veza ne može da isprati** | Smanjite **Protok**, pa **Veličinu**. |
| **Ovaj računar ne može da iscrta prenos dovoljno brzo** | Smanjite **Veličinu** ili **Brzinu kadrova**, ili koristite **Samo video**. |
| **Prijemnik ne odgovara** (SRT) | Proverite adresu i da li prijemnik radi i sluša na tom UDP portu. |
| **Pogrešna lozinka, ili samo jedna strana koristi lozinku** (SRT) | Upišite istu lozinku na obe strane, ili je ostavite praznu na obe. |
| **Ponovo se povezuje** | Veza je prekinuta. MavCraft sam nastavlja da pokušava. |

Kad strimujete [demo](https://docs.uavmatrix.com/sr/mavcraft/connections/#demo), HUD ima oznaku **DEMO**, pa je niko ne uzme za pravi let.

Da biste poslali sliku programu na sopstvenoj mreži, pogledajte [Izlaz HUD-a](https://docs.uavmatrix.com/sr/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/
