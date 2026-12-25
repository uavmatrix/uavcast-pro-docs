# Greitasis startas

> Prijunkite MAVLink skrydžio valdiklį prie UAVcast-Pro ir gaukite telemetriją bei tiesioginį vaizdą programoje Mission Planner ar QGroundControl – pirmiausia vietiniame tinkle, paskui per 4G/LTE.

Šiame vadove dronas su įdiegtu UAVcast-Pro bus paruoštas tiesioginei telemetrijai ir vaizdui programoje Mission Planner ar QGroundControl. Pirmiausia dirbsite vietiniame tinkle, kur gali nutikti mažiau problemų, o tada persijungsite į 4G/LTE. Vietinė dalis trunka apie 10 minučių.

## Prieš pradedant

- UAVcast-Pro įdiegta ir įrenginys paleistas iš naujo. Žr. [Diegimas](https://docs.uavmatrix.com/lt/get-started/installation/).
- Jūsų licencijos raktas. Žr. [Licencijavimas ir aktyvinimas](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- Skrydžio valdiklis prijungtas prie borto kompiuterio per USB arba TELEM prievadą ir maitinamas.
- Prijungta kamera (neprivaloma).
- Nešiojamasis kompiuteris su Mission Planner arba QGroundControl **tame pačiame tinkle** kaip ir dronas. Užsirašykite nešiojamojo kompiuterio IP adresą (`ipconfig` Windows, `ip a` Linux, **Sistemos nustatymai → Tinklas** macOS).

## 1. Licencijos aktyvinimas

> Dronui aktyvinti reikia UAVcast-Pro licencijos. Įsigykite ją UAVmatrix parduotuvėje.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

1. Naršyklėje atidarykite `http://<drone-ip>`. Atsidarys puslapis **Programa**.
2. Įklijuokite raktą į **Įveskite licencijos raktą** ir pasirinkite **Patikrinti**.

Šoninė juosta atsirakins. Dabar eikite į **Naudotojai**, pasirinkite **Pridėti naudotoją** ir sukurkite administratoriaus paskyrą, kad žiniatinklio sąsaja nebūtų atvira kiekvienam tinkle.

## 2. Skrydžio valdiklio prijungimas

1. Eikite į **Skrydžio valdiklis → Ryšys**.
2. Skiltyje **Ryšio tipas** pasirinkite **USB** arba **UART / Serial**, priklausomai nuo laidų.
3. Laukuose **Prievadas** ir **Perdavimo sparta** palikite **Automatinis**.
4. Jei būsenos skydelyje rodoma **Ryšys sustabdytas**, pasirinkite **Prisijungti**.
5. Palaukite, kol būsena pasikeis į **Prisijungta**. **MAVLink informacija** užsipildys aparato tipu, skrydžio režimu, GPS ir baterija, o viršutinėje juostoje pasirodys **FC prijungtas**.

![Skrydžio valdiklio ryšio puslapis, rodantis prisijungimą per USB, ryšio patikrinimą su keturiais sėkmingais žingsniais ir MAVLink inspektorių](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Skrydžio valdiklis → Ryšys su veikiančiu USB ryšiu.*

Įstrigo ties **Laukiama įrenginio**, **Nustatomas perdavimo greitis** ar **Nėra gyvybės signalo**? Pasirinkite **Automatinis aptikimas** ir perskaitykite skydelį **Ryšio patikrinimas**: jame nurodoma pirmoji klaida. Daugiau – [Skrydžio valdiklis](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/).

## 3. Telemetrijos ir vaizdo siuntimas į nešiojamąjį kompiuterį

1. Eikite į **Antžeminės stotys**. Jau yra viena tuščia kortelė.
2. Įveskite **Pavadinimas**, pavyzdžiui, `Laptop`.
3. Lauke **Paskirties IP arba serveris** įveskite nešiojamojo kompiuterio IPv4 adresą, pavyzdžiui, `192.168.1.20`, ir paspauskite Enter. Žalias pažymėjimas reiškia, kad įrašyta.
4. Palikite **Telemetrijos prievadas** ties `14550`, o **Vaizdo prievadas** – ties `5600`.
5. Įjunkite **Įjungti telemetriją**.
6. Jei turite kamerą, įjunkite **Įjungti vaizdą**.

Laukai įrašomi, kai iš jų išeinate. Įrašymo mygtuko nėra.

## 4. Kameros paleidimas

Jei kameros neturite, šį skyrių praleiskite.

1. Eikite į **Kamera → Kameros nustatymai**.
2. Nustatykite **Įjungti kamerą?** į **Taip**.
3. Spustelėkite lizdą **KAM 1** ir pasirinkite savo kamerą, pavyzdžiui, *Raspberry Pi Camera - imx708 (CSI)* arba savo USB internetinę kamerą.
4. Skiltyje **Kameros nustatymai** pasirinkite **Skiriamoji geba**. Pradėkite nuo `1280x720` arba artimiausio jūsų kameros dydžio.
5. Palikite **Pasirinkite kadrų dažnį** ties **Auto** ir **Bitų srautas** ties `0` (auto).
6. Skiltyje **Srauto nustatymai** pažymėkite **Įjungti tiesioginę peržiūrą?** ir pasirinkite **Pradėti**. **Tiesioginė peržiūra** rodo vaizdą.

## 5. Antžeminės stoties atidarymas

**QGroundControl**

QGroundControl pagal numatytuosius nustatymus klauso UDP 14550, todėl dronas pasirodo per kelias sekundes.

Vaizdui: spustelėkite **Q** piktogramą → **Application Settings** → **Video** (senesnėse versijose – skyrių **General** → **Video**). Laukelyje **Source** pasirinkite **UDP h.264 Video Stream** ir palikite numatytąjį UDP prievadą `5600`. Vaizdas rodomas skrydžio rodinyje.

**Mission Planner**

Viršutiniame dešiniajame kampe pasirinkite **UDP**, spustelėkite **Connect** ir patvirtinkite prievadą `14550`.

![Mission Planner skrydžio duomenų rodinys, prijungtas per UDP: viršutiniame dešiniajame kampe rodoma jungties dėžutė su UDP, ryšiu UDP14550-1-QUADRO ir mygtuku DISCONNECT; HUD rodo DISARMED, Unhealthy AHRS ir GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner prijungtas per UDP 14550: jungties dėžutė (viršuje dešinėje) rodo ryšį ir mygtuką DISCONNECT. Stendinis bandymas be GPS, todėl HUD rodo Unhealthy AHRS ir GPS: No Fix.*

Vaizdui: dešiniuoju pelės klavišu spustelėkite HUD → **Video** → **Set GStreamer Source** ir įklijuokite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Išsamūs vadovai su ekrano nuotraukomis ir sprendimais: [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/android/), o GStreamer – [Windows](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-linux/) ar [macOS](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/gstreamer-macos/).

> **Windows ugniasienė**
>
> Windows blokuoja įeinantį UDP srautą, nebent programa paprašė leidimo. Jei telemetrija ar vaizdas nepasiekia, leiskite Mission Planner ar QGroundControl per ugniasienę **privačiuose ir viešuose** tinkluose arba atidarykite UDP 14550 ir 5600 prievadus.

Dabar turite telemetriją ir vaizdą vietiniame tinkle. Suvestinės eilutėje **Antžeminė stotis** rodoma *Sending · … packets/s*.

## 6. Skrydis per 4G/LTE

Mobiliojo ryšio tinkle dronas neturi adreso, kurį nešiojamasis kompiuteris galėtų pasiekti, todėl abu prisijungia prie to paties VPN. Fleet Manager VPN įeina į jūsų licenciją.

1. Įjunkite modemą. Skiltyje **Modemas** nustatykite **Modemo tipas** į **HiLink** arba **Tradicinis (PPP)**. Lauką **Prieigos taško pavadinimas** palikite tuščią: UAVcast-Pro pats suranda APN. Žr. [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/).
2. Prisijunkite prie [Fleet Manager](https://fleet-manager.uavmatrix.com/), atidarykite **Tinklas** ir pasirinkite **Įjungti VPN tinklą**, jei dar neįjungta.
3. Susiekite droną: UAVcast-Pro eikite į **Valdymas → Parko valdymas → Prisijungti prie Fleet Manager**, tada Fleet Manager skiltyje **Parkas → Susieti įrenginį** įveskite susiejimo kodą. Palikite **Įjungti VPN šiam dronui** pažymėtą.
4. Prijunkite nešiojamąjį kompiuterį prie VPN: įdiekite Tailscale, paleiskite komandą iš Fleet Manager puslapio **Tinklas**, kurią rasite skiltyje **GCS prisijungimo komanda**, tada pažymėkite nešiojamąjį kompiuterį kaip **Antžeminė valdymo stotis (GCS)**.
5. Skiltyje **Tinklas → Srautų priskyrimai** pridėkite priskyrimą nuo drono iki nešiojamojo kompiuterio. Fleet Manager paskirties vietą perduoda dronui, o stulpelis **Prievadai** parodo, kuriuos prievadus klausyti.
6. Skiltyje **Tinklai** pasirinkite **Modemo prioritetas (lauko režimas)**, kad, nukritus Wi-Fi, duomenys eitų per modemą.

Išsamus vadovas: [Skrydis už vizualinio matymo ribų per 4G](https://docs.uavmatrix.com/lt/guides/bvlos-4g/). Jau turite savo Tailscale ar ZeroTier tinklą? Vietoj to prijunkite droną ir nešiojamąjį kompiuterį prie jo ir kaip paskirties vietą naudokite nešiojamojo kompiuterio VPN IP adresą. Žr. [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/).

> **Prieš skrydį per LTE nustatykite GCS failsafe**
>
> Mobiliojo ryšio ryšiai nutrūksta. Įsitikinkite, kad skrydžio valdiklyje sukonfigūruotas GCS failsafe (`FS_GCS_ENABLE` ArduPilot, `NAV_DLL_ACT` PX4). Viršutinėje juostoje rodoma **GCS failsafe įjungtas** arba **GCS failsafe išjungtas**.

## Kas toliau

- [Dvi kameros, perjungimas RC kanalu ir dvigubas srautas](https://docs.uavmatrix.com/lt/uavcast-pro/camera/multi-camera/)
- [Įrašykite kiekvieną skrydį drone](https://docs.uavmatrix.com/lt/uavcast-pro/camera/recordings/)
- [RTK pataisos per 4G su NTRIP](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/)
- [Susiekite droną su Fleet Manager](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/lt/get-started/quick-start/
