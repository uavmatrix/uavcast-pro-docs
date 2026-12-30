# Dve kamere: prebacivanje preko RC kanala i dvostruki prenos

> Povežite dve kamere na UAVcast-Pro i prebacujte se između njih sa RC predajnika ili šaljite obe istovremeno ka QGroundControl ili Mission Planner na zasebnim UDP portovima.

UAVcast-Pro radi sa dve kamere, na primer prednjom FPV kamerom i kamerom okrenutom nadole ili gimbal kamerom. Mogu se koristiti na dva načina:

- **Prebacivanje**: jedan strim, a vi birate koja kamera ga hrani, iz veb-interfejsa ili sa RC kanala na predajniku. Troši propusnost i procesor jednog strima.
- **Dvostruki prenos**: obe kamere šalju istovremeno, svaka na svoj UDP port, sa sopstvenom rezolucijom, FPS-om i protokom. Troši dvostruko više propusnosti i procesora.

Podržane kombinacije: CSI + USB, dve USB kamere ili dve CSI kamere na pločama sa dva konektora za kameru (Raspberry Pi 5, nosačke ploče Compute Module).

## Dodajte drugu kameru

1. Idite na **Kamera → Podešavanja kamere**. Proverite da **CAM 1** ima kameru.
2. Izaberite **Dodaj kameru** pored CAM 1 i izaberite drugu kameru. Ona se pojavljuje u slotu **CAM 2**.
3. Kliknite slot da tu kameru postavite kao aktivnu (*Kliknite da pređete na kameru 2*).

U režimu prebacivanja obe kamere dele rezoluciju i brzinu kadrova kamere 1 (*Koristiće se rezolucija i FPS kamere 1*). Ako kamera 2 ne podržava tu veličinu, koristi svoju izvornu rezoluciju i skalira se, osim ako za kameru koja to podržava ne uključite **Usaglasi sa rezolucijom kamere 1**.

## Prebacivanje kamera sa RC predajnika

**Prebacivanje kamere preko RC kanala** se pojavljuje kad su podešene dve kamere i dvostruki prenos je isključen.

1. Na predajniku dodelite dvopoložajni prekidač slobodnom kanalu, na primer kanalu 7. U Mission Planner-u ili na **Mapa leta → Radio** proverite da se kanal kreće između otprilike 1000 i 2000 µs.
2. U delu **Prebacivanje kamere preko RC kanala** uključite **Omogući prebacivanje kamere preko RC kanala**.
3. Izaberite **RC kanal**.
4. Pomerite prekidač i pratite **Trenutni PWM**. Ispod 1500 bira kameru 1, iznad 1500 bira kameru 2.

![Panel za upravljanje kamerom sa popunjenim CAM 1 i praznim slotom Dodaj kameru](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Slotovi za kamere: CAM 1 je u upotrebi, a Dodaj kameru je za drugu kameru. Prebacivanje preko RC kanala se pojavljuje kad su oba slota popunjena i dvostruki prenos isključen.*

Dok je prebacivanje preko RC kanala uključeno, klik na slot kamere ne radi ništa: predajnik ima kontrolu. Isključite prebacivanje preko RC kanala da kameru birate ručno.

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Omogući prebacivanje kamere preko RC kanala** | Isključeno | Uključeno, isključeno |  |
| **RC kanal** | Kanal 7 | Kanal 1–18 | Čita se sa RC ulaza kontrolera leta. |
| Tačka prebacivanja | 1500 µs | fiksno | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |

## Istovremeni prenos obe kamere (dvostruki prenos)

1. Kad su podešene dve kamere, na stranici Kamera uključite **Dvostruki prenos**. Značka prikazuje **Obe uživo**.
2. U delu **Podešavanja po kameri** podesite rezoluciju, FPS i protok za svaku kameru.
3. Na [Zemaljskim stanicama](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/) svako odredište sada ima **Video port (kamera 2)**. Ostavite ga prazno da se koristi **Video port** + 1 (`5601`) ili unesite drugi port. Ako je više odredišta na istom računaru, razmaknite njihove video portove za 3 (`5600`, `5603` …) da kamera 2 i zvuk ne upadnu na port drugog odredišta.
4. Na zemaljskoj stanici podesite drugi prijemnik videa za taj port.

Kamera 1 ide na **Video port** svake zemaljske stanice (podrazumevano `5600`), a kamera 2 na **Video port (kamera 2)** (podrazumevano `5601`).

QGroundControl prikazuje jedan video strim u jednom trenutku. Da gledate kameru 2, pokrenite drugi prijemnik, na primer drugu instancu programa QGroundControl na portu 5601, Mission Planner sa GStreamer izvorom na 5601 ili direktno GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Pazite na procesor i vezu**
>
> Dva strima dvostruko povećavaju opterećenje enkodiranja i propusnost. Pratite **Opterećenje sistema** (*CPU je blizu granice. Smanjite rezoluciju ili protok jednog prenosa, ili isključite drugi prenos.*) i držite zajednički protok daleko unutar mobilnog uplinka. Uobičajena podela je 1280x720 na 1500 kbps za glavnu kameru i 854x480 na 600 kbps za drugu.

Prikaz na mapi leta ima jedan prozor za video po aktivnom strimu. Snimci mogu da sadrže obe kamere: pogledajte **Snimaj kameru 2** u [Snimcima](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/).

## Rešavanje problema

- **Druga kamera nije na listi**: dve CSI kamere traže ploču sa dva porta za kameru. Na Raspberry Pi-ju ponovo pokrenite uređaj posle instalacije programa UAVcast-Pro: instalater povećava memorijski bazen kamere (CMA) da bi dve kamere mogle da rade zajedno.
- **Slika kamere 2 je razvučena**: kamera 2 se u režimu prebacivanja skalira na rezoluciju kamere 1. Koristite kamere sa istim odnosom stranica ili uključite **Usaglasi sa rezolucijom kamere 1**.
- **Prebacivanje ne radi**: proverite **Trenutni PWM**. *Nema signala* znači da kontroler leta ne javlja RC ulaz na tom kanalu.

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/
