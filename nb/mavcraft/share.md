# Delingslenke og personvern

> Slik fungerer en delingslenke i MavCraft GCS: kryptering på din datamaskin, UAVmatrix-reléet på view.uavmatrix.com som ikke kan lese dataene dine, lenker bare for visning, utløp av lenker, og nøyaktig hva som lagres og ikke lagres (GDPR).

Panelet **Del** lager en privat weblenke til kartet ditt og fartøyene du velger. Alle du sender lenken til, kan se direkte i en nettleser, på en telefon eller en datamaskin, uten å installere noe. Ingen som ser på, kan styre noe.

Denne siden forklarer hvordan lenken fungerer, hvem som driver serveren den går gjennom, og nøyaktig hva som lagres og ikke lagres.

## Lag en lenke

Åpne fanen **Del** på høyre kant i Fly-visningen, og velg:

- **Tittel:** vises øverst på siden.
- **Fartøy:** alle fartøy, også dem som kobler til senere, eller bare dem du velger.
- **Hva som skal deles:** posisjon og spor, høyde og fart, status, oppdrag og gjerde, video og hjemposisjon. Hjem er av som standard. Det du lar være av, sendes aldri.
- **Videokvalitet:** Auto, Lav, Middels eller Høy.
- **Lenken utløper etter:** 1, 4, 8 eller 24 timer. Du kan legge til en time mens du deler, opptil 24 timer til sammen.
- **Personer som ser samtidig:** 25 som standard, og høyst 100.
- **Fortsett deling etter at MavCraft starter på nytt:** lenken lagres i datamaskinens nøkkelring og kommer tilbake når MavCraft starter igjen. Uten den utløper lenken omtrent 10 minutter etter at MavCraft er lukket. Med den, omtrent 1 time.

Trykk **Start deling**, og kopier deretter lenken eller vis QR-koden. **Stopp deling** avslutter lenken med én gang for alle.

## Slik fungerer det

![MavCraft krypterer visningen på datamaskinen din og sender låst data til UAVmatrix-reléet på view.uavmatrix.com. Reléet sender den videre til nettleserne som åpner lenken. Nøkkelen reiser bare inni lenken du sender selv.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft lager en hemmelighet** på datamaskinen din: 22 tilfeldige tegn. Av den lager MavCraft to ting: en **kanal-ID**, som forteller reléet hvilken lenke dette er, og en **AES-256-GCM-nøkkel**, som låser dataene.
2. **MavCraft krypterer alt på datamaskinen din**: fartøyene, oppdraget, gjerdene og videoen, før noe forlater den.
3. **De låste dataene sendes til UAVmatrix-reléet** på `view.uavmatrix.com`, som sender dem videre til alle som ser på den lenken. Reléet har bare kanal-ID-en. Det har aldri nøkkelen, så det kan ikke lese posisjoner, navn, video eller noe annet du deler.
4. **Du sender lenken selv**, med chat, e-post eller QR-kode. Den ser slik ut: `https://view.uavmatrix.com/#…`. Nøkkelen står i delen etter `#`. Nettlesere sender aldri den delen til en server, så nøkkelen når aldri reléet, Cloudflare eller noen andre underveis.
5. **Nettleseren låser opp dataene** med nøkkelen fra lenken, og viser kartet, fartøyene og videoen.

### Bare visning

Nettleseren til en som ser på, kan bare sende én ting tilbake: et keep-alive-signal. Det finnes ingen måte å sende kommandoer, endre innstillinger eller nå fartøyet gjennom en delingslenke. MavCraft selv hører bare hvor mange som ser på, og når lenken utløper.

### Lenker utløper

En lenke utløper når du trykker **Stopp deling**, når tiden er ute (24 timer på det meste), eller når MavCraft har vært borte i 10 minutter (1 time med **Fortsett deling etter at MavCraft starter på nytt**). Etter det sier siden at lenken er utløpt. En utløpt lenke kan ikke åpnes igjen eller gjenopprettes av noen, så lag en ny lenke hvis du vil dele igjen.

### Hvem driver reléet

Reléet drives av **UAVmatrix**, som drives av **Kodea Solutions Egeland ENK** (Norge, org.nr. 911 782 162). Det kjører på en server leid fra **Hetzner Online GmbH**, med **Cloudflare** foran for beskyttelse mot angrep. Cloudflare og Hetzner ser bare kryptert delingsdata, på samme måte som reléet.

Reléet er en del av UAVmatrix-tjenesten. MavCraft selv er gratis og åpen kildekode, og krypteringskoden ligger i det offentlige [MavCraft-repositoriet](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Personvern og GDPR

Vi har bygget delingslenken slik at vi **ikke kan se hva du deler**. Vi lagrer ingen personopplysninger om den som deler, eller om dem som ser på. For å drive tjenesten og beskytte den mot misbruk behandler reléet likevel en liten mengde tekniske data, som er listet opp her i sin helhet.

### Det reléet ikke kan se

- Fartøyenes posisjoner, spor, høyder, navn, oppdrag, gjerder, hjemposisjon eller video. Disse er kryptert med en nøkkel vi aldri har.
- Lenkens nøkkel eller hele lenken.
- Tittelen på delingen.

### Det reléet lagrer mens en lenke er åpen

- **Kanal-ID-en** for hver åpen lenke, en hash av hemmeligheten MavCraft bruker for å styre den, når den ble laget, når den utløper, og grensen for seere. Dette lagres på serverens disk (`shares.json`) bare for at åpne lenker skal fortsette å virke hvis reléet starter på nytt. Det inneholder ingen nøkkel og ingenting om deg. Den fjernes når lenken utløper.
- **ID-en til en utløpt lenke** i opptil 25 timer etter at den utløper, slik at ingen kan åpne en ny lenke med samme ID. Deretter slettes den.
- **Den nyeste krypterte datarammen** av hver type (fartøy, oppdrag, spor), bare i minnet, slik at den som åpner lenken, ser kartet med én gang. Den er fortsatt kryptert, og er borte når lenken utløper.
- **IP-adresser, bare i minnet,** for å begrense hvor mange lenker én adresse kan lage per time, og hvor mange visninger én adresse kan ha åpne. De skrives aldri til disk eller logger, og glemmes når visningen lukkes eller etter timen.

### Anonyme bruksstatistikker

Reléet fører **tellere per dag**, uten noe som identifiserer en person, en lenke eller en IP-adresse. Disse hjelper oss å se om funksjonen brukes og fungerer godt:

- Lenker laget, lenker sett på, ganger en lenke ble åpnet, flest som så samtidig, og hvor lenge lenkene varte.
- Hvordan lenkene endte (stoppet, utløpt, eller MavCraft borte).
- Versjonen av MavCraft og operativsystemet til den som deler (for eksempel `0.2.30`, `windows`).
- **Land** for den som deler og for hver seer, som to bokstaver (for eksempel `NO`). Det kommer fra landsfeltet i Cloudflare. IP-adressen selv lagres ikke.
- Seerens **enhetstype** (telefon, nettbrett eller stasjonær maskin) og **nettleser** (Chrome, Edge, Safari, Firefox eller annen), lest fra nettleserens User-Agent. User-Agent-en selv lagres ikke.
- Om video ble delt og sett på, og hvor mye kryptert data som ble videresendt.

Disse tellerne beholdes i **400 dager**, og slettes deretter. Siden de bare er totaler per dag, kan de ikke spores tilbake til deg eller til en lenke.

### Det som ikke lagres

- **Ingen tilgangslogger.** Logging av tilganger på webserveren er slått av for `view.uavmatrix.com`.
- **Ingen informasjonskapsler og ingen sporingsskript** på seersiden. Den husker bare valget ditt av lyst eller mørkt kart i din egen nettleser (lokal lagring).
- **Ingen konto.** Du logger ikke inn for å dele eller se på.

### Andre tjenester som er involvert

- **Cloudflare** håndterer forbindelsen til `view.uavmatrix.com` og ser besøkendes IP-adresse, slik som for ethvert nettsted bak Cloudflare. Den ser bare kryptert delingsdata. Se [Cloudflares personvernerklæring](https://www.cloudflare.com/privacypolicy/).
- **Kartfliser** på seersiden lastes fra [OpenFreeMap](https://openfreemap.org/), direkte av seerens nettleser. Som enhver kartjeneste ser den seerens IP-adresse og hvilket kartområde som vises.

### Dine rettigheter

Det rettslige grunnlaget for de tekniske dataene over er vår berettigede interesse i å drive en fungerende og sikker tjeneste (GDPR artikkel 6(1)(f)). Siden vi ikke lagrer personopplysninger om avsendere eller seere, finnes det normalt ingenting vi kunne slå opp, rette eller slette om deg. Har du spørsmål, kontakt oss på [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) eller les [personvernerklæringen til UAVmatrix](https://uavmatrix.com/privacy-policy).

### Hold lenken privat

Alle som har lenken, kan se på til den utløper, så del den bare med folk du stoler på. Hvis en lenke havner hos feil person, trykk **Stopp deling** og lag en ny.

Source: https://docs.uavmatrix.com/nb/mavcraft/share/
