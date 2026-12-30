# MAVLink-tarkastelija

> Käytä UAVcast-Pro MAVLink-tarkastelijaa nähdäksesi jokaisen lentokontrollerin viestin nopeuksineen sekä järjestelmä- ja komponentti-ID:ineen, ja vianjäljitä telemetriaa ja injektoreita.

Tarkastelija listaa jokaisen MAVLink-viestin, jonka UAVcast-Pro vastaanottaa. Viestit ryhmitellään ilma-aluksen mukaan, ja mukana ovat nopeus sekä viimeisimmät kenttäarvot. Sitä käytetään siihen, että lentokontrolleri lähettää sen, mitä odotat, siihen, että löydät viestin tarkat kenttänimet, tai siihen, että [injektori](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/injectors/) tuottaa `NAMED_VALUE_FLOAT`-viestejä. Avaa **Lentokartta → Tarkastelija**.

![MAVLink-tarkastelija, jossa yhteyden tila ja viestilista järjestelmälle 1, näkyvät viestien nimet, nopeudet Hz-yksikössä ja lukumäärät](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--inspector.webp)

*Lentokartta → Tarkastelija, jossa näkyvät lentokontrollerin viestit (järjestelmä 1) ja ATTITUDE auki.*

## Mitä näet

**MAVLink-yhteyden tila** ylhäällä: **Yhteys**, **Ilma-alus**, **GPS-satelliitit**, **Viestejä yhteensä** ja **SYSTEMID**.

**Viestitarkastelija** alla: yksi ryhmä per ilma-alus (*Ilma-alus (SYSTEMID: 1)*), ja siinä yksi rivi per viesti, jolla on:

- viestin nimi,
- **COMP**: komponentti-ID, joka lähetti sen (1 = autopilotti, 194 = injektorien oletus),
- nopeus **Hz**:nä ja vastaanotettujen viestien määrä.

Avaa viesti nähdäksesi sen kentät ja nykyiset arvot.

## Tyypillisiä tarkistuksia

| Kysymys | Katso |
| --- | --- |
| Lähettääkö GPS dataa? | `GPS_RAW_INT` 2–10 Hz:n nopeudella ja `GPS_RTK`, jos käytät [RTK:ta](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/ntrip-rtk/). |
| Miksi telemetria on hidas maa-asemalla? | Alhaiset nopeudet arvoilla `ATTITUDE`, `VFR_HUD` tai `GLOBAL_POSITION_INT`. Nosta `SRx_`-virtojen nopeuksia lentokontrollerin MAVLink-portilla. |
| Toimiiko injektorini? | `NAMED_VALUE_FLOAT` komponentilla COMP 194 (tai asettamallasi compid:llä). |

Jos listassa lukee *Odotetaan viestejä...*, lentokontrollerin yhteys ei ole muodostettu. Katso [Lentokontrolleri](https://docs.uavmatrix.com/fi/uavcast-pro/flight-controller/).

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/inspector/
