# Aplikacija, zapisi i pomoć

> Promijenite temu, jezik i mjerne jedinice MavCraft GCS-a, upravljajte dodacima i ažuriranjima, pronađite i reproducirajte zapise letova te pošaljite dijagnostiku podršci.

Ove bočne ploče nalaze se na **lijevoj traci**. Odnose se na sam MavCraft, a ne na jedno vozilo.

## Izgled

![Odjeljak Izgled: tema Tamna ili Svijetla, veličina sučelja od 80 do 150, jezik i uključen Početni zaslon](https://docs.uavmatrix.com/hr/img/mavcraft/settings/app-appearance.webp)

- **Tema:** tamna, ili svijetla za jako dnevno svjetlo.
- **Veličina sučelja:** povećava ili smanjuje sve. **Ctrl +**, **Ctrl −** i **Ctrl 0** rade isto.
- **Jezik:** MavCraft podržava 36 jezika. Promjena se odmah primjenjuje.
- **Početni zaslon:** prikazuje se na Letu dok nijedan dron nije spojen, s vašim dronovima i onim s čime ste zadnje radili.

## Mjerne jedinice

![Odjeljak Mjerne jedinice: sustavi Metrički, Imperijalni i Zrakoplovni te izbor za udaljenost, visinu, brzinu, brzinu penjanja i temperaturu](https://docs.uavmatrix.com/hr/img/mavcraft/settings/app-units.webp)

Izaberite **Sustav** ili postavite svaku jedinicu sami. Zrakoplovni sustav koristi stope za visinu, čvorove i stope u minuti, a metre za udaljenost.

Mjerne jedinice mijenjaju samo ono što vidite. Parametri na vozilu zadržavaju svoje jedinice.

## Dodaci

![Odjeljak Dodaci: Svi dodaci isključeni, postavljeno na Isključeno, i gumb Otvori Dodatke](https://docs.uavmatrix.com/hr/img/mavcraft/settings/app-plugins.webp)

**Svi dodaci isključeni** zaustavlja sve dodatke odjednom. Koristite ga da vidite uzrokuje li neki dodatak problem. **Otvori Dodatke** prikazuje popis dodataka koje možete instalirati. Vidi [Dodaci](https://docs.uavmatrix.com/hr/mavcraft/plugins/).

### Ograničenja za dodatke koji lete

![Odjeljak Ograničenja za dodatke koji lete: najveća visina 120 m, najveća udaljenost od početnog položaja 500 m, najveća brzina 15 m/s, najniža baterija 25 %, najveći nagib 60° i najdulji posao 30 minuta](https://docs.uavmatrix.com/hr/img/mavcraft/settings/app-limits.webp)

Nijedan dodatak koji leti dronom ne smije izaći izvan ovih ograničenja, a to uključuje i AI agente. Također birate, za svaki dron i za svaki dodatak, smije li uopće letjeti. Vidi [Upravljanje agentom](https://docs.uavmatrix.com/hr/mavcraft/plugins/agent-control/).

## Ažuriranja

- **Provjeri ažuriranja** traži novu verziju kad se aplikacija pokrene i svakih nekoliko sati. Ništa se ne preuzima niti instalira dok sami ne odaberete.
- **Kanal:** **Stabilno** je za sve. **Beta** dobiva nove značajke ranije.
- **Provjeri sada** traži odmah.

Ažuriranje se nikad ne instalira dok je neko vozilo armirano.

## Otvaranje datoteka

MavCraft otvara telemetrijske zapise (`.tlog`), zapise letova (`.bin`, `.ulg`) i misije (`.plan`, `.waypoints`) kad ih dvaput kliknete. Da postane zadana aplikacija:

**Windows**

Desnom tipkom miša kliknite zapis i odaberite **Otvori pomoću** › **Odaberi drugu aplikaciju**. Odaberite MavCraft GCS i označite **Uvijek**.

**macOS**

Odaberite zapis u Finderu i pritisnite **⌘I**. Pod **Otvori pomoću** odaberite MavCraft GCS, zatim kliknite **Promijeni sve**.

**Linux**

Desnom tipkom miša kliknite zapis i odaberite **Otvori pomoću**. Odaberite MavCraft GCS i postavite ga kao zadanu aplikaciju. Za ovo je potreban paket `.deb` ili `.rpm`.

## Zapisi

Bočna ploča **Zapisi** bilježi svaki let i može ga reproducirati.

### Snimanje

![Odjeljak Snimanje: telemetrijski zapis Uvijek, mapa, spremanje zapisa nakon svakog leta uključeno, brisanje starih zapisa Nikad i spremanje CSV zapisa isključeno](https://docs.uavmatrix.com/hr/img/mavcraft/settings/logs-recording.webp)

- **Telemetrijski zapis:** **Uvijek** bilježi sve od trenutka kad se spojite. **Samo kad je armirano** čuva samo sesije u kojima je vozilo bilo armirano.
- **Mapa:** mjesto gdje se zapisi spremaju. Ikona mape otvara je.
- **Spremi zapis nakon svakog leta:** stvara jednu datoteku po letu.
- **Briši stare zapise:** uklanja telemetrijske zapise starije od ovoga. Zapisi preuzeti s vozila se čuvaju.
- **Spremi CSV zapis:** također piše datoteku koju možete otvoriti u tablici.
- **Dodaj oznaku:** označava ovaj trenutak u zapisu. U letu pritisnite **B**.

### Dnevnik operatera

![Odjeljak Dnevnik operatera, još prazan: naredbe, promjene načina, upisi parametara i oznake prikazuju se ovdje](https://docs.uavmatrix.com/hr/img/mavcraft/settings/logs-operator.webp)

Popis onoga što ste radili: naredbe, promjene načina, promijenjeni parametri i oznake, s vremenom i odgovorom vozila.

### Datoteke zapisa

![Odjeljak Zapisi s gumbom Otvori zapis za reprodukciju](https://docs.uavmatrix.com/hr/img/mavcraft/settings/logs-files.webp)

Vaši zapisi, najnoviji prvi. **Reprodukcija** ponovno pušta let na karti i HUD-u. **Izvoz** ga sprema kao CSV, KML za Google Earth ili GPX.

## Pomoć

Bočna ploča **Pomoć** sadrži broj verzije, poveznice i tipkovničke prečace te pomaže kad nešto nije u redu.

### Dijagnostika

![Odjeljak Dijagnostika: Preuzmi dijagnostiku, Kopiraj dijagnostiku, Otvori stranicu s problemima, detaljno bilježenje isključeno i zapis aplikacije s gumbom Prikaži](https://docs.uavmatrix.com/hr/img/mavcraft/settings/help-diagnostics.webp)

Ako nešto ne radi:

1. Uključite **Detaljno bilježenje**.
2. Ponovno izazovite problem.
3. Kliknite **Preuzmi dijagnostiku** i pošaljite datoteku podršci ili je priložite problemu na GitHubu.

Ključevi, tokeni i lozinke uklanjaju se iz datoteke. Ništa se ne šalje samo od sebe. Označite **Uključi najnoviji zapis leta** samo ako želite podijeliti gdje ste letjeli.

Source: https://docs.uavmatrix.com/hr/mavcraft/settings/app/
