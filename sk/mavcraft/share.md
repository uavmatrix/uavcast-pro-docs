# Odkaz na zdieľanie a súkromie

> Ako funguje odkaz na zdieľanie v MavCraft GCS: šifrovanie na vašom počítači, prenos cez reléový server UAVmatrix na view.uavmatrix.com, ktorý nemôže čítať vaše údaje, zobrazenie len na čítanie, vypršanie odkazu a presne to, čo sa ukladá a čo nie (GDPR).

Panel **Zdieľať** vytvorí súkromný webový odkaz na vašu mapu a vozidlá, ktoré vyberiete. Každý, komu odkaz pošlete, môže sledovať naživo v prehliadači v telefóne alebo počítači bez inštalovania čohokoľvek. Nikto, kto sleduje, nemôže nič ovládať.

Táto stránka vysvetľuje, ako odkaz funguje, kto prevádzkuje server, cez ktorý ide, a presne čo sa ukladá a čo nie.

## Vytvorenie odkazu

Otvorte kartu **Zdieľať** na pravom okraji zobrazenia Let a zvoľte:

- **Názov:** zobrazí sa v hornej časti stránky.
- **Vozidlá:** všetky vozidlá vrátane tých, ktoré sa pripoja neskôr, alebo len tie, ktoré vyberiete.
- **Čo zdieľať:** pozícia a stopa, výška a rýchlosť, stav, misia a geofence, video a domovská poloha. Domovská poloha je predvolene vypnutá. Čokoľvek, čo necháte vypnuté, sa nikdy neodošle.
- **Kvalita videa:** Auto, Nízka, Stredná alebo Vysoká.
- **Odkaz skončí po:** 1, 4, 8 alebo 24 hodinách. Počas zdieľania môžete pridať hodinu, najviac však 24 hodín celkom.
- **Ľudia sledujúci naraz:** predvolene 25, najviac 100.
- **Pokračovať v zdieľaní po reštarte MavCraftu:** odkaz sa uchová v kľúčenke vášho počítača a vráti sa, keď sa MavCraft znova spustí. Bez toho odkaz skončí približne 10 minút po zatvorení MavCraftu. S ním približne po 1 hodine.

Stlačte **Začať zdieľanie**, potom skopírujte odkaz alebo zobrazte jeho QR kód. **Zastaviť zdieľanie** ukončí odkaz okamžite pre všetkých.

## Ako to funguje

![MavCraft zašifruje zobrazenie na vašom počítači a pošle uzamknuté údaje reléovému serveru UAVmatrix na view.uavmatrix.com. Ten ich preposiela prehliadačom, ktoré otvoria odkaz. Kľúč putuje len v odkaze, ktorý pošlete sami.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft vytvorí tajomstvo** na vašom počítači: 22 náhodných znakov. Z neho MavCraft odvodí dve veci: **identifikátor kanála**, ktorý serveru povie, o aký odkaz ide, a **kľúč AES-256-GCM**, ktorý uzamkne údaje.
2. **MavCraft zašifruje všetko na vašom počítači**: vozidlá, misiu, geofence a video, skôr než čokoľvek opustí počítač.
3. **Uzamknuté údaje idú na reléový server UAVmatrix** na `view.uavmatrix.com`, ktorý ich preposiela všetkým, kto sleduje tento odkaz. Server má len identifikátor kanála. Nikdy nemá kľúč, takže nemôže čítať polohy, názvy, video ani nič iné, čo zdieľate.
4. **Odkaz pošlete sami**, cez chat, e-mail alebo QR kód. Vyzerá takto: `https://view.uavmatrix.com/#…`. Kľúč je v časti za `#`. Prehliadače túto časť nikdy neposielajú na server, takže kľúč sa nedostane k reléovému serveru, k Cloudflare ani k nikomu inému medzi tým.
5. **Prehliadač odomkne údaje** kľúčom z odkazu a zobrazí mapu, vozidlá a video.

### Len na prezeranie

Prehliadač diváka môže poslať späť len jednu vec: keep-alive signál. Cez odkaz na zdieľanie sa nedá poslať príkaz, zmeniť nastavenia ani sa dostať k vozidlu. MavCraft sám zistí len to, koľko ľudí sleduje, a kedy odkaz skončí.

### Ukončenie odkazov

Odkaz skončí, keď stlačíte **Zastaviť zdieľanie**, keď uplynie jeho čas (najviac 24 hodín), alebo keď MavCraft zmizne na 10 minút (1 hodinu pri **Pokračovať v zdieľaní po reštarte MavCraftu**). Potom stránka uvedie, že odkaz skončil. Skončený odkaz sa nedá znova otvoriť ani obnoviť nikým, takže ak chcete zdieľať znova, vytvorte nový odkaz.

### Kto prevádzkuje reléový server

Reléový server prevádzkuje **UAVmatrix**, ktorý prevádzkuje **Kodea Solutions Egeland ENK** (Nórsko, org. č. 911 782 162). Beží na serveri prenajatom od **Hetzner Online GmbH**, pred ním je **Cloudflare** na ochranu pred útokmi. Cloudflare a Hetzner vidia vždy len zašifrované údaje zdieľania, rovnako ako reléový server.

Reléový server je súčasťou služby UAVmatrix. MavCraft sám je bezplatný a s otvoreným zdrojovým kódom a kód šifrovania je vo verejnom [repozitári MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Súkromie a GDPR

Odkaz na zdieľanie sme navrhli tak, aby sme **nemohli vidieť, čo zdieľate**. Neuchovávame žiadne osobné údaje o tom, kto zdieľa, ani o divákoch. Na prevádzku služby a na jej ochranu pred zneužitím však reléový server spracúva malé množstvo technických údajov, ktoré sú tu uvedené úplne.

### Čo reléový server nevidí

- Polohy vozidiel, stopy, výšky, názvy, misie, geofence, domovská poloha alebo video. Sú zašifrované kľúčom, ktorý nikdy nemáme.
- Kľúč odkazu ani celý odkaz.
- Názov zdieľania.

### Čo reléový server uchováva, kým je odkaz otvorený

- **Identifikátor kanála** každého otvoreného odkazu, hash tajného tokenu, ktorým MavCraft odkaz spravuje, kedy bol vytvorený, kedy skončí a limit divákov. Ukladá sa na disk servera (`shares.json`) len preto, aby otvorené odkazy fungovali aj po reštarte servera. Neobsahuje kľúč ani nič o vás. Pri skončení odkazu sa odstráni.
- **Identifikátor skončeného odkazu** až na 25 hodín po skončení, aby nikto nemohol vytvoriť nový odkaz s rovnakým identifikátorom. Potom sa odstráni.
- **Najnovší zašifrovaný snímok** každého druhu (vozidlá, misia, stopy), len v pamäti, aby človek, ktorý odkaz otvorí, hneď uvidel mapu. Je stále zašifrovaný a pri skončení odkazu zmizne.
- **IP adresy, len v pamäti,** aby sa obmedzilo, koľko odkazov môže jedna adresa vytvoriť za hodinu a koľko zobrazení môže mať otvorených. Nikdy sa nezapisujú na disk ani do záznamov a zabudnú sa, keď sa zobrazenie zatvorí alebo po uplynutí hodiny.

### Anonymné štatistiky používania

Reléový server vedie **počítadlá po dňoch**, bez čohokoľvek, čo identifikuje osobu, odkaz alebo IP adresu. Pomáhajú nám vidieť, či sa funkcia používa a funguje dobre:

- Vytvorené odkazy, sledované odkazy, počet otvorení odkazu, najviac ľudí sledujúcich naraz a ako dlho odkazy trvali.
- Ako odkazy skončili (zastavené, vypršané alebo MavCraft zmizol).
- Verzia MavCraftu a operačný systém odosielateľa (napríklad `0.2.30`, `windows`).
- **Krajina** odosielateľa a každého diváka, ako dve písmená (napríklad `NO`). Pochádza z hlavičky krajiny Cloudflare. Samotná IP adresa sa neukladá.
- **Typ zariadenia** diváka (telefón, tablet alebo počítač) a **prehliadač** (Chrome, Edge, Safari, Firefox alebo iný), načítaný z User-Agent prehliadača. Samotný User-Agent sa neukladá.
- Či sa video zdieľalo a sledovalo a koľko zašifrovaných údajov sa preposlalo.

Tieto počítadlá sa uchovávajú **400 dní**, potom sa odstránia. Keďže ide len o súčty po dňoch, nedajú sa vysledovať späť k vám ani k odkazu.

### Čo sa neuchováva

- **Žiadne prístupové záznamy.** Zaznamenávanie prístupov webového servera je pre `view.uavmatrix.com` vypnuté.
- **Žiadne cookies a žiadne sledovacie skripty** na stránke diváka. Zapamätá si len váš výber svetlého alebo tmavého motívu mapy vo vašom prehliadači (local storage).
- **Žiadny účet.** Na zdieľanie ani na sledovanie sa neprihlasujete.

### Ďalšie zapojené služby

- **Cloudflare** spracúva pripojenie k `view.uavmatrix.com` a vidí IP adresu návštevníka, ako pri každej webovej stránke za Cloudflare. Vidí len zašifrované údaje zdieľania. Pozri [zásady ochrany súkromia Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Dlaždice mapy** na stránke diváka sa načítavajú z [OpenFreeMap](https://openfreemap.org/) priamo prehliadačom diváka. Ako každá mapová služba vidí IP adresu diváka a to, ktorá oblasť mapy sa zobrazuje.

### Vaše práva

Právny základ pre technické údaje uvedené vyššie je náš oprávnený záujem na prevádzkovaní funkčnej a bezpečnej služby (článok 6 ods. 1 písm. f) GDPR). Keďže o odosielateľoch a divákoch neukladáme osobné údaje, zvyčajne nie je nič, čo by sme o vás mohli vyhľadať, opraviť alebo vymazať. Ak máte otázky, kontaktujte nás na [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) alebo si prečítajte [zásady ochrany súkromia UAVmatrix](https://uavmatrix.com/privacy-policy).

### Udržujte odkaz v súkromí

Každý, kto má odkaz, môže sledovať až do jeho skončenia, takže ho zdieľajte len s ľuďmi, ktorým dôverujete. Ak sa odkaz dostane k nesprávnej osobe, stlačte **Zastaviť zdieľanie** a vytvorte nový.

Source: https://docs.uavmatrix.com/sk/mavcraft/share/
