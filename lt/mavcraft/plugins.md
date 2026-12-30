# Įskiepiai

> Kas yra MavCraft GCS įskiepis ir kaip juo naudotis: diegimas iš registro, žymos Oficialus, Bendruomenės, Patikrintas ir Nepatikrintas, ką įskiepis prideda, ženklelis Skraido droną ir skrydžio prieiga, visiškos prieigos įskiepiai, saugos juosta, parašai ir saugus paleidimas.

Įskiepiai prideda valdiklių, temų, žemėlapio duomenų, komandų, įrenginių tvarkyklių ir kitų funkcijų į MavCraft GCS, nekeisdami pačios programos. Juos įdiegiate puslapyje **Įskiepiai**. UAVmatrix savieji įskiepiai, pavyzdžiui, **Agent MCP** (žr. [Agentų valdymas (MCP)](https://docs.uavmatrix.com/lt/mavcraft/plugins/agent-control/)), išvardijami skiltyje **Sukūrė UAVmatrix**.

## Įskiepių rūšys

Įskiepio puslapyje nurodoma, kokios rūšies jis yra.

| Rūšis | Kas tai | Kas paleidžiama |
| --- | --- | --- |
| **Tik duomenys** (paketas) | Spalvų temos, HUD išdėstymai, žemėlapio sluoksniai, patikros prieš skrydį kontroliniai sąrašai ir Lua skriptai dronui. | Nieko. MavCraft naudoja pačius duomenis. |
| **Valdikliai ir puslapiai** (UI įskiepis) | Nedidelis žiniatinklio puslapis: valdikliai, komandos, puslapis, veikiantis fone, arba puslapis, kuris pakeičia įmontuotą rodinį. | Jo kodas veikia smėlio dėžėje. Su MavCraft jis bendrauja tik per SDK. Žr. [Smėlio dėžė](https://docs.uavmatrix.com/lt/mavcraft/plugins/#the-sandbox). |
| **Įrenginio tvarkyklė** | Nuskaito įrenginį, pavyzdžiui, sonarą ar dujų jutiklį, jūsų pasirinktu prievadu ir rodo jo reikšmes. | Smėlio dėžėje MavCraft viduje, su ribotu procesoriaus ir atminties kiekiu. Gauna tik tą prievadą. Tik darbalaukyje. |
| **Programa su visiška prieiga** | Atskira programa jūsų kompiuteryje, skirta tam, ko smėlio dėžė negali, pavyzdžiui, gamintojo kameros ar radijo programinei įrangai. | Atskira programa su pilnomis jūsų naudotojo paskyros teisėmis. Žr. [Visiška prieiga prie šio kompiuterio](https://docs.uavmatrix.com/lt/mavcraft/plugins/#full-access-to-this-computer). Tik darbalaukyje. |

## Įdiegti įskiepį

1. Kairiojoje juostoje atverkite **Įskiepiai**. Žymas naudokite, kad rodytumėte tik **Paketus**, **Patikrintus** įskiepius, **Naujinimus** arba įskiepius, kurie **Veikia su šiuo dronu**.

2. Pasirinkite įskiepį. Skydelyje išvardijama, ką jam leidžiama daryti, pradedant pavojingiausiu.

3. Spustelėkite **Įdiegti**. Dialogo lange jūsų prašoma sutikti su kiekvienu įskiepio nurodytu leidimu.

   - Bendruomenės įskiepiai prašo pažymėti rizikos varnelę.
   - Įskiepis, galintis skraidinti droną, prašo atskiros varnelės. Žr. [Skraido droną](https://docs.uavmatrix.com/lt/mavcraft/plugins/#flies-the-drone).
   - Įskiepis su visiška prieiga prašo pažymėti **Suprantu, kad ši programa gali daryti viską, ką gali jūsų naudotojo paskyra**, kiekvieno diegimo ir kiekvieno naujinimo metu.

4. Naudokite tai, ką jis prideda, iš jo puslapio. Žr. [Ką jis prideda](https://docs.uavmatrix.com/lt/mavcraft/plugins/#what-it-adds).

Įdiegtiems įskiepiams tvarkyti atverkite **Programa › Įskiepiai**. Ten galite įjungti arba išjungti įskiepį, atsukti naujinimą atgal, pašalinti jį ar iš karto išjungti **Išjungti visus įskiepius**.

Niekas neįdiegiama ir nenaujinama savaime. Naujinimas, kuris prideda leidimą, prašo jūsų dar kartą. Naujinimai laukia, kol visi dronai bus disarmuoti.

## Ką jis prideda

Įskiepio puslapyje yra sąrašas **Ką jis prideda**. Kiekvienas punktas turi mygtuką, kuris jį naudoja, todėl nereikia ieškoti programoje. Mygtukai veikia, kol įskiepis įjungtas.

| Punktas | Mygtukas | Kas vyksta |
| --- | --- | --- |
| Valdiklis | **Pridėti į Skrydį** arba **Rodyti** | Prideda valdiklį į skrydžio rodinį arba parodo jau esantį. |
| Spalvų tema | **Naudoti** | Perjungia programą į temą. Taip pat galite ją pasirinkti **Programa › Išvaizda › Įskiepio tema**. |
| HUD išdėstymas | **Naudoti HUD** | Pakeičia jūsų HUD išdėstymą tam aparato tipui. **Atstatyti** HUD išdėstymo redaktoriuje grąžina numatytąjį. |
| Žemėlapio sluoksnis | **Rodyti** arba **Slėpti** | Rodo sluoksnį visuose žemėlapiuose. Įskiepių sluoksnius taip pat rasite **Žemėlapis › Įskiepio sluoksniai**. |
| Patikros prieš skrydį kontrolinis sąrašas | **Pridėti prie patikros prieš skrydį** | Prideda punktus į jūsų kontrolinį sąrašą. Jie tampa jūsų, todėl lieka, jei įskiepį pašalinsite. |
| Lua skriptas | **Įdiegti į droną** | Nukopijuoja skriptą į skrydžio valdiklį (tik ArduPilot). Tik tada, kai visi dronai disarmuoti, ir patvirtinus. |
| Komanda | **Paleisti** | Paleidžia Ctrl+K komandą. Žr. [Komandos](https://docs.uavmatrix.com/lt/mavcraft/plugins/#commands). |
| Pakeičia rodinį | **Naudoti vietoj Skrydžio** (arba kitą rodinį) | Žr. [Įskiepio rodomi rodiniai](https://docs.uavmatrix.com/lt/mavcraft/plugins/#views-shown-by-a-plugin). |
| Reikšmė | (nėra) | Reikšmė iš įrenginio tvarkyklės. Žr. [Įrenginių tvarkyklės](https://docs.uavmatrix.com/lt/mavcraft/plugins/#device-drivers). |

### Temos

Įskiepio tema keičia spalvas, o taip pat gali keisti šriftus, dydžius ir formas visoje programoje. Ji taikoma tik tada, kai jos įskiepis įjungtas. Saugiu paleidimu, kai įskiepis išjungtas ir po **Išjungti visus įskiepius**, programa grįžta į įprastą išvaizdą.

Kol įjungta įskiepio tema, [saugos juosta](https://docs.uavmatrix.com/lt/mavcraft/plugins/#the-safety-strip) rodoma lango apačioje.

### Komandos

Įskiepiai gali pridėti komandų į tris vietas:

- **Ctrl+K**, komandų langas;
- **dešiniojo pelės mygtuko meniu** kiekviename žemėlapyje, su vieta, kurioje spustelėjote;
- **aparato meniu**, su tuo aparatu.

Kiekviena komanda rodoma su įskiepio pavadinimu. Komanda negali padaryti nieko, ko įskiepis pats negali: kiekvienas jos kvietimas tikrinamas pagal jo leidimus. Jei komandai reikia įskiepio valdiklio, o jis nerodomas, MavCraft pasakys, kad pirmiausia parodytumėte valdiklį.

Kai kurie įskiepiai, kol įjungti, paleidžia puslapį be lango, todėl jų komandos veikia be valdiklio. Tai leidimas **Veikti fone**.

### Pasiūlymai

Įskiepis gali siūlyti parametrų pakeitimus ar misiją. Jis jų niekada neįrašo. Gausite kortelę, kurioje nurodyta, ką siūlo įskiepis:

1. Spustelėkite **Peržiūrėti**. Pakeitimai patenka į **Parametrai**, o misija į **Planas**, kaip neįrašytos pataisos, pažymėtos įskiepio pavadinimu.
2. Pažiūrėkite juos. Keiskite arba atmeskite, kaip norite.
3. Tik jūsų **Įrašyti** ką nors siunčia dronui.

Spustelėkite **Atmesti**, kad pasiūlymą išmestumėte.

### Įskiepio rodomi rodiniai

Įskiepis su leidimu **Pakeisti įmontuotus rodinius** gali rodyti savo puslapį vietoj Skrydžio, Plano, Sąrankos, Parametrų ar Įrankių. Nieko nepasikeičia, kol įskiepio puslapyje nespustelėsite **Naudoti vietoj Skrydžio** (arba rodinio, kurį jis nurodo).

Tada rodinio viršuje rodoma juosta: **Rodo** įskiepis ir **Naudoti įmontuotą rodinį**. Vienu paspaudimu grįšite atgal, o MavCraft prisimena jūsų pasirinkimą tam rodiniui. [Saugos juosta](https://docs.uavmatrix.com/lt/mavcraft/plugins/#the-safety-strip) lieka apačioje. Saugiu paleidimu arba kai įskiepis išjungtas, nieko nepakeičiama.

### Įrenginių tvarkyklės

Tvarkyklė nuskaito įrenginį, prijungtą prie nuoseklaus šio kompiuterio prievado, UDP lizdo ar TCP ryšiu. Įskiepio puslapyje, skiltyje **Įrenginio prievadas**:

1. Pasirinkite prievadą (ir nuoseklaus prievado spartą) arba įveskite įrenginio adresą.
2. Spustelėkite **Pradėti**.

Puslapyje rodoma, ar tvarkyklė veikia, kiek reikšmių per sekundę nuskaito, jos reikšmės ir paskutinė klaida. Skaitinės reikšmės taip pat rodomos skiltyje **Būsena**, po **Įskiepio reikšmės**, valdiklių reikšmių parinkime (Greitosios reikšmės, ciferblatai, juostos) ir įspėjimų taisyklėse, pavadinimais, panašiais į „Atstumas (Line sensor)“.

Tvarkyklė negali naudoti nuoseklaus prievado, kuriuo veikia ryšys su dronu. Jei nepavyksta, ji bandys dar tris kartus, o tada liks sustabdyta, kol nespustelėsite **Pradėti**. Tvarkyklės veikia tik darbalaukio kompiuteriuose.

## Žymos

Kiekvienas įskiepis turi vieną iš šių žymų.

| Žyma | Reikšmė |
| --- | --- |
| **Oficialus** | Sukurta UAVmatrix. |
| **Bendruomenės** | Sukurta kito žmogaus ir įtraukta į registrą per pull request. UAVmatrix jo nevisiškai išbandė. Jo diegimo programa prašo pažymėti rizikos varnelę. Pirmiausia išbandykite jį simuliatoriuje. |
| **Patikrintas** | Bendruomenės įskiepis, kurio dabartinę versiją perskaitė prižiūrėtojas. Tai nėra pažadas, kad su juo saugu skraidyti. |
| **Nepatikrintas** | Įkeltas iš aplanko jūsų kompiuteryje, o ne iš registro. Žr. [Nepatikrinti įskiepiai](https://docs.uavmatrix.com/lt/mavcraft/plugins/#unverified-plugins). |

Dvi raudonos žymos įspėja, ką įskiepis gali daryti:

- **Skraido droną**: jis gali siųsti skrydžio komandas. Žr. [Skraido droną](https://docs.uavmatrix.com/lt/mavcraft/plugins/#flies-the-drone).
- **Visiška prieiga prie šio kompiuterio**: jis paleidžia savo programą. Žr. [Visiška prieiga](https://docs.uavmatrix.com/lt/mavcraft/plugins/#full-access-to-this-computer).

## Leidimai

Diegimo dialogo lange išvardijami visi leidimai, prieš jums sutinkant. Naujinimas, kuris prideda leidimą, prašo dar kartą.

| Leidimas | Dialogo lange | Ką jis leidžia įskiepiui daryti | Rizika |
| --- | --- | --- | --- |
| `telemetry.read` | Skaityti telemetriją | Skaityti kiekvieno jūsų drono padėtį, aukštį, greitį, akumuliatorių ir režimą bei veikiančių įrenginių tvarkyklių reikšmes. | Maža |
| `gadget` | Pridėti valdiklius | Pridėti valdiklius į skrydžio rodinį ir išsaugoti jų nustatymus kartu su jūsų išdėstymu. | Maža |
| `notify` | Rodyti pranešimus | Rodyti trumpus iškylančius langus su savo pavadinimu, iki 6 per minutę. | Maža |
| `storage` | Saugoti savo nustatymus | Laikyti nedidelę saugyklą šiame kompiuteryje, iki 256 KB. | Maža |
| `net` | Pasiekti internetą | Gauti https adresus, tik iš nurodytų serverių. Paketas tai naudoja žemėlapio plytelėms. | Vidutinė |
| `service` | Veikti fone | Paleisti puslapį be lango, kol įskiepis įjungtas. | Vidutinė |
| `params.propose` | Siūlyti parametrų pakeitimus | Skaityti dronų parametrus ir siūlyti naujas reikšmes. Nieko neįrašoma, kol nespustelėsite Įrašyti. | Vidutinė |
| `mission.propose` | Siūlyti misijas | Skaityti planą ir siūlyti misiją. Nieko nesiunčiama, kol nespustelėsite Įrašyti. | Vidutinė |
| `ui.replace` | Pakeisti įmontuotus rodinius | Rodyti savo puslapį vietoj įmontuoto rodinio, tik kai tai įjungiate. | Vidutinė |
| `local.server` | Klausytis šiame kompiuteryje | Klausytis 127.0.0.1, tik šio kompiuterio programoms. Agent MCP tai naudoja. | Vidutinė |
| `device.port` | Naudoti įrenginio prievadą | Skaityti ir rašyti į vieną prievadą, kurį pasirenkate jo puslapyje. Jokių dronų, failų ar interneto. Tik tvarkyklėms. | Didelė |
| `vehicle.scripts` | Įdėti Lua skriptus į droną | Siūlyti Lua skriptus, kuriuos galite įdiegti skrydžio valdiklyje, tik kai paspausite Įdiegti ir visi dronai disarmuoti. | Didelė |
| `flight.command` | Skraidinti droną | Siųsti skrydžio komandas per komandų vartus, tik dronams, kuriems leidžiate. Rodoma su raudonu ženkleliu **Skraido droną**. | Didelė |
| `system.full` | Visiška prieiga prie šio kompiuterio | Paleisti savo programą su jūsų naudotojo paskyros teisėmis. MavCraft negali apriboti, ką ji daro. | Visiška (aukščiau nei didelė) |

Nėra leidimo siųsti neapdorotų MAVLink žinučių, armuoti ne per komandų vartus, įrašyti parametrų be jūsų, ryšių ar failų. Tvarkyklės prievadas yra tas, kurį pasirenkate, niekada ne ryšys su dronu.

## Skraido droną

Įskiepis su leidimu `flight.command` turi raudoną ženklelį **Skraido droną** savo sąraše, diegimo dialogo lange ir įskiepių sąraše. Jo diegimo dialogas prašo papildomos varnelės.

- **Tik per komandų vartus.** Įskiepis siunčia tipizuotus prašymus, pavyzdžiui, pakilti, nuskristi į, skristi ratu, grįžti ar nutūpti. MavCraft tikrina kiekvieną pagal drono tipą, jo būseną ir jūsų ribas, o jo prižiūrėtojas stebi užduotį. Įskiepis niekada tiesiogiai nesiunčia komandų dronui.
- **Nieko neskrenda, kol neleidžiate.** Įdiegimas nesuteikia nieko. Įskiepio puslapyje, skiltyje **Skrydžio prieiga**, kiekvienam dronui pasirinkite: **Ne (tik stebėti)**, **Klausti kiekvieno darbo** (kiekvienas darbas laukia, kol jį patvirtinsite viršutinėje juostoje) arba **Be klausimo**. Pasirinkite **Ši sesija** arba **Visada**.
- **Sustabdykite bet kada.** **Atšaukti** (kiekvienam dronui arba **Atšaukti visus**) iš karto sustabdo įskiepio darbus; dronai laikosi vietoje. **Stabdyti** viršutinėje juostoje ar saugos juostoje daro tą patį. Išjungus įskiepį, jį pašalinus, atnaujinus ar paspaudus **Išjungti visus įskiepius**, jo darbai taip pat sustoja.
- **Valdymą visada perimate jūs.** Jei pakeisite režimą, pajudinsite svirtis ar paspausite Return, darbas iš karto paleidžia tą droną.
- **Tik simuliatoriai.** Šioje versijoje kiekvienas tikras dronas atmetamas, nepriklausomai nuo to, ką leidžiate. Nepatikrintas įskiepis gali skraidinti tik simuliatorius.

Ribos, kurių įskiepis privalo laikytis, pavyzdžiui, didžiausias aukštis ir toliausias atstumas, yra skiltyje **Programa › Įskiepiai › Skrydžio įskiepių ribos**. Jos taikomos visiems skraidantiems įskiepiams, įskaitant Agent MCP. Kiekvienas prašymas, atmetimas ir komanda įrašomi į `plugin-flight-audit.jsonl` žurnalų aplanke.

Agent MCP žr. [Agentų valdymas (MCP)](https://docs.uavmatrix.com/lt/mavcraft/plugins/agent-control/).

## Visiška prieiga prie šio kompiuterio

Įskiepis su visiška prieiga paleidžia savo programą jūsų kompiuteryje, su jūsų naudotojo paskyros teisėmis. Ji gali skaityti, keisti ir siųsti jūsų failus, naudoti tinklą ir įrenginius bei atlikti viską, ką galite jūs. MavCraft negali jos įdėti į smėlio dėžę. Todėl:

- jis turi didžiausią raudoną žymą **Visiška prieiga prie šio kompiuterio** savo kortelėje, puslapyje ir **Programa › Įskiepiai**;
- diegimo dialogas prašo pažymėti **Suprantu, kad ši programa gali daryti viską, ką gali jūsų naudotojo paskyra**, kiekvieno diegimo ir kiekvieno naujinimo metu;
- registre jis turi būti **atvirojo kodo**, jo programą **registras sukuria iš šaltinio kodo**, o **kiekvieną versiją peržiūri** prižiūrėtojas. MavCraft atsisako įdiegti tokį, kurio neperžiūrėta;
- prieš kiekvieną paleidimą MavCraft patikrina, ar programa yra ta, kurią pasirašė registras. Jei ji pakeista, ji nepaleidžiama.

Jos skrydžio komandos vis tiek eina tik per komandų vartus, tik į jums leidžiamus dronus.

Įskiepio puslapyje, skiltyje **Programa**, matote, ar ji veikia, kiek kartų ji buvo paleista iš naujo po gedimo, ir jos žurnalą. **Stabdyti** ją sustabdo, kol nespustelėsite **Pradėti**. Jei ji sugenda tris kartus iš eilės, ji lieka sustabdyta, kol nespustelėsite **Pradėti**.

Saugiu paleidimu ji niekada neveikia. **Išjungti visus įskiepius**, jos išjungimas, pašalinimas, naujinimas ar atsukimas atgal, registro blokavimas ir MavCraft uždarymas ją sustabdo, kartu su visu, ką ji paleido. Įskiepiai su visiška prieiga veikia tik darbalaukio kompiuteriuose.

Įdiekite tokį tik tada, kai pasitikite jo autoriumi ir jums reikia to, ką jis daro.

## Saugos juosta

Kol įjungta įskiepio tema, įskiepis rodo rodinį arba skraido, MavCraft laiko ploną juostą lango apačioje. Joks įskiepis negali jos uždengti ar perstilizuoti. Ji rodo:

- kiek dronų armuota;
- naujausią kritinį signalą ar failsafe;
- kuris įskiepis skraido, su **Stabdyti**;
- **Naudoti įmontuotą rodinį**, kai įskiepis rodo rodinį;
- **Išjungti visus įskiepius**, kuris prašo patvirtinti pačioje juostoje.

## Parašai ir patikros

Įskiepiai iš registro tikrinami prieš diegiant.

- **Pasirašytas sąrašas.** Registras skelbia savo įskiepių sąrašą (`index.json`) su Ed25519 parašu. MavCraft turi registro viešuosius raktus. Sąrašas, kurio nepatvirtina nė vienas iš šių raktų, atmetamas, įskaitant talpykloje esančią kopiją.
- **Paketo patikra.** Atsisiųstas paketas turi atitikti pasirašytame sąraše nurodytą dydį ir SHA-256 maišos reikšmę. Jei neatitinka, MavCraft jo neišskleidžia.
- **Failų patikra.** Pasirašytame sąraše taip pat yra kiekvieno paketo failo SHA-256. Išskleidus nieko negali trūkti, nieko negali būti pakeisto ar papildomo. Įskiepis su visiška prieiga negali būti įdiegtas be šio sąrašo.
- **Manifesto patikra.** Paketo `plugin.toml` turi tiksliai atitikti pasirašytą įrašą, įskaitant jo leidimus, serverius, kuriuos jis gali pasiekti, ir valdiklius.
- **Saugus išskleidimas.** Failai išskleidžiami į naują aplanką. Keliai, kurie patektų už to aplanko ribų, ir nuorodos atmetami.
- **Blokavimo sąrašas.** Registras gali užblokuoti įskiepį. Tada MavCraft jį išjungia: įskiepis, galintis skraidinti droną, sustabdomas iš karto, o kiti – kitą kartą disarmavus. Užblokuotas įskiepis negali būti vėl įjungtas.

Įskiepiai, įkelti iš aplanko, registro nepasirašyti, todėl jie visada yra **Nepatikrinti**.

## Nepatikrinti įskiepiai

Įskiepis, įkeltas iš aplanko jūsų kompiuteryje, veikia tik su simuliatoriumi, demonstracija ar žurnalo atkūrimu. Kad jis veiktų su tikrais dronais, programoje **Programa › Įskiepiai** įjunkite **Nepatikrinti įskiepiai tikruose dronuose**. Kai to nebereikia, vėl išjunkite.

Su šiuo jungikliu niekada nepasikeičia du dalykai:

- Nepatikrintas įskiepis gali skraidinti tik simuliatorius.
- Nepatikrintos programos su visiška prieiga paleidimas įvyksta tik tada, kai programoje **Programa › Įskiepiai** įjungiate **Paleisti nepatikrintus pilnos prieigos įskiepius**, ir niekada, kai prijungtas tikras dronas. Šis jungiklis skirtas įskiepių kūrėjams.

## Smėlio dėžė

Įskiepio kodas nepaleidžiamas pagrindiniame MavCraft lange.

- Įskiepio su UI puslapis rodomas smėlio dėžės rėmelyje. Jis neturi slapukų, vietinės saugyklos, prieigos prie programos vidaus ir prie MavCraft lango.
- Jis gali įkelti tik savo failus. Savarankiškai negali atidaryti tinklo ryšių ar rėmelių.
- Kiekvienas kreipimasis į MavCraft eina per tarpininką, kuris jį tikrina pagal jūsų sutiktus leidimus. Išjungtas įskiepis nieko negauna.
- Prieiga prie tinklo vyksta tik per MavCraft, tik į įskiepio nurodytus serverius, per https.
- Įrenginio tvarkyklė veikia interpretatoriuje MavCraft viduje, su procesoriaus ir atminties ribomis. Ji gauna tik savo prievadą.

## Saugus paleidimas

Kad MavCraft paleistumėte su visais išjungtais įskiepiais, paleiskite ją su parinktimi `--no-plugins`. Taip pat galite paspausti **Programa › Įskiepiai › Išjungti visus įskiepius**, kol MavCraft veikia. Nieko nepaleidžiama, kol vėl neįjungiate įskiepių: nei valdiklių, temų, pakeistų rodinių, tvarkyklių, programų ar skrydžio darbų. Įskiepių puslapyje rodomas pranešimas, kai MavCraft buvo paleista saugiuoju režimu.

## Geros įpročiai

- Diekite tik tai, ko reikia, ir prieš sutikdami perskaitykite leidimus.
- Kai yra pasirinkimas, rinkitės paketą ar patikrintą įskiepį.
- Pirmiausia išbandykite bendruomenės ar nepatikrintą įskiepį simuliatoriuje ar demonstracijoje.
- Laikykite išjungtus **Nepatikrinti įskiepiai tikruose dronuose** ir **Paleisti nepatikrintus pilnos prieigos įskiepius**, nebent turite priežastį juos įjungti.
- Apie kenksmingą įskiepį praneškite [įskiepių registrui](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Pavyzdiniai įskiepiai

[Įskiepių registras](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) turi kiekvienos rūšies pavyzdį. Įkelkite vieną per **Įskiepiai › Įkelti iš aplanko…**, kad pamatytumėte, ką jis daro.

| Pavyzdys | Ką rodo |
| --- | --- |
| Lietaus stebėjimas | Valdiklis su lietaus prognoze ir įspėjimu. Žr. [Lietaus stebėjimas](https://docs.uavmatrix.com/lt/mavcraft/plugins/rain-watch/). |
| Lauko paketas | Tema, HUD išdėstymas, žemėlapio sluoksniai, kontrolinis sąrašas ir Lua skriptas. |
| Greitosios komandos | Komandos Ctrl+K ir žemėlapio bei aparato meniu, su parametrų ir misijų pasiūlymais. |
| Paprasta kabina | Didelių skaičių kabina, kurią galite naudoti vietoj skrydžio rodinio. |
| Sukti ratus čia | Skraidantis įskiepis: simuliatoriaus dronas sukasi ratu aplink tą vietą, kurioje yra. |
| Linijos jutiklis | Įrenginio tvarkyklė nuoseklaus atstumo jutikliui. |
| Labas (visiška prieiga) | Programa su visiška prieiga, rodanti iškylantį langą, kai dronas pakyla aukščiau nei 10 m. |

## Šio skyriaus puslapiai

- [Agentų valdymas (MCP)](https://docs.uavmatrix.com/lt/mavcraft/plugins/agent-control/): Agent MCP įskiepis, leidžiantis AI agentams skraidinti simuliatorius.
- [Lietaus stebėjimas](https://docs.uavmatrix.com/lt/mavcraft/plugins/rain-watch/): oficialus pavyzdinis įskiepis.
- [Kurkite įskiepį](https://docs.uavmatrix.com/lt/mavcraft/plugins/developers/): kaip parašyti kiekvienos rūšies įskiepį, jį išbandyti ir įtraukti į registrą.

Source: https://docs.uavmatrix.com/lt/mavcraft/plugins/
