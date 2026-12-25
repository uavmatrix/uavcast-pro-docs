# Bendrinimo nuoroda ir privatumas

> Kaip veikia MavCraft GCS bendrinimo nuoroda: šifravimas jūsų kompiuteryje, UAVmatrix relė view.uavmatrix.com, kuri negali perskaityti jūsų duomenų, tik žiūrėjimo prieiga, nuorodos galiojimo pabaiga ir tai, kas saugoma, o kas ne (BDAR).

Skydelis **Bendrinti** sukuria privačią žiniatinklio nuorodą į jūsų žemėlapį ir pasirinktus aparatus. Bet kas, kam išsiųsite nuorodą, gali stebėti tiesiogiai naršyklėje, telefone ar kompiuteryje, nieko neįdiegęs. Niekas stebintis negali nieko valdyti.

Šis puslapis paaiškina, kaip veikia nuoroda, kas prižiūri serverį, per kurį ji eina, ir ką tiksliai saugo, o ko ne.

## Nuorodos sukūrimas

Atidarykite skirtuką **Bendrinti** dešiniajame skrydžio rodinio krašte ir pasirinkite:

- **Pavadinimas:** rodomas puslapio viršuje.
- **Aparatai:** visi aparatai, įskaitant tuos, kurie prisijungs vėliau, arba tik pasirinkti.
- **Ką bendrinti:** padėtį ir trajektoriją, aukštį ir greitį, būseną, misiją ir geozoną, vaizdą bei namų padėtį. Namų padėtis pagal numatytuosius nustatymus išjungta. Viskas, ką palikote išjungta, niekada neišsiunčiama.
- **Vaizdo kokybė:** Automatinė, Žema, Vidutinė arba Aukšta.
- **Nuoroda baigiasi po:** 1, 4, 8 arba 24 valandų. Bendrinimo metu galite pridėti valandą, bet iš viso ne daugiau kaip 24 valandas.
- **Žiūrinčiųjų vienu metu:** pagal numatytuosius nustatymus 25, daugiausia 100.
- **Tęsti bendrinimą iš naujo paleidus MavCraft:** nuoroda saugoma jūsų kompiuterio raktinėje ir atsiranda vėl, kai MavCraft vėl paleidžiamas. Be šios parinkties nuoroda baigiasi maždaug po 10 minučių nuo MavCraft uždarymo. Su ja – maždaug po 1 valandos.

Paspauskite **Pradėti bendrinti**, tada nukopijuokite nuorodą arba parodykite jos QR kodą. **Sustabdyti bendrinimą** iš karto baigia nuorodą visiems.

## Kaip tai veikia

![MavCraft užšifruoja vaizdą jūsų kompiuteryje ir siunčia užrakintus duomenis UAVmatrix relei view.uavmatrix.com. Relė perduoda juos naršyklėms, kurios atidaro nuorodą. Raktas keliauja tik nuorodos viduje, kurią išsiunčiate patys.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft sugeneruoja paslaptį** jūsų kompiuteryje: 22 atsitiktinius simbolius. Iš jos MavCraft išveda du dalykus: **kanalo ID**, kuris nurodo relei, kuri tai nuoroda, ir **AES-256-GCM raktą**, kuris užrakina duomenis.
2. **MavCraft užšifruoja viską jūsų kompiuteryje**: aparatus, misiją, geozonas ir vaizdą, prieš jiems paliekant kompiuterį.
3. **Užrakinti duomenys siunčiami UAVmatrix relei** adresu `view.uavmatrix.com`, kuri perduoda juos visiems, kurie žiūri tą nuorodą. Relė turi tik kanalo ID. Rakto ji niekada neturi, todėl negali perskaityti padėčių, pavadinimų, vaizdo ar bet ko kito, ką bendrinate.
4. **Nuorodą išsiunčiate patys** pokalbiu, el. paštu arba QR kodu. Ji atrodo kaip `https://view.uavmatrix.com/#…`. Raktas yra dalyje po `#`. Naršyklės tos dalies niekada nesiunčia serveriui, todėl raktas niekada nepasiekia relės, Cloudflare ar kieno nors kito tarpinėje grandinėje.
5. **Naršyklė atrakina duomenis** naudodama raktą iš nuorodos ir rodo žemėlapį, aparatus bei vaizdą.

### Tik peržiūra

Žiūrovo naršyklė gali atsiųsti tik vieną dalyką: palaikymo signalą (keep-alive). Per bendrinimo nuorodą nėra jokio būdo siųsti komandų, keisti nustatymų ar pasiekti aparatą. MavCraft pats tik girdi, kiek žmonių žiūri ir kada nuoroda baigiasi.

### Nuorodų galiojimo pabaiga

Nuoroda baigiasi, kai paspaudžiate **Sustabdyti bendrinimą**, kai pasibaigia jos laikas (daugiausia 24 valandos), arba kai MavCraft nebuvo veikęs 10 minučių (1 valanda, jei įjungta **Tęsti bendrinimą iš naujo paleidus MavCraft**). Tada puslapyje rašoma, kad nuoroda baigėsi. Pasibaigusios nuorodos negali atidaryti ar atgaivinti niekas, todėl jei norite bendrinti dar kartą, sukurkite naują nuorodą.

### Kas prižiūri relę

Relę prižiūri **UAVmatrix**, kurį valdo **Kodea Solutions Egeland ENK** (Norvegija, org. nr. 911 782 162). Ji veikia serveryje, nuomojamame iš **Hetzner Online GmbH**, o priekyje stovi **Cloudflare** apsaugai nuo atakų. Cloudflare ir Hetzner mato tik užšifruotus bendrinimo duomenis, kaip ir relė.

Relė yra UAVmatrix paslaugos dalis. Pati MavCraft yra nemokama ir atvirojo kodo, o šifravimo kodas yra viešoje [MavCraft saugykloje](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Privatumas ir BDAR

Bendrinimo nuorodą sukūrėme taip, kad **negalime matyti, ką bendrinate**. Nelaikome jokių asmens duomenų apie bendrinantįjį ar žiūrinčiuosius. Paslaugai veikti ir apsaugai nuo piktnaudžiavimo relė tvarko nedidelį kiekį techninių duomenų, kurie čia išvardyti visi.

### Ko relė negali matyti

- Aparatų padėčių, trajektorijų, aukščių, pavadinimų, misijų, geozonų, namų padėties ar vaizdo. Jie užšifruoti raktu, kurio mes niekada neturime.
- Nuorodos rakto ar visos nuorodos.
- Bendrinimo pavadinimo.

### Ką relė saugo, kol nuoroda atidaryta

- **Kiekvienos atidarytos nuorodos kanalo ID**, sumaišytą slaptojo žetono, kurį MavCraft naudoja jai valdyti, reikšmę, sukūrimo laiką, pabaigos laiką ir žiūrovų limitą. Tai įrašoma serverio diske (`shares.json`) tik tam, kad atidarytos nuorodos veiktų, jei relė perkraunama. Jame nėra rakto ir nieko apie jus. Nuoroda pašalinama, kai ji baigiasi.
- **Pasibaigusios nuorodos ID** iki 25 valandų po jos pabaigos, kad niekas negalėtų sukurti naujos nuorodos su tuo pačiu ID. Tada jis ištrinamas.
- **Naujausią užšifruotą kiekvienos rūšies kadrą** (aparatai, misija, trajektorijos), tik atmintyje, kad kas nors atidaręs nuorodą iš karto matytų žemėlapį. Jis vis dar užšifruotas, ir dingsta, kai nuoroda baigiasi.
- **IP adresai, tik atmintyje**, kad būtų ribojama, kiek nuorodų vienas adresas gali sukurti per valandą ir kiek peržiūrų vienas adresas gali turėti atidarytų. Jie niekada neįrašomi į diską ar žurnalus ir pamirštami, kai peržiūra uždaroma arba praėjus valandai.

### Anoniminiai naudojimo skaičiavimai

Relė saugo **skaitiklius pagal dieną**, be nieko, kas identifikuotų asmenį, nuorodą ar IP adresą. Jie padeda matyti, ar funkcija naudojama ir veikia gerai:

- Sukurtos nuorodos, peržiūrėtos nuorodos, kiek kartų nuoroda buvo atidaryta, didžiausias vienu metu žiūrinčiųjų skaičius ir kiek ilgai nuorodos veikė.
- Kaip nuorodos baigėsi (sustabdytos, pasibaigusios arba kai MavCraft dingo).
- Siuntėjo MavCraft versija ir operacinė sistema (pavyzdžiui, `0.2.30`, `windows`).
- **Šalis** siuntėjo ir kiekvieno žiūrovo, dviejų raidžių forma (pavyzdžiui, `NO`). Ji gaunama iš Cloudflare šalies antraštės. Pats IP adresas nesaugomas.
- Žiūrovo **įrenginio tipas** (telefonas, planšetė arba kompiuteris) ir **naršyklė** (Chrome, Edge, Safari, Firefox arba kita), nuskaityta iš naršyklės User-Agent. Pats User-Agent nesaugomas.
- Ar vaizdas buvo bendrinamas ir peržiūrėtas, ir kiek užšifruotų duomenų perduota.

Šie skaitikliai saugomi **400 dienų**, po to ištrinami. Kadangi tai tik dienos sumos, jų negalima susieti nei su jumis, nei su nuoroda.

### Ko nesaugome

- **Jokių prieigos žurnalų.** Žiniatinklio serverio prieigos įrašymas išjungtas `view.uavmatrix.com`.
- **Jokių slapukų ir jokių sekimo scenarijų** žiūrovo puslapyje. Jis tik prisimena jūsų šviesaus ar tamsaus žemėlapio pasirinkimą jūsų naršyklėje (vietinė saugykla).
- **Jokios paskyros.** Norėdami bendrinti ar žiūrėti, neprisijungiate.

### Kitos dalyvaujančios paslaugos

- **Cloudflare** tvarko ryšį su `view.uavmatrix.com` ir mato lankytojo IP adresą, kaip ir bet kurioje svetainėje už Cloudflare. Ji mato tik užšifruotus bendrinimo duomenis. Žr. [Cloudflare privatumo politiką](https://www.cloudflare.com/privacypolicy/).
- **Žemėlapio plytelės** žiūrovo puslapyje įkeliamos iš [OpenFreeMap](https://openfreemap.org/) tiesiai žiūrovo naršyklės. Kaip ir bet kuri žemėlapio paslauga, ji mato žiūrovo IP adresą ir tai, kokia žemėlapio sritis rodoma.

### Jūsų teisės

Teisinis pagrindas aukščiau nurodytiems techniniams duomenims yra mūsų teisėtas interesas užtikrinti veikiančią, saugią paslaugą (BDAR 6 straipsnio 1 dalies f punktas). Kadangi nesaugome asmens duomenų apie siuntėjus ar žiūrovus, paprastai nėra nieko, ką galėtume surasti, ištaisyti ar ištrinti apie jus. Jei turite klausimų, rašykite [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) arba skaitykite [UAVmatrix privatumo politiką](https://uavmatrix.com/privacy-policy).

### Laikykite nuorodą privačią

Kiekvienas, turintis nuorodą, gali žiūrėti, kol ji baigiasi, todėl bendrinkite ją tik su žmonėmis, kuriais pasitikite. Jei nuoroda pasiekė ne tą asmenį, paspauskite **Sustabdyti bendrinimą** ir sukurkite naują.

Source: https://docs.uavmatrix.com/lt/mavcraft/share/
