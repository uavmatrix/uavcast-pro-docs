# Sdílecí odkaz a soukromí

> Jak funguje sdílecí odkaz MavCraft GCS: šifrování od konce ke konci ve vašem počítači, relé UAVmatrix na view.uavmatrix.com, které nemůže číst vaše data, diváci bez možnosti ovládání, konec platnosti odkazu a přesně to, co se ukládá a co ne (GDPR).

Vysouvací panel **Sdílet** vytvoří soukromý webový odkaz na vaši mapu a na vozidla, která vyberete. Kdokoli, komu odkaz pošlete, může sledovat živě v prohlížeči, v telefonu nebo v počítači, bez instalace čehokoli. Nikdo, kdo sleduje, nemůže nic ovládat.

Tato stránka vysvětluje, jak odkaz funguje, kdo provozuje server, kterým prochází, a přesně co se ukládá a co ne.

## Vytvoření odkazu

Otevřete záložku **Sdílet** na pravém okraji pohledu Let a zvolte:

- **Název:** zobrazí se nahoře na stránce.
- **Vozidla:** všechna vozidla, včetně těch, která se připojí později, nebo jen ta, která vyberete.
- **Co sdílet:** pozici a trasu, výšku a rychlost, stav, misi a geofence, video a polohu domova. Domov je ve výchozím nastavení vypnutý. Co vynecháte, se nikdy neodešle.
- **Kvalita videa:** Auto, Nízká, Střední nebo Vysoká.
- **Odkaz končí po:** 1, 4, 8 nebo 24 hodinách. Během sdílení můžete přidat hodinu, nejvýše 24 hodin celkem.
- **Lidé sledující současně:** ve výchozím nastavení 25, nejvýše 100.
- **Pokračovat ve sdílení po restartu MavCraftu:** odkaz se uloží do klíčenky vašeho počítače a vrátí se, když se MavCraft znovu spustí. Bez toho odkaz skončí přibližně 10 minut po zavření MavCraftu. S tím přibližně po 1 hodině.

Stiskněte **Spustit sdílení**, pak odkaz zkopírujte nebo zobrazte jeho QR kód. **Zastavit sdílení** odkaz okamžitě ukončí pro všechny.

## Jak to funguje

![MavCraft zašifruje obraz ve vašem počítači a zamčená data odešle na relé UAVmatrix na view.uavmatrix.com. Relé je předá prohlížečům, které odkaz otevřou. Klíč putuje jen uvnitř odkazu, který pošlete sami.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft vytvoří tajemství** na vašem počítači: 22 náhodných znaků. Z něj MavCraft odvodí dvě věci: **ID kanálu**, které relé říká, o který odkaz jde, a klíč **AES-256-GCM**, který data zamkne.
2. **MavCraft zašifruje vše ve vašem počítači**, tedy vozidla, misi, geofence a video, dřív než cokoli počítač opustí.
3. **Zamčená data jdou na relé UAVmatrix** na `view.uavmatrix.com`, které je předá všem, kdo tento odkaz sledují. Relé má jen ID kanálu. Klíč nikdy nemá, takže nemůže číst pozice, názvy, video ani nic jiného, co sdílíte.
4. **Odkaz pošlete sami**, přes chat, e-mail nebo QR kód. Vypadá jako `https://view.uavmatrix.com/#…`. Klíč je v části za `#`. Prohlížeče tuto část nikdy neposílají serveru, takže se klíč nedostane k relé, Cloudflare ani nikomu jinému mezi tím.
5. **Prohlížeč data odemkne** klíčem z odkazu a zobrazí mapu, vozidla a video.

### Pouze sledování

Prohlížeč diváka dokáže poslat zpět jen jednu věc: udržovací ping. Přes sdílecí odkaz nejde posílat příkazy, měnit nastavení ani se dostat k vozidlu. MavCraft sám slyší jen to, kolik lidí sleduje a kdy odkaz skončí.

### Konec odkazů

Odkaz skončí, když stisknete **Zastavit sdílení**, když vyprší jeho čas (nejvýše 24 hodin), nebo když MavCraft chybí 10 minut (1 hodinu s **Pokračovat ve sdílení po restartu MavCraftu**). Poté stránka oznámí, že odkaz skončil. Skončený odkaz nelze znovu otevřít ani obnovit nikým, takže pokud chcete znovu sdílet, vytvořte nový odkaz.

### Kdo provozuje relé

Relé provozuje **UAVmatrix**, který vede **Kodea Solutions Egeland ENK** (Norsko, org. č. 911 782 162). Běží na serveru pronajatém od **Hetzner Online GmbH** a před ním je **Cloudflare** kvůli ochraně proti útokům. Cloudflare a Hetzner vidí jen zašifrovaná sdílená data, stejně jako relé.

Relé je součástí služby UAVmatrix. MavCraft sám je zdarma a s otevřeným zdrojovým kódem a kód šifrování je ve veřejném [repozitáři MavCraftu](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Soukromí a GDPR

Sdílecí odkaz jsme navrhli tak, abychom **neviděli, co sdílíte**. Neuchováváme žádné osobní údaje o tom, kdo sdílí, ani o lidech, kteří sledují. Abychom službu provozovali a chránili ji před zneužitím, relé zpracovává malé množství technických údajů, které jsou tu uvedeny úplně.

### Co relé nevidí

- Pozice vozidel, trasy, výšky, názvy, mise, geofence, poloha domova nebo video. Ty jsou zašifrované klíčem, který nikdy nemáme.
- Klíč odkazu nebo celý odkaz.
- Název sdílení.

### Co relé uchovává, dokud je odkaz otevřený

- **ID kanálu** každého otevřeného odkazu, hash tajného tokenu, který MavCraft používá k jeho správě, kdy vznikl, kdy skončí a limit počtu diváků. Ukládá se na disk serveru (`shares.json`) jen proto, aby otevřené odkazy fungovaly i po restartu relé. Neobsahuje klíč ani nic o vás. Při skončení odkazu se smaže.
- **ID skončeného odkazu** až na 25 hodin po skončení, aby nikdo nemohl otevřít nový odkaz se stejným ID. Pak se smaže.
- **Nejnovější zašifrovaný snímek** každého druhu (vozidla, mise, trasy), jen v paměti, takže člověk, který odkaz otevře, vidí mapu hned. Je pořád zašifrovaný a při skončení odkazu zmizí.
- **IP adresy, jen v paměti,** kvůli omezení, kolik odkazů jedna adresa vytvoří za hodinu, a kolik pohledů jedna adresa může mít otevřených. Nikdy se nezapisují na disk ani do logů a zapomenou se, když se pohled zavře, nebo po hodině.

### Anonymní počty použití

Relé vede **počítadla po dnech**, bez čehokoli, co by identifikovalo člověka, odkaz nebo IP adresu. Pomáhají nám zjistit, zda se funkce používá a funguje dobře:

- Vytvořené odkazy, sledované odkazy, počet otevření odkazu, nejvyšší počet lidí sledujících současně a jak dlouho odkazy trvaly.
- Jak odkazy skončily (zastaveny, vypršely, nebo MavCraft zmizel).
- Verze MavCraftu a operační systém odesílatele (například `0.2.30`, `windows`).
- **Země** odesílatele a každého diváka, jako dvě písmena (například `NO`). Pochází z hlavičky země v Cloudflare. Samotná IP adresa se neukládá.
- **Typ zařízení** diváka (telefon, tablet nebo počítač) a **prohlížeč** (Chrome, Edge, Safari, Firefox nebo jiný), čtený z User-Agent prohlížeče. Samotný User-Agent se neukládá.
- Zda bylo video sdíleno a sledováno a kolik zašifrovaných dat bylo předáno.

Tato počítadla se uchovávají **400 dní** a pak se smažou. Protože jsou to jen součty za den, nelze je vysledovat zpět k vám ani k odkazu.

### Co se neuchovává

- **Žádné přístupové logy.** Logování přístupů webového serveru je pro `view.uavmatrix.com` vypnuté.
- **Žádné cookies ani sledovací skripty** na stránce pro diváky. Pamatuje si jen vaši volbu světlé nebo tmavé mapy ve vašem prohlížeči (místní úložiště).
- **Žádný účet.** Pro sdílení ani sledování se nepřihlašujete.

### Další zapojené služby

- **Cloudflare** zajišťuje připojení k `view.uavmatrix.com` a vidí IP adresu návštěvníka, jako u každé stránky za Cloudflare. Vidí jen zašifrovaná sdílená data. Viz [zásady ochrany osobních údajů Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Dlaždice mapy** na stránce pro diváky se načítají z [OpenFreeMap](https://openfreemap.org/), přímo prohlížečem diváka. Jako každá mapová služba vidí IP adresu diváka a to, která oblast mapy se zobrazuje.

### Vaše práva

Právním základem pro výše uvedené technické údaje je náš oprávněný zájem na provozu funkční a bezpečné služby (článek 6 odst. 1 písm. f) GDPR). Protože neukládáme osobní údaje o odesílatelích ani divácích, obvykle o vás není nic, co bychom mohli dohledat, opravit nebo smazat. Máte-li dotazy, napište nám na [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com), nebo si přečtěte [zásady ochrany osobních údajů UAVmatrix](https://uavmatrix.com/privacy-policy).

### Chraňte svůj odkaz

Kdokoli, kdo má odkaz, může sledovat, dokud neskončí, proto ho sdílejte jen s lidmi, kterým důvěřujete. Pokud se odkaz dostane ke špatnému člověku, stiskněte **Zastavit sdílení** a vytvořte nový.

Source: https://docs.uavmatrix.com/cs/mavcraft/share/
