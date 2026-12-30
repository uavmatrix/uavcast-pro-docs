# Radio-välilehti

> Katso lentokontrollerin RC-kanavien PWM-arvot ja RSSI reaaliajassa UAVcast-Pro Radio-välilehdeltä, jotta voit tarkistaa lähettimen kytkimet ja RC-kameran vaihdon.

Radio-välilehti näyttää lentokontrollerin lähettimeltäsi saaman RC-syötteen: jokaisen kanavan PWM-arvon ja RSSI:n (signaalin voimakkuuden). Sen avulla tarkistat kytkinten asetukset, esimerkiksi kanavan, jolla käytät [RC-kameran vaihtoa](https://docs.uavmatrix.com/fi/uavcast-pro/camera/multi-camera/), ilman maa-asemaohjelmaa. Avaa **Lentokartta → Radio**.

![Radio-välilehti, jossa on RSSI-merkki, neljä pääkanavaa ja apukanavat, kaikki arvossa 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Lentokartta → Radio penkkiyksikössä ilman RC-vastaanotinta, joten jokainen kanava näyttää 0.*

## Mitä näet

- **RSSI**: vastaanottimen signaalin voimakkuus lentokontrollerilta, arvioituna luokkiin **Ei signaalia**, **Heikko**, **Kohtalainen**, **Hyvä** tai **Erinomainen**. Se vaatii RSSI:n määrityksen lentokontrollerissa (`RSSI_TYPE` ArduPilotilla).
- **Pääohjaimet**: **Channel 1 - Roll**, **Channel 2 - Pitch**, **Channel 3 - Throttle** ja **Channel 4 - Yaw** Mission Plannerin asettelussa.
- **Apukanavat**: loput kanavat.

PWM-arvot vaihtelevat tyypillisesti välillä 1000 (min) ja 2000 (max). Kanava, joka ei koskaan liiku, tarkoittaa, ettei sitä ole kartoitettu lähettimellä tai vastaanotin ei lähetä sitä.

Arvot tulevat lentokontrollerin `RC_CHANNELS`-viestistä, joten ne päivittyvät vain, kun lentokontrollerin yhteys on **Yhdistetty**.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/flight-map/radio/
