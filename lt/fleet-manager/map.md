# Gyvas žemėlapis

> Stebėkite visus parko dronus viename gyvame žemėlapyje su būsenos žiedais, kurso linijomis, 5 minučių pėdsakais, sekimo režimu ir OpenAIP oro erdvės sluoksniais.

**Parko žemėlapis** (šoninė juosta **Apžvalga → Parko žemėlapis**) viename žemėlapyje rodo visus pasirinktos organizacijos dronus, atnaujinamus gyvai, kai ateina telemetrija. Jis skirtas valdymo centrui: palikę jį atvirą, iš karto matote, kurie orlaiviai pakilę, kur jie skrenda ir kurie reikalauja dėmesio.

![Parko žemėlapis su daugybe spalvotų dronų žymeklių, kurso linijomis ir skrydžio pėdsakais virš regiono](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Parko žemėlapis tamsiu stiliumi virš Roterdamo uosto: kiekvienas dronas savo spalva su kurso linija ir pėdsaku, o pilki neprisijungusių dronų žymekliai parodo, prieš kiek laiko jie buvo matyti.*

## Žymeklio skaitymas

Kiekvienas dronas pažymimas savo spalva ir savo aparato tipo piktograma: ketursraigtis, šešiasraigtis, lėktuvas, VTOL, roveris, valtis arba povandeninis aparatas. Žymeklį supantys žiedai ir ženkleliai žymi problemas:

| Ant žymeklio | Reikšmė |
| --- | --- |
| Drono spalva, be žiedo | Prisijungęs ir veikia tinkamai. |
| Pilkas žymeklis, pilkas punktyrinis žiedas ir laikrodžio ženklelis | **Neprisijungęs**: 20 sekundžių nieko negauta. |
| Oranžinis žiedas su ženkleliu **!** | **NĖRA MAVLINK**: UAVcast-Pro prisijungęs, bet 10 sekundžių nėra telemetrijos iš skrydžio valdiklio. Patikrinkite skrydžio valdiklio ryšį. |
| Raudonas punktyrinis žiedas | **GPS prarastas**: nėra palydovų arba fiksacijos. |
| Geltonas punktyrinis žiedas | **Silpnas GPS**: mažiau nei 6 palydovai arba tik 2D fiksacija. |
| Žymuo **H** | Drono namų padėtis, nustatoma armuojant. Užvedus pelę matote jos aukštį (AMSL). |

Armavimo ar disarmavimo būsena pačiu žymekliu nerodoma. Norėdami pamatyti **Armuota**, atidarykite iššokantį langą arba naudokite [valdymo skydelį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/).

Šalia žymeklio esantis užrašas yra `Name • FLIGHTMODE`. Prie jo pridedami **NĖRA MAVLINK**, **NĖRA GPS** ar **SILPNAS GPS**, kai jie taikomi. Neprisijungusiam droniui rodoma `Name • OFFLINE • 5 mins ago`.

### Kurso linija ir pėdsakas

- **Kurso linija** yra drono spalvos punktyrinė linija, rodanti, į kurią pusę nukreipta drono nosis. Kai dronas neprisijungęs, ji paslepiama.
- **Skrydžio pėdsakas** rodo paskutines **5 minučių** kelio, punktyrine linija drono spalva (pilka, kai neprisijungęs). Nauja taška pridedama maždaug kas 11 m judėjimo.

## Drono iššokantis langas

Pasirinkite žymeklį, kad atidarytumėte jo iššokantį langą: pavadinimas, organizacija ir būsena, tada **Akumuliatorius**, **Aukštis**, **Režimas**, **Armuota**, **GPS** (palydovai ir fiksacijos tipas: Nėra fiksacijos, 2D, 3D, DGPS arba RTK), **Signalas** ir, kai neprisijungęs, **Paskutinį kartą matytas**. Rodomas ir naujausias skrydžio valdiklio būsenos pranešimas, dažnai tai greičiausias būdas perskaityti klaidą prieš armavimą.

**Signalas** yra siuntimo ir atsakymo laikas tarp Fleet Manager ir drono, matuojamas kas 10 sekundžių: puikus, kai mažesnis nei 100 ms, geras, kai mažesnis nei 300 ms, vidutinis, kai mažesnis nei 600 ms, prastas, kai didesnis arba po trijų neatsakytų ping užklausų.

![Drono iššokantis langas žemėlapyje su akumuliatoriaus, aukščio, režimo, armavimo, GPS ir signalo eilutėmis bei mygtukais Sekti, Istorija ir Valdymas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Armuoto kartografavimo drono iššokantis langas AUTO režime: Akumuliatorius 71%, Aukštis 85,5 m, GPS 20 palydovų (3D), Signalas 61 ms (Puikus), su mygtukais Sekti, Istorija ir Valdymas.*

Trys mygtukai:

- **Sekti** palaiko droną matomą. Žr. žemiau.
- **Istorija** atidaro šio drono [skrydžių istoriją](https://docs.uavmatrix.com/lt/fleet-manager/map/flight-history/).
- **Valdymas** atidaro [drono valdymo skydelį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/).

## Drono sekimas

Iššokančiajame lange pasirinkite **Sekti**. Žemėlapis priartėja (bent iki 14 mastelio lygio) ir centruojamas į droną, o slinks tik tada, kai dronas priartės prie ekrano krašto, kad žemėlapis nedrebėtų. Atsiranda juosta **Seka *name***; norėdami sustabdyti, pasirinkite jos **X** arba **Nebesekti**. Paspaudus **Istorija**, sekimas taip pat nutraukiamas.

![Žemėlapis sekant vieną droną, viršuje juosta Seka](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Sekimo režimas lėktuvui, kuris kartografuoja koridorių, su juosta Seka ir pėdsaku už jo.*

## Dronai be GPS

Prisijungę dronai, kurie dar neturi padėties, išvardyti žemėlapyje esančioje langelyje **dronai be GPS**. Pasirinkite vieną, kad atidarytumėte jo valdymo skydelį. Skaitiklis **n dronų žemėlapyje** rodo, kiek jų atvaizduota žemėlapyje.

## Žemėlapio nustatymai

Viršutiniame dešiniajame kampe spustelėkite krumpliaračio mygtuką, kad atidarytumėte **Žemėlapio nustatymai**. Jūsų pasirinkimai įrašomi šioje naršyklėje.

| Skyrius | Parinktis | Numatytoji |
| --- | --- | --- |
| **Sluoksniai** | **Oro erdvės sluoksniai**: ribojama oro erdvė, oro uostai, sraigtasparnių aikštelės | Išjungta |
| **Dronų filtras** | **Visi dronai**, **Tik prisijungę** arba **Tik neprisijungę** | Visi dronai |
| **Žymeklio parinktys** | **Kurso linija** | Įjungta |
|  | **Žymeklio užuomina**: žymeklių vardo žymė | Įjungta |
|  | **Visada matoma**: žymė rodoma nuolat, o ne užvedus pelę | Įjungta |
|  | **Skrydžio pėdsakas**: naujausias skrydžio kelias (paskutinės 5 min.) | Įjungta |
| **Žemėlapio stilius** | **Palydovinis**, **Šviesus** arba **Tamsus** | Tamsus |

![Žemėlapio nustatymų skydelis su sluoksniais, dronų filtru, žymeklio parinktimis ir žemėlapio stiliumi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Žemėlapio nustatymų skydelis su įjungtais Oro erdvės sluoksniais, Dronų filtru nustatytu į Tik prisijungę ir Palydovinio žemėlapio stiliumi.*

> **Užimtam žemėlapiui**
>
> Jei vienoje vietoje yra daugiau nei 20 dronų, išjunkite **Visada matoma**, kad žymės rodytųsi tik užvedus pelę, o **Tik prisijungę** paslėpkite stovinčius orlaivius.

## Oro erdvės sluoksniai

**Oro erdvės sluoksniai** žemėlapyje rodo ribojamą oro erdvę, oro uostus ir sraigtasparnių aikšteles iš OpenAIP. Sluoksnis rodomas nuo 7 mastelio lygio ir artimesniam. Tai vienas bendras sluoksnis, kategorijų atskirai įjungti negalima.

> **Tai nepakeičia oficialių oro erdvės patikrinimų**
>
> Oro erdvės sluoksnis skirtas bendrai situacijai suprasti. Prieš kiekvieną skrydį patikrinkite NOTAM ir savo šalies dronų žemėlapį arba UTM paslaugą.

Source: https://docs.uavmatrix.com/lt/fleet-manager/map/
