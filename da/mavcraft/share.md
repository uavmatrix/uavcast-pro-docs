# Delingslink og privatliv

> Sådan virker et MavCraft GCS-delingslink: ende-til-ende-kryptering på din computer, UAVmatrix-relæet på view.uavmatrix.com, som ikke kan læse dine data, seere der kun kan se, linkudløb, og præcis hvad der gemmes og ikke gemmes (GDPR).

**Del**-panelet laver et privat weblink til dit kort og de køretøjer, du vælger. Alle, du sender linket til, kan følge med live i en browser, på en telefon eller en computer, uden at installere noget. Ingen, der ser med, kan styre noget.

Denne side forklarer, hvordan linket virker, hvem der driver serveren, linket går igennem, og præcis hvad der gemmes og ikke gemmes.

## Lav et link

Åbn fanen **Del** på højre kant af Flyv-visningen, og vælg:

- **Titel:** vises øverst på siden.
- **Køretøjer:** alle køretøjer, inklusive dem der forbinder senere, eller kun dem du vælger.
- **Hvad der deles:** position og spor, højde og hastighed, status, mission og hegn, video og hjemposition. Hjem er fra som standard. Alt, du lader være fra, sendes aldrig.
- **Videokvalitet:** Auto, Lav, Medium eller Høj.
- **Linket slutter efter:** 1, 4, 8 eller 24 timer. Du kan tilføje en time, mens du deler, op til 24 timer i alt.
- **Personer der ser med samtidig:** 25 som standard, højst 100.
- **Bliv ved med at dele, efter MavCraft genstarter:** linket gemmes i din computers nøglering og kommer tilbage, når MavCraft starter igen. Uden den slutter linket cirka 10 minutter, efter MavCraft lukkes. Med den cirka 1 time.

Tryk på **Start deling**, og kopiér derefter linket eller vis dets QR-kode. **Stop deling** afslutter linket med det samme for alle.

## Sådan virker det

![MavCraft krypterer visningen på din computer og sender låste data til UAVmatrix-relæet på view.uavmatrix.com. Relæet videresender dem til browserne, der åbner linket. Nøglen følger kun med det link, du selv sender.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft laver en hemmelighed** på din computer: 22 tilfældige tegn. Ud fra den udleder MavCraft to ting: et **kanal-id**, der fortæller relæet, hvilket link det er, og en **AES-256-GCM-nøgle**, der låser dataene.
2. **MavCraft krypterer alt på din computer**, køretøjerne, missionen, hegnene og videoen, før noget forlader den.
3. **De låste data sendes til UAVmatrix-relæet** på `view.uavmatrix.com`, som videresender dem til alle, der ser på linket. Relæet har kun kanal-id'et. Det har aldrig nøglen, så det kan ikke læse positioner, navne, video eller noget andet, du deler.
4. **Du sender selv linket**, via chat, e-mail eller QR-kode. Det ser sådan ud: `https://view.uavmatrix.com/#…`. Nøglen står i delen efter `#`. Browsere sender aldrig den del til en server, så nøglen når aldrig relæet, Cloudflare eller nogen andre undervejs.
5. **Browseren låser dataene op** med nøglen fra linket og viser kortet, køretøjerne og videoen.

### Kun visning

En seers browser kan kun sende én ting tilbage: et keep-alive-ping. Der er ingen måde at sende kommandoer, ændre indstillinger eller nå køretøjet via et delingslink. MavCraft selv hører kun, hvor mange der ser med, og hvornår linket slutter.

### Links slutter

Et link slutter, når du trykker på **Stop deling**, når dets tid er gået (højst 24 timer), eller når MavCraft har været væk i 10 minutter (1 time med **Bliv ved med at dele, efter MavCraft genstarter**). Derefter siger siden, at linket er afsluttet. Et afsluttet link kan ikke åbnes igen eller genskabes af nogen, så lav et nyt link, hvis du vil dele igen.

### Hvem driver relæet

Relæet drives af **UAVmatrix**, som drives af **Kodea Solutions Egeland ENK** (Norge, org.nr. 911 782 162). Det kører på en server lejet hos **Hetzner Online GmbH**, med **Cloudflare** foran for beskyttelse mod angreb. Cloudflare og Hetzner ser kun krypterede delingsdata, ligesom relæet.

Relæet er en del af UAVmatrix-tjenesten. MavCraft selv er gratis og open source, og krypteringskoden ligger i det offentlige [MavCraft-repository](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privatliv og GDPR

Vi har bygget delingslinket, så vi **ikke kan se, hvad du deler**. Vi gemmer ingen personoplysninger om personen, der deler, eller om de personer, der ser med. For at drive tjenesten og beskytte den mod misbrug håndterer relæet dog en lille mængde tekniske data, som vi lister her fuldt ud.

### Hvad relæet ikke kan se

- Køretøjernes positioner, spor, højder, navne, missioner, hegn, hjemposition eller video. Disse er krypteret med en nøgle, vi aldrig har.
- Linkets nøgle eller hele linket.
- Delingens titel.

### Hvad relæet gemmer, mens et link er åbent

- **Kanal-id'et** for hvert åbent link, en hash af den hemmelige token, MavCraft bruger til at styre det, hvornår det blev lavet, hvornår det slutter, og seergrænsen. Det gemmes på serverens disk (`shares.json`), kun så åbne links virker igen, hvis relæet genstarter. Det indeholder ingen nøgle og intet om dig. Det fjernes, når linket slutter.
- **Id'et for et afsluttet link** i op til 25 timer, efter det er slut, så ingen kan oprette et nyt link med samme id. Derefter slettes det.
- **Den nyeste krypterede ramme** af hver slags (køretøjer, mission, spor), kun i hukommelsen, så den, der åbner linket, straks ser kortet. Den er stadig krypteret, og den forsvinder, når linket slutter.
- **IP-adresser, kun i hukommelsen,** for at begrænse, hvor mange links én adresse kan oprette i timen, og hvor mange visninger én adresse kan have åbne. De skrives aldrig til disk eller logs, og de glemmes, når visningen lukkes, eller efter timen.

### Anonyme brugstal

Relæet fører **tællere pr. dag**, uden noget, der kan identificere en person, et link eller en IP-adresse. De hjælper os med at se, om funktionen bruges, og om den virker godt:

- Oprettede links, sete links, gange et link blev åbnet, flest personer der så med samtidig, og hvor længe links varede.
- Hvordan links endte (stoppet, udløbet, eller MavCraft væk).
- Afsenderens MavCraft-version og styresystem (fx `0.2.30`, `windows`).
- **Land** for afsenderen og for hver seer, som to bogstaver (fx `NO`). Det kommer fra Cloudflares landeheader. IP-adressen selv gemmes ikke.
- Seerens **enhedstype** (telefon, tablet eller computer) og **browser** (Chrome, Edge, Safari, Firefox eller andet), læst fra browserens User-Agent. User-Agent'en selv gemmes ikke.
- Om video blev delt og set, og hvor meget krypteret data der blev videresendt.

Disse tællere gemmes i **400 dage** og slettes derefter. Da de kun er samlede tal pr. dag, kan de ikke spores tilbage til dig eller et link.

### Hvad der ikke gemmes

- **Ingen adgangslogs.** Adgangslogning på webserveren er slået fra for `view.uavmatrix.com`.
- **Ingen cookies og ingen sporingsscripts** på seersiden. Den husker kun dit valg af lyst eller mørkt kort i din egen browser (local storage).
- **Ingen konto.** Du logger ikke ind for at dele eller for at se med.

### Andre tjenester, der er involveret

- **Cloudflare** håndterer forbindelsen til `view.uavmatrix.com` og ser besøgendes IP-adresse, som på ethvert website bag Cloudflare. Den ser kun krypterede delingsdata. Se [Cloudflares privatlivspolitik](https://www.cloudflare.com/privacypolicy/).
- **Kortfliser** på seersiden hentes fra [OpenFreeMap](https://openfreemap.org/), direkte af seerens browser. Ligesom enhver kortudbyder ser den seerens IP-adresse og hvilket kortområde, der vises.

### Dine rettigheder

Retsgrundlaget for de tekniske data ovenfor er vores legitime interesse i at drive en fungerende, sikker tjeneste (GDPR artikel 6(1)(f)). Da vi ikke gemmer personoplysninger om afsendere eller seere, er der normalt intet, vi kan slå op, rette eller slette om dig. Har du spørgsmål, så kontakt os på [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) eller læs [UAVmatrix' privatlivspolitik](https://uavmatrix.com/privacy-policy).

### Hold dit link privat

Alle, der har linket, kan se med, indtil det slutter, så del det kun med personer, du stoler på. Hvis et link havner hos den forkerte person, så tryk på **Stop deling**, og lav et nyt.

Source: https://docs.uavmatrix.com/da/mavcraft/share/
