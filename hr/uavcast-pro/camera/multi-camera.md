# Dvije kamere: RC prebacivanje i dvostruki tok

> Spojite dvije kamere na UAVcast-Pro i prebacujte se između njih s RC predajnika ili šaljite obje istovremeno na QGroundControl ili Mission Planner na zasebnim UDP portovima.

UAVcast-Pro radi s dvije kamere, na primjer s prednjom FPV kamerom i kamerom okrenutom prema dolje ili gimbal kamerom. Mogu se koristiti na dva načina:

- **Prebacivanje**: jedan tok, a vi birate koja kamera ga napaja, u web sučelju ili pomoću RC kanala na predajniku. Troši propusnost i procesor jednog toka.
- **Dvostruki tok**: obje kamere šalju istovremeno, svaka na svoj UDP port, sa svojom razlučivošću, FPS-om i bitnim protokom. Troši dvostruko više propusnosti i procesora.

Podržane kombinacije: CSI + USB, dvije USB kamere ili dvije CSI kamere na pločama s dva priključka za kameru (Raspberry Pi 5, nosive ploče za Compute Module).

## Dodavanje druge kamere

1. Idite na **Kamera → Postavke kamere**. Provjerite da **CAM 1** ima kameru.
2. Odaberite **Dodaj kameru** pored CAM 1 i odaberite drugu kameru. Pojavljuje se u utoru **CAM 2**.
3. Kliknite utor da tu kameru postavite kao aktivnu (*Kliknite za prebacivanje na kameru 2*).

U načinu prebacivanja obje kamere dijele razlučivost i FPS kamere 1 (*Koristit će se razlučivost i FPS kamere 1*). Ako kamera 2 ne podržava tu veličinu, koristi svoju izvornu razlučivost i skalira se, osim ako uključite **Prilagodi razlučivosti kamere 1** za kameru koja to podržava.

## Prebacivanje kamera s RC predajnika

**Prebacivanje kamera RC kanalom** pojavljuje se kad su postavljene dvije kamere i kad je dvostruki tok isključen.

1. Na predajniku dodijelite dvopoložajni prekidač slobodnom kanalu, na primjer kanalu 7. U Mission Planneru ili na **Karta leta → Radio** provjerite da se kanal mijenja između otprilike 1000 i 2000 µs.
2. U odjeljku **Prebacivanje kamera RC kanalom** uključite **Omogući prebacivanje kamera RC kanalom**.
3. Odaberite **RC kanal**.
4. Prebacite prekidač i pratite **Trenutni PWM**. Ispod 1500 bira kameru 1, iznad 1500 kameru 2.

![Upravljačka ploča kamere s popunjenim CAM 1 i praznim utorom Dodaj kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Utori za kamere: CAM 1 je u uporabi, a Dodaj kameru služi za drugu kameru. Prebacivanje kamera RC kanalom pojavljuje se kad su oba utora popunjena i dvostruki tok isključen.*

Dok je prebacivanje RC-om uključeno, klik na utor kamere ne radi ništa jer predajnik ima kontrolu. Isključite prebacivanje RC-om da kameru birate ručno.

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući prebacivanje kamera RC kanalom** | Isključeno | Uključeno, isključeno |  |
| **RC kanal** | Kanal 7 | Kanal 1–18 | Čita se s RC ulaza kontrolera leta. |
| Prag prebacivanja | 1500 µs | fiksno | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Istovremeni prijenos obje kamere (dvostruki tok)

1. Kad su postavljene dvije kamere, na stranici Kamera uključite **Dvostruki tok**. Značka prikazuje **Oba uživo**.
2. U odjeljku **Postavke po kameri** postavite razlučivost, FPS i bitni protok za svaku kameru.
3. Na [Zemaljskim stanicama](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) svako odredište sada ima **Video port (kamera 2)**. Ostavite prazno da se koristi **Video port** + 1 (`5601`) ili upišite drugi port. Ako je više odredišta na istom računalu, razmaknite im video portove za 3 (`5600`, `5603` …) da kamera 2 i zvuk ne upadnu na port nekog drugog odredišta.
4. Na zemaljskoj stanici postavite drugi prijemnik videa za taj port.

Kamera 1 ide na **Video port** svake zemaljske stanice (zadano `5600`), a kamera 2 na **Video port (kamera 2)** (zadano `5601`).

QGroundControl prikazuje jedan video tok u isto vrijeme. Da gledate kameru 2, pokrenite drugi prijemnik, na primjer drugu instancu QGroundControla na portu 5601, Mission Planner s GStreamer izvorom na 5601 ili izravno GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Pazite na procesor i vezu**
>
> Dva toka udvostručuju opterećenje kodiranja i propusnost. Pratite **Opterećenje sustava** (*CPU je blizu granice. Smanjite razlučivost/bitni protok jednog toka ili isključite drugi tok.*) i zbroj bitnih protoka držite daleko unutar kapaciteta vašeg mobilnog uplinka. Čest raspored je 1280x720 s 1500 kbps za glavnu kameru i 854x480 sa 600 kbps za drugu.

Karta leta prikazuje jedan prozor videa po aktivnom toku. Snimke mogu sadržavati obje kamere: pogledajte **Snimaj kameru 2** u [Snimkama](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/).

## Rješavanje problema

- **Druga kamera nedostaje na popisu**: dvije CSI kamere trebaju ploču s dva priključka za kamere. Na Raspberry Pi ponovno pokrenite uređaj nakon instalacije UAVcast-Pro: instalacijski program povećava memorijski bazen za kamere (CMA) kako bi dvije kamere mogle raditi zajedno.
- **Slika kamere 2 je rastegnuta**: u načinu prebacivanja kamera 2 skalira se na razlučivost kamere 1. Koristite kamere istog omjera stranica ili uključite **Prilagodi razlučivosti kamere 1**.
- **Prebacivanje ne radi**: provjerite **Trenutni PWM**. *Nema signala* znači da kontroler leta ne prijavljuje RC ulaz na tom kanalu.

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/
