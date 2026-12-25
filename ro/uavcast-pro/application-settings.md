# Setările aplicației, jurnalele și copiile de rezervă

> Schimbați portul web și limba UAVcast-Pro, descărcați jurnalele pentru suport tehnic cu modul de depanare și faceți backup, restaurați sau resetați baza de date din pagina Aplicație.

Pagina **Aplicație** conține tot ce ține de UAVcast-Pro: licența, actualizările, setările interfeței, descărcarea jurnalelor și baza de date cu setări. Este vizibilă doar administratorilor și este singura pagină care funcționează înainte ca dispozitivul să fie licențiat. Deschideți **Administrare → Aplicație**.

![Pagina Aplicație, cu Manager de licențe și Actualizează aplicația în stânga, iar cardurile Setări, Jurnalizare și Bază de date în dreapta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Administrare → Aplicație.*

| Card | Descris în |
| --- | --- |
| **Manager de licențe** | [Licențiere și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/) |
| **Actualizează aplicația** | [Actualizarea UAVcast-Pro](https://docs.uavmatrix.com/ro/get-started/updating/) |
| **Setări**, **Jurnalizare**, **Bază de date** | Această pagină |

## Setări

| Setare | Implicit | Valori | Observații |
| --- | --- | --- | --- |
| **Fă un tur** |  |  | Repornește turul ghidat al interfeței. |
| **Temă întunecată** | Pornită | Pornită, oprită | Salvată pentru fiecare browser. Și în comutatorul de temă din bara de sus. |
| **Port server** | `80` | 1–65535 | Portul interfeței web. Vezi mai jos. |
| **Limbă** | Limba browserului, altfel engleza | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Și în meniul utilizatorului din partea de jos a barei laterale. |

### Schimbarea portului interfeței web

1. Introduceți noul port în **Port server**.
2. Selectați **Trimite și repornește serverul**. O fereastră afișează **URL nou**, de exemplu `http://192.168.1.50:8080`.
3. Așteptați câteva secunde și deschideți noul URL.

Marcajele și legăturile către vechea adresă nu mai funcționează. După o schimbare, apare avertismentul *Portul serverului a fost schimbat față de portul implicit 80.* Începând cu UAVcast-Pro 6.5.3, portul se păstrează la actualizare. Versiunile anterioare îl reveneau la 80.

## Jurnalizare

UAVcast-Pro scrie un jurnal separat pentru fiecare serviciu. Descărcați-le când apare o problemă și trimiteți-le echipei de suport tehnic.

1. Activați **Modul de depanare** pentru mai multe detalii. Reproduceți problema.
2. În **Selectează jurnalele de descărcat**, lăsați **Toate jurnalele** sau alegeți un singur serviciu.
3. În **Selectează intervalul de timp**, alegeți o fereastră care acoperă problema (de la **Ultimele 10 minute** până la **Tot timpul**).
4. Selectați **Descarcă**. Primiți un fișier zip.
5. Trimiteți-l pe e-mail la [support@uavmatrix.com](mailto:support@uavmatrix.com), împreună cu o scurtă descriere a ce s-a întâmplat. Apoi dezactivați din nou **Modul de depanare**.

Descărcarea include un instantaneu `diagnostics.txt` (setări, porturi seriale, evenimente de alimentare și USB), care grăbește rezolvarea cazului.

| Jurnal | Conține |
| --- | --- |
| **Manager Mavlink**, **Publicator Mavlink** | Legătura cu controlerul de zbor, rutarea către stațiile de sol |
| **Server cameră**, **Detector cameră** | Pipeline-ul video, detectarea camerelor |
| **Manager modem**, **Detector modem** | Conexiunea modemului, încercările de APN |
| **Manager VPN** | ZeroTier și Tailscale |
| **Client NTRIP** | Corecțiile RTK |
| **Manager DNS** | Actualizările DNS dinamic |
| **Manager de licențe** | Activarea și verificarea licenței la fiecare 4 ore |
| **Actualizator aplicație**, **Program de instalare a aplicațiilor** | Actualizările și instalările |
| **Server API backend** | API-ul intern |

**Șterge toate jurnalele** șterge toate fișierele de jurnal. Acțiunea nu se poate anula, așa că faceți-o înainte să reproduceți o problemă, dacă vreți un jurnal curat. Pe dronă, jurnalele se află în `/opt/uavcast-pro/logs`.

Fiecare pagină are și o consolă **Jurnale de acțiuni**, care afișează jurnalul live al serviciului paginii respective.

## Bază de date

Toate setările (stațiile de sol, controlerul de zbor, camera, modemul, VPN-ul, NTRIP, utilizatorii, panourile, injectorii și datele licenței) se află într-o singură bază de date SQLite, `/opt/uavcast-pro/uavcast.db`.

| Acțiune | Ce face |
| --- | --- |
| **Fă backup bazei de date** | Descarcă baza de date ca `uavcast_backup.db`. |
| **Restaurează baza de date** | Încarcă o copie de rezervă `.db` și înlocuiește setările actuale, inclusiv utilizatorii. |
| **Resetează baza de date** | Readuce setările stațiilor de sol, ale controlerului de zbor, ale camerei, VPN-ului și DNS-ului dinamic la valorile implicite. Utilizatorii, licența, modemul, NTRIP, setările de înregistrare, panourile, injectorii și asocierea cu Fleet Manager se păstrează. Acțiunea nu se poate anula. |

Folosiți copiile de rezervă ca să păstrați o configurație bună înainte de modificări sau ca să configurați la fel a doua dronă. Reporniți după o restaurare, ca fiecare serviciu să pornească cu setările restaurate.

> **Restaurarea pe alt hardware**
>
> Datele licenței din baza de date sunt legate de dispozitivul de unde provin. După restaurarea unei copii de rezervă pe alt Raspberry Pi sau alt card SD, activați licența pe noul dispozitiv. Restaurarea aduce și utilizatorii și parolele din copia de rezervă.

Source: https://docs.uavmatrix.com/ro/uavcast-pro/application-settings/
