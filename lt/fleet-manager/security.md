# Saugumas ir privatumas

> Kaip Fleet Manager apsaugo dronus kiekvieno drono TLS sertifikatais, taiko vaidmenis kiekvienai organizacijai ir saugo duomenis.

Šis puslapis skirtas žmonėms, kurie turi patvirtinti Fleet Manager naudojimą: saugumo pareigūnams, IT ir operacijų vadovams.

## Ryšys su dronu

- **Kiekvieno drono kliento sertifikatai.** Susiejant Fleet Manager išduoda kiekvienam droniui jo paties TLS kliento sertifikatą. Dronas juo jungiasi prie Fleet Manager MQTT brokerio 8883 prievadu, vienintelio viešo brokerio prievado. Bendro slaptažodžio nėra.
- **Kiekvienas dronas gali naudoti tik savo temas.** Sertifikato tapatybė yra drono ID, o brokeris leidžia dronui skelbti ir prenumeruoti tik savo temose. Vienas pažeistas dronas negali skaityti ar valdyti kito.
- **Tik išeinantis ryšys.** Dronai jungiasi prie Fleet Manager išeinančiai. Drono ar jo tinklo įeinančių prievadų atidaryti nereikia.
- **Trumpas susiejimo langas.** Susiejimo kodai yra 8 atsitiktiniai skaitmenys, galioja 5 minutes ir naudojami tik vieną kartą. Kodų patikrinimai ribojami (10 patikrinimų ir 5 susiejimo bandymai vienam naudotojui per minutę). Drono sertifikatas išduodamas tik tol, kol dronas pirmą kartą prisijungia, ir ne vėliau kaip 15 minučių po kodo galiojimo pabaigos.
- **Sertifikatų atnaujinimai.** Kai Fleet Manager sugriežtina sertifikatų schemą, senesni dronai pažymimi **Reikia susieti iš naujo**, o ne tyliai patikimi.

## Pasiekimas iš antžeminės stoties

- Fleet Manager nebeturi savo VPN. Antžeminė stotis pasiekia droną per tiesioginį drono ryšį arba paties drono VPN. Žr. [Prijunkite antžeminę stotį](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).
- Tiesioginis ryšys patvirtinamas kiekvienam droniui atskirai, UAVcast-Pro programoje pačiame drone, todėl vienos organizacijos antžeminė stotis niekada nepasiekia kitos organizacijos drono.

## Prieigos kontrolė

- Prisijungiama per UAVmatrix paskyrą. Fleet Manager slaptažodžių nesaugo.
- Kiekvienoje organizacijoje yra trys vaidmenys (savininkas, administratorius, stebėtojas), serveris taiko juos kiekvienam veiksmui. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/).
- Prie SSH terminalo ir nuotolinės prieigos prie UAVcast-Pro turi teisę tik savininkai ir administratoriai.
- Kvietimų nuorodos šifruojamos, gali būti panaudotos vieną kartą ir galioja 7 dienas.
- UAVmatrix gali sustabdyti paskyras ar organizacijas, pažeidžiančias taisykles. Sustabdyti naudotojai mato **Paskyra sustabdyta** arba **Organizacija sustabdyta** su priežastimi ir palaikymo kontaktu.

## Duomenys, kuriuos saugo Fleet Manager

| Duomenys | Saugoma |
| --- | --- |
| Telemetrija (padėtis, aukštis, greitis, kursas, baterija, režimas, armavimo būsena, GPS, paslaugų būsena), kas sekundę | Pagal organizacijos saugojimo nustatymą: nuo 7 dienų iki 1 metų (numatytasis – 1 metai). Po 7 dienų suspaudžiama. Ištrinama pašalinus droną. |
| Išsaugoti skrydžių pavadinimai ir laiko intervalai | Kol ištrinsite arba bus pašalintas dronas |
| Dronams siųstos komandos ir kas jas siuntė | Kol dronas bus pašalintas |
| Veiklos žurnalas (kas susiejo, pašalino, pakvietė, keitė vaidmenis) | Išsaugomas pašalinus dronus ar narius |
| Misijos | Kol ištrinsite arba bus ištrinta organizacija |
| Palaikymo užklausos ir jų ekrano nuotraukos | Saugoma palaikymui |

Fleet Manager vaizdo neįrašo. Vaizdas ir MAVLink į antžemines stotis keliauja tiesiogiai tarp jūsų įrenginių, per drono tiesioginį ryšį arba jūsų VPN, o Fleet Manager jų neįrašo.

Terminalas ir nuotolinis UAVcast-Pro tarpinis serveris eina per šifruotą Fleet Manager ryšį su dronu. Jų turinys nesaugomas.

## Trečiosios šalys

- **Žemėlapiai:** žemėlapio plytelės ateina iš Esri, oro erdvės sluoksnis – iš OpenAIP per Fleet Manager.
- **FleetBot:** pokalbių žinutės siunčiamos Anthropic, kad būtų sugeneruoti atsakymai. Nieko daugiau iš jūsų organizacijos nesiunčiama. Žr. [Palaikymas ir FleetBot](https://docs.uavmatrix.com/lt/fleet-manager/support/#ask-fleetbot).
- **Produkto analitika ir klaidų ataskaitos:** Fleet Manager naudoja PostHog naudojimo analitikai, pavyzdžiui, kurie puslapiai atidaromi ir kurie mygtukai naudojami, bei programos klaidoms pranešti.

Source: https://docs.uavmatrix.com/lt/fleet-manager/security/
