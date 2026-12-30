# Poveznica za dijeljenje i privatnost

> Kako radi poveznica za dijeljenje u MavCraft GCS-u: šifriranje na vašem računalu, UAVmatrix relej na view.uavmatrix.com koji ne može čitati vaše podatke, pregled samo za gledanje, istek poveznica i što se točno pohranjuje (GDPR).

Bočna ploča **Dijeli** izrađuje privatnu web poveznicu na vašu kartu i vozila koja odaberete. Svatko kome pošaljete poveznicu može gledati uživo u pregledniku, na telefonu ili računalu, bez instaliranja ičega. Nitko tko gleda ne može ništa kontrolirati.

Ova stranica objašnjava kako poveznica radi, tko upravlja poslužiteljem kroz koji prolazi i točno što se pohranjuje, a što ne.

## Izrada poveznice

Otvorite karticu **Dijeli** na desnom rubu prikaza Let i odaberite:

- **Naslov:** prikazuje se na vrhu stranice.
- **Vozila:** sva vozila, uključujući ona koja se povežu kasnije, ili samo ona koja odaberete.
- **Što dijeliti:** položaj i putanju, visinu i brzinu, status, misiju i ogradu, video te položaj početnog mjesta. Početni položaj je zadano isključen. Ono što ostavite isključeno nikad se ne šalje.
- **Kvaliteta videa:** Auto, Niska, Srednja ili Visoka.
- **Poveznica završava nakon:** 1 sat, 4 sata, 8 sati ili 24 sata. Tijekom dijeljenja možete dodati jedan sat, do ukupno 24 sata.
- **Broj gledatelja istovremeno:** zadano 25, najviše 100.
- **Nastavi dijeljenje nakon ponovnog pokretanja MavCrafta:** poveznica se čuva u privjesku ključeva vašeg računala i vraća se kad se MavCraft ponovno pokrene. Bez te opcije poveznica završava otprilike 10 minuta nakon što se MavCraft zatvori. Uz nju, otprilike 1 sat.

Pritisnite **Pokreni dijeljenje**, zatim kopirajte poveznicu ili prikažite njezin QR kod. **Zaustavi dijeljenje** odmah završava poveznicu za sve.

## Kako radi

![MavCraft šifrira prikaz na vašem računalu i šalje zaključane podatke UAVmatrix releju na view.uavmatrix.com. Relej ih prosljeđuje preglednicima koji otvore poveznicu. Ključ putuje samo unutar poveznice koju sami pošaljete](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft napravi tajnu** na vašem računalu: 22 nasumična znaka. Iz nje MavCraft izvodi dvije stvari: **ID kanala**, koji releju govori o kojoj je poveznici riječ, i **AES-256-GCM ključ**, koji zaključava podatke.
2. **MavCraft šifrira sve na vašem računalu**: vozila, misiju, ograde i video, prije nego što bilo što napusti računalo.
3. **Zaključani podaci šalju se UAVmatrix releju** na `view.uavmatrix.com`, koji ih prosljeđuje svima koji gledaju tu poveznicu. Relej ima samo ID kanala. Nikad nema ključ, pa ne može čitati položaje, nazive, video ni išta drugo što dijelite.
4. **Poveznicu sami pošaljete**, u chatu, e-poštom ili kao QR kod. Izgleda ovako: `https://view.uavmatrix.com/#…`. Ključ je u dijelu iza `#`. Preglednici taj dio nikad ne šalju poslužitelju, pa ključ nikad ne stiže do releja, usluge Cloudflare ili bilo koga između.
5. **Preglednik otključava podatke** ključem iz poveznice i prikazuje kartu, vozila i video.

### Samo pregled

Preglednik gledatelja može poslati natrag samo jednu stvar: provjeru aktivnosti (keep-alive). Nema načina da se preko poveznice za dijeljenje šalju naredbe, mijenjaju postavke ili dođe do vozila. Sam MavCraft čuje samo koliko ljudi gleda i kada poveznica završava.

### Završetak poveznica

Poveznica završava kad pritisnete **Zaustavi dijeljenje**, kad istekne njezino vrijeme (najviše 24 sata) ili kad MavCraft 10 minuta nije radio (1 sat uz **Nastavi dijeljenje nakon ponovnog pokretanja MavCrafta**). Nakon toga stranica kaže da je poveznica završila. Završena poveznica ne može se ponovno otvoriti niti je netko može vratiti, pa izradite novu ako želite ponovno dijeliti.

### Tko upravlja relejem

Relej vodi **UAVmatrix**, kojim upravlja **Kodea Solutions Egeland ENK** (Norveška, org. br. 911 782 162). Radi na poslužitelju iznajmljenom od **Hetzner Online GmbH**, a ispred njega je **Cloudflare** radi zaštite od napada. Cloudflare i Hetzner vide samo šifrirane podatke za dijeljenje, isto kao i relej.

Relej je dio usluge UAVmatrix. Sam MavCraft besplatan je i otvorenog koda, a kôd za šifriranje nalazi se u javnom [MavCraft repozitoriju](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privatnost i GDPR

Poveznicu za dijeljenje izradili smo tako da **ne možemo vidjeti što dijelite**. Ne čuvamo nikakve osobne podatke o osobi koja dijeli ni o osobama koje gledaju. Da bismo pokretali uslugu i štitili je od zloupotrebe, relej obrađuje malu količinu tehničkih podataka, koji su ovdje navedeni u cijelosti.

### Što relej ne vidi

- Položaji vozila, putanje, visine, nazivi, misije, ograde, početni položaj ili video. Šifrirani su ključem koji nikad ne posjedujemo.
- Ključ poveznice ili cijela poveznica.
- Naslov dijeljenja.

### Što relej čuva dok je poveznica otvorena

- **ID kanala** svake otvorene poveznice, hash tajnog tokena kojim MavCraft njome upravlja, vrijeme izrade, vrijeme završetka i ograničenje broja gledatelja. Sprema se na disk poslužitelja (`shares.json`) samo kako bi otvorene poveznice nastavile raditi kad se relej ponovno pokrene. Ne sadrži ključ niti ikakav podatak o vama. Uklanja se kad poveznica završi.
- **ID završene poveznice** do 25 sati nakon završetka, kako nitko ne bi mogao otvoriti novu poveznicu s istim ID-jem. Zatim se briše.
- **Najnoviji šifrirani kadar** svake vrste (vozila, misija, putanje), samo u memoriji, kako bi onaj tko otvori poveznicu odmah vidio kartu. I dalje je šifriran i nestaje kad poveznica završi.
- **IP adrese, samo u memoriji,** kako bi se ograničilo koliko poveznica jedna adresa može izraditi na sat i koliko pregleda jedna adresa može imati otvorenih. Nikad se ne zapisuju na disk ni u zapisnike, a zaboravljaju se kad se pregled zatvori ili nakon sata.

### Anonimna statistika korištenja

Relej vodi **brojače po danu**, bez ičega što identificira osobu, poveznicu ili IP adresu. Oni nam pomažu vidjeti koristi li se ova značajka i radi li dobro:

- Izrađene poveznice, gledane poveznice, koliko je puta poveznica otvorena, najveći broj ljudi koji gledaju istovremeno i koliko su poveznice trajale.
- Kako su poveznice završile (zaustavljene, istekle ili kad je MavCraft prestao raditi).
- Verzija MavCrafta i operacijski sustav pošiljatelja (na primjer `0.2.30`, `windows`).
- **Država** pošiljatelja i svakog gledatelja, kao dva slova (na primjer `NO`). Dolazi iz zaglavlja države usluge Cloudflare. Sama IP adresa se ne pohranjuje.
- **Vrsta uređaja** gledatelja (telefon, tablet ili računalo) i **preglednik** (Chrome, Edge, Safari, Firefox ili drugi), očitani iz korisničkog agenta preglednika. Sam korisnički agent se ne pohranjuje.
- Je li video dijeljen i gledan te koliko je šifriranih podataka prosljeđeno.

Ti se brojači čuvaju **400 dana**, a zatim brišu. Budući da su samo zbrojevi po danu, ne mogu se pratiti do vas ni do poveznice.

### Što se ne čuva

- **Nema zapisa o pristupu.** Bilježenje pristupa web poslužitelju isključeno je za `view.uavmatrix.com`.
- **Nema kolačića i nema skripti za praćenje** na stranici za gledanje. Pamti samo vaš izbor svijetle ili tamne karte u vašem pregledniku (lokalna pohrana).
- **Nema računa.** Za dijeljenje ili gledanje ne prijavljujete se.

### Ostale uključene usluge

- **Cloudflare** upravlja vezom prema `view.uavmatrix.com` i vidi IP adresu posjetitelja, kao i kod svake web stranice iza usluge Cloudflare. Vidi samo šifrirane podatke za dijeljenje. Pogledajte [pravila privatnosti tvrtke Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Pločice karte** na stranici za gledanje učitavaju se s [OpenFreeMap](https://openfreemap.org/), izravno iz preglednika gledatelja. Kao i svaka usluga karata, vidi IP adresu gledatelja i koje je područje karte prikazano.

### Vaša prava

Pravna osnova za gore navedene tehničke podatke jest naš opravdani interes za rad ispravne i sigurne usluge (GDPR, članak 6. stavak 1. točka f). Budući da ne pohranjujemo osobne podatke o pošiljateljima ni gledateljima, obično ne postoji ništa što bismo o vama mogli pronaći, ispraviti ili izbrisati. Ako imate pitanja, javite nam se na [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) ili pročitajte [pravila privatnosti usluge UAVmatrix](https://uavmatrix.com/privacy-policy).

### Čuvajte svoju poveznicu privatnom

Svatko tko ima poveznicu može gledati dok ne završi, pa je dijelite samo s ljudima kojima vjerujete. Ako poveznica stigne do pogrešne osobe, pritisnite **Zaustavi dijeljenje** i izradite novu.

Source: https://docs.uavmatrix.com/hr/mavcraft/share/
