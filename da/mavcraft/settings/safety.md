# Sikkerhed

> Sæt hvad dit ArduPilot- eller PX4-køretøj gør ved lavt batteri, tabt radio eller tabt jordstation, samt returhøjde, landingshastighed og geofence, i MavCraft GCS.

Fanen **Sikkerhed** på højre kant bestemmer, hvad køretøjet gør af sig selv, når noget går galt. Disse indstillinger er parametre på køretøjet, så de virker, også når MavCraft er lukket.

En værdi sendes til køretøjet, når du ændrer den. Du ser kun de afsnit og indstillinger, dit køretøj har. Billederne her viser en ArduPilot-multikopter. **Vis alle parametre** åbner hele listen i Parametre.

> **Test, før du stoler på det**
>
> Efter en ændring, kontrollér den på jorden med propellerne taget af, eller flyv først i [simulatoren](https://docs.uavmatrix.com/da/mavcraft/simulator/).

## Batteri

![Afsnittet Batteri: lav spænding 14 V med handling RTL, kritisk spænding 13,2 V med handling Land, lav kapacitet fra og kapacitet 5200 mAh](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-battery.webp)

Der er to niveauer. **Lav** skal give nok strøm til at flyve hjem. **Kritisk** er den sidste chance for at lande.

- **Lav spænding** og **Lav handling:** normalt **RTL**.
- **Kritisk spænding** og **Kritisk handling:** normalt **Land**.
- **Lav kapacitet:** tæller også som lav, når der er færre end dette antal mAh tilbage. 0 slår det fra.
- **Kapacitet:** batteriets størrelse i mAh.

En almindelig start for LiPo er 3,5 V pr. celle for lav og 3,3 V for kritisk. For 4 celler er det 14,0 V og 13,2 V. Tjek dit batteris datablad.

På PX4 er niveauerne i procent: **Lav**, **Kritisk** og **Nødgrænse**.

## Radio

![Afsnittet Radio: Radiohandling RTL og Radio-PWM 975 µs](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-radio.webp)

Hvad køretøjet gør, når senderens signal tabes.

- **Radiohandling:** normalt **RTL**.
- **Radio-PWM:** signalet tæller som tabt, når gassen er under denne værdi. Sæt den mindst 10 µs under din laveste gas, og over det, modtageren sender, når den har mistet senderen.

På PX4 er **Timeout ved radiotab** hvor længe signalet skal være væk.

## GCS-forbindelse

![Afsnittet GCS-forbindelse: GCS-handling RTL og GCS-timeout 5 sekunder](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-gcs.webp)

Hvad køretøjet gør, når det ikke længere hører MavCraft.

- **GCS-handling:** hvad der skal ske. Slå den til, når du flyver uden sender, fx over 4G.
- **GCS-timeout:** hvor mange sekunder der skal ventes. Et mobilnetværk kan have korte huller, så 5 sekunder eller mere forhindrer falske alarmer.

> **note**
>
> Med denne slået til udløser det også handlingen, når du lukker MavCraft eller dets forbindelse under flyvning.

## EKF

![Afsnittet EKF: EKF-handling Land og EKF-grænse 0,8](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-ekf.webp)

EKF'en beregner, hvor køretøjet er. Når den ikke længere er sikker, fx ved dårligt GPS-signal eller et forstyret kompas, starter denne handling. Hold grænsen på 0,8, medmindre du ved, hvorfor du ændrer den.

## Retur

![Afsnittet Retur: returhøjde 30 m, returhastighed 0, hold position ved hjemmepunktet i 5 sekunder og landingshastighed 0,5 m/s](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-return.webp)

- **Returhøjde:** køretøjet stiger til denne højde, før det flyver hjem. Sæt den højere end alle træer, master og bygninger omkring dig.
- **Returhastighed:** 0 bruger køretøjets normale hastighed.
- **Hold position ved hjemmepunktet:** hvor længe det venter over hjemmepunktet, før det lander.
- **Landingshastighed:** hastigheden for den sidste del af landingen.

## Geofence

![Afsnittet Geofence: Hegn til, maks. højde 100 m, radius 300 m og hegnshandling RTL eller Land](https://docs.uavmatrix.com/da/img/mavcraft/settings/safety-fence.webp)

En grænse, køretøjet vender om ved.

- **Hegn:** til eller fra.
- **Maks. højde** og **Radius:** målt fra hjemmepunktet.
- **Hegnshandling:** hvad der sker, når det når dertil.

Til at tegne områder på kortet, som køretøjet skal blive i, eller holde sig ude af, bruger du fanen **Hegn** i [Plan](https://docs.uavmatrix.com/da/mavcraft/plan/).

## Offboard (PX4)

![Afsnittet Offboard på et PX4-køretøj: Offboard-tabshandling Positionstilstand](https://docs.uavmatrix.com/da/img/mavcraft/settings/px4-offboard.webp)

Hvad et PX4-køretøj gør, når en medfølgende computer, der flyver det i Offboard-tilstand, bliver tavs.

## Andre autopiloter

Nogle flycontrollere melder sig selv som ArduPilot eller PX4, men bruger deres egne parameternavne. MavCraft lister så de parametre, der ligner sikkerhedsparametre. Læs flycontrollerens manual, før du ændrer dem.

Source: https://docs.uavmatrix.com/da/mavcraft/settings/safety/
