# Aplicație, jurnale și ajutor

> Schimbați tema, limba și unitățile în MavCraft GCS, controlați pluginurile și actualizările, găsiți și redați jurnalele de zbor și trimiteți diagnosticul către asistență.

Aceste panouri sunt în **bara din stânga**. Ele țin de MavCraft în sine, nu de un anumit vehicul.

## Aspect

![Secțiunea Aspect: tema întunecată sau luminoasă, dimensiunea interfeței de la 80 la 150, limba și Ecranul de pornire activat](https://docs.uavmatrix.com/ro/img/mavcraft/settings/app-appearance.webp)

- **Tema:** întunecată, sau luminoasă pentru lumina puternică a zilei.
- **Dimensiunea interfeței:** face totul mai mare sau mai mic. **Ctrl +**, **Ctrl −** și **Ctrl 0** fac același lucru.
- **Limba:** MavCraft vorbește 36 de limbi. Schimbarea se face imediat.
- **Ecranul de pornire:** apare în vederea Zbor cât timp nu este conectată nicio dronă, cu dronele dumneavoastră și cu ce ați lucrat ultima dată.

## Unități

![Secțiunea Unități: sistemele Metric, Imperial și Aviație și o alegere pentru distanță, altitudine, viteză, viteza de urcare și temperatură](https://docs.uavmatrix.com/ro/img/mavcraft/settings/app-units.webp)

Alegeți un **Sistem** sau setați fiecare unitate în parte. **Aviație** folosește picioare pentru altitudine, noduri și picioare pe minut, iar metri pentru distanță.

Unitățile schimbă doar ce vedeți. Parametrii de pe vehicul își păstrează propriile unități.

## Pluginuri

![Secțiunea Pluginuri: Toate pluginurile oprite, setat la Oprit, și un buton Deschide Pluginurile](https://docs.uavmatrix.com/ro/img/mavcraft/settings/app-plugins.webp)

**Toate pluginurile oprite** oprește toate pluginurile dintr-o dată. Folosiți-l ca să aflați dacă un plugin cauzează o problemă. **Deschide Pluginurile** arată lista pluginurilor pe care le puteți instala. Vezi [Pluginuri](https://docs.uavmatrix.com/ro/mavcraft/plugins/).

### Limite pentru pluginurile care zboară

![Secțiunea Limite pentru pluginurile care zboară: altitudinea cea mai mare 120 m, distanța cea mai mare față de punctul de start 500 m, viteza cea mai mare 15 m/s, bateria cea mai scăzută 25 %, înclinarea cea mai mare 60° și sarcina cea mai lungă 30 de minute](https://docs.uavmatrix.com/ro/img/mavcraft/settings/app-limits.webp)

Niciun plugin care zboară o dronă nu poate ieși din aceste limite, inclusiv agenții AI. Mai alegeți, pentru fiecare dronă și pentru fiecare plugin, dacă poate zbura deloc. Vezi [Controlul agentului](https://docs.uavmatrix.com/ro/mavcraft/plugins/agent-control/).

## Actualizări

- **Verifică actualizări** caută o versiune nouă la pornirea aplicației și la fiecare câteva ore. Nimic nu se descarcă sau nu se instalează până nu alegeți dumneavoastră.
- **Canal:** **Stabil** este pentru toată lumea. **Beta** primește funcțiile noi mai devreme.
- **Verifică acum** caută imediat.

O actualizare nu se instalează niciodată cât timp un vehicul este armat.

## Deschiderea fișierelor

MavCraft deschide jurnalele de telemetrie (`.tlog`), jurnalele de zbor (`.bin`, `.ulg`) și misiunile (`.plan`, `.waypoints`) când le faceți dublu clic. Ca să-l setați ca aplicație implicită:

**Windows**

Faceți clic dreapta pe un jurnal și alegeți **Deschide cu › Alege altă aplicație**. Alegeți MavCraft GCS și bifați **Mereu**.

**macOS**

Selectați un jurnal în Finder și apăsați **⌘I**. La **Deschide cu**, alegeți MavCraft GCS, apoi faceți clic pe **Schimbă toate**.

**Linux**

Faceți clic dreapta pe un jurnal și alegeți **Deschide cu**. Alegeți MavCraft GCS și setați-l ca implicit. Pentru asta este nevoie de pachetul `.deb` sau `.rpm`.

## Jurnale

Panoul **Jurnale** înregistrează fiecare zbor și îl redă.

### Înregistrare

![Secțiunea Înregistrare: jurnal de telemetrie Mereu, dosarul, salvează jurnalul după fiecare zbor activat, șterge jurnalele vechi Niciodată și salvează jurnalul CSV dezactivat](https://docs.uavmatrix.com/ro/img/mavcraft/settings/logs-recording.webp)

- **Jurnal de telemetrie:** **Mereu** înregistrează tot din momentul conectării. **Doar când e armat** păstrează doar sesiunile în care vehiculul era armat.
- **Dosar:** unde se salvează jurnalele. Pictograma cu dosar îl deschide.
- **Salvează jurnalul după fiecare zbor:** creează un fișier pentru fiecare zbor.
- **Șterge jurnalele vechi:** șterge jurnalele de telemetrie mai vechi decât această valoare. Jurnalele descărcate de pe vehicul se păstrează.
- **Salvează jurnalul CSV:** scrie și un fișier pe care îl puteți deschide într-o foaie de calcul.
- **Adaugă marcaj:** marchează acest moment în jurnal. Apăsați **B** în timpul zborului.

### Jurnalul operatorului

![Secțiunea Jurnalul operatorului, încă goală: comenzile, schimbările de mod, scrierile de parametri și marcajele apar aici](https://docs.uavmatrix.com/ro/img/mavcraft/settings/logs-operator.webp)

O listă a ceea ce ați făcut: comenzi, schimbări de mod, parametri modificați și marcaje, cu ora și răspunsul vehiculului.

### Fișiere jurnal

![Secțiunea Jurnale cu butonul Deschide un jurnal pentru redare](https://docs.uavmatrix.com/ro/img/mavcraft/settings/logs-files.webp)

Jurnalele dumneavoastră, cel mai nou primul. **Redare** reface zborul pe hartă și pe HUD. **Exportă** îl salvează ca CSV, KML pentru Google Earth sau GPX.

## Ajutor

Panoul **Ajutor** are numărul versiunii, linkuri și scurtături de la tastatură și vă ajută când ceva nu merge.

### Diagnostic

![Secțiunea Diagnostic: Descarcă diagnosticul, Copiază diagnosticul, Deschide pagina de probleme, jurnalizarea detaliată oprită și jurnalul aplicației cu un buton Arată](https://docs.uavmatrix.com/ro/img/mavcraft/settings/help-diagnostics.webp)

Dacă ceva nu funcționează:

1. Activați **Jurnalizare detaliată**.
2. Refaceți problema.
3. Faceți clic pe **Descarcă diagnosticul** și trimiteți fișierul la asistență, sau atașați-l unei probleme pe GitHub.

Cheile, tokenurile și parolele sunt eliminate din fișier. Nimic nu se trimite de la sine. Bifați **Include cel mai nou jurnal de zbor** doar dacă vreți să împărtășiți unde ați zburat.

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/app/
