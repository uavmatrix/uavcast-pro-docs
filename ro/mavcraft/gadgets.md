# Gadgeturi

> Adăugați gadgeturi în vizualizarea Zbor a MavCraft GCS, folosiți Valori rapide, schimbați aspectul unui gadget și construiți un panou de control cu propriile butoane de acțiune.

Gadgeturile sunt instrumente pe care le plasați în vizualizarea Zbor: un cadran, un număr, o bară, un grafic, un set de Valori rapide sau un panou de control cu propriile butoane. Puteți muta, redimensiona, bloca și scoate în fereastră orice gadget.

## Adăugarea unui gadget

![Meniul Gadget: panouri gata făcute, precum Panou de control și Baterie, Panouri salvate și Cockpituri, o listă Sugerate de valori cu tipurile lor, și formularul Personalizat cu tipurile Cadran, Număr, Bară și Grafic](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Faceți clic pe **Gadget**, în dreapta sus a vizualizării Zbor.

2. Alegeți din meniu:

   - **Panou de control**, **Comenzi de zbor**, **Control sarcină utilă**, **Proximitate** și **Baterie** sunt panouri gata făcute.
   - **Panouri salvate** și **Cockpituri** conțin panourile și plăcile pe care le-ați salvat deja.
   - **Sugerate** listează valori frecvente, precum Viteza aerului, Viteza față de sol, Altitudinea, Viteza de urcare și Tensiunea bateriei. Alegeți una ca s-o adăugați.
   - **Personalizat** adaugă orice valoare. Căutați-o, de exemplu `servo3` sau `ekf vel`, apoi alegeți tipul: **Cadran**, **Număr**, **Bară** sau **Grafic**, și apăsați **Adaugă gadget**.

Faceți clic dreapta pe un gadget ca să deschideți meniul lui:

- **Editează…** schimbă ce arată, intervalul lui și nivelurile de avertizare.
- **Stil** și **Aspect…** schimbă cum arată (vezi mai jos).
- **Duplică**, **Blochează poziția**, **Deschide în propria fereastră** și **Elimină**.

Trageți un gadget ca să-l mutați. Un gadget blocat nu poate fi mutat până nu-l deblocați.

## Valori rapide

**Valori rapide** este o listă mică de valori, câte una pe rând, pe care le alegeți singur. Folosiți-o ca să urmăriți cele câteva numere care vă interesează cel mai mult.

- Adăugați o valoare cu **Adaugă valoare…** sau marcați una în panoul **Stare**. Valoarea marcată în Stare apare aici.
- Eliminați o valoare cu **Șterge valoarea**, iar întregul gadget cu **Elimină gadgetul**.
- Un gadget gol spune *Adăugați o valoare sau marcați una în sertarul Stare*.

## Aspect

Faceți clic dreapta pe un gadget și alegeți **Aspect…** ca să schimbați cum arată. Panoul are aceste setări:

![Panoul Aspect pentru un gadget cadran, cu setările Fundal, Text, Culoare și Scară, și butoanele Resetează și Aplică la toate gadgeturile jos](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Fundal:** opacitate, estompare, contur și umbră.
- **Text:** arată numele, conturul textului, luminozitatea numelui, luminozitatea valorii și dimensiunea valorii.
- **Culoare:** culoarea de accent, din cele zece culori de pe panou (portocaliu este culoarea temei).
- **Scară:** scalează numerele, luminozitatea și dimensiunea textului axei și pista.

Apăsați **Resetează** ca să reveniți la aspectul standard. Apăsați **Aplică la toate gadgeturile** ca să dați acest aspect fiecăruia dintre ele, și celor noi.

## Panoul de control

![Gadgetul panou de control cu butoanele implicite: Revenire, Aterizare, Menținere, Pornește misiunea, Armează și Dezarmează](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Un panou de control este un grup de butoane care trimit comenzi vehiculului. Folosiți-l pentru acțiunile pe care le repetați: revenire, aterizare, menținere, pornirea unei misiuni, armare, schimbarea modului sau setarea unei ieșiri.

### Adăugarea și editarea butoanelor

Faceți clic dreapta pe panou și alegeți **Adaugă buton**. Faceți clic dreapta pe un buton ca să-l editați, să-l duplicați, să-l mutați sau să-l eliminați. Fiecare buton are:

- **Acțiune:** revenire, aterizare, menținere, pornirea misiunii, decolare, armare, dezarmare, mod de zbor, setarea unui servo, releu, funcție auxiliară, fotografiere sau schimbarea vitezei.
- **Etichetă, pictogramă și culoare**, precum și un titlu pentru panou.
- **Confirmare:** cum cere butonul o confirmare înainte să trimită. Alegeți **Instant**, **2 clicuri** (un clic, apoi încă unul în decurs de 3 secunde), **Menținere** (țineți apăsat până se umple butonul) sau **Glisare** (glisați ca să trimiteți).

Unele acțiuni cer mereu o confirmare. Cât timp vehiculul este armat, un buton poate cere și mai mult.

Fiecare buton arată de ce este dezactivat când nu poate fi folosit, de exemplu *Niciun vehicul conectat*, *Vehiculul nu este armat* sau *Acest vehicul nu are o astfel de comandă*.

### Butoanele și schimbările de vehicul

Un buton este configurat pentru vehiculul pentru care a fost făcut. Dacă alegeți alt tip de vehicul, butonul arată **Configurat pentru ..., nu pentru ...** și așteaptă. Faceți clic pe el ca să-i realocați comanda, verificați setările și apăsați **Gata** ca să-l folosiți pe acest vehicul.

Panourile pe care le faceți sunt păstrate la **Panouri salvate**, ca să le puteți adăuga din nou după ce le închideți.

## Comenzi de zbor

**Comenzi de zbor** este un panou gata făcut, cu butoanele obișnuite de zbor: Pauză, Altitudine, Viteză și propriile dumneavoastră butoane. Este un bun punct de plecare înainte să construiți propriul panou de control.

Source: https://docs.uavmatrix.com/ro/mavcraft/gadgets/
