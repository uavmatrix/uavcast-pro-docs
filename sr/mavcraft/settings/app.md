# Aplikacija, zapisi i pomoć

> Promenite temu, jezik i jedinice MavCraft GCS-a, upravljajte dodacima i ažuriranjima, pronađite i reprodukujte zapise letova i pošaljite dijagnostiku podršci.

Ovi paneli nalaze se na **levoj traci**. Odnose se na sam MavCraft, a ne na jedno vozilo.

## Izgled

![Odeljak Izgled: tema tamna ili svetla, veličina interfejsa od 80 do 150, jezik i Početni ekran uključen](https://docs.uavmatrix.com/sr/img/mavcraft/settings/app-appearance.webp)

- **Tema:** tamna, ili svetla za jaku dnevnu svetlost.
- **Veličina interfejsa:** povećava ili smanjuje sve. **Ctrl +**, **Ctrl −** i **Ctrl 0** rade isto.
- **Jezik:** MavCraft podržava 36 jezika. Promena se odmah primenjuje.
- **Početni ekran:** prikazuje se na prikazu Let dok nijedan dron nije povezan, sa vašim dronovima i onim na čemu ste poslednje radili.

## Jedinice

![Odeljak Jedinice: sistemi Metrički, Imperijalni i Avijacija, i izbor za rastojanje, visinu, brzinu, brzinu penjanja i temperaturu](https://docs.uavmatrix.com/sr/img/mavcraft/settings/app-units.webp)

Izaberite **Sistem** ili podesite svaku jedinicu sami. **Avijacija** koristi stope za visinu, čvorove i stope u minuti za brzinu, a metre za rastojanje.

Jedinice menjaju samo ono što vidite. Parametri na vozilu zadržavaju svoje jedinice.

## Dodaci

![Odeljak Dodaci: Svi dodaci isključeni, postavljeno na Isključeno, i dugme Otvori Dodatke](https://docs.uavmatrix.com/sr/img/mavcraft/settings/app-plugins.webp)

**Svi dodaci isključeni** zaustavlja sve dodatke odjednom. Koristite ga da proverite da li neki dodatak izaziva problem. **Otvori Dodatke** prikazuje spisak dodataka koje možete instalirati. Pogledajte [Dodaci](https://docs.uavmatrix.com/sr/mavcraft/plugins/).

### Ograničenja za dodatke koji lete

![Odeljak Ograničenja za dodatke koji lete: najveća visina 120 m, najveća udaljenost od početnog položaja 500 m, najveća brzina 15 m/s, najniži nivo baterije 25 %, najveći nagib 60° i najduži posao 30 minuta](https://docs.uavmatrix.com/sr/img/mavcraft/settings/app-limits.webp)

Nijedan dodatak koji leti dronom ne sme da izađe van ovih ograničenja, a to važi i za AI agente. Takođe birate, za svaki dron i svaki dodatak, da li sme uopšte da leti. Pogledajte [Kontrola agenata](https://docs.uavmatrix.com/sr/mavcraft/plugins/agent-control/).

## Ažuriranja

- **Proveri ažuriranja** traži novu verziju kad se aplikacija pokrene i na svakih nekoliko sati. Ništa se ne preuzima ni instalira dok ne izaberete.
- **Kanal:** **Stabilni** je za sve. **Beta** dobija nove funkcije ranije.
- **Proveri sada** proverava odmah.

Ažuriranje se nikad ne instalira dok je neko vozilo armovano.

## Otvaranje datoteka

MavCraft otvara zapise telemetrije (`.tlog`), zapise letova (`.bin`, `.ulg`) i misije (`.plan`, `.waypoints`) kad dvaput kliknete na njih. Da biste ga postavili za podrazumevanu aplikaciju:

**Windows**

Desnim klikom na zapis izaberite **Open with › Choose another app**. Izaberite MavCraft GCS i štiklirajte **Always**.

**macOS**

Izaberite zapis u Finder-u i pritisnite **⌘I**. Pod **Open with** izaberite MavCraft GCS, pa kliknite **Change All**.

**Linux**

Desnim klikom na zapis izaberite **Open With**. Izaberite MavCraft GCS i postavite ga kao podrazumevani. Za ovo je potreban paket `.deb` ili `.rpm`.

## Zapisi

Panel **Zapisi** beleži svaki let i pušta ga ponovo.

### Snimanje

![Odeljak Snimanje: zapis telemetrije Uvek, fascikla, sačuvaj zapis posle svakog leta uključeno, izbriši stare zapise Nikad i sačuvaj CSV zapis isključeno](https://docs.uavmatrix.com/sr/img/mavcraft/settings/logs-recording.webp)

- **Telemetrijski zapis:** **Uvek** beleži sve od trenutka kad se povežete. **Samo kad je armovano** čuva samo sesije u kojima je vozilo bilo armovano.
- **Fascikla:** mesto gde se zapisi čuvaju. Ikona fascikle je otvara.
- **Sačuvaj zapis posle svakog leta:** pravi jednu datoteku po letu.
- **Izbriši stare zapise:** briše telemetrijske zapise starije od ovoga. Zapisi preuzeti sa vozila ostaju.
- **Sačuvaj CSV zapis:** pravi i datoteku koju možete otvoriti u tabelarnom programu.
- **Dodaj oznaku:** obeležava ovaj trenutak u zapisu. Pritisnite **B** u letu.

### Zapis operatera

![Odeljak Zapis operatera, još prazan: ovde se prikazuju komande, promene režima, upisivanje parametara i oznake](https://docs.uavmatrix.com/sr/img/mavcraft/settings/logs-operator.webp)

Spisak onoga što ste uradili: komande, promene režima, promenjeni parametri i oznake, sa vremenom i odgovorom vozila.

### Datoteke zapisa

![Odeljak Zapisi, sa dugmetom Otvori zapis za reprodukciju](https://docs.uavmatrix.com/sr/img/mavcraft/settings/logs-files.webp)

Vaši zapisi, najnoviji prvi. **Reprodukuj** ponovo pušta let na mapi i HUD-u. **Izvezi** ga čuva kao CSV, KML za Google Earth ili GPX.

## Pomoć

Panel **Pomoć** ima broj verzije, veze i prečice na tastaturi, i pomaže kad nešto nije u redu.

### Dijagnostika

![Odeljak Dijagnostika: Preuzmi dijagnostiku, Kopiraj dijagnostiku, Otvori stranicu sa problemima, detaljno beleženje isključeno i zapis aplikacije sa dugmetom Prikaži](https://docs.uavmatrix.com/sr/img/mavcraft/settings/help-diagnostics.webp)

Ako nešto ne radi:

1. Uključite **Detaljno beleženje**.
2. Ponovo izazovite problem.
3. Kliknite **Preuzmi dijagnostiku** i pošaljite datoteku podršci, ili je priložite uz problem na GitHub-u.

Ključevi, tokeni i lozinke uklanjaju se iz datoteke. Ništa se ne šalje samo od sebe. Štiklirajte **Uključi najnoviji zapis leta** samo ako želite da podelite gde ste leteli.

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/app/
