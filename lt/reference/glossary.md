# Žodynėlis

> Paprasti paaiškinimai UAVcast-Pro ir Fleet Manager dokumentacijos terminams: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Aukštis virš žemės (čia – virš pakilimo taško) ir virš vidutinio jūros lygio. UAVcast-Pro šiuos terminus naudoja nuo v6.5.0; jie pakeitė REL ir MSL.

### APN (Prieigos taško pavadinimas)

Operatoriaus šliuzo, per kurį jungiasi mobilusis modemas, pavadinimas. UAVcast-Pro jį aptinka automatiškai, kai laukas **Prieigos taško pavadinimas (neprivaloma)** tuščias.

### ArduPilot

Atvirasis autopiloto firmware multikopteriams, lėktuvams, VTOL, ropėms ir valtims. UAVcast-Pro veikia su ArduPilot ir su bet kuriuo kitu MAVLink skrydžio valdikliu, pavyzdžiui, PX4. Jo skrydžio režimų mygtukai naudoja ArduPilot režimų pavadinimus.

### Autentifikavimo raktas

Tailscale raktas, kuris prijungia įrenginį prie tailnet be naršyklės. Fleet Manager naudoja autentifikavimo raktus, kad antžeminės stotys patektų į organizacijos VPN.

### Bitų srautas

Kiek bitų per sekundę sukuria vaizdo koduotuvas. Jis turi tilpti į jūsų ryšio siuntimo pralaidumą su rezervu.

### CSI kamera

Kamera, prijungta prie Raspberry Pi juostinio kabelio jungties, pavyzdžiui, Camera Module 3.

### Paskirties vieta

UAVcast-Pro antžeminės stoties įrašas skiltyje **Antžeminės stotys**: IP adresas su telemetrijos prievadu ir vaizdo prievadu.

### Dvigubas srautas

Dviejų kamerų transliavimas antžeminei stočiai tuo pačiu metu, dviem vaizdo prievadais.

### Fleet Manager

UAVmatrix žiniatinklio suvestinė, skirta stebėti ir valdyti daug UAVcast-Pro dronų vienoje organizacijoje.

### GCS (antžeminė valdymo stotis)

Programinė įranga ir kompiuteris, kuriuo stebite ir valdote droną: QGroundControl, Mission Planner, MAVProxy.

### GCS failsafe

Skrydžio valdiklio nustatymas, dėl kurio dronas pats atlieka veiksmus (grįžta, nusileidžia, lieka vietoje), kai nustoja girdėti antžeminę stotį.

### GGA

NMEA sakinys su jūsų padėtimi. VRS ir artimiausio montavimo taško NTRIP serveriams jo reikia, kad apskaičiuotų pataisas jūsų vietai.

### H.264

Vaizdo suspaudimo formatas, kurį siunčia UAVcast-Pro. Kiekviena įprasta antžeminė stotis gali jį iškoduoti.

### Heartbeat signalas

MAVLink pranešimas, kurį skrydžio valdiklis siunčia maždaug kartą per sekundę ir tarsi praneša: „esu čia“. *Nėra gyvybės signalo* reiškia, kad ryšys neperduoda skaitomo MAVLink.

### HiLink modemas

USB modemas su įmontuotu maršrutizatoriumi. Jis prisijungia pats, o Linux sistemai atrodo kaip tinklo adapteris.

### Injektorius

UAVcast-Pro klausytojas (HTTP, UDP ar nuoseklusis), kuris jūsų jutiklių reikšmes paverčia MAVLink `NAMED_VALUE_FLOAT` pranešimais.

### Raktinis kadras

Pilnas vaizdo kadras, iš kurio dekoderis gali pradėti. Dažnesni raktiniai kadrai greičiau atsigauna po paketų praradimo. Nustatoma su **Srauto atsigavimo greitis**.

### MAVLink

Pranešimų protokolas tarp skrydžio valdiklių ir antžeminių stočių.

### Montavimo taškas

Pavadinta pataisų srovė NTRIP serveryje, paprastai susieta su viena bazine stotimi ar VRS paslauga.

### MQTT

Pranešimų protokolas, kuriuo dronai bendrauja su Fleet Manager. Šifruojamas TLS, naudojant 8883 prievadą.

### NTRIP / NTRIP serveris

Protokolas ir serveris, per kuriuos GNSS pataisos perduodamos internetu.

### Susiejimo kodas

8 skaitmenų kodas, kurį UAVcast-Pro rodo, kai prijungiate droną prie Fleet Manager. Galioja 5 minutes ir tinka vienam kartui.

### Tik skaitymui (paskirties vieta)

Antžeminės stoties paskirties vieta, kuri gauna telemetriją, bet negali nieko pakeisti orlaivyje: komandos, režimų keitimai bei parametrų ir misijų įrašymas iš jos užblokuojami. Tai taikoma nuo UAVcast-Pro 6.5.3; ankstesnėse versijose parinktis „Tik skaitymui“ neblokuoja parametrų įrašymo.

### Tik skaitymui (naudotojas)

UAVcast-Pro naudotojo vaidmuo, kuris gali peržiūrėti puslapius, bet negali keisti nustatymų ar valdyti drono.

### RTCM3

Standartinis GNSS pataisų pranešimų formatas.

### RTK, RTK Float, RTK Fixed

Realaus laiko kinematinis padėties nustatymas su pataisomis. Float – apytikslis sprendimas; Fixed – centimetrinio tikslumo sprendimas.

### RTP / UDP

Transportas, kurį UAVcast-Pro naudoja vaizdui ir telemetrijai: greitas, be pakartotinių siuntimų, todėl vėlinimas mažas.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot parametrai, nustatantys, kokiu protokolu kalba nuosekliasis prievadas (2 = MAVLink2) ir kokia sparta jis veikia.

### Srauto priskyrimas

Fleet Manager ryšys, kuris siunčia vieno drono vaizdą ir telemetriją vienai antžeminei stočiai jos pačios prievadais.

### sysid / compid

MAVLink sistemos ID (kuris aparatas) ir komponento ID (kuri jo dalis). Skrydžio valdiklis paprastai turi sysid 1 ir compid 1.

### Tailnet

Privatus Tailscale tinklas.

### Tailscale

VPN, pagrįstas WireGuard. UAVcast-Pro gali prisijungti prie jūsų tailnet arba prie Fleet Manager organizacijos tinklo.

### UAVnet

UAVmatrix talpinamas ZeroTier tinklo valdiklis adresu uavnet.uavmatrix.com. Jis atsisakomas ir keičiamas Fleet Manager VPN; esami naudotojai turėtų persikelti į Fleet Manager.

### VRS (virtuali bazinė stotis)

Pataisų paslauga, kuri apskaičiuoja pataisas jūsų padėčiai pagal bazinių stočių tinklą. Reikia, kad būtų įjungtas GGA siuntimas į viršų.

### ZeroTier

Lygiarangis (peer-to-peer) VPN. UAVcast-Pro gali prisijungti prie jūsų ZeroTier tinklo.

Source: https://docs.uavmatrix.com/lt/reference/glossary/
