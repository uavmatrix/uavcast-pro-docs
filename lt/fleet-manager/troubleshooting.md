# Fleet Manager trikčių šalinimas

> Kaip ištaisyti dažniausias Fleet Manager problemas: susiejimo klaidas, dronus, įstrigusius būsenoje SUSIEJAMA ar neprisijungusius, pakartotinio susiejimo reikalavimą, trūkstamus srautus ir nepavykusias komandas.

Pradėkite nuo to, ką matote. Kiekviena eilutė veda į sprendimą: arba žemiau, arba bendruose [trikčių šalinimo](https://docs.uavmatrix.com/lt/troubleshooting/) puslapiuose.

| Ką matote | Tikėtina priežastis | Eikite į |
| --- | --- | --- |
| **Netinkamas susiejimo kodas**, **Šio susiejimo kodo galiojimas baigėsi**, **Šis susiejimo kodas jau panaudotas** | Klaida įvedant, kodas senesnis nei 5 minutės arba jau panaudotas | [Susiejimo kodas netinkamas arba nebegalioja](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/) |
| **Licencija nepriklauso nė vienam šios organizacijos nariui** | Licencija nupirkta su el. paštu, kuris nėra narys | [Licencijos, įsigytos su kitu el. paštu](https://docs.uavmatrix.com/lt/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Šis dronas jau susietas su organizacija** | Dronas vis dar priklauso kitai organizacijai | [Pašalinkite arba perkelkite droną](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro rodo **Nerasta galiojanti licencija** arba **Netinkama arba neaktyvi licencija** | Licencija neaktyvinta drone, pasibaigusi arba grąžinta | [Licencija neaktyvinama](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/) |
| Nėra mygtuko **Susieti įrenginį** | Esate stebėtojas | [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/) |
| Dronas įstrigo būsenoje **SUSIEJAMA** | Dronas dar neprisijungė prie brokerio | [Įstrigo būsenoje SUSIEJAMA](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Dronas **NEPRISIJUNGĘS** | Nėra interneto, 8883 prievadas užblokuotas arba UAVcast-Pro neveikia | [Dronas neprisijungęs prie Fleet Manager](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/) |
| **Reikia susieti iš naujo** | Senas ryšio sertifikatas | [Susiekite droną iš naujo](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **NĖRA MAVLINK** žemėlapyje | UAVcast-Pro negauna duomenų iš skrydžio valdiklio | [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/) |
| Antžeminėje stotyje nėra telemetrijos ar vaizdo | Ugniasienė, neteisingas prievadas arba srautas išjungtas | [Nėra srauto antžeminėje stotyje](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Antžeminė stotis VPN tinkle nepasiekia drono | Dronas nėra VPN tinkle, neteisingas adresas arba UDP blokuojamas | [VPN prisijungęs, bet dronas nepasiekiamas](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/) |
| Komandos neveikia, rodoma **Reikia atnaujinti UAVcast** | Dronas neprisijungęs, stebėtojo vaidmuo arba sena UAVcast-Pro | [Komandos nepavyksta](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/#commands-fail) |
| **Baigėsi užklausos laikas. UAVcast gali būti nepasiekiama.** atidarant UAVcast-Pro nuotoliniu būdu | Lėtas ryšys per tarpinį serverį | [Tarpinis serveris lėtas arba neužbaigtas](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Kvietimo el. laiškas neatėjo | Šlamšto aplankas arba neteisingas adresas | [Kvietimas neatėjo](https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/#invitation-not-received) |

## Įstrigo būsenoje SUSIEJAMA

**SUSIEJAMA** reiškia, kad Fleet Manager priėmė kodą ir laukia pirmojo drono heartbeat signalo per MQTT.

1. Pažiūrėkite UAVcast-Pro puslapį **Parko valdymas**. Jei ten dar rodoma **Laukiama, kol Manager patvirtins susiejimą...**, dronas dar nepaėmė savo sertifikato. Patikrinkite, ar jis turi interneto ryšį.

2. Patikrinkite išeinantį TCP 8883 ryšį iš drono:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Jei įvedėte **senesnį** kodą iš to paties drono (pavyzdžiui, pasirinkę **Prisijungti prie Fleet Manager** du kartus), UAVcast-Pro jo nebelaukia. Jei rodomas, pasirinkite **Atjungti nuo parko**, gaukite naują kodą ir susiekite dar kartą su ta pačia organizacija. Dronas išlaiko savo įrašą.

Dronas turi 15 minučių po kodo galiojimo pabaigos, kad gautų savo sertifikatą. Po to susiekite iš naujo.

## Nėra srauto antžeminėje stotyje

1. UAVcast-Pro programoje drone atidarykite **Ground Control Stations** ir patikrinkite, ar antžeminės stoties paskirties vietoje įjungti **Vaizdas** ir **Telemetrija**, ir užsirašykite jos prievadus.
2. Patikrinkite, ar antžeminės stoties programa klauso tiksliai tų prievadų. Numatytieji prievadai yra 5600 vaizdui ir 14550 telemetrijai; antras dronas tame pačiame nešiojamajame kompiuteryje turi savo prievadus.
3. Leiskite įeinantį UDP tiems prievadams nešiojamojo kompiuterio ugniasienėje. Windows sistemoje leiskite QGroundControl ar Mission Planner tinkluose **Private** ir **Public**.
4. Jei jungiatės per savo VPN, nešiojamajame kompiuteryje paleiskite `tailscale status` (arba patikrinkite ZeroTier) ir įsitikinkite, kad dronas įtrauktas į sąrašą.

Daugiau informacijos: [Nėra telemetrijos antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/) ir [Nėra vaizdo antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/).

## Komandos nepavyksta

- Dronas turi būti **PRISIJUNGĘS**.
- Komandas gali siųsti tik savininkai ir administratoriai. Stebėtojai nemato komandų mygtukų, o serveris atmeta jų komandas.
- Armavimui, disarmavimui ir prieškrydinei kalibracijai reikia UAVcast-Pro 6.3.0_rc13 ar naujesnės versijos. [Atnaujinkite UAVcast-Pro](https://docs.uavmatrix.com/lt/get-started/updating/).
- Skrydžio valdiklis gali atmesti komandą, pavyzdžiui, armuoti su nepraėjusiais prieš armavimo patikrinimais. Perskaitykite jo pranešimą žemėlapio iššokančiame langelyje arba skirtuke **Žurnalai**.

## Tarpinis serveris lėtas arba neužbaigtas

**Open via Proxy** perduoda kiekvieną puslapio užklausą per drono ryšį, su 30 sekundžių laiko riba kiekvienai užklausai, ir neperduoda tiesioginių (WebSocket) funkcijų. Silpname mobiliajame ryšyje palaukite, kol puslapis visiškai užsikraus. Žr. [Atidarykite UAVcast-Pro nuotoliniu būdu](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-uavcast/).

## Kvietimas neatėjo

Paprašykite asmens patikrinti šlamšto aplanką. Skirtuke **Komanda** patikrinkite el. laišką skiltyje **Laukiantys kvietimai**. Jei adresas neteisingas, pasirinkite **Atšaukti** ir pakvieskite iš naujo. Kvietimai galioja 7 dienas.

## Vis dar nepavyksta

Atidarykite užklausą palaikymo mygtuku su ekrano nuotrauka arba rašykite [support@uavmatrix.com](mailto:support@uavmatrix.com). Nurodykite drono pavadinimą ir įrenginio ID (jo drono puslapyje). UAVcast-Pro žurnalų paketą (ZIP) el. paštu išsiųskite [support@uavmatrix.com](mailto:support@uavmatrix.com) su užklausos numeriu, nes užklausoms priimami tik paveikslėliai. Žr. [Palaikymas ir FleetBot](https://docs.uavmatrix.com/lt/fleet-manager/support/) ir [Surinkite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/troubleshooting/
