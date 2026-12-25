# Dronų parko įtraukimas naudojant Fleet Manager

> Suplanuokite licencijas, tada pavadinkite, susiekite ir prijunkite 20+ UAVcast-Pro dronų prie UAVmatrix Fleet Manager: komandos vaidmenys, organizacijos VPN ir srautų priskyrimai.

Šis vadovas padės vienu metu įtraukti, pavyzdžiui, 20 dronų parką į [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/): licencijas, pavadinimus, susiejimą, organizacijos VPN ir antžeminių stočių susiejimą su dronais. Laikoma, kad kiekvienas dronas jau veikia su UAVcast-Pro, prijungtu skrydžio valdikliu ir turi interneto ryšį.

## 1. Licencijų planavimas

Du taisyklės lemia, ar dronas gali būti susietas:

- Kiekvienam dronui įrenginyje reikia **aktyvios UAVcast-Pro licencijos**. Viena licencija gali apimti kelis dronus: jos skaičius **Leidžiami įrenginiai** nurodo vietų skaičių. Dvidešimčiai dronų iš viso reikia 20 vietų, paskirstytų per vieną ar daugiau licencijų.
- **Licencija turi priklausyti organizacijos nariui**, į kurią susiejate. Fleet Manager palygina parduotuvės paskyros, kuria nusipirkta licencija, el. pašto adresą su narių el. pašto adresais. Jei licencijos nupirktos kita paskyra, pakvieskite tą paskyrą į organizaciją arba paprašykite palaikymo pridėti pirkimo el. paštą prie jūsų naudotojo.

Patikrinkite tai prieš susiejimo dieną: dronas, kurio licencija priklauso pašaliniam asmeniui, bus atmestas su pranešimu **Licencija nepriklauso nė vienam šios organizacijos nariui**.

## 2. Organizacijos ir komandos sąranka

1. Prisijunkite prie [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) naudodami savo uavmatrix.com paskyrą ir sukurkite organizaciją. Žr. [Organizacijos sąranka](https://docs.uavmatrix.com/lt/fleet-manager/set-up-organization/).
2. Skiltyje **Komanda** pakvieskite savo žmones. Savininkai ir administratoriai gali susieti, valdyti ir šalinti dronus; stebėtojai gali tik stebėti. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/).
3. Jei dronų daug, susiejimo darbą paskirstykite tarp dviejų ar trijų administratorių. Kiekvienas naudotojas gali atlikti 5 susiejimus per minutę; ši riba apsaugo nuo kodo spėliojimo, bet taip pat sulėtina vieną žmogų, kuris iš eilės susieja 20 dronų.

## 3. Pavadinkite dronus prieš susiejimą

Dronas, kuris UAVcast-Pro turi pavadinimą, programoje Fleet Manager tampa tuo pačiu pavadinimu. Sutarkite vieną schemą, pavyzdžiui, `SURVEY-01` … `SURVEY-20`, ir atitinkamai pažymėkite rėmus.

Ant kiekvieno drono atidarykite UAVcast-Pro → **Parko valdymas** ir užpildykite lauką **Įrenginio pavadinimas**. Be pavadinimo dronas rodomas su savo pagrindinio kompiuterio vardu. Vėliau galite jį pervadinti programoje Fleet Manager.

## 4. Kiekvieno drono susiejimas

Kartokite kiekvienam dronui. Su dviem naršyklės langais greta (drono UAVcast-Pro ir Fleet Manager) kiekvienas susiejimas trunka apie minutę.

1. Programoje UAVcast-Pro atidarykite **Parko valdymas** ir spauskite **Prisijungti prie Fleet Manager**. Pasirodys 8 skaitmenų **Susiejimo kodas**. Jo galiojimas baigiasi po 5 minučių.
2. Programoje Fleet Manager eikite į **Parkas → Susieti įrenginį**.
3. Žingsnyje **Pasirinkite organizaciją** pasirinkite organizaciją, tada žingsnyje **Įveskite susiejimo kodą** įveskite kodą.
4. **Patvirtinkite įrenginį**: patikrinkite pavadinimą, pagrindinio kompiuterio vardą, architektūrą ir UAVcast versiją, kad susietumėte tą droną, kurį manote susiejantys.
5. **VPN ryšys**: pažymėkite **Įjungti VPN šiam dronui**, jei antžeminės stotys turi pasiekti droną per organizacijos VPN. Jei dronas jau naudoja Tailscale, **Pakeisti esamą VPN į Fleet Manager tinklą** perkelia jį į organizacijos tinklą.
6. **Baigti susiejimą**. UAVcast-Pro lauke **Parko ryšys** pasikeičia į **Prisijungta**.

![Fleet Manager susiejimo vedlys žingsnyje Patvirtinkite įrenginį: rodomi dronų pavadinimas, pagrindinio kompiuterio vardas, architektūra ir UAVcast versija](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Parkas → Susieti įrenginį, žingsnis Patvirtinkite įrenginį.*

Klaidos ir ką jos reiškia: [Susiejimo kodas netinkamas arba nebegalioja](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/). Visas vedlys aprašytas [Pirmojo drono susiejimas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

## 5. Parko patikra

Atidarykite **Parkas**. Visi dronai turėtų būti pažymėti kaip prisijungę. Puslapyje **Parko žemėlapis** kiekvienas dronas rodomas savo GPS padėtyje, kai jo skrydžio valdiklis nustato padėtį. Dronas, rodomas kaip **Neprisijungta**, 20 sekundžių nepranešė apie save: žr. [Dronas neprisijungęs programoje Fleet Manager](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/).

## 6. Antžeminių stočių prijungimas

1. Eikite į **Tinklas** ir spauskite **Įjungti VPN tinklą**, jei organizacijos VPN dar neįjungtas.
2. Spauskite **Prijungti įrenginį**, pasirinkite **Antžeminė valdymo stotis (GCS)** ir nukopijuokite komandą **GCS prisijungimo komanda**. Paleiskite ją terminale **ant antžeminės stoties nešiojamojo kompiuterio**, kuriame įdiegtas Tailscale. Neįklijuokite jos į UAVcast-Pro.
3. Nešiojamasis kompiuteris atsiranda skiltyje **Antžeminės stotys**, kai jis prisijungia.
4. Skiltyje **Srautų priskyrimai** spauskite **Pridėti srauto priskyrimą** ir susiekite kiekvieną droną su antžemine stotimi, kuri turi jį gauti. Dronas turi būti prisijungęs, nes Fleet Manager siunčia jam paskirties vietą.
5. Kiekvienas priskyrimas gauna savo prievadų bloką toje antžeminėje stotyje: pirmas dronas naudoja numatytuosius – 5600 (vaizdas) ir 14550 (telemetrija), o kiekvienas kitas gauna kitą laisvą bloką. Antžeminės stoties programas nustatykite su kiekviename priskyrime rodomais prievadais.

![Fleet Manager puslapis Tinklas su srautų priskyrimais, kurie susieja kelis dronus su viena antžemine stotimi ir automatiškai priskirtais prievadais](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Tinklas → Srautų priskyrimai: kiekviename priskyrime rodoma antžeminė stotis ir jos vaizdo bei telemetrijos prievadai.*

Išsamiau: [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/) ir [Srautų priskyrimai](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/).

> **Dvigubas srautas ir garsas**
>
> Kiekvienas priskyrimas gauna savo prievadų bloką antžeminėje stotyje, su vietos antrai dronų kamerai ir garsui po jo vaizdo prievado, todėl kelis dronus gali aptarnauti viena antžeminė stotis.

## 7. Kasdienis darbas

- **Reikia susieti iš naujo**: kai Fleet Manager rodo šį ženklelį, vieną kartą susiekite droną iš naujo per UAVcast-Pro. Jis išlaiko savo pavadinimą ir istoriją. Žr. [Drono pašalinimas arba perdavimas](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/).
- **Pakeitus drono SD kortelę ar plokštę**, vieta savaime neatlaisvinama: bet kuriame drone, naudojančiame tą pačią licenciją, išregistruokite seną įrenginį skiltyje **Programa → Licencijų tvarkytuvė → Aktyvinti įrenginiai**, tada susiekite naują.
- **Darbas su dronu nuotoliniu būdu**: Fleet Manager drono informacijos puslapyje yra terminalas, žurnalai ir tokie veiksmai kaip paleidimas iš naujo. Žr. [Drono informacija](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/lt/guides/fleet-onboarding/
