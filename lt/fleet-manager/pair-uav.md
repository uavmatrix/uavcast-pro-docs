# Pridėkite pirmąjį droną

> Susiekite UAVcast-Pro droną su Fleet Manager organizacija 8 skaitmenų susiejimo kodu, pasirinkite VPN prieigą ir pamatykite droną gyvame parko žemėlapyje.

Susiejimas prijungia vieną UAVcast-Pro veikiantį droną prie jūsų organizacijos. Po susiejimo dronas išlaiko sertifikatu apsaugotą ryšį su Fleet Manager ir po perkrovimo ar tinklo pakeitimo prisijungia pats. Kiekvieną droną susiejate vieną kartą, tai užtrunka apie dvi minutes.

Dirbsite su dviem naršyklės kortelėmis: drono UAVcast-Pro žiniatinklio sąsaja ir Fleet Manager. Abi laikykite atidarytas.

## Prieš pradedant

- **UAVcast-Pro įdiegta su aktyvinta licencija.** UAVcast-Pro nepradeda susiejimo be licencijos ir rodo **Nerasta galiojanti licencija. Pirmiausia aktyvinkite licenciją.** Žr. [Aktyvinkite licenciją](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- **Licencija priklauso organizacijos nariui.** Fleet Manager palygina licencijos savininko el. paštą su jūsų narių el. paštais. Žr. [Licencijos ir vietos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/).
- **Savininko arba administratoriaus vaidmuo** organizacijoje. Stebėtojai nemato mygtuko **Susieti įrenginį**. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/).
- **Internetas drone** per Ethernet, Wi-Fi ar mobilųjį modemą, su išeinančiu HTTPS (TCP 443) ir atidarytu TCP **8883**. 8883 prievadas neša šifruotą MQTT ryšį su Fleet Manager.
- **Dabartinė UAVcast-Pro 6 laida.** Susiejimas prasideda nuo **Valdymas → Parko valdymas** UAVcast-Pro. Armavimas, disarmavimas ir prieškrydinė kalibracija iš Fleet Manager reikalauja UAVcast-Pro 6.3.0_rc13 ar naujesnės versijos. Fleet Manager senesnius dronus pažymi versijos ženkleliu.

## Susiekite droną

1. **Gaukite susiejimo kodą UAVcast-Pro.** Atidarykite drono žiniatinklio sąsaja. Šoninėje juostoje skiltyje **Valdymas** pasirinkite **Parko valdymas**, tada **Prisijungti prie Fleet Manager**. UAVcast-Pro rodo 8 skaitmenų **Susiejimo kodas**, laikmatį **Baigiasi po** ir **Laukiama, kol Manager patvirtins susiejimą...**

   ![UAVcast-Pro kortelė Prisijungti prie Fleet Manager su mygtuku Prisijungti prie Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Parko valdymas prieš susiejimą. Pasirinkus Prisijungti prie Fleet Manager, rodomas 8 skaitmenų kodas, laikmatis Baigiasi po ir Laukiama, kol Manager patvirtins susiejimą...*

   > **Kodas galioja 5 minutes**
   >
   > Jei laikmatis baigiasi prieš jį įvedant, pasirinkite **Prisijungti prie Fleet Manager** dar kartą. Visada įveskite kodą, kuris rodomas dabar: UAVcast-Pro laukia tik naujausio kodo.

2. **Atidarykite Susieti įrenginį Fleet Manager.** Eikite į **Parkas** ir pasirinkite **Susieti įrenginį**. Atsidaro vedlys **Susieti droną**.

3. **Pasirinkite organizaciją.** Žingsnyje **Organizacija** pasirinkite organizaciją, į kurią turi priklausyti šis dronas, ir pasirinkite **Tęsti**. Sąraše rodomos tik organizacijos, kuriose esate savininkas ar administratorius. Jei turite tik vieną, Fleet Manager ją pasirenka ir šį žingsnį praleidžia.

4. **Įveskite kodą.** Žingsnyje **Susiejimo kodas** įveskite 8 skaitmenis ir pasirinkite **Tęsti**. Fleet Manager patikrina kodą ir pereina prie **Patvirtinkite įrenginį**.

   ![Susieti droną vedlio žingsnis Susiejimo kodas su įvestu 8 skaitmenų kodu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Parkas → Susieti įrenginį, žingsnis Susiejimo kodas. Progreso juostoje rodoma, kad Organizacija atlikta.*

5. **Patvirtinkite įrenginį.** Patikrinkite UAVcast-Pro atsiųstus duomenis: **Pavadinimas**, **Kompiuterio vardas**, **OS**, **Architektūra** ir **UAVcast versija**. Įsitikinkite, kad jie sutampa su jūsų priešais esančiu dronu, tada pasirinkite **Baigti susiejimą**. Jei organizacijai įjungtas VPN, mygtukas rodo **Tęsti**, o kitas žingsnis yra VPN.

   ![Patvirtinkite įrenginį žingsnis su pavadinimu, kompiuterio vardu, OS, architektūra ir UAVcast versija](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Patvirtinkite įrenginį žingsnis: patikrinkite, ar pavadinimas, kompiuterio vardas, OS, architektūra ir UAVcast versija sutampa su droną priešais jus.*

6. **Pasirinkite VPN prieigą (tik jei VPN įjungtas).** Žingsnis **VPN ryšys** rodomas, kai organizacijai [įjungtas VPN](https://docs.uavmatrix.com/lt/fleet-manager/network/). Kai VPN įjungtas, antžeminės stotys jūsų organizacijos tinkle gauna šio drono vaizdą ir telemetriją tiesiogiai, per 4G, Wi-Fi ar palydovą, be prievadų peradresavimo.

   - Langelis **Įjungti VPN šiam dronui** pagal numatytuosius nustatymus pažymėtas. UAVcast-Pro prisijungia prie jūsų organizacijos VPN iškart po susiejimo.
   - Jei dronas jau yra Tailscale tinkle, Fleet Manager rodo **Aptiktas esamas VPN ryšys** su to tinklo serveriu ir IP adresu. Langelis pakeičiamas į **Pakeisti esamą VPN į Fleet Manager tinklą** ir lieka nepažymėtas. Pažymėkite jį tik tuo atveju, jei norite, kad dronas paliktų dabartinį tinklą.

   Pasirinkite **Baigti susiejimą**.

   ![VPN ryšio žingsnis su pažymėtu langeliu Įjungti VPN šiam dronui](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *VPN ryšio žingsnis su trimis privalumais ir pažymėtu langeliu Įjungti VPN šiam dronui.*

   > **Keičiant VPN gali nutrūkti SSH sesija**
   >
   > Jei keičiate esamą Tailscale ryšį, o jūsų dabartinė SSH ar naršyklės sesija su dronu eina per jį, ši sesija nutrūks. Prieš tęsdami prisijunkite prie drono vietiniu tinklu arba vėliau naudokite naują jo VPN adresą.

7. **Pavadinkite droną.** Rodomas **Susiejimas baigtas!** su lauku **Drono pavadinimas**. Įveskite pavadinimą, kurį jūsų komanda atpažins žemėlapyje, pavyzdžiui, orlaivio numerį arba „Survey-14“, ir pasirinkite **Įrašyti**. Pavadinimas sinchronizuojamas su UAVcast-Pro, kai dronas prisijungęs. Pasirinkite **Peržiūrėti droną**, kad atidarytumėte jo puslapį.

   ![Susiejimas baigtas ekranas su lauku Drono pavadinimas ir mygtuku Peržiūrėti droną](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Susiejimas baigtas! su lauku Drono pavadinimas, pakeistu į orlaivio numerį.*

Tuo metu UAVcast-Pro, kuris kas 5 sekundes tikrina, ar nėra naujienų, gauna drono sertifikatą ir ryšio nustatymus (ir VPN raktą, jei pasirinkote VPN). Jo puslapyje Parko valdymas rodoma **Prisijungta**.

## Patikrinkite ryšį

Dronas per kelias sekundes pasirodo skiltyse **Parkas** ir **Parko žemėlapis**. Jo ženklelis rodo:

| Ženklelis | Ką reiškia |
| --- | --- |
| **SUSIEJAMA** | Fleet Manager išdavė sertifikatą ir laukia pirmojo drono heartbeat signalo. |
| **PRISIJUNGĘS** | Dronas prisijungęs. UAVcast-Pro siunčia heartbeat signalą kas 5 sekundes. |
| **NEPRISIJUNGĘS** | Per 20 sekundžių nieko negauta. Kortelėje rodoma, kada dronas paskutinį kartą atsiliepė. |

Jei ženklelis lieka **SUSIEJAMA** arba tampa **NEPRISIJUNGĘS**, patikrinkite iš drono, ar jis gali pasiekti Fleet Manager 8883 prievadu:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Eilutė, baigianti `succeeded!`, reiškia, kad prievadas atviras. Visa kita rodo ugniasienę ar operatorių, kuris blokuoja prievadą. Žr. [Dronas neprisijungęs prie Fleet Manager](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/).

## Siųskite vaizdą ir telemetriją į antžeminę stotį

Susiejimas nepradeda jokių srautų. Norėdami skristi iš QGroundControl ar Mission Planner, [prijunkite antžeminę stotį](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/) prie VPN ir pridėkite [srautų priskyrimą](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/). Fleet Manager kiekvienam priskyrimui skiria savo prievadų bloką (vaizdui, vietai antrai kamerai, garsui ir telemetrijai), todėl viena antžeminė stotis gali priimti kelis dronus vienu metu. Pirmas dronas naudoja numatytuosius prievadus 5600 ir 14550. Kitų prievadus perskaitykite iš priskyrimo stulpelio **Prievadai**.

## Jei susiejimas nepavyksta

| Pranešimas | Priežastis ir sprendimas |
| --- | --- |
| **Netinkamas susiejimo kodas** | Tokio kodo nėra. Patikrinkite skaitmenis arba gaukite naują kodą UAVcast-Pro. |
| **Šio susiejimo kodo galiojimas baigėsi** | Praėjo daugiau nei 5 minutės. UAVcast-Pro pasirinkite **Prisijungti prie Fleet Manager** dar kartą. |
| **Šis susiejimo kodas jau panaudotas** | Kodą jau panaudojote jūs arba kolega. Prieš susiedami dar kartą, patikrinkite droną skiltyje **Parkas**. |
| **Licencija nepriklauso nė vienam šios organizacijos nariui** | Drone esanti licencija priklauso el. paštui, kuris nėra narys. Pakvieskite tą asmenį arba paprašykite palaikymo tarnybos pridėti el. paštą prie jūsų paskyros. Žr. [Licencijos ir vietos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licencijos galiojimas baigėsi** / **Už licenciją grąžinti pinigai** | Drone esanti licencija nebegalioja. Atnaujinkite ją arba aktyvinkite kitą licenciją UAVcast-Pro. |
| **Šis dronas jau susietas su organizacija** | Dronas priklauso kitai organizacijai. Pirmiausia jį reikia pašalinti ten. Žr. [Pašalinkite arba perkelkite droną](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/). |
| **Per daug bandymų. Palaukite minutę ir bandykite dar kartą.** | Daugiau nei 10 kodo patikrinimų arba 5 susiejimo bandymai per minutę. Palaukite minutę. |

Daugiau priežasčių ir patikrinimų: [Susiejimo kodas netinkamas arba nebegalioja](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/).

## Susiekite tą patį droną iš naujo

Susiejus droną iš naujo į **tą pačią** organizaciją, išlieka jo pavadinimas, telemetrijos istorija ir srautų priskyrimai, atnaujinamas tik jo sertifikatas. Tai reikia atlikti, kai UAVcast-Pro pasirenkate **Atjungti nuo parko** arba kai Fleet Manager rodo **Reikia susieti iš naujo**. Žr. [Susiekite droną iš naujo](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/
