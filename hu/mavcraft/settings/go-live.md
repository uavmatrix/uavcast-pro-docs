# Élő közvetítés

> Hol találja a YouTube-streamkulcsát, hová illessze be a MavCraft GCS-ben, és hogyan indítsa el az élő közvetítést úgy, hogy a HUD látszik a videón. Twitch, Facebook, bármely RTMP-kiszolgáló és SRT is.

Az **Élő közvetítés** a drón videóját, a rajta lévő HUD-dal együtt, közvetlenül a MavCraftból küldi a YouTube-ra, a Twitchre, a Facebookra, a saját kiszolgálójára vagy egy közvetítő vevőre. Nincs szükség OBS-re vagy más programra.

Nyissa meg a **Videó** fület a jobb szélen, és nyissa meg az **Élő közvetítés** szakaszt.

## Közvetítés YouTube-ra

Egy dologra van szüksége a YouTube-tól: a **streamkulcsára**. Ez mondja meg a YouTube-nak, melyik csatornához tartozik a videó.

### 1. A streamkulcs másolása

*Ábra a YouTube Studióról: 1 a Create gomb a jobb felső sarokban, a menüjében Go live, 2 a Stream a bal oldali menüben, 3 a Stream key mező mellett egy Copy gomb.*

*Ábra Hol található a streamkulcs a YouTube Studióban.*

1. A MavCraftban kattintson az Élő közvetítés szakaszban a **YouTube Studio megnyitása** gombra, és jelentkezzen be a csatornájára.
2. Kattintson a jobb felső sarokban lévő **Create** gombra, majd a **Go live** elemre.
3. Kattintson a bal oldali menü **Stream** elemére. Első alkalommal kattintson a **Create stream** gombra, és adjon neki címet.
4. A **Stream key** mellett kattintson a **Copy** gombra.

Azon az oldalon a stream URL-re nincs szükség. A MavCraft már ismeri a YouTube címét, és titkosítva küldi a videót.

> **Először használja ezt a csatornát?**
>
> A YouTube **akár 24 órát** is igénybe vehet, míg bekapcsolja az élő közvetítést, és a csatornát igazolni kell. Ezt a szükséges nap előtt tegye meg. Lásd: [Az élő közvetítés első lépései](https://support.google.com/youtube/answer/2474026) a YouTube Súgóban.

### 2. Illessze be a MavCraftba, és indítsa el a közvetítést

![Az Élő közvetítés szakasz öt számozott jelöléssel: a Közvetítés ide beállítás YouTube értékre, a Streamkulcs mező pöttyökkel kitöltve, a Küldés beállítás Videó + HUD értékre, a bitráta, és a narancssárga Élő közvetítés indítása gomb](https://docs.uavmatrix.com/hu/img/mavcraft/settings/golive-youtube.webp)

1. Állítsa a **Közvetítés ide** beállítást **YouTube** értékre.
2. Illessze be a kulcsot a **Streamkulcs** mezőbe, és nyomja meg az **Enter** billentyűt. A kulcs ennek a számítógépnek a kulcstartójában mentődik, ezért ezt csak egyszer kell megtennie.
3. Válassza ki, mit **Küldés**: a **Videó + HUD** a szokásos.
4. Első próbára hagyja a méretet és a bitrátát úgy, ahogy vannak. Lásd: [Képminőség](https://docs.uavmatrix.com/hu/mavcraft/settings/go-live/#quality).
5. Kattintson az **Élő közvetítés indítása** gombra.

### 3. Ellenőrizze, hogy élőben van-e

![Az Élő közvetítés szakasz alja közvetítés közben: a Közvetítés leállítása gomb, és egy sor piros ponttal: Élő, 1280×720, 30 fps, 4.1 Mbit/s, GPU-kódoló, hang be](https://docs.uavmatrix.com/hu/img/mavcraft/settings/golive-live.webp)

A gomb alatti sor akkor mutatja az **Élő** feliratot, amikor a YouTube elfogadta a videót. Ez néhány másodpercet vesz igénybe.

A piros **LIVE** jelvény az eltelt idővel minden oldalon megmarad a felső sávban, így sosem felejti el, hogy be van kapcsolva. Kattintson rá, hogy visszatérjen ezekhez a beállításokhoz.

![A LIVE jelvény az eltelt idővel a felső sávban](data:image/webp;base64,UklGRvIKAABXRUJQVlA4IOYKAADQRACdASpYAkwAPm00lkikIqUiJHHaSKANiWVu/E7IJaZn+A/EDZjfOfi57OV1dubtOjzds+eH/OeoDzAP1a6RnmG/aH9mfdw/1XrG9AD9c+tL9BPy0/3L+D/+z/7P9sPaJ//+s2ebf75+KHhP/lfyV67Hz/7EaB/8j+vv5L7Yfan/I+DvAC9Zf4zevQBfnP9f72f+19EO5a/4fHM0A/5T/dfQz/6/8n/XfTv9Rf973C/1c/6/rve0oidr/XnTtf686dr/XnTtf686dCZYnDPosYlkxuarEgFkk1hRDf+pR8Kl7pc8wu0/TvBJjy3QoZfammO9g1SNQzBR0qbYdFC0wa+64p+ho9RdmqrR4Ikk962UW6Qw36YPyyhWz0v5MiEEDCF2bmN/lVacxz0uT8zsHtBv+W7k05rPeIpWaqht9vXPeoPaoyKQeR1E71Svg9Vn+6Cuh1gePpFHezo8v/0cLJYfxeZ9FQR8kwuQmfh96fb+0484LgkIDdY4QNGV6q6I01c+dNIwD8pSex8HO9vQXqKGm5AS8Ku6LFzKDVznkBVuHfNoyYfFKMt5h7HOAxdNuuljTSNnyXocikqYy4KK2zORnSEqwDTrVmi34uU8suVkohmBIGIGNm0WQM0rdNAod/myImU68y64MgIzKcx7LnCzklxW3ga0riZ35qJN/7Uf87EHaE0IpdVagpbUDSXZTWLEDnxJe/6eW+yKNuI16pQSqGgERxon6aABrHRAAP77eMAAAhgg2BjpTy1W8UHhORsruoukwQY+guVWIVeXLV3vNgCanAw8YhLczc/wjNy6GbGmdmzjcr6WPD9VKVs+FrJePPuyP897x3y+/T23hK+1U6Fh0FgT+B8HisQ3Z8ZiPR8LPdJ3ZZzUBNDG4HVuM07+6ax8jy1HlptqtfCT1PyOmuGjEjwdBvnMTRSws+Cx10e0qs4d8OdGaHDtnFrTniauOVEgHUmnPVAv/zFpY3NdbfF9cILp/CnNtj836AzfiddUBKM5eSfQYG41/Jye+VUmIW48x/Sy57RqombcGUf8vCe1ht3kQTTu10FIn8/sxgPQ4F6+NOxwd8e7OYaoChx89y3YNew+1V0EdJjY66Q6ofoe1rTSueESWCbNHAZ22ZGvf8j4Jwf7RviUtTlKZ3zjXHMUhuNpIYIMu2bbjIVW3Vi6ppzj2yAxLurZR0ZKwczIhN5IEeDWcqxrm1z4xVfkkiNtPQBpQ0xbSACrQJTvs1q4cGlLA2omaFOj76DdBfLs9V02qdHliYrJNDOSFtgqSJdJltoEdKNupCfzEuQm1uCR8h8fxHVAoGYo14Q9U+koGJzLuFcHO4BBJm693goiq+68iNzPXQC9Oyp9h0TEMFHrwJ305/5cqtIXk819RREifiNtPmv8QJI9wD60UFUSVg+2Z0EqOEjVin9iMM4e557JBSEuZAnf1gVqiU+IyPp6jyuYtpCg3LO5+hbNGeBerdNowAjS01NGMFpeuGnK2qg/i4t/VTSWt9PMcXdc7sdo9hbOqF9grkTDcfK/YqNgu8sYZwbwm1rAR9Wv0y/D/u9XNZvd+BV27+2SKVaokT9p3jZIRWD9MZb313O+MS8NfgnNTdI0PIrr90gKGezvlqLNeYVIWZT5GY2DoXS5So7bcv0RAx02snfC1H2/d76sJ+CLt+LUvL5QnNcrm4jXWc2iZzQmTg6X8DwyoagG670sHE/cfxC6zCIpV/Vly2ruidRZVOn8KvfCFTAPjypoNbPDqhwq+w9Rvjkgo/dErgPmY3df3EpkMlR7CzdwMKoW8NH5BC0J6/RWrDVS4cWuayEJj3+1QM08mIzGcnvu+uG63zHs6fhpRGW3dwb/DjFyaQLvezuoqnMe4X+D3w+uBmEaKp6coUzTqA7NGk/EHQM2excFPNmRgowyuaSsYS5ReouUwb76YzXo8LE6Ic7t8hbQJshP55gK82lqvaKuNUmTmAuw0krDfu9+OYHN0jwMX8ezSh6ZD8vb17pvj4JoRm2MdcKa9AKrz4m0MkOGebyb368uIafsynxYFsBGYNDAcGQWveKeFffaN0JG+ZTRPBJ9GkdtNEFgmzyPSn7sx7lsXd8NIApeu9koXibM3CQEyayUQlv9PDyNQnARfsjS9v8k7WtP4UH0djpOTUyzsF5iJhNDiohImLAfN7m7Ub3dUpG2suLja08TCe/81l34BZ1pnOthtXHzy2lU03fIp97d5WedUHf/RAijpBYQefiqHEiGrfigpdVp7hZo1JA/XqS2IyPtaKf+fKjrWuwPKSTP4IaEQXOf+y13BecKy2NXeRgngVGkdzL+Wn48P4a0JdewkxPBhuNfqeTPr1YlOkjcPHqPrxUdH/E+xzU7sf8HNaxDwaMadO1i1LQMk16hZBhNFyYIs6pLVEA/4cfzS8X2Tnh6Y2UTVLt9C3wqIfJMPqMbYbwTHQDsDwfGk8vW9tdpuZv20xdlxA7okHnl3Wd69aJMPu1KQF3gEQ0VXgi8G80Rjw34wEkxljdvYpMW4TiBqykDULBJ6ZIVTH5UUcz9JcU+Wj1GYAIbzh+8/s9cKvowU/GnrZwh/QoXlnQo58bRmGxWq7Bfpvqx9pj/30Yfuvq5+OkFiWRjaMD5PobJ8shJC4RCOxL/Pm/ESynjTexsgOhedF0bFbW7rKgMVZuVmnA0D/pTtQl47Z2c11ELPlPvKHSkac7hcfQgedczl2lfol7Q6B11ur1xMCsU1531rmhhiGorj3PqrLdm6aNdctPzYBjVe8wDdWDga2N1rdzhZ7NPOUASS6x9veZJf7jbPY+vEL7ocgKDiMSU/4LrD++gRxETUuVqZBU0WM1Bze0WJvIQhzapM9LqI9ZsSqm7yU9AW+8h9mCC2ydHKZKYqBxtBUqZxTPmkjs96gTgEeTWu47b/BD9cedmLJvjJ7mvgll4mA/71UIJWdcgk/XAsp1mh/gHnshK/Gbw7k2w3LwbvxyC0rpNUnVZnqxDhvVtkBrO/6vkUzxlu666QVi2zkzg/QUZxygL0/Sa9vInz/CoO3ta6+Ju6OD8AVKbItzlZMduWNdUIkYJLZkBy7MYwqMAyeKb9oGUUs2fL4LzwrxuIOCpSnvcLqzt9hU8XdgKsQX51XFLcKUc2DG9PrEA5u5hzL9DH0ykwVUAnRDQV1iiWxPUJvoM5b8cPIqVA+BL0Dgeb/2tfIPAr38UXZ96VMbXY6Ru4ws1NDtsof4qgdKmY9/GCARbT+e2TcjkysbBaDk3RxBntwIaPWHsu5IbCP3fdrNIQRBNIku5Hf8ymYpsmf2nc61Gm9EEvKNYwvyQSjjdU6MGuNLg+X2HfgsTYycv1kmHx7HaqeTqhui/KG0s8Tbz5ct9nVp4tWHqS01bREIg3nUWqd16PWBdL2Utrnt8HmazQYpCeqz/LxPjyuYHonFzpEUw0ik2+TPDQnHWX97a60N7rAFkq8GCzfiq+lcXzRS4OIuODZujN9VKyK0P/826mKifwkp9yPti++utXNGJF7hhNTJcl/XnhoHgmONboqQfEE2DAVEvuQqzUm8um5ZcrHeAwANALJ1YmyjXVwy4Evb5SC26/QolOf9YmVMmeI9ww4ipVL09XkW0v3TnihgOxE/aI3KEDZkX5BNmfqbEJ0WcXhjrWTJeIwo/rgHeF602CnrSN7iAQvZyLPpEDJsxTLrSc4Ml90fQAAAAc3gvOvC3KjmM9fpgLxMwAAA=)

A YouTube Studio néhány másodperccel később mutatja a képet. Ha a streamhez ki van kapcsolva az **auto-start**, a YouTube Studióban is nyomja meg a **Go live** gombot.

Ha végzett, kattintson a **Közvetítés leállítása** gombra a MavCraftban.

> **Próbálja ki előbb privátban**
>
> Tesztelés előtt állítsa be a közvetítést **Private** vagy **Unlisted** módra a YouTube Studióban. A nézők mindent látnak, amit a HUD megjelenít.

> **Tartsa titokban a streamkulcsot**
>
> Bárki, akinek megvan a kulcsa, közvetíthet a csatornájára. A MavCraft soha nem mutatja a mentett kulcsot, és azt sosem írja be beállítási fájlba vagy naplóba. Ha egy kulcs kiszivárgott, például egy képernyőképen, kattintson mellette a YouTube Studióban a **Reset** gombra, és illessze be az újat a MavCraftba.

## Twitch, Facebook és más RTMP-kiszolgálók

![Az Élő közvetítés szakasz, a Közvetítés ide értéke RTMP, egy rtmps://live.example.com/app kezdetű kiszolgálócím, a streamkulcs pöttyökként](https://docs.uavmatrix.com/hu/img/mavcraft/settings/golive-rtmp.webp)

1. Állítsa a **Közvetítés ide** beállítást **RTMP** értékre.
2. Írja be a **Kiszolgáló** címet az alábbi táblázatból.
3. Illessze be a **Streamkulcsot**, és nyomja meg az **Enter** billentyűt.
4. Kattintson az **Élő közvetítés indítása** gombra.

Ha egy hosszú címet kapott, amelynek végén a kulcs van, illessze be az egészet a **Kiszolgáló** mezőbe. A MavCraft a kulcsot saját mezőjébe helyezi át.

| Szolgáltatás | Kiszolgáló | Hol találja a kulcsot |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | A kulcs mellett látható **Server URL** | Live Producer › Streaming software |
| Vimeo, Wowza és mások | Az RTMP- vagy RTMPS-cím az esemény beállításaiban | Ugyanaz az oldal |
| Saját MediaMTX- vagy nginx-rtmp-kiszolgáló | `rtmp://192.168.1.10/live` | Bármilyen név, például `drone` |

Ha a szolgáltatás kínálja, válasszon `rtmps://` kezdetű címet. Ekkor a videó útközben titkosítva van.

## SRT parancsnoki központnak vagy közvetítőnek

Az SRT az elveszett videót újraküldi, ezért gyengébb hálózatot jobban elvisel, mint az RTMP. Akkor használja, ha a vevő ezt kéri.

![Az Élő közvetítés szakasz, a Közvetítés ide értéke SRT: kiszolgáló 203.0.113.5:9000, a Stream ID és a Jelmondat pöttyökként, késleltetés 200 ms](https://docs.uavmatrix.com/hu/img/mavcraft/settings/golive-srt.webp)

1. Állítsa a **Közvetítés ide** beállítást **SRT** értékre.
2. A **Kiszolgáló** mezőbe írja be a vevő gépnevét és portját, például `203.0.113.5:9000`.
3. Ha megkapta, töltse ki a **Stream ID** és a **Jelmondat** mezőt. A jelmondat 10 és 79 karakter közötti hosszúságú, és titkosítja az adatfolyamot.
4. Állítsa be a **Késleltetést**. Nagyjából a vevőig tartó oda-vissza idő négyszeresét használja, gyenge hálózaton ennél többet. A 200 ms jó kiindulópont.
5. Kattintson az **Élő közvetítés indítása** gombra.

A **Kiszolgáló** mezőbe egy teljes SRT-címet is beilleszthet. A MavCraft ebből kitölti a többi mezőt:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Ha a saját hálózatán, a [MediaMTX](https://mediamtx.org/) segítségével szeretne tesztelni, használja a `192.168.1.10:8890` kiszolgálót és a `publish:drone` streamazonosítót. Ezután a megtekintéshez nyissa meg a `http://192.168.1.10:8888/drone` címet böngészőben.

## Képminőség

| Az internetkapcsolata | Méret | Képkockasebesség | Bitráta |
| --- | --- | --- | --- |
| Gyenge 4G, kb. 3 Mbit/s feltöltés | 480p | 25 | 1500 kbit/s |
| Normál 4G vagy 5G, legalább 6 Mbit/s feltöltés | 720p | 30 | 4000 kbit/s (az alapértelmezett) |
| Gyors, legalább 12 Mbit/s feltöltés | 1080p | 30 | 8000 kbit/s |

Ezek jó kiindulópontok. A feltöltési sebességének nagyjából másfélszeresnek kell lennie a bitrátánál, mert a kapcsolat sosem egyenletes. A YouTube-nak saját listája van az [ajánlott bitrátákról](https://support.google.com/youtube/answer/2853702).

- **Küldés:** a **Videó + HUD** a műszereket rajzolja a videóra. A **Csak HUD** a műszereket küldi kameraképek nélkül. A **Csak videó** a kamera saját adatfolyamát változatlanul továbbítja, ami szinte semmilyen processzort nem használ.
- **HUD:** a **Teljes** vagy a **Minimális** műszerek a közvetítésben. Ez nem változtatja meg a saját képernyőjét.
- **Hang:** a fő videó hangját küldi, akkor is, ha az Ön hangszórói ki vannak kapcsolva. Élő közvetítés közben is átkapcsolhatja.

A többi beállítás élő közvetítés közben zárolva van. A módosításhoz állítsa le a közvetítést.

## Ha nem működik

| Üzenet | Mit tegyen |
| --- | --- |
| **Várakozás a videóra** | A fő videó még nem megy. Indítsa el a [Videó › Forrás](https://docs.uavmatrix.com/hu/mavcraft/settings/video/#source) alatt. |
| **A kiszolgáló elutasította az adást. Ellenőrizze a streamkulcsot** | Másolja ki újra a kulcsot. Ellenőrizze, hogy ehhez a csatornához tartozik-e, és nem lett-e visszaállítva. |
| **A kiszolgáló folyamatosan bontja a kapcsolatot** | A kulcs hibás, vagy az élő közvetítés még nincs bekapcsolva a csatornán. |
| **A kiszolgáló neve nem található** vagy **A kiszolgáló nem érhető el** | Ellenőrizze a kiszolgáló címét, és ennek a számítógépnek az internetkapcsolatát. Egyes vállalati hálózatok blokkolják az 1935-ös portot (RTMP). Próbáljon `rtmps://` címet. |
| **Az internetkapcsolat nem bírja a tempót** | Csökkentse a **Bitrátát**, majd a **Méretet**. |
| **Ez a számítógép nem bírja elég gyorsan kirajzolni az adatfolyamot** | Csökkentse a **Méretet** vagy a **Képkockasebességet**, vagy használja a **Csak videó** beállítást. |
| **A vevő nem válaszol** (SRT) | Ellenőrizze a címet, és hogy a vevő fut-e, és figyel-e azon az UDP-porton. |
| **Hibás jelmondat, vagy csak az egyik oldal használ jelmondatot** (SRT) | Mindkét oldalon ugyanazt a jelmondatot írja be, vagy mindkét oldalon hagyja üresen. |
| **Újracsatlakozás** | A kapcsolat megszakadt. A MavCraft magától újrapróbálkozik. |

Ha a [demót](https://docs.uavmatrix.com/hu/mavcraft/connections/#demo) közvetíti, a HUD **DEMO** jelzést kap, hogy senki ne higgye valódi repülésnek.

Ha inkább a saját hálózatán lévő programnak küldené a képet, lásd: [HUD-kimenet](https://docs.uavmatrix.com/hu/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/go-live/
