# Delningslänk och integritet

> Så fungerar en delningslänk i MavCraft GCS: ände-till-ände-kryptering på din dator, UAVmatrix-reläet på view.uavmatrix.com som inte kan läsa dina data, tittare som bara kan se, länkens utgång och exakt vad som lagras och inte lagras (GDPR).

Panelen **Dela** skapar en privat weblänk till din karta och de farkoster du väljer. Alla du skickar länken till kan titta live i en webbläsare, i en telefon eller på en dator, utan att installera något. Ingen som tittar kan styra något.

Den här sidan förklarar hur länken fungerar, vem som driver servern den går genom och exakt vad som lagras och inte lagras.

## Skapa en länk

Öppna fliken **Dela** på höger kant i vyn Flyg och välj:

- **Titel:** visas överst på sidan.
- **Farkoster:** alla farkoster, inklusive de som ansluts senare, eller bara de du väljer.
- **Vad som delas:** position och spår, höjd och hastighet, status, uppdrag och geofence, video och hemposition. Hem är av som standard. Allt du lämnar av skickas aldrig.
- **Videokvalitet:** Auto, Låg, Medel eller Hög.
- **Länken slutar efter:** 1, 4, 8 eller 24 timmar. Du kan lägga till en timme under delningen, upp till totalt 24 timmar.
- **Personer som tittar samtidigt:** 25 som standard, högst 100.
- **Fortsätt dela efter att MavCraft startats om:** länken sparas i datorns nyckelring och kommer tillbaka när MavCraft startar igen. Utan den slutar länken ungefär 10 minuter efter att MavCraft stängts. Med den ungefär en timme.

Tryck på **Starta delning**, och kopiera sedan länken eller visa dess QR-kod. **Stoppa delning** avslutar länken direkt för alla.

## Så fungerar det

![MavCraft krypterar vyn på din dator och skickar låst data till UAVmatrix-reläet på view.uavmatrix.com. Reläet skickar den vidare till webbläsarna som öppnar länken. Nyckeln följer bara med länken som du skickar själv](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft skapar en hemlighet** på din dator: 22 slumpmässiga tecken. Av den härleder MavCraft två saker: ett **kanal-id**, som talar om för reläet vilken länk det här är, och en **AES-256-GCM-nyckel**, som låser data.
2. **MavCraft krypterar allt på din dator**, farkosterna, uppdraget, geofencen och videon, innan något lämnar den.
3. **Den låsta datan skickas till UAVmatrix-reläet** på `view.uavmatrix.com`, som skickar vidare den till alla som tittar på den länken. Reläet har bara kanal-id:t. Det har aldrig nyckeln, så det kan inte läsa positioner, namn, video eller något annat du delar.
4. **Du skickar länken själv**, via chatt, e-post eller QR-kod. Den ser ut så här: `https://view.uavmatrix.com/#…`. Nyckeln finns i delen efter `#`. Webbläsare skickar aldrig den delen till en server, så nyckeln når aldrig reläet, Cloudflare eller någon annan däremellan.
5. **Webbläsaren låser upp datan** med nyckeln från länken och visar kartan, farkosterna och videon.

### Endast visning

En tittares webbläsare kan bara skicka en sak tillbaka: en keep-alive-signal. Det finns inget sätt att skicka kommandon, ändra inställningar eller nå farkosten via en delningslänk. MavCraft själv hör bara hur många som tittar och när länken slutar.

### Länkar slutar

En länk slutar när du trycker på **Stoppa delning**, när dess tid är ute (högst 24 timmar), eller när MavCraft har varit borta i 10 minuter (1 timme med **Fortsätt dela efter att MavCraft startats om**). Därefter säger sidan att länken har slutat. En avslutad länk kan inte öppnas igen eller återställas av någon, så skapa en ny länk om du vill dela igen.

### Vem driver reläet

Reläet drivs av **UAVmatrix**, som drivs av **Kodea Solutions Egeland ENK** (Norge, org.nr 911 782 162). Det körs på en server som hyrs från **Hetzner Online GmbH**, med **Cloudflare** framför för skydd mot attacker. Cloudflare och Hetzner ser bara krypterad delningsdata, precis som reläet.

Reläet är en del av UAVmatrix-tjänsten. MavCraft själv är gratis och öppen källkod, och krypteringskoden finns i det offentliga [MavCraft-förrådet](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Integritet och GDPR

Vi byggde delningslänken så att vi **inte kan se vad du delar**. Vi sparar inga personuppgifter om den som delar eller de som tittar. För att driva tjänsten och skydda den mot missbruk hanterar reläet dock en liten mängd tekniska data, som listas här i sin helhet.

### Vad reläet inte kan se

- Farkostpositioner, spår, höjder, namn, uppdrag, geofence, hemposition eller video. Dessa är krypterade med en nyckel som vi aldrig har.
- Länkens nyckel eller hela länken.
- Delningens titel.

### Vad reläet sparar medan en länk är öppen

- **Kanal-id:t** för varje öppen länk, en hash av den hemliga token som MavCraft använder för att hantera den, när den skapades, när den slutar och gränsen för antal tittare. Det sparas på serverns disk (`shares.json`) bara så att öppna länkar fortsätter fungera om reläet startar om. Det innehåller ingen nyckel och inget om dig. Det tas bort när länken slutar.
- **Id:t för en avslutad länk** i upp till 25 timmar efter att den slutat, så att ingen kan öppna en ny länk med samma id. Sedan raderas det.
- **Den senaste krypterade bildrutan** av varje slag (farkoster, uppdrag, spår), bara i minnet, så att den som öppnar länken ser kartan direkt. Den är fortfarande krypterad, och den försvinner när länken slutar.
- **IP-adresser, bara i minnet,** för att begränsa hur många länkar en adress kan skapa per timme och hur många vyer en adress kan ha öppna. De skrivs aldrig till disk eller loggar, och glöms när vyn stängs eller efter timmen.

### Anonyma användningsräknare

Reläet för **räknare per dag**, utan något som identifierar en person, en länk eller en IP-adress. De hjälper oss att se om funktionen används och fungerar väl:

- Skapade länkar, sedda länkar, gånger en länk öppnats, flest personer som tittade samtidigt och hur länge länkarna varade.
- Hur länkarna slutade (stoppade, utgångna eller när MavCraft var borta).
- Avsändarens MavCraft-version och operativsystem (till exempel `0.2.30`, `windows`).
- **Land** för avsändaren och för varje tittare, som två bokstäver (till exempel `NO`). Det kommer från Cloudflares landsrubrik. IP-adressen i sig lagras inte.
- Tittarens **enhetstyp** (telefon, surfplatta eller dator) och **webbläsare** (Chrome, Edge, Safari, Firefox eller annan), lästa från webbläsarens User-Agent. User-Agent i sig lagras inte.
- Om video delades och sågs, och hur mycket krypterad data som skickades vidare.

Räknarna sparas i **400 dagar**, och raderas sedan. Eftersom de bara är summor per dag kan de inte spåras tillbaka till dig eller till en länk.

### Vad som inte sparas

- **Inga åtkomstloggar.** Loggning av webbserverns åtkomst är avstängd för `view.uavmatrix.com`.
- **Inga kakor och inga spårningsskript** på tittarsidan. Den kommer bara ihåg ditt val av ljus eller mörk karta i din egen webbläsare (lokal lagring).
- **Inget konto.** Du loggar inte in för att dela eller titta.

### Andra tjänster som är inblandade

- **Cloudflare** hanterar anslutningen till `view.uavmatrix.com` och ser besökarens IP-adress, som med vilken webbplats som helst bakom Cloudflare. Den ser bara krypterad delningsdata. Se [Cloudflares integritetspolicy](https://www.cloudflare.com/privacypolicy/).
- **Kartrutor** på tittarsidan laddas från [OpenFreeMap](https://openfreemap.org/), direkt av tittarens webbläsare. Som alla kartjänster ser den tittarens IP-adress och vilket kartområde som visas.

### Dina rättigheter

Den rättsliga grunden för den tekniska datan ovan är vårt berättigade intresse av att driva en fungerande, säker tjänst (GDPR artikel 6(1)(f)). Eftersom vi inte sparar personuppgifter om avsändare eller tittare finns det normalt inget vi kan slå upp, rätta eller radera om dig. Har du frågor kan du kontakta oss på [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) eller läsa [UAVmatrix integritetspolicy](https://uavmatrix.com/privacy-policy).

### Håll din länk privat

Den som har länken kan titta tills den slutar, så dela den bara med personer du litar på. Om en länk hamnar hos fel person trycker du på **Stoppa delning** och skapar en ny.

Source: https://docs.uavmatrix.com/sv/mavcraft/share/
