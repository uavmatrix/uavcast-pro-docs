# Megosztási hivatkozás és adatvédelem

> A MavCraft GCS megosztási hivatkozás működése: végpontok közötti titkosítás a számítógépén, a view.uavmatrix.com-on lévő UAVmatrix átjátszó, amely nem olvashatja az adatait, csak megtekintő nézők, a hivatkozás lejárta, és pontosan mi tárolódik és mi nem (GDPR).

A **Megosztás** panel privát webes hivatkozást készít a térképéhez és a kiválasztott járművekhez. Akinek elküldi a hivatkozást, az böngészőben, telefonon vagy számítógépen élőben nézheti, telepítés nélkül. A nézők semmit nem tudnak irányítani.

Ez az oldal leírja, hogyan működik a hivatkozás, ki üzemelteti a szervert, amelyen keresztül megy, és pontosan mi tárolódik, és mi nem.

## Hivatkozás készítése

Nyissa meg a **Megosztás** fület a Repülés nézet jobb szélén, és válassza ki:

- **Cím:** az oldal tetején jelenik meg.
- **Járművek:** minden jármű, beleértve a később csatlakozókat is, vagy csak a kiválasztottak.
- **Mit oszt meg:** pozíció és nyomvonal, magasság és sebesség, állapot, misszió és geokerítés, videó, valamint home pozíció. A home alapértelmezés szerint ki van kapcsolva. Amit kihagy, azt soha nem küldi el.
- **Videóminőség:** Auto, Alacsony, Közepes vagy Magas.
- **A link lejár ennyi után:** 1, 4, 8 vagy 24 óra. Megosztás közben hozzáadhat egy órát, összesen legfeljebb 24 óráig.
- **Egyszerre nézők száma:** alapértelmezés szerint 25, legfeljebb 100.
- **Megosztás folytatása a MavCraft újraindítása után:** a hivatkozás a számítógépe kulcstartójában marad meg, és a MavCraft újraindításakor visszatér. Enélkül a hivatkozás körülbelül 10 perccel a MavCraft bezárása után lejár. Ezzel körülbelül 1 óra után.

Nyomja meg a **Megosztás indítása** gombot, majd másolja ki a hivatkozást, vagy jelenítse meg a QR-kódját. A **Megosztás leállítása** azonnal véget vet a hivatkozásnak mindenki számára.

## Működés

![A MavCraft a nézetet a számítógépén titkosítja, és zárt adatot küld a view.uavmatrix.com-on lévő UAVmatrix átjátszónak. Az átjátszó továbbadja a hivatkozást megnyitó böngészőknek. A kulcs csak abban a hivatkozásban utazik, amelyet Ön küld el.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **A MavCraft titkot készít** a számítógépén: 22 véletlen karakter. Ebből két dolgot származtat: egy **csatornaazonosítót**, amely megmondja az átjátszónak, melyik hivatkozásról van szó, és egy **AES-256-GCM kulcsot**, amely lezárja az adatot.
2. **A MavCraft mindent a számítógépén titkosít**, a járműveket, a missziót, a geokerítéseket és a videót, mielőtt bármi elhagyná azt.
3. **A zárt adat a UAVmatrix átjátszóhoz megy** a `view.uavmatrix.com` címen, amely továbbadja mindenkinek, aki ezt a hivatkozást nézi. Az átjátszó csak a csatornaazonosítót ismeri. A kulcsot soha nem kapja meg, így nem olvashatja a pozíciókat, neveket, videót vagy bármi mást, amit megoszt.
4. **A hivatkozást Ön küldi el**, csevegésben, e-mailben vagy QR-kódon. Így néz ki: `https://view.uavmatrix.com/#…`. A kulcs a `#` utáni részben van. A böngészők soha nem küldik ezt a részt szervernek, így a kulcs nem jut el az átjátszóhoz, a Cloudflare-hez vagy a közöttük lévő bárkihez.
5. **A böngésző a hivatkozás kulcsával feloldja az adatot**, és megjeleníti a térképet, a járműveket és a videót.

### Csak megtekintés

A néző böngészője csak egy dolgot küldhet vissza: egy életben tartó pinget. Megosztási hivatkozáson keresztül nem lehet parancsot küldeni, beállítást módosítani vagy a járművet elérni. A MavCraft maga csak arról értesül, hányan néznek, és mikor ér véget a hivatkozás.

### A hivatkozás lejárta

A hivatkozás akkor ér véget, ha megnyomja a **Megosztás leállítása** gombot, ha lejárt az ideje (legfeljebb 24 óra), vagy ha a MavCraft 10 percig nincs jelen (1 óra a **Megosztás folytatása a MavCraft újraindítása után** beállítással). Ezután az oldal azt mutatja, hogy a hivatkozás véget ért. Véget ért hivatkozást senki nem nyithat meg újra, és nem is állíthatja vissza, ezért ha újra meg akar osztani, készítsen új hivatkozást.

### Ki üzemelteti az átjátszót

Az átjátszót a **UAVmatrix** üzemelteti, amelyet a **Kodea Solutions Egeland ENK** (Norvégia, szervezeti szám: 911 782 162) működtet. A szerver a **Hetzner Online GmbH**-tól bérelt géptől fut, előtte a **Cloudflare** védi a támadások ellen. A Cloudflare és a Hetzner is csak titkosított megosztási adatot lát, ugyanúgy, mint az átjátszó.

Az átjátszó az UAVmatrix szolgáltatás része. A MavCraft maga ingyenes és nyílt forráskódú, a titkosító kód pedig a nyilvános [MavCraft-tárolóban](https://github.com/uavmatrix/mavcraft) található (`crates/mavcraft-share`).

## Adatvédelem és GDPR

A megosztási hivatkozást úgy építettük meg, hogy **ne lássuk, mit oszt meg**. Nem tárolunk személyes adatot a megosztóról vagy a nézőkről. A szolgáltatás működtetéséhez és a visszaélések elleni védelemhez az átjátszó kezel kis mennyiségű technikai adatot, amelyet itt teljes egészében felsorolunk.

### Amit az átjátszó nem lát

- A járművek pozíciói, nyomvonalai, magasságai, nevei, missziói, geokerítései, home pozíciója vagy videója. Ezek egy olyan kulccsal vannak titkosítva, amely nálunk soha nincs meg.
- A hivatkozás kulcsa vagy a teljes hivatkozás.
- A megosztás címe.

### Amit az átjátszó nyitott hivatkozás alatt megőriz

- Minden nyitott hivatkozás **csatornaazonosítója**, a titkos token hash-e, amellyel a MavCraft kezeli, az elkészítés ideje, a lejárat ideje és a nézőkorlát. Ez a szerver lemezére (`shares.json`) csak azért kerül mentésre, hogy az átjátszó újraindulása után a nyitott hivatkozások tovább működjenek. Nem tartalmaz kulcsot, és semmit Önről. A hivatkozás lejártakor törlődik.
- **Egy lejárt hivatkozás azonosítója** a lejárat után legfeljebb 25 óráig, hogy senki ne nyithasson új hivatkozást ugyanazzal az azonosítóval. Utána törlődik.
- **A legfrissebb titkosított képkocka** minden fajtából (járművek, misszió, nyomvonalak), csak a memóriában, hogy a hivatkozást megnyitó azonnal lássa a térképet. Ez továbbra is titkosított, és a hivatkozás lejártakor eltűnik.
- **IP-címek, csak a memóriában,** hogy korlátozzák, hány hivatkozást készíthet egy cím óránként, és hány nézetet nyithat meg egyszerre. Soha nem kerülnek lemezre vagy naplóba, és a nézet bezárásakor vagy egy óra után elfelejtődnek.

### Névtelen használati számlálók

Az átjátszó **napi számlálókat** vezet, amelyek nem azonosítanak személyt, hivatkozást vagy IP-címet. Ezekből látjuk, használják-e a funkciót, és jól működik-e:

- Készített hivatkozások, megnézett hivatkozások, a hivatkozások megnyitásainak száma, az egyidejűleg nézők legnagyobb száma, és hogy meddig éltek a hivatkozások.
- Hogyan értek véget a hivatkozások (leállítva, lejárt, vagy a MavCraft eltűnt).
- A megosztó MavCraft-verziója és operációs rendszere (például `0.2.30`, `windows`).
- A megosztó és minden néző **országa**, két betűvel (például `NO`). A Cloudflare országfejlécéből származik. Maga az IP-cím nem kerül tárolásra.
- A néző **eszköztípusa** (telefon, tablet vagy asztali számítógép) és **böngészője** (Chrome, Edge, Safari, Firefox vagy egyéb), a böngésző User-Agent adatából. Maga a User-Agent nem kerül tárolásra.
- Hogy megosztottak-e és megnéztek-e videót, és mennyi titkosított adatot továbbítottak.

Ezeket a számlálókat **400 napig** őrizzük, utána töröljük. Mivel csak napi összesítések, nem követhetők vissza Önre vagy egy hivatkozásra.

### Amit nem őrzünk meg

- **Nincs hozzáférési napló.** A webszerver hozzáférési naplózása ki van kapcsolva a `view.uavmatrix.com` címen.
- **Nincs süti és nincs követőszkript** a nézet oldalán. Csak a világos vagy sötét térkép választását jegyzi meg a böngészőben (helyi tárolóban).
- **Nincs fiók.** Megosztáshoz vagy nézéshez nem kell bejelentkeznie.

### Más érintett szolgáltatások

- A **Cloudflare** kezeli a kapcsolatot a `view.uavmatrix.com` címmel, és látja a látogató IP-címét, mint bármely Cloudflare mögötti weboldal esetén. Csak titkosított megosztási adatot lát. Lásd: [a Cloudflare adatvédelmi szabályzata](https://www.cloudflare.com/privacypolicy/).
- A nézet oldalának **térképcsempéit** az [OpenFreeMap](https://openfreemap.org/) szolgáltatja, közvetlenül a néző böngészője tölti be. Mint bármely térképszolgáltatás, látja a néző IP-címét és azt, melyik térképterület látszik.

### Felhasználói jogok

A fenti technikai adatok jogalapja a jogos érdekünk, hogy működő és biztonságos szolgáltatást üzemeltessünk (GDPR 6. cikk (1) bekezdés f) pont). Mivel nem tárolunk személyes adatot a megosztókról vagy a nézőkről, rendszerint nincs olyan, amit Önről kereshetnénk, javíthatnánk vagy törölhetnénk. Ha kérdése van, írjon a [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) címre, vagy olvassa el az [UAVmatrix adatvédelmi szabályzatát](https://uavmatrix.com/privacy-policy).

### Tartsa privátan a hivatkozást

Aki birtokolja a hivatkozást, az megnézheti, amíg az véget nem ér, ezért csak megbízható személyekkel ossza meg. Ha a hivatkozás rossz személyhez került, nyomja meg a **Megosztás leállítása** gombot, és készítsen újat.

Source: https://docs.uavmatrix.com/hu/mavcraft/share/
