# Vizualizarea Zbor

> Folosiți vizualizarea Zbor a MavCraft GCS: HUD-ul și opțiunile lui, editorul de aspect al HUD-ului, meniurile clic dreapta de pe hartă, HUD-ul și vehiculele, precum și liniile de direcție, etichetele și spațiul aerian de pe hartă.

Vizualizarea Zbor este locul unde urmăriți și controlați un vehicul. Harta umple ecranul. HUD-ul stă într-un panou în partea de sus, în stânga, iar banda de mesaje rulează de-a lungul părții de jos. Bara de sus arată numele vehiculului, firmware-ul, starea de armare, modul de zbor, starea GPS-ului, bateria și legătura.

![Vizualizarea Zbor cu un vehicul conectat: HUD în partea de sus, în stânga, harta, banda de telemetrie în partea de jos, în stânga, și filele panourilor din dreapta](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Bara din stânga:** comutați între Zbor, Plan, Setup, Parametri și Instrumente. Jurnale, Aplicație și Ajutor se află jos.
- **Bara din dreapta:** deschide panourile de setări ale vehiculului. Vezi [Panourile de setări](https://docs.uavmatrix.com/ro/mavcraft/settings/).
- **Banda de telemetrie:** altitudinea, viteza față de sol, urcarea, direcția, distanța până la punctul de start, punctul de traseu, accelerația și curentul. Dezactivați-o din **Hartă › Bandă de telemetrie** dacă vreți o hartă mai clară.
- **Comenzi de zbor** și **Gadget** (sus, în dreapta) adaugă propriile instrumente. Vezi [Gadgeturi](https://docs.uavmatrix.com/ro/mavcraft/gadgets/).
- **Harta sau video-ul în vizualizarea principală:** faceți dublu clic pe HUD sau pe panoul video ca să le schimbați cu vizualizarea principală.

## HUD

HUD-ul este afișajul din cabină: orizontul artificial, scara de tangaj, banda de direcție, benzile de viteză și altitudine și elementele de stare. Trageți-l ca să-l mutați și trageți de un colț ca să-l redimensionați. Faceți clic dreapta pe el ca să deschideți meniul lui.

Fixați HUD-ul pe un vehicul cu **Menține HUD pe acest vehicul** (din meniul clic dreapta al vehiculului), ca alegerea unui alt vehicul să nu-l mute.

### Opțiunile HUD-ului

Faceți clic dreapta pe HUD (sau pe video) ca să deschideți meniul lui:

| Opțiune | Ce face |
| --- | --- |
| **Suprapunere HUD: Complet, Minim, Oprit** | Cât din HUD este desenat peste video. |
| **Vizualizare principală: Hartă sau Video** | Ce vizualizare umple ecranul. |
| **Editează aspectul HUD…** | Mută, redimensionează, ascunde sau schimbă stilul fiecărui element. Vezi mai jos. |
| **Elemente utilizator** | Adaugă valori suplimentare de telemetrie pe HUD. |
| **Culoarea cerului și a solului** | Schimbă cele două culori ale orizontului sau le readuce la valorile implicite. |
| **Tensiunea celulelor bateriei** | Arată voltajul pe celulă: oprit, automat din tensiune sau un număr fix de celule. |
| **Vedere sintetică** | Arată terenul din spatele HUD-ului, cu harta întinsă peste el. |
| **Arată pictogramele** | Arată sau ascunde barele de legătură și marcajele punctului de start și ale punctului de traseu. |
| **Benzile de viteză și altitudine** | Viteza de la sol sau viteza aerului și altitudinea față de punctul de start sau față de nivelul mării. |
| **Elemente HUD** | Arată sau ascunde fiecare element: direcția, viteza, altitudinea, legătura, eroarea transversală, ruliul și tangajul, GPS-ul, bateria, bateria 2, EKF, vibrațiile, starea PreArm, unghiul de atac, vântul, ceasul și mesajele pilotului automat. |
| **Schimbă harta cu video-ul** | Schimbă vizualizările (apăsați **V**). |
| **Ecran complet** | Umple fereastra cu HUD-ul sau cu video-ul. |

Meniul mai are **Video** (alegeți un flux, înregistrați-l sau deschideți-l în fereastra lui), **Statistici flux** și **Atingeți ca să orientați gimbalul**. Acestea sunt descrise la fila Video din [Panourile de setări](https://docs.uavmatrix.com/ro/mavcraft/settings/#video).

### Editorul de aspect al HUD-ului

Alegeți **Editează aspectul HUD…** ca să schimbați HUD-ul. Fiecare tip de vehicul are propriul aspect: multicopter, elicopter, avion, avion VTOL, rover, barcă, submarin și altele. Prima modificare dă tipului respectiv propriul aspect. Fără un vehicul conectat, editorul arată valori de probă.

- **Mutați** un element trăgându-l. **Redimensionați-l** dintr-un colț. Țineți apăsat **Alt** ca să-l plasați fără să se lipească de grilă.
- **Ascundeți** un element cu **Del** sau cu pictograma ochi din lista **Elemente**.
- **Anulați** și **refaceți** cu **Ctrl+Z** și **Ctrl+Shift+Z**.
- Pentru fiecare element puteți seta culoarea, opacitatea, fundalul, dimensiunea, grosimea liniei, conturul și dimensiunea și grosimea textului. Scara de tangaj are setări pentru distanță, interval, arcul de ruliu și diviziuni.
- **Copiază în…** dă și altor tipuri de vehicul acest aspect. **Exportă** salvează aspectul într-un fișier, iar **Importă** încarcă unul.
- **Revine la implicit** readuce fiecare element la valorile implicite pentru tipul respectiv de vehicul.
- **Adaugă valoare** pune pe HUD orice valoare de telemetrie.

Apăsați **Gata** ca să ieșiți din editor.

![Editorul de aspect al HUD-ului pentru un multicopter, cu lista Elemente în dreapta](https://docs.uavmatrix.com/ro/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Meniul clic dreapta al HUD-ului](https://docs.uavmatrix.com/ro/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Clic dreapta pe hartă

Faceți clic dreapta oriunde pe hartă. Partea de sus a meniului arată coordonatele, altitudinea și azimutul față de vehicul. Elementele care cer un vehicul în zbor sunt inactive până când este conectat unul.

| Opțiune | Ce face |
| --- | --- |
| **Zboară aici** | Trimite vehiculul în acest punct, păstrându-și altitudinea. Previzualizare înainte. |
| **Zboară aici la altitudine…** | La fel, la o altitudine pe care o alegeți. |
| **Zboară la coordonate…** | Scrieți o poziție către care să zboare. |
| **Orbitează aici…** | Descrie un cerc în jurul acestui punct: rază, sens, viteză și altitudine. Trageți mânerul de pe hartă ca să schimbați raza. |
| **Decolează…** | Decolează și alege altitudinea. Previzualizare înainte. |
| **Îndreaptă camera aici** | Orientează vehiculul și gimbalul spre acest punct. **Îndreaptă camera spre coordonate…** face același lucru pentru o poziție scrisă. |
| **Fă o fotografie acum** și **Gimbal** | Declanșează camera sau privește drept în jos ori înainte. **Oprește orientarea** șterge ținta. |
| **Amprenta camerei** | Desenează ce vede camera, cu câte o amprentă pentru fiecare fotografie, ca să verificați suprapunerea. |
| **Setează punctul de start** | Setează punctul de start aici sau setează originea EKF pentru zbor fără GPS. |
| **Sari la elementul de misiune** | Continuă misiunea de la unul dintre elementele ei. |
| **Puncte de interes** | Adaugă un punct aici, șterge puncte sau salvează și încarcă punctele ca fișier. |
| **Măsoară distanța de aici** | Faceți clic ca să setați punctul final. Faceți clic din nou sau apăsați **Esc** ca să ștergeți. |
| **Copiază coordonatele** | Copiază poziția ca grade zecimale sau ca grade, minute și secunde. |
| **Distanța până la geofence** | Desenează un inel la raza geofence-ului în jurul punctului de start. |
| **Simulează aici** | Pornește un simulator ArduPilot cu punctul de start în acest loc. |

![Meniul clic dreapta de pe hartă, fără vehicul conectat](https://docs.uavmatrix.com/ro/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Clic dreapta pe un vehicul

Faceți clic dreapta pe un vehicul din lista flotei ca să deschideți meniul lui. Elementele lui includ **Arată pe hartă**, **Fă activ**, **Fixează HUD-ul**, **Setup**, **Parametri**, **Video**, **Nume și culoare**, stilul și dimensiunea pictogramei, **Etichete vehicul** și gruparea.

## Suprapuneri pe hartă

Fila **Hartă** de pe marginea dreaptă controlează ce se desenează pe hartă. Vezi [Panourile de setări › Hartă](https://docs.uavmatrix.com/ro/mavcraft/settings/#map) pentru lista completă. Cele mai folosite suprapuneri sunt:

- **Linii de direcție:** fiecare linie are propria culoare și apare doar când este utilă.

  - **Cap** (roșu): unde este orientat nasul.
  - **Navigație** (verde, cât timp este armat): direcția pe care o vrea pilotul automat.
  - **Punct de traseu** (portocaliu, cât timp este armat): azimutul către punctul de traseu curent.
  - **Curs** (negru, peste 1 m/s): direcția în care se mișcă de fapt vehiculul.
  - **Viraj** (turcoaz): arcul pe care zboară vehiculul, la viteza și înclinarea curente.

- **Legenda:** o mică cheie care denumește culoarea fiecărei linii. O ascundeți fără să ascundeți liniile.

- **Săgeata vântului:** direcția și viteza vântului lângă vehicul, din propria lui estimare a vântului.

- **Alte vehicule:** desenează linii și pentru celelalte vehicule din flotă: oprit, doar cel selectat sau toate.

- **Etichete vehicul:** arată o etichetă deasupra fiecărui vehicul, cu numele, modul, altitudinea, viteza, bateria sau legătura. Alegeți **Oprit**, **Flotă** sau **Mereu**.

- **Spațiu aerian și aeroporturi:** arată aeroporturile și inelele lor și verifică misiunile față de ele. Datele despre spațiul aerian au nevoie de o cheie openAIP, iar lista aeroporturilor se descarcă la prima utilizare.

- **Harta de bază:** alegeți furnizorul, tipul de hartă stradală sau prin satelit și un stil întunecat acolo unde furnizorul are unul.

> **Plăcile hărții**
>
> Harta de bază încarcă plăcile de la furnizorul ales. Dacă nu aveți conexiune la internet, descărcați o zonă offline din **Hartă › Hărți offline** înainte să plecați sau folosiți un server de plăci al dumneavoastră.

Source: https://docs.uavmatrix.com/ro/mavcraft/fly/
