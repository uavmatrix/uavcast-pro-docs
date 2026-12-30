# Mesaje și alerte

> Alegeți ce mesaje apar în MavCraft GCS, cât timp rămân și ce se rostește. Setați niveluri de avertizare pentru baterie și legătură și creați propriile reguli de avertizare.

Fila **Mesaje și alerte** din marginea din dreapta stabilește cum aflați despre probleme. Aceste setări țin de acest calculator. Ele nu schimbă ce face vehiculul. Pentru asta, vezi [Siguranță](https://docs.uavmatrix.com/ro/mavcraft/settings/safety/).

## Mesaje pop-up

![Secțiunea Mesaje pop-up: un selector de poziție, dimensiunea textului, cel mai mic nivel care apare pop-up pentru mesajele aplicației și pentru textele pilotului automat, cât timp rămâne fiecare nivel și un buton Arată un mesaj de test](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-popups.webp)

- **Poziție** și **Dimensiunea textului:** unde apar mesajele pop-up și cât de mari sunt.
- **Mesajele aplicației apar de la:** cel mai mic nivel care apare pop-up pentru mesajele proprii ale MavCraft.
- **Textele pilotului automat apar de la:** la fel, pentru textele trimise de vehicul.
- **Rămâne timp de:** cât timp rămâne pe ecran fiecare nivel. **Până la închidere** îl ține acolo.
- **Arată un mesaj de test** vă arată rezultatul.

Totul apare mereu în panoul Mesaje, chiar și când nu apare pop-up. Alarmele de siguranță de la un vehicul armat apar mereu pop-up.

## Panoul Mesaje

![Secțiunea Panoul Mesaje: Grupează repetările pornit, unește o repetare care vine în 2 minute și coloana Activ acum pornită](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-panel.webp)

- **Grupează repetările:** același text din nou adaugă la un contor, în loc de un rând nou.
- **Grupează o repetare care vine în:** cât timp să se aștepte înainte ca o repetare să primească un rând nou.
- **Coloana Activ acum:** arată avertismentele și erorile care încă există.

## Silențiate momentan

![Secțiunea Silențiate momentan cu un mesaj, GPS 1: perturbare detectată, 15 minute rămase, și un buton Reactivează](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-silenced.webp)

Faceți clic dreapta pe un mesaj pop-up sau pe un rând din Mesaje ca să-l silențiați între 1 minut și 1 oră, sau pentru **acest zbor**. Mesajul rămâne listat în Mesaje, dar nu apare pop-up și nu se rostește. Mesajele silențiate sunt listate aici, cu un buton ca să le readuceți.

Cât timp vehiculul este armat, o alarmă de siguranță poate fi silențiată cel mult 5 minute.

## Texte silențiate

![Secțiunea Texte silențiate cu un text, EKF3 IMU0 is using GPS, un buton Reactivează și Resetează setările mesajelor](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-muted.webp)

Un text silențiat rămâne liniștit până îl reactivați. Silențiați un text din rândul lui din panoul Mesaje. **Resetează setările mesajelor** readuce valorile implicite.

## Voce

![Secțiunea Voce: Anunță alertele vocal pornit, Voce Ava English, volum, viteză de vorbire, tonuri de avertizare și un buton Test](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-voice.webp)

- **Anunță alertele vocal:** pornește sau oprește vocea.
- **Voce:** **Ava** este o voce înregistrată în engleză. Vine ca plugin gratuit. **Implicit al sistemului** folosește vocea calculatorului.
- **Înregistrează nume și texte noi:** prima dată când Ava are nevoie de un nume sau un text nou, acele cuvinte sunt trimise o singură dată la UAVmatrix ca să fie înregistrate, iar înregistrarea se păstrează pe acest calculator. Textul nu se stochează. Dezactivați-l ca să nu trimiteți nimic.
- **Tonuri de avertizare:** un ton pentru un avertisment, două pentru unul critic.
- **Test** redă un exemplu.

## Anunțuri

![Secțiunea Anunțuri: un comutator pornit sau oprit pentru schimbările de mod, armare, punctele de traseu, baterie, legătură, GPS, mesajele pilotului automat și trafic, și anunțurile de altitudine](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-announce.webp)

Alegeți ce se rostește.

- **Anunță mesajele de la:** cât de serios trebuie să fie un mesaj al pilotului automat ca să fie citit cu voce tare.
- **Anunțuri de altitudine:** spune altitudinea la fiecare câțiva metri. 0 le oprește.
- **Citire de stare:** spune altitudinea, viteza și bateria la fiecare câteva secunde. 0 o oprește.

O baterie critică se anunță mereu.

## Pragurile de avertizare

![Secțiunea Pragurile de avertizare: baterie scăzută 30 %, baterie critică 15 %, tensiuni, diferența dintre celule, semnalul radio, pierderea de pachete, altitudine și distanță față de punctul de start](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-thresholds.webp)

Nivelurile la care MavCraft vă avertizează pe HUD, în bara de sus și cu voce. 0 oprește o verificare.

- Folosiți cele două niveluri de **tensiune** când procentul bateriei nu este calibrat. Ele sunt pentru tot pachetul.
- **Avertismentul de diferență între celule** are nevoie de o baterie care raportează fiecare celulă.
- **Altitudine peste punctul de start** și **Distanță față de punctul de start** doar vă avertizează. Nu opresc vehiculul. Pentru asta, folosiți [geofence-ul](https://docs.uavmatrix.com/ro/mavcraft/settings/safety/#geofence).

## Reguli de avertizare

Creați propriile avertismente pe orice valoare trimisă de vehicul.

![O regulă de avertizare deschisă: valoarea Curent, când peste 45 A, timp de cel puțin 3 s, spune Curent mare, gravitate Avertisment, apoi Rostește, ton și mesaj, pentru vehiculul activ, repetă la fiecare 30 s](https://docs.uavmatrix.com/ro/img/mavcraft/settings/alerts-rule-open.webp)

1. Faceți clic pe **Adaugă regulă**.
2. Alegeți **Valoarea**, de exemplu **Curent**.
3. La **Când**, alegeți peste sau sub și scrieți limita. **Acum** arată valoarea din acest moment.
4. **Timp de cel puțin** este cât timp trebuie să dureze. Câteva secunde evită alarmele false.
5. La **Spune**, scrieți ce vreți să auziți și să vedeți.
6. Alegeți **Gravitate** și ce trebuie să se întâmple: **Rostește**, **Ton** sau **Mesaj**.
7. Faceți clic pe **Test** ca să încercați.

Câteva reguli utile:

| Regula | Valoarea | Când | Timp de cel puțin |
| --- | --- | --- | --- |
| Curent mare | Curent | peste 45 A | 3 s |
| Aproape de limita de altitudine | Altitudine | peste 110 m | 1 s |
| Puțini sateliți | Sateliți | sub 8 | 5 s |

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/messages-and-alerts/
