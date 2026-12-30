# Deellink en privacy

> Hoe een MavCraft GCS-deellink werkt: versleuteling op uw computer, de UAVmatrix-relay op view.uavmatrix.com die uw data niet kan lezen, kijkers die alleen mogen kijken, het verlopen van de link, en precies wat wel en niet wordt opgeslagen (AVG/GDPR).

Met het paneel **Delen** maakt u een privé-weblink naar uw kaart en de voertuigen die u kiest. Iedereen naar wie u de link stuurt, kan live meekijken in een browser, op een telefoon of een computer, zonder iets te installeren. Niemand die meekijkt, kan iets besturen.

Deze pagina legt uit hoe de link werkt, wie de server beheert waar die doorheen gaat, en precies wat wel en niet wordt opgeslagen.

## Een link maken

Open het tabblad **Delen** aan de rechterrand van de weergave Vliegen en kies:

- **Titel:** wordt bovenaan de pagina getoond.
- **Voertuigen:** alle voertuigen, ook die later verbinden, of alleen de voertuigen die u kiest.
- **Wat delen:** positie en track, hoogte en snelheid, status, missie en geofence, video, en de startpositie. De start staat standaard uit. Wat u uitlaat, wordt nooit verstuurd.
- **Videokwaliteit:** Auto, Laag, Midden of Hoog.
- **Link eindigt na:** 1, 4, 8 of 24 uur. U kunt tijdens het delen een uur toevoegen, tot in totaal 24 uur.
- **Mensen die tegelijk kijken:** standaard 25, hoogstens 100.
- **Blijf delen nadat MavCraft opnieuw start:** de link wordt bewaard in de sleutelhanger van uw computer en keert terug wanneer MavCraft weer start. Zonder deze optie eindigt de link ongeveer 10 minuten nadat MavCraft is gesloten. Met deze optie ongeveer 1 uur.

Druk op **Delen starten**, en kopieer daarna de link of toon de QR-code. **Delen stoppen** beëindigt de link meteen voor iedereen.

## Hoe het werkt

![MavCraft versleutelt het beeld op uw computer en stuurt de vergrendelde data naar de UAVmatrix-relay op view.uavmatrix.com. De relay geeft die door aan de browsers die de link openen. De sleutel reist alleen mee in de link die u zelf verstuurt.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft maakt een geheim** op uw computer: 22 willekeurige tekens. Daaruit leidt MavCraft twee dingen af: een **kanaal-id**, dat de relay vertelt welke link dit is, en een **AES-256-GCM-sleutel**, die de data vergrendelt.
2. **MavCraft versleutelt alles op uw computer**, de voertuigen, missie, geofences en video, voordat er iets vertrekt.
3. **De vergrendelde data gaat naar de UAVmatrix-relay** op `view.uavmatrix.com`, die die doorgeeft aan iedereen die die link bekijkt. De relay heeft alleen het kanaal-id. Hij heeft nooit de sleutel, dus kan hij geen posities, namen, video of iets anders dat u deelt, lezen.
4. **U stuurt de link zelf**, via chat, e-mail of QR-code. Hij ziet eruit als `https://view.uavmatrix.com/#…`. De sleutel staat in het deel na `#`. Browsers sturen dat deel nooit naar een server, dus de sleutel bereikt nooit de relay, Cloudflare of iemand anders die er tussen zit.
5. **De browser ontgrendelt de data** met de sleutel uit de link en toont de kaart, de voertuigen en de video.

### Alleen weergave

De browser van een kijker kan maar één ding terugsturen: een keep-alive-ping. Via een deellink is er geen manier om commando's te sturen, instellingen te wijzigen of het voertuig te bereiken. MavCraft zelf hoort alleen hoeveel mensen er kijken en wanneer de link eindigt.

### Links eindigen

Een link eindigt wanneer u op **Delen stoppen** drukt, wanneer de tijd om is (hoogstens 24 uur), of wanneer MavCraft 10 minuten weg is geweest (1 uur met **Blijf delen nadat MavCraft opnieuw start**). Daarna meldt de pagina dat de link is beëindigd. Een beëindigde link kan niet opnieuw worden geopend of door iemand worden teruggehaald, dus maak een nieuwe link als u opnieuw wilt delen.

### Wie de relay beheert

De relay wordt beheerd door **UAVmatrix**, dat wordt geëxploiteerd door **Kodea Solutions Egeland ENK** (Noorwegen, organisatienummer 911 782 162). De relay draait op een server die is gehuurd bij **Hetzner Online GmbH**, met **Cloudflare** ervoor ter bescherming tegen aanvallen. Cloudflare en Hetzner zien alleen versleutelde deeldata, net als de relay.

De relay is onderdeel van de dienst van UAVmatrix. MavCraft zelf is gratis en open source, en de versleutelingscode staat in de openbare [MavCraft-repository](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privacy en AVG (GDPR)

We hebben de deellink zo gebouwd dat wij **niet kunnen zien wat u deelt**. We bewaren geen persoonsgegevens over de persoon die deelt of de mensen die kijken. Om de dienst te laten draaien en te beschermen tegen misbruik, verwerkt de relay wel een kleine hoeveelheid technische gegevens, hier volledig opgesomd.

### Wat de relay niet kan zien

- Posities van voertuigen, tracks, hoogtes, namen, missies, geofences, startpositie of video. Die zijn versleuteld met een sleutel die wij nooit hebben.
- De sleutel van de link of de volledige link.
- De titel van het delen.

### Wat de relay bewaart terwijl een link open is

- **Het kanaal-id** van elke open link, een hash van het geheime token dat MavCraft gebruikt om die te beheren, wanneer die is gemaakt, wanneer die eindigt, en de limiet voor kijkers. Dit wordt alleen op de schijf van de server opgeslagen (`shares.json`), zodat open links blijven werken als de relay herstart. Het bevat geen sleutel en niets over u. Het wordt verwijderd wanneer de link eindigt.
- **Het id van een beëindigde link** tot 25 uur nadat die is geëindigd, zodat niemand een nieuwe link met hetzelfde id kan openen. Daarna wordt het verwijderd.
- **Het nieuwste versleutelde frame** van elke soort (voertuigen, missie, tracks), alleen in het geheugen, zodat iemand die de link opent de kaart meteen ziet. Het is nog steeds versleuteld, en het is weg wanneer de link eindigt.
- **IP-adressen, alleen in het geheugen,** om te beperken hoeveel links één adres per uur kan maken en hoeveel weergaven één adres open kan hebben. Ze worden nooit op de schijf of in logs geschreven, en worden vergeten wanneer de weergave sluit of na het uur.

### Anonieme gebruiksaantallen

De relay houdt **tellers per dag** bij, zonder iets dat een persoon, een link of een IP-adres identificeert. Die helpen ons zien of de functie wordt gebruikt en goed werkt:

- Gemaakte links, bekeken links, het aantal keren dat een link is geopend, het grootste aantal mensen dat tegelijk keek, en hoe lang links duurden.
- Hoe links eindigden (gestopt, verlopen, of MavCraft weg).
- De MavCraft-versie en het besturingssysteem van de afzender (bijvoorbeeld `0.2.30`, `windows`).
- **Land** van de afzender en van elke kijker, als twee letters (bijvoorbeeld `NO`). Dit komt uit de landkop van Cloudflare. Het IP-adres zelf wordt niet opgeslagen.
- Het **apparaattype** van de kijker (telefoon, tablet of desktop) en de **browser** (Chrome, Edge, Safari, Firefox of andere), afgelezen uit de User-Agent van de browser. De User-Agent zelf wordt niet opgeslagen.
- Of video is gedeeld en bekeken, en hoeveel versleutelde data is doorgegeven.

Deze tellers worden **400 dagen** bewaard en daarna verwijderd. Omdat het alleen totalen per dag zijn, kunnen ze niet worden teruggeleid naar u of naar een link.

### Wat niet wordt bewaard

- **Geen toegangslogs.** Logging van webserver-toegang is uitgeschakeld voor `view.uavmatrix.com`.
- **Geen cookies en geen trackingscripts** op de kijkerpagina. Hij onthoudt alleen uw keuze voor een lichte of donkere kaart in uw eigen browser (lokale opslag).
- **Geen account.** U meldt zich niet aan om te delen of om te kijken.

### Andere betrokken diensten

- **Cloudflare** verzorgt de verbinding met `view.uavmatrix.com` en ziet het IP-adres van de bezoeker, zoals bij elke website achter Cloudflare. Het ziet alleen versleutelde deeldata. Zie [het privacybeleid van Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Kaarttegels** op de kijkerpagina worden rechtstreeks door de browser van de kijker geladen van [OpenFreeMap](https://openfreemap.org/). Zoals elke kaartdienst ziet die het IP-adres van de kijker en welk kaartgebied wordt getoond.

### Uw rechten

De rechtsgrond voor de bovenstaande technische gegevens is ons gerechtvaardigd belang bij een werkende, veilige dienst (AVG/GDPR, artikel 6, lid 1, onder f). Omdat we geen persoonsgegevens over afzenders of kijkers bewaren, is er normaal gesproken niets dat we over u kunnen opzoeken, corrigeren of verwijderen. Hebt u vragen, neem dan contact op via [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) of lees het [privacybeleid van UAVmatrix](https://uavmatrix.com/privacy-policy).

### Houd uw link privé

Iedereen die de link heeft, kan meekijken totdat die eindigt, dus deel hem alleen met mensen die u vertrouwt. Komt een link bij de verkeerde persoon terecht, druk dan op **Delen stoppen** en maak een nieuwe.

Source: https://docs.uavmatrix.com/nl/mavcraft/share/
