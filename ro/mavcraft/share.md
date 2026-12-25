# Linkul de partajare și confidențialitatea

> Cum funcționează un link de partajare MavCraft GCS: criptare de la un capăt la altul pe calculatorul dumneavoastră, releul UAVmatrix de la view.uavmatrix.com care nu poate citi datele, vizualizare doar, expirarea linkului și ce se stochează exact și ce nu (GDPR).

Panoul **Partajare** creează un link web privat către harta dumneavoastră și vehiculele pe care le alegeți. Oricine căruia îi trimiteți linkul poate urmări live, într-un browser, pe telefon sau pe calculator, fără să instaleze nimic. Nimeni care urmărește nu poate controla nimic.

Această pagină explică cum funcționează linkul, cine operează serverul prin care trece și exact ce se stochează și ce nu.

## Crearea unui link

Deschideți fila **Partajare** de pe marginea din dreapta a vizualizării Zbor și alegeți:

- **Titlu:** apare sus, în pagină.
- **Vehicule:** toate vehiculele, inclusiv cele care se conectează mai târziu, sau doar cele pe care le alegeți.
- **Ce se partajează:** poziția și traseul, altitudinea și viteza, starea, misiunea și geofence-ul, video-ul și poziția de start. Poziția de start este oprită implicit. Tot ce lăsați oprit nu este trimis niciodată.
- **Calitatea video:** Auto, Scăzută, Medie sau Ridicată.
- **Linkul se termină după:** 1, 4, 8 sau 24 de ore. Puteți adăuga o oră în timpul partajării, până la 24 de ore în total.
- **Persoane care urmăresc în același timp:** implicit 25, cel mult 100.
- **Continuă partajarea după ce MavCraft repornește:** linkul este păstrat în keychain-ul calculatorului și revine când pornește din nou MavCraft. Fără asta, linkul se termină la aproximativ 10 minute după ce se închide MavCraft. Cu ea, la aproximativ 1 oră.

Apăsați **Începe partajarea**, apoi copiați linkul sau arătați codul lui QR. **Oprește partajarea** încheie imediat linkul pentru toată lumea.

## Cum funcționează

![MavCraft criptează vizualizarea pe calculatorul dumneavoastră și trimite datele blocate către releul UAVmatrix de la view.uavmatrix.com. Releul le trimite browserelor care deschid linkul. Cheia călătorește doar în linkul pe care îl trimiteți singur.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft creează un secret** pe calculatorul dumneavoastră: 22 de caractere aleatorii. Din el MavCraft derivă două lucruri: un **ID de canal**, care îi spune releului ce link este acesta, și o **cheie AES-256-GCM**, care blochează datele.
2. **MavCraft criptează totul pe calculatorul dumneavoastră**, vehiculele, misiunea, geofence-urile și video-ul, înainte ca ceva să iasă din el.
3. **Datele blocate ajung la releul UAVmatrix** de la `view.uavmatrix.com`, care le trimite mai departe tuturor celor care urmăresc linkul respectiv. Releul are doar ID-ul canalului. Nu are niciodată cheia, așa că nu poate citi pozițiile, numele, video-ul sau orice altceva partajat.
4. **Trimiteți singur linkul**, prin chat, e-mail sau cod QR. Arată ca `https://view.uavmatrix.com/#…`. Cheia este în partea de după `#`. Browserele nu trimit niciodată partea aceasta către un server, deci cheia nu ajunge la releu, la Cloudflare sau la altcineva din mijloc.
5. **Browserul deblochează datele** cu cheia din link și arată harta, vehiculele și video-ul.

### Vizualizare doar

Browserul unui spectator poate trimite un singur lucru înapoi: un semnal de menținere a conexiunii. Nu există nicio cale ca un link de partajare să trimită comenzi, să schimbe setări sau să ajungă la vehicul. MavCraft însuși aude doar câți oameni urmăresc și când se termină linkul.

### Expirarea linkurilor

Un link se termină când apăsați **Oprește partajarea**, când i-a expirat timpul (cel mult 24 de ore) sau când MavCraft a fost închis 10 minute (1 oră, cu **Continuă partajarea după ce MavCraft repornește**). După aceea, pagina spune că linkul s-a încheiat. Un link încheiat nu mai poate fi deschis și nu poate fi readus de nimeni, așa că faceți un link nou dacă vreți să partajați din nou.

### Cine operează releul

Releul este operat de **UAVmatrix**, care este administrat de **Kodea Solutions Egeland ENK** (Norvegia, nr. org. 911 782 162). Rulează pe un server închiriat de la **Hetzner Online GmbH**, cu **Cloudflare** în față, pentru protecție împotriva atacurilor. Cloudflare și Hetzner văd doar date de partajare criptate, la fel ca releul.

Releul face parte din serviciul UAVmatrix. MavCraft în sine este gratuit și open source, iar codul de criptare se află în [depozitul public MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Confidențialitate și GDPR

Am construit linkul de partajare astfel încât **nu putem vedea ce partajați**. Nu păstrăm date personale despre persoana care partajează sau despre cei care urmăresc. Ca să rulăm serviciul și să-l protejăm împotriva abuzurilor, releul prelucrează totuși o cantitate mică de date tehnice, enumerate aici integral.

### Ce nu poate vedea releul

- Pozițiile vehiculelor, traseele, altitudinile, numele, misiunile, geofence-urile, poziția de start sau video-ul. Acestea sunt criptate cu o cheie pe care noi nu o avem niciodată.
- Cheia linkului sau linkul complet.
- Titlul partajării.

### Ce păstrează releul cât timp un link este deschis

- **ID-ul de canal** al fiecărui link deschis, o valoare hash a jetonului secret pe care îl folosește MavCraft ca să-l gestioneze, momentul creării, momentul încheierii și limita de spectatori. Asta este salvat pe discul serverului (`shares.json`) doar ca linkurile deschise să continue să funcționeze dacă releul repornește. Nu conține nicio cheie și nimic despre dumneavoastră. Se șterge când linkul se termină.
- **ID-ul unui link încheiat**, timp de până la 25 de ore după încheiere, ca nimeni să nu poată crea un link nou cu același ID. Apoi se șterge.
- **Cel mai recent cadru criptat** de fiecare fel (vehicule, misiune, trasee), doar în memorie, ca cine deschide linkul să vadă harta imediat. Este tot criptat și dispare când linkul se termină.
- **Adrese IP, doar în memorie,** ca să limităm câte linkuri poate crea o adresă pe oră și câte vizualizări poate avea deschise. Nu sunt scrise niciodată pe disc sau în jurnale și sunt uitate când se închide vizualizarea sau după o oră.

### Statistici anonime de utilizare

Releul păstrează **contoare pe zi**, fără nimic care să identifice o persoană, un link sau o adresă IP. Ele ne ajută să vedem dacă funcția este folosită și dacă merge bine:

- Linkuri create, linkuri urmărite, de câte ori a fost deschis un link, cel mai mare număr de persoane care urmăreau în același timp și cât au durat linkurile.
- Cum s-au încheiat linkurile (oprite, expirate sau MavCraft dispărut).
- Versiunea MavCraft a expeditorului și sistemul de operare (de exemplu `0.2.30`, `windows`).
- **Țara** expeditorului și a fiecărui spectator, ca două litere (de exemplu `NO`). Vine din antetul de țară al Cloudflare. Adresa IP în sine nu este stocată.
- **Tipul dispozitivului** spectatorului (telefon, tabletă sau calculator) și **browserul** (Chrome, Edge, Safari, Firefox sau altul), citite din User-Agent-ul browserului. User-Agent-ul în sine nu este stocat.
- Dacă a fost partajat și urmărit video-ul și cât trafic criptat a fost trimis mai departe.

Aceste contoare se păstrează **400 de zile**, apoi se șterg. Fiind doar totaluri pe zi, nu pot fi urmărite înapoi până la dumneavoastră sau la un link.

### Ce nu se păstrează

- **Niciun jurnal de acces.** Jurnalizarea accesului pe serverul web este oprită pentru `view.uavmatrix.com`.
- **Niciun cookie și niciun script de urmărire** pe pagina spectatorului. Reține doar alegerea dumneavoastră de hartă luminoasă sau întunecată, în browserul dumneavoastră (local storage).
- **Niciun cont.** Nu vă autentificați ca să partajați sau să urmăriți.

### Alte servicii implicate

- **Cloudflare** se ocupă de conexiunea către `view.uavmatrix.com` și vede adresa IP a vizitatorului, ca la orice site din spatele Cloudflare. Vede doar date de partajare criptate. Vezi [politica de confidențialitate Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Plăcile hărții** de pe pagina spectatorului sunt încărcate de la [OpenFreeMap](https://openfreemap.org/), direct de browserul spectatorului. Ca orice serviciu de hărți, acesta vede adresa IP a spectatorului și ce zonă de hartă este afișată.

### Drepturile dumneavoastră

Baza legală pentru datele tehnice de mai sus este interesul nostru legitim de a rula un serviciu sigur și funcțional (articolul 6 alineatul (1) litera (f) din GDPR). Întrucât nu păstrăm date personale despre expeditori sau spectatori, de obicei nu există nimic despre dumneavoastră pe care l-am putea căuta, corecta sau șterge. Dacă aveți întrebări, scrieți-ne la [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) sau citiți [politica de confidențialitate UAVmatrix](https://uavmatrix.com/privacy-policy).

### Păstrați linkul privat

Oricine are linkul poate urmări până se termină, așa că partajați-l doar cu persoane de încredere. Dacă un link ajunge la persoana greșită, apăsați **Oprește partajarea** și faceți unul nou.

Source: https://docs.uavmatrix.com/ro/mavcraft/share/
