# Link za deljenje i privatnost

> Kako radi link za deljenje u MavCraft GCS-u: šifrovanje od kraja do kraja na vašem računaru, relej UAVmatrix na view.uavmatrix.com koji ne može da čita vaše podatke, pregled samo za gledanje, isticanje linka i tačno šta se čuva, a šta ne (GDPR).

Panel **Deli** pravi privatni veb-link do vaše mape i vozila koja izaberete. Svako kome pošaljete link može da prati uživo u pregledaču, na telefonu ili računaru, bez instaliranja ičega. Niko ko gleda ne može ništa da kontroliše.

Ova stranica objašnjava kako link radi, ko upravlja serverom kroz koji prolazi i tačno šta se čuva, a šta ne.

## Pravljenje linka

Otvorite karticu **Deli** na desnoj ivici prikaza Let i izaberite:

- **Naslov:** prikazuje se na vrhu stranice.
- **Vozila:** sva vozila, uključujući i ona koja se povežu kasnije, ili samo ona koja izaberete.
- **Šta deliti:** položaj i putanja, visina i brzina, stanje, misija i geoograda, video i početni položaj. Početni položaj je podrazumevano isključen. Ono što ostavite isključeno se nikada ne šalje.
- **Kvalitet videa:** Auto, Nizak, Srednji ili Visok.
- **Link ističe posle:** 1, 4, 8 ili 24 sata. Možete da dodate sat dok delite, do ukupno 24 sata.
- **Ljudi koji gledaju istovremeno:** podrazumevano 25, najviše 100.
- **Nastavi deljenje posle ponovnog pokretanja MavCraft-a:** link se čuva u sistemskom skladištu ključeva na vašem računaru i vraća se kada se MavCraft ponovo pokrene. Bez toga, link ističe oko 10 minuta posle zatvaranja MavCraft-a. Uz to, oko 1 sat.

Pritisnite **Počni deljenje**, pa kopirajte link ili prikažite njegov QR kod. **Prekini deljenje** odmah završava link za sve.

## Kako radi

![MavCraft šifruje prikaz na vašem računaru i šalje zaključane podatke UAVmatrix releju na view.uavmatrix.com. Relej ih prosleđuje pregledačima koji otvore link. Ključ putuje samo unutar linka koji sami pošaljete.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft pravi tajnu** na vašem računaru: 22 nasumična znaka. Iz nje MavCraft izvodi dve stvari: **ID kanala**, koji releju kaže koji je ovo link, i **AES-256-GCM ključ**, koji zaključava podatke.
2. **MavCraft šifruje sve na vašem računaru**: vozila, misiju, geoograde i video, pre nego što išta napusti računar.
3. **Zaključani podaci idu UAVmatrix releju** na `view.uavmatrix.com`, koji ih prosleđuje svima koji gledaju taj link. Relej ima samo ID kanala. Nikada nema ključ, pa ne može da čita položaje, nazive, video ni bilo šta drugo što delite.
4. **Link šaljete sami**, ćaskanjem, e-poštom ili QR kodom. Izgleda ovako: `https://view.uavmatrix.com/#…`. Ključ je u delu posle `#`. Pregledači taj deo nikada ne šalju serveru, pa ključ ne stiže do releja, Cloudflare-a ni bilo koga između.
5. **Pregledač otključava podatke** ključem iz linka i prikazuje mapu, vozila i video.

### Samo pregled

Pregledač gledaoca može da pošalje nazad samo jednu stvar: keep-alive signal. Kroz link za deljenje nema načina da se šalju komande, menjaju podešavanja ili dođe do vozila. MavCraft sam zna samo koliko ljudi gleda i kada link ističe.

### Isticanje linka

Link ističe kada pritisnete **Prekini deljenje**, kada istekne vreme (najviše 24 sata), ili kada je MavCraft zatvoren 10 minuta (1 sat uz **Nastavi deljenje posle ponovnog pokretanja MavCraft-a**). Posle toga stranica kaže da je link istekao. Istekli link ne može ponovo da se otvori niti da ga iko vrati, pa napravite novi link ako želite ponovo da delite.

### Ko upravlja relejom

Relej vodi **UAVmatrix**, a njime upravlja **Kodea Solutions Egeland ENK** (Norveška, matični broj 911 782 162). Radi na serveru koji se iznajmljuje od **Hetzner Online GmbH**, a ispred njega je **Cloudflare** radi zaštite od napada. Cloudflare i Hetzner vide samo šifrovane podatke za deljenje, isto kao i relej.

Relej je deo usluge UAVmatrix. Sam MavCraft je besplatan i otvorenog koda, a kod za šifrovanje je u javnom [MavCraft repozitorijumu](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privatnost i GDPR

Napravili smo link za deljenje tako da **ne možemo da vidimo šta delite**. Ne čuvamo nikakve lične podatke o osobi koja deli niti o ljudima koji gledaju. Da bismo vodili uslugu i štitili je od zloupotrebe, relej ipak obrađuje malu količinu tehničkih podataka, koji su ovde navedeni u celini.

### Šta relej ne može da vidi

- Položaje vozila, putanje, visine, nazive, misije, geoograde, početni položaj ili video. Ovo je šifrovano ključem koji mi nikada nemamo.
- Ključ linka ili ceo link.
- Naslov deljenja.

### Šta relej čuva dok je link otvoren

- **ID kanala** svakog otvorenog linka, heš tajnog tokena koji MavCraft koristi za upravljanje njime, kada je napravljen, kada ističe i ograničenje gledalaca. Ovo se čuva na disku servera (`shares.json`) samo da bi otvoreni linkovi nastavili da rade ako se relej ponovo pokrene. Ne sadrži ključ niti bilo šta o vama. Briše se kada link istekne.
- **ID isteklog linka** do 25 sati posle isticanja, da niko ne bi mogao da otvori novi link sa istim ID-jem. Zatim se briše.
- **Najnoviji šifrovani podatak** svake vrste (vozila, misija, putanje), samo u memoriji, da onaj ko otvori link odmah vidi mapu. I dalje je šifrovan, a nestaje kada link istekne.
- **IP adrese, samo u memoriji,** da se ograniči koliko linkova jedna adresa može da napravi za sat i koliko prikaza jedna adresa može da ima otvorenih. Nikada se ne upisuju na disk ni u dnevnike, a zaboravljaju se kada se prikaz zatvori ili posle sata.

### Anonimni brojači korišćenja

Relej vodi **brojače po danu**, bez ičega što identifikuje osobu, link ili IP adresu. Oni nam pomažu da vidimo da li se funkcija koristi i da li dobro radi:

- Napravljeni linkovi, gledani linkovi, koliko puta je link otvoren, najveći broj ljudi koji su istovremeno gledali i koliko su linkovi trajali.
- Kako su linkovi prestali (zaustavljeni, istekli ili kada je MavCraft zatvoren).
- Verzija MavCraft-a i operativni sistem pošiljaoca (na primer `0.2.30`, `windows`).
- **Država** pošiljaoca i svakog gledaoca, kao dva slova (na primer `NO`). Dolazi iz zaglavlja države koje šalje Cloudflare. Sama IP adresa se ne čuva.
- **Tip uređaja** gledaoca (telefon, tablet ili računar) i **pregledač** (Chrome, Edge, Safari, Firefox ili drugi), iz User-Agent podatka pregledača. Sam User-Agent se ne čuva.
- Da li je video deljen i gledan, i koliko je šifrovanih podataka prosleđeno.

Ovi brojači se čuvaju **400 dana**, a zatim se brišu. Pošto su to samo zbirovi po danu, ne mogu da se povežu sa vama ili sa linkom.

### Šta se ne čuva

- **Nema dnevnika pristupa.** Beleženje pristupa veb serveru je isključeno za `view.uavmatrix.com`.
- **Nema kolačića i nema skripti za praćenje** na stranici za gledanje. Ona pamti samo vaš izbor svetle ili tamne mape u vašem pregledaču (lokalno skladište).
- **Nema naloga.** Ne prijavljujete se da biste delili ili gledali.

### Druge usluge koje su uključene

- **Cloudflare** upravlja vezom sa `view.uavmatrix.com` i vidi IP adresu posetioca, kao i kod svakog sajta iza Cloudflare-a. Vidi samo šifrovane podatke za deljenje. Pogledajte [politiku privatnosti kompanije Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Pločice mape** na stranici za gledanje učitavaju se sa [OpenFreeMap](https://openfreemap.org/), direktno iz pregledača gledaoca. Kao i svaka usluga mapa, vidi IP adresu gledaoca i koji deo mape se prikazuje.

### Vaša prava

Pravni osnov za gore navedene tehničke podatke je naš legitimni interes da vodimo ispravnu i bezbednu uslugu (GDPR, član 6(1)(f)). Pošto ne čuvamo lične podatke o pošiljaocima ili gledaocima, obično nema ničega što bismo mogli da potražimo, ispravimo ili obrišemo u vezi sa vama. Ako imate pitanja, javite nam se na [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) ili pročitajte [politiku privatnosti UAVmatrix](https://uavmatrix.com/privacy-policy).

### Držite link privatnim

Svako ko ima link može da gleda dok ne istekne, zato ga delite samo sa ljudima kojima verujete. Ako link stigne do pogrešne osobe, pritisnite **Prekini deljenje** i napravite novi.

Source: https://docs.uavmatrix.com/sr/mavcraft/share/
