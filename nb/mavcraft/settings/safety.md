# Sikkerhet

> Sett hva ArduPilot- eller PX4-fartøyet ditt gjør ved lavt batteri, tapt radio eller tapt bakkestasjon, pluss returhøyde, landingsfart og geogjerde, i MavCraft GCS.

**Sikkerhet**-fanen på høyre kant setter hva fartøyet gjør av seg selv når noe går galt. Disse innstillingene er parametere på fartøyet, så de virker også når MavCraft er lukket.

En verdi sendes til fartøyet når du endrer den. Du ser bare de seksjonene og innstillingene fartøyet ditt har. Bildene her viser en ArduPilot-kopter. **Vis alle parametere** åpner hele listen i Parametere.

> **Test før du stoler på den**
>
> Etter en endring, sjekk den på bakken med propellene tatt av, eller flyg den i [simulatoren](https://docs.uavmatrix.com/nb/mavcraft/simulator/) først.

## Batteri

![Batteri-seksjonen: lav spenning 14 V med handling RTL, kritisk spenning 13,2 V med handling Land, lav kapasitet av og kapasitet 5200 mAh](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-battery.webp)

Det er to nivåer. **Lav** skal etterlate nok strøm til å fly tilbake til hjemposisjonen. **Kritisk** er siste sjanse til å lande.

- **Lav spenning** og **Lav handling:** vanligvis **RTL**.
- **Kritisk spenning** og **Kritisk handling:** vanligvis **Land**.
- **Lav kapasitet:** regnes også som lav når det er mindre igjen enn så mange mAh. 0 slår det av.
- **Kapasitet:** størrelsen på batteriet i mAh.

En vanlig start for LiPo er 3,5 V per celle for lav og 3,3 V for kritisk. For 4 celler blir det 14,0 V og 13,2 V. Sjekk databladet for batteriet ditt.

På PX4 er nivåene i prosent: **Lav**, **Kritisk** og **Nødterskel**.

## Radio

![Radio-seksjonen: Radiohandling RTL og Radio-PWM 975 µs](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-radio.webp)

Hva fartøyet gjør når signalet fra senderen mistes.

- **Radiohandling:** vanligvis **RTL**.
- **Radio-PWM:** signalet regnes som tapt når gassen er under denne verdien. Sett den minst 10 µs under den laveste gassen din, og over det mottakeren sender når den har mistet senderen.

På PX4 er **Tidsavbrudd ved radiotap** hvor lenge signalet må være borte.

## GCS-forbindelse

![GCS-forbindelse-seksjonen: GCS-handling RTL og GCS-tidsavbrudd 5 sekunder](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-gcs.webp)

Hva fartøyet gjør når det ikke lenger hører MavCraft.

- **GCS-handling:** hva det skal gjøre. Slå dette på når du flyr uten sender, for eksempel over 4G.
- **GCS-tidsavbrudd:** hvor mange sekunder det skal vente. Et mobilnett kan ha korte hull, så 5 sekunder eller mer unngår falske alarmer.

> **merknad**
>
> Med dette på utløser også det å lukke MavCraft, eller å miste forbindelsen til det, handlingen mens du flyr.

## EKF

![EKF-seksjonen: EKF-handling Land og EKF-terskel 0,8](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-ekf.webp)

EKF regner ut hvor fartøyet er. Når det ikke lenger er sikkert, for eksempel ved dårlig GPS eller en forstyrret kompass, starter denne handlingen. Behold terskelen på 0,8 med mindre du vet hvorfor du endrer den.

## Retur

![Retur-seksjonen: returhøyde 30 m, returfart 0, sveve over hjem 5 sekunder og landingsfart 0,5 m/s](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-return.webp)

- **Returhøyde:** fartøyet klatrer til denne høyden før det flyr tilbake til hjemposisjonen. Sett den høyere enn alle trær, master og bygninger rundt deg.
- **Returfart:** 0 bruker fartøyets vanlige fart.
- **Sveve over hjem:** hvor lenge det venter over hjemposisjonen før det lander.
- **Landingsfart:** farten for den siste delen av landingen.

## Geogjerde

![Geogjerde-seksjonen: Gjerde på, maks høyde 100 m, radius 300 m og gjerdehandling RTL eller Land](https://docs.uavmatrix.com/nb/img/mavcraft/settings/safety-fence.webp)

En grense fartøyet snur ved.

- **Gjerde:** på eller av.
- **Maks høyde** og **Radius:** målt fra hjemposisjonen.
- **Gjerdehandling:** hva som skjer når den når dit.

For å tegne inn- og utsoner på kartet, bruk fanen **Gjerde** i [Planlegg](https://docs.uavmatrix.com/nb/mavcraft/plan/).

## Offboard (PX4)

![Offboard-seksjonen på et PX4-fartøy: Offboard-tapshandling Posisjonsmodus](https://docs.uavmatrix.com/nb/img/mavcraft/settings/px4-offboard.webp)

Hva et PX4-fartøy gjør når en følgedatamaskin som flyr det i Offboard-modus blir stille.

## Andre autopiloter

Noen flykontrollere oppgir seg selv som ArduPilot eller PX4, men bruker egne parameternavn. MavCraft lister da parameterne som ser ut til å gjelde sikkerhet. Les håndboken til flykontrolleren før du endrer dem.

Source: https://docs.uavmatrix.com/nb/mavcraft/settings/safety/
