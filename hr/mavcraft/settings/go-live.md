# Idi uživo

> Gdje pronaći ključ prijenosa na YouTubeu, gdje ga zalijepiti u MavCraft GCS i kako krenuti uživo s HUD-om preko videa. Također Twitch, Facebook, bilo koji RTMP poslužitelj i SRT.

**Idi uživo** šalje video drona, s HUD-om nacrtanim preko njega, izravno iz MavCraft-a na YouTube, Twitch, Facebook, vlastiti poslužitelj ili prijemnik za prijenos. Ne trebate OBS ni neki drugi program.

Otvorite karticu **Video** na desnom rubu i otvorite odjeljak **Idi uživo**.

## Prijenos na YouTube

Trebate jednu stvar s YouTubea: svoj **ključ prijenosa**. On YouTubeu govori kojem kanalu video pripada.

### 1. Kopirajte ključ prijenosa

*Ilustracija YouTube Studija: 1 gumb Create u gornjem desnom kutu s Go live u izborniku, 2 Stream u izborniku lijevo, 3 polje Stream key s gumbom Copy uz njega.*

*Ilustracija Gdje se nalazi ključ prijenosa u YouTube Studiju.*

1. U MavCraftu kliknite **Otvori YouTube Studio** u odjeljku Idi uživo i prijavite se na svoj kanal.
2. Kliknite **Stvori** u gornjem desnom kutu, zatim **Idi uživo**.
3. Kliknite **Prijenos** u izborniku s lijeve strane. Prvi put kliknite **Stvori prijenos** i upišite naslov.
4. Pored **Ključ prijenosa** kliknite **Kopiraj**.

Na toj stranici vam ne treba URL prijenosa. MavCraft već zna YouTubeovu adresu i šalje video šifrirano.

> **Prvi put na ovom kanalu?**
>
> YouTubeu može trebati **do 24 sata** da uključi prijenos uživo, a kanal mora biti potvrđen. Učinite to dan prije nego što vam treba. Vidi [Početak rada s prijenosom uživo](https://support.google.com/youtube/answer/2474026) u YouTube pomoći.

### 2. Zalijepite ga u MavCraft i krenite uživo

![Odjeljak Idi uživo s pet brojčanih oznaka: Prenesi na postavljen na YouTube, polje Ključ prijenosa ispunjeno točkicama, Pošalji postavljen na Video + HUD, bitni protok i narančasti gumb Idi uživo](https://docs.uavmatrix.com/hr/img/mavcraft/settings/golive-youtube.webp)

1. Postavite **Prenesi na** na **YouTube**.
2. Zalijepite ključ u **Ključ prijenosa** i pritisnite **Enter**. Sprema se u privjesak za ključeve ovog računala, pa to radite samo jednom.
3. Odaberite što ćete **Poslati**. **Video + HUD** je uobičajeno.
4. Za prvi pokušaj ostavite veličinu i bitni protok kakvi jesu. Vidi [Kvaliteta slike](https://docs.uavmatrix.com/hr/mavcraft/settings/go-live/#quality).
5. Kliknite **Idi uživo**.

### 3. Provjerite jeste li uživo

![Dno odjeljka Idi uživo dok se prenosi: gumb Zaustavi prijenos i redak s crvenom točkom, Uživo, 1280×720, 30 fps, 4,1 Mbit/s, GPU enkoder, zvuk uključen](https://docs.uavmatrix.com/hr/img/mavcraft/settings/golive-live.webp)

Redak ispod gumba pokazuje **Uživo** kad je YouTube prihvatio video. To traje nekoliko sekundi.

Crveni čip **UŽIVO** s vremenom u eteru ostaje u gornjoj traci na svakoj stranici, pa nikad ne zaboravite da je prijenos uključen. Kliknite ga da se vratite na ove postavke.

![Čip UŽIVO s vremenom u eteru u gornjoj traci](data:image/webp;base64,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)

YouTube Studio prikazuje sliku nekoliko sekundi kasnije. Ako je **automatsko pokretanje** isključeno za vaš prijenos, pritisnite i **Idi uživo** u YouTube Studiju.

Kad završite, u MavCraftu kliknite **Zaustavi prijenos**.

> **Prvo isprobajte privatno**
>
> Prije probe postavite prijenos na **Privatno** ili **Nepopisano** u YouTube Studiju. Gledatelji vide sve što HUD prikazuje.

> **Ključ prijenosa čuvajte u tajnosti**
>
> Svatko tko ima vaš ključ može prenositi na vaš kanal. MavCraft nikad ne prikazuje spremljeni ključ i nikad ga ne zapisuje u datoteke postavki ni zapise. Ako je ključ procurio, na primjer na snimci zaslona, kliknite **Vrati** pored njega u YouTube Studiju i zalijepite novi u MavCraft.

## Twitch, Facebook i drugi RTMP poslužitelji

![Odjeljak Idi uživo s Prenesi na postavljenim na RTMP, adresa poslužitelja koja počinje s rtmps://live.example.com/app i ključ prijenosa prikazan točkicama](https://docs.uavmatrix.com/hr/img/mavcraft/settings/golive-rtmp.webp)

1. Postavite **Prenesi na** na **RTMP**.
2. Upišite adresu **Poslužitelj** iz tablice ispod.
3. Zalijepite **Ključ prijenosa** i pritisnite **Enter**.
4. Kliknite **Idi uživo**.

Ako ste dobili jednu dugu adresu s ključem na kraju, zalijepite sve u **Poslužitelj**. MavCraft prebacuje ključ u vlastito polje.

| Usluga | Poslužitelj | Gdje naći ključ |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL** prikazan pored ključa | Live Producer › Streaming software |
| Vimeo, Wowza i drugi | RTMP ili RTMPS adresa u postavkama događaja | Ista stranica |
| Vaš MediaMTX ili nginx-rtmp poslužitelj | `rtmp://192.168.1.10/live` | Bilo koje ime, na primjer `drone` |

Kad usluga nudi, odaberite adresu koja počinje s `rtmps://`. Video se tada šifrira na putu.

## SRT, za zapovjedni centar ili emitera

SRT ponovno šalje izgubljeni video, pa se bolje nosi sa slabom mrežom nego RTMP. Koristite ga kad to traži prijemnik.

![Odjeljak Idi uživo s Prenesi na postavljenim na SRT: poslužitelj 203.0.113.5:9000, ID prijenosa i pristupna fraza prikazani točkicama te kašnjenje 200 ms](https://docs.uavmatrix.com/hr/img/mavcraft/settings/golive-srt.webp)

1. Postavite **Prenesi na** na **SRT**.
2. U **Poslužitelj** upišite host i port prijemnika, na primjer `203.0.113.5:9000`.
3. Upišite **ID prijenosa** i **Pristupnu frazu** ako ste ih dobili. Pristupna fraza ima od 10 do 79 znakova i šifrira prijenos.
4. Postavite **Kašnjenje**. Koristite otprilike četiri puta veće vrijeme povratnog puta do prijemnika, a više na lošoj mreži. Za početak je dobro 200 ms.
5. Kliknite **Idi uživo**.

Cijelu SRT adresu možete zalijepiti i u **Poslužitelj**. MavCraft iz nje popunjava ostala polja:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Za probu s [MediaMTX-om](https://mediamtx.org/) na vlastitoj mreži koristite poslužitelj `192.168.1.10:8890` i ID prijenosa `publish:drone`. Zatim u pregledniku otvorite `http://192.168.1.10:8888/drone` da gledate.

## Kvaliteta slike

| Vaša internetska veza | Veličina | Brzina sličica | Bitni protok |
| --- | --- | --- | --- |
| Slab 4G, oko 3 Mbit/s za slanje | 480p | 25 | 1500 kbit/s |
| Običan 4G ili 5G, 6 Mbit/s ili više za slanje | 720p | 30 | 4000 kbit/s (zadano) |
| Brza veza, 12 Mbit/s ili više za slanje | 1080p | 30 | 8000 kbit/s |

To su dobre polazne točke. Brzina slanja trebala bi biti otprilike jedan i pol puta veća od bitnog protoka, jer veza nikad nije stabilna. YouTube ima vlastiti popis [preporučenih bitnih protoka](https://support.google.com/youtube/answer/2853702).

- **Pošalji:** **Video + HUD** crta instrumente preko videa. **Samo HUD** šalje instrumente bez slike kamere. **Samo video** prosljeđuje vlastiti tok kamere kakav jest, što troši gotovo nimalo procesora.
- **HUD:** **Potpuno** ili **Minimalno** instrumenti u prijenosu. Ovo ne mijenja vaš vlastiti zaslon.
- **Zvuk:** šalje zvuk glavnog videa, čak i dok su vaši zvučnici isključeni. Možete ga mijenjati dok ste uživo.

Ostale postavke su zaključane dok ste uživo. Zaustavite prijenos da ih promijenite.

## Ako ne radi

| Poruka | Što učiniti |
| --- | --- |
| **Čekanje videa** | Glavni video još ne svira. Pokrenite ga pod [Video › Izvor](https://docs.uavmatrix.com/hr/mavcraft/settings/video/#source). |
| **Poslužitelj je odbio prijenos. Provjerite ključ prijenosa** | Ponovno kopirajte ključ. Provjerite da je to ključ za ovaj kanal i da nije vraćen na zadano. |
| **Poslužitelj stalno zatvara vezu** | Ključ je pogrešan ili prijenos uživo još nije uključen za kanal. |
| **Naziv poslužitelja nije pronađen** ili **Poslužitelj nije dostupan** | Provjerite adresu poslužitelja i internetsku vezu ovog računala. Neke tvrtkovne mreže blokiraju port 1935 (RTMP). Pokušajte adresu `rtmps://`. |
| **Internetska veza ne može pratiti** | Smanjite **Bitni protok**, pa **Veličinu**. |
| **Ovo računalo ne može dovoljno brzo iscrtavati prijenos** | Smanjite **Veličinu** ili **Brzinu sličica**, ili koristite **Samo video**. |
| **Prijemnik ne odgovara** (SRT) | Provjerite adresu i je li prijemnik pokrenut i sluša na tom UDP portu. |
| **Kriva pristupna fraza ili je samo jedna strana koristi** (SRT) | Upišite istu pristupnu frazu na obje strane ili je ostavite praznu na obje. |
| **Ponovno povezivanje** | Veza je prekinuta. MavCraft sam nastavlja pokušavati. |

Kad prenosite [demo](https://docs.uavmatrix.com/hr/mavcraft/connections/#demo), HUD ima žig **DEMO**, pa ga nitko ne može zamijeniti za pravi let.

Ako sliku želite poslati programu na vlastitoj mreži, vidi [HUD izlaz](https://docs.uavmatrix.com/hr/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/go-live/
