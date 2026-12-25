# AI asistentas

> Kaip veikia neprivalomas MavCraft GCS AI asistentas: atsakymai su nuorodomis į tinkamą puslapį, gedimų paieška pagal skrydžių žurnalus, parametrus, skrydžio režimus ir misijų juodraščius, jūsų API raktas ir kodėl jis niekada nesiunčia komandų skrydžio valdikliui.

AI asistentas paprastais žodžiais atsako į klausimus apie MavCraft GCS ir jūsų aparatą. Klauskite: „Kaip joystick mygtuku pakeisti skrydžio režimą?“, „nustatyk serial0 baud į 57600“, „kodėl neįsijungia armavimas?“, „kodėl per paskutinį skrydį nukrito dronas?“ ar „nufotografuok lauką žemėlapyje 60 m aukštyje“. Asistentas suranda atsakymą, patikrina aparato būklę ir skrydžių žurnalus, mygtuku nuves jus į reikiamą puslapį, pasiūlys pakeitimą arba parengs misiją.

Asistentas **išjungtas pagal numatytuosius nustatymus**. Jį įjungiate patys, pasirenkate AI teikėją ir įvedate savo API raktą. Kol asistentas išjungtas, teikėjui nieko nesiunčiama.

> **Jis niekada nesiunčia komandų skrydžio valdikliui**
>
> Asistentas gali tik skaityti ir siūlyti. Siūlomas parametro pakeitimas patenka į skirtuką Parametrai kaip neįrašytas pakeitimas, ir jis pasiekia aparatą tik tada, kai **jūs** ten paspaudžiate **Įrašyti**, lygiai taip pat kaip pakeitimą, kurį įvedėte patys. Parengta misija patenka į skrydžio planavimo rodinį kaip neįrašyti pakeitimai, ir ji pasiekia aparatą tik tada, kai **jūs** ten paspaudžiate **Įrašyti**. Asistentas negali armuoti, keisti režimų, rašyti parametrų, įkelti misijų ar siųsti kitų komandų.

![Asistento skydelis Skrydžio rodinyje siūlo naują SERIAL0_BAUD reikšmę](https://docs.uavmatrix.com/lt/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Įjungimas

1. Atidarykite **Asistentas** skydelį: žvaigždutės formos skirtuką apatiniame dešiniajame Skrydžio rodinio krašte. Kol neįrašytas joks raktas, skydelis atsidaro skirtuke **Nustatymai**. (Taip pat yra mygtukas, kuris iš **Programa** › **AI asistentas** nuveda į tą patį skirtuką.)

2. Pasirinkite **Teikėjas**:

   - **Anthropic**, jei norite Claude modelių. Raktą sukurkite adresu [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI**, jei norite GPT modelių. Raktą sukurkite adresu [platform.openai.com](https://platform.openai.com/api-keys).
   - **Savas serveris** bet kuriam serveriui, suderinamam su OpenAI, pavyzdžiui, Ollama, LM Studio ar vLLM, kompiuteryje arba jūsų tinkle.

3. Patikrinkite **Modelis**. MavCraft kiekvienam teikėjui parenka numatytąjį modelį. Mygtukas **Patikrinti ryšį** įkelia modelius, kuriuos gali naudoti jūsų raktas, kad galėtumėte pasirinkti kitą iš sąrašo.

4. Įklijuokite **API raktas** ir paspauskite **Įrašyti raktą**. Įrašius raktą, **Asistentas** įsijungia. Vietiniam serveriui raktas dažnai nereikalingas: **Asistentas** nustatykite į **Įjungta** patys.

5. Jei pasirinkote **Savas serveris**, įveskite **Serverio URL**, pavyzdžiui, `http://localhost:11434/v1` Ollama atveju.

6. Paspauskite **Patikrinti ryšį**, kad įsitikintumėte, jog raktas ir URL veikia.

Įrašius raktą, skydelis persijungia į skirtuką **Pokalbis**, ir galite pradėti klausti. Tarp skirtukų **Pokalbis** ir **Nustatymai** galite perjungti bet kada, skydelio viršuje. Norėdami atidaryti asistentą iš bet kurios vietos, paspauskite **Ctrl+K** (macOS sistemoje **Cmd+K**) ir įveskite „assistant“ arba „api key“.

![Asistento skydelio skirtukas Nustatymai, viršuje su saugos pastaba](https://docs.uavmatrix.com/lt/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Jūsų API raktas

Raktas priklauso jums, o už jūsų užduotus klausimus teikėjas apmoka jums. MavCraft saugo raktą jūsų sistemos raktinėje: Windows Credential Manager, macOS Keychain arba Linux Secret Service. Jei raktinės nėra, raktas išlieka tik tol, kol uždarote MavCraft, o nustatymuose tai nurodoma. Norėdami ištrinti raktą, paspauskite **Pašalinti raktą** (šalia jo esantį **×**).

Raktas siunčiamas tik teikėjui, kurį pasirinkote, ir tik tada, kai uždavinėjate klausimą.

## Klausimo uždavimas

Rašykite lauke skydelio apačioje ir paspauskite **Enter**. **Shift+Enter** pridės naują eilutę. Tuščio pokalbio pavyzdžiai yra geras pradžios taškas.

Kol asistentas dirba, jis ieško informacijos MavCraft: kiekvieno puslapio, skydelio, valdiklio ir Planavimo įrankio, ir kaip kiekvienas naudojamas, jūsų aparato skrydžio režimų, parametrų pavadinimų ir jų dokumentacijos, nuoseklių prievadų, naujausių aparato pranešimų ir kur yra kiekvienas nustatymas. Po kiekvienu atsakymu **Peržiūrėta** rodo, ką asistentas patikrino. Norėdami nutraukti, paspauskite **Stabdyti**, o norėdami pradėti iš naujo, paspauskite **Naujas pokalbis**.

Asistentas atsako kalba, kuria jūs rašote. Jis žino ArduPilot ir PX4 parametrų pavadinimus, įskaitant tuos, kuriuos ArduPilot 4.7 pervadino, ir parametrus, kuriuos MavCraft žino ACFLY skrydžio valdikliams.

### Kaip...?

Klauskite, kur kas nors yra arba kaip tai padaryti, ir atsakyme gausite kelią bei žingsnius, pavyzdžiui, **Sąranka › Radijas › Joystick** ir kaip mygtukui priskirti veiksmą **Režimas**. Mygtukas po atsakymu, pavyzdžiui, **Atidaryti Sąranka › Radijas › Joystick**, nuves jus ten.

### Skrydžio režimai

Režimai skirtingose autopilotuose skiriasi: ArduPilot turi **Loiter**, o lėktuvuose ir **Cruise**, o PX4 ir ACFLY turi **Position**. Asistentas skaito jūsų aparato paties režimų sąrašą. Jei paprašote režimo, kurio jūsų aparatas neturi, pavyzdžiui, Cruise multikopteryje, jis tai pasako ir nurodo artimiausią savo režimą.

## Siūlomi pakeitimai

Kai atsakymas yra pakeitimas, asistentas parodo jį kortele, pažymėta **Siūlomas pakeitimas · neišsiųstas**:

- parametras, jo dabartinė reikšmė ir siūlomoji reikšmė, su kiekvienos reikšmės paaiškinimu
- matavimo vienetas ir **Reikia paleisti iš naujo**, kai aparatas naują reikšmę pradeda naudoti tik po perkrovimo
- kodėl siūlomas pakeitimas
- įspėjimai, kai jie svarbūs: aparatas armuotas, reikšmė yra kalibravimo rezultatas, prievadas yra USB prievadas arba pakeitimas išjungtų MAVLink prievade, per kurį esate prisijungę

MavCraft patikrina kiekvieną pasiūlymą prieš rodydamas kortelę. Parametras turi egzistuoti jūsų aparate, negali būti tik skaitomas, o reikšmė turi būti leistinose ribose ir viena iš leidžiamų parinkčių. Pavyzdžiui, ArduPilot nėra 57000 baud spartos, todėl asistentas siūlo 57600 (įrašoma kaip `57`) ir pasako kodėl.

### Peržiūra ir įrašymas

Kortelėje paspauskite **Peržiūrėti skiltyje Parametrai**. MavCraft atidaro parametrų puslapį, filtruotą pagal šį parametrą, o siūloma reikšmė atsiranda kaip neįrašytas pakeitimas, pažymėtas **iš asistento**.

![Parametrų puslapis, kuriame siūloma reikšmė pateikta kaip neįrašytas pakeitimas, pažymėtas iš asistento, ir mygtukas Įrašyti](https://docs.uavmatrix.com/lt/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Patikrinkite reikšmę, tada paspauskite **Įrašyti**, kad ji būtų išsiųsta aparatui. Jei norite ją atmesti, paspauskite **×** reikšmės lauke. Kol nepaspausite **Įrašyti**, nieko neįrašoma. Kortelės mygtukas **Atmesti** ignoruoja pasiūlymą.

### MavCraft nustatymai

Kai kurie prašymai susiję ne su aparatu, o su pačiu MavCraft, pavyzdžiui: „perkelk pavojaus pranešimus į lango viršų“, „rodyk aukštį pėdomis“, „palydovinis žemėlapis“, „padidink tekstą“. Asistentas žino MavCraft nustatymus, jų dabartines reikšmes ir kiekvieną pasirinkimą pagal pavadinimą, kurį rodo programa, ir pakeičia juos jums šiame kompiuteryje:

- Kasdieniai nustatymai (iššokančiųjų langų padėtis ir teksto dydis, matavimo vienetai, tema, kalba, sąsajos dydis, žemėlapis, vaizdas, planavimo numatytosios reikšmės ir pan.) pakeičiami iš karto. Kortelėje rodoma **Pakeista**, su **Atšaukti**, kad grąžintumėte, ir **Rodyti**, kad atidarytumėte skydelį ties tuo nustatymu.
- Nustatymai, lemiantys, ar matote arba girdite įspėjimą (garsiniai pranešimai, įspėjimo signalai, kurie iššokantys langai rodomi, baterijos ir ryšio įspėjimų lygiai), laukia jūsų sprendimo: kortelėje rodomas mygtukas **Taikyti**, ir nieko nesikeičia, kol jo nepaspausite. Ir čia veikia **Atšaukti**.

Nustatymai, kurių asistentas negali pakeisti, pavyzdžiui, žemėlapio raktai ar ryšio adresai, turi mygtuką, kuris atidaro skydelį, kuriame yra nustatymas, ir parodo jį. Nė vienas iš šių nustatymų nepasiekia aparato.

## Gedimų paieška

Paklauskite asistento, kas nutiko, pavyzdžiui:

- „Kodėl neįsijungia armavimas?“
- „Kodėl per paskutinį skrydį nukrito dronas?“
- „Kodėl perėjo į RTL?“
- „Ar per paskutinį skrydį vibracija buvo per didelė?“
- „Loiter režime sukasi kaip klozeto dugnas, ką patikrinti?“

Asistentas atsako remdamasis faktais, o ne spėjimais. Jis nurodo laikus, reikšmes ir pranešimus, kuriuos rado, paaiškina, ką jie reiškia, ir pasiūlo kitą žingsnį su mygtuku, kuris nuves į reikiamą puslapį. Kai įrodymų nepakanka, asistentas tai pasako ir nurodo, ką patikrinti.

### Ką jis tikrina

- **Aparato būklė:** tie patys armavimo ir jutiklių patikrinimai, kaip ir skrydžio prieš paleidimą sąraše bei viršutinėje juostoje, ir naujausi PreArm pranešimai, kiekvienam prijungtam aparatui.
- **Skrydžių žurnalai:** `.bin` ir `.ulg` žurnalai puslapyje **Žurnalai** ir žurnalas, atidarytas skiltyje **Žurnalo peržiūra**. Pirmiausia skaitoma skrydžio santrauka (režimai, klaidos, failsafe įvykiai, įvykiai, vibracija, baterija, GPS, EKF, variklių išvestys, kaip baigėsi skrydis), tada išsamiau nagrinėjamas svarbiausias momentas, pavyzdžiui, sekundės prieš avariją. `.tlog` telemetrijos žurnale yra tik tai, kas buvo nusiųsta per ryšį, todėl jis gali pasakyti mažiau.
- **Programos žurnalas:** naujausias MavCraft žurnalas, skirtas ryšio, vaizdo ir prisijungimo problemoms.
- **Pakeisti parametrai:** parametrai, kurie skiriasi nuo numatytųjų, kalibravimo reikšmės atskirtos.
- **Trikčių šalinimo vadovas** dažnoms problemoms (armavimas, kompasas, GPS, EKF, vibracija, avarijos, failsafe, baterija, maitinimas, varikliai, derinimas, radijas, ryšys, vaizdas, misijos), su parametrais ir puslapiais, kurie tai ištaiso.

Jei norite, kad asistentas perskaitytų skrydį, kuris dar yra aparate, pirmiausia atsisiųskite jį: atidarykite **Žurnalai**, tada **Aparate**, ir atsisiųskite skrydį. Asistentas skaito žurnalus tik šiame kompiuteryje.

Žurnalų pozicijos (platuma ir ilguma) niekada nesiunčiamos teikėjui. Jis gauna įvykius, klaidas ir rodmenis, pavyzdžiui, aukštį, greitį, padėtį erdvėje, vibraciją ir bateriją.

## Misijos juodraščio parengimas

Paprašykite maršruto taškų arba apžvalgos, pavyzdžiui:

- „Nufotografuok lauką žemėlapyje 60 m aukštyje“
- „Pridėk 6 maršruto taškus 40 m apskritime aplink namų padėtį“
- „Skrisk koridoriumi palei šį kelią, 50 m pločio“

Asistentas nemato žemėlapio. Jis išdėsto misiją ten, kur centruotas Planavimo žemėlapis (arba aplink namų padėtį, arba pagal jūsų nurodytas koordinates), o apžvalgas sudaro tuo pačiu apžvalgos įrankiu, kaip ir Planavimo rodinyje. Kortelėje **Parengta misija · neišsiųsta** rodomas eilučių skaičius, atstumas, skrydžio laikas, aukštis ir nuotraukos, ir ji įspėja apie oro erdvę, kurią kelias kerta, arba apie netoliese esančius oro uostus, pagal tą patį patikrinimą, kaip ir Planavimo įrankių juostoje.

Paspauskite **Įdėti į planą**. Eilutės atsiras Planavimo rodinyje kaip neįrašyti pakeitimai. Apžvalga lieka redaguojama: nutempkite jos kampus į tikrą lauką ir paspauskite **Atnaujinti** apžvalgos skydelyje. Patikrinkite misiją, tada paspauskite **Įrašyti**, kad ji būtų išsiųsta aparatui.

## Ką jis gali skaityti

Skirtuke **Nustatymai** skiltyje **Ką ji gali skaityti** pasirenkate, ką MavCraft gali perduoti teikėjui:

| Elementas | Numatytoji reikšmė | Kas bendrinama |
| --- | --- | --- |
| Aparato tipas, firmware ir parametrai | Įjungta | Parametrų pavadinimai, reikšmės ir jų dokumentacija, nuoseklieji prievadai |
| MavCraft GCS nustatymai | Įjungta | Žemėlapio, vaizdo, vienetų, iššokančiųjų langų, pavojaus signalų ir kitų programos nustatymų dabartinės reikšmės, bei skydelis, kuriame kiekvienas yra. Išjungus, asistentas jų taip pat nebekeičia |
| Aparato pranešimai, PreArm priežastys ir būklė | Įjungta | Naujausi būsenos tekstai ir armavimo bei jutiklių patikrinimai, kad galėtų paaiškinti PreArm klaidą |
| Skrydžių žurnalai ir programos žurnalas | Įjungta | Įvykiai, klaidos ir rodmenys iš skrydžių žurnalų šiame kompiuteryje (niekada pozicijos) ir naujausias MavCraft programos žurnalas |
| Redaguojama misija ir žemėlapio sritis | Įjungta | Maršruto taškai, namų padėtis ir žemėlapio centras, kad galėtų parengti misijas |
| Tiesioginė telemetrija ir padėtis | Išjungta | Režimas, pasisukimas erdvėje, greičiai, aukštis, padėtis, GPS, baterija ir ryšio kokybė |

Asistentas mato tik tai, kas pažymėta. Jis gauna verčių kopiją, kai jūs klausiate, o ne nuolatinį ryšį su aparatu. Jūsų klausimai ir bendrinamos reikšmės keliauja teikėjui, kurį pasirinkote, pagal to teikėjo privatumo sąlygas. Naudojant **Savas serveris**, niekas nepaliks jūsų tinklo.

## Apsauga nuo nekontroliuojamo skrydžio

Taisyklė, kad asistentas niekada nesiunčia nieko skrydžio valdikliui, yra įdiegta pačioje MavCraft, o ne paliekama AI modeliui:

- Asistentas turi du įrankių tipus: įrankius, kurie **skaito** MavCraft būsenos kopiją, ir įrankius, kurie **siūlo** pakeitimą kortele. Vienintelis dalykas, kurį jis pats gali pakeisti, yra paties MavCraft nustatymai šiame kompiuteryje, išvardyti vienas po kito, kiekvienas su **Atšaukti**. Nėra įrankio, kuris rašytų parametrą, įkeltų misiją ar siųstų komandą.
- Ta MavCraft dalis, kuri kalba su AI teikėju, neturi prieigos prie ryšio su aparatu.
- Siūlomas parametras tampa neįrašytu pakeitimu Parametrų puslapyje tik tada, kai paspaudžiate **Peržiūrėti skiltyje Parametrai**. Jį įrašyti vis tiek reikia jūsų paspaudimo **Įrašyti**, su tais pačiais patikrinimais, kaip ir bet kuriam kitam parametro pakeitimui. Parengta misija veikia taip pat Planavimo rodinyje.
- Automatiniai testai kiekvienos laidos metu patikrina, kad nė vienas asistento kodas nepasiekia tų MavCraft dalių, kurios siunčia duomenis aparatui.

Vis dėlto AI atsakymai gali būti klaidingi. Prieš įrašydami kiekvieną pasiūlymą, jį perskaitykite, ypač susijusį su failsafe, nuoseklaisiais prievadais ir kalibravimo reikšmėmis, ir keitimus išbandykite ant žemės.

## Trikčių šalinimas

- **Raktas neįrašytas:** įklijuokite raktą asistento skirtuke **Nustatymai** ir paspauskite **Įrašyti raktą**.
- **Raktas atmestas:** patikrinkite, ar nukopijavote visą raktą ir ar jis priklauso teikėjui, kurį pasirinkote.
- **Modelis nerastas:** paspauskite **Patikrinti ryšį** ir pasirinkite modelį iš sąrašo.
- **Viršytas užklausų limitas arba baigėsi kreditas:** palaukite akimirką arba patikrinkite savo teikėjo sąskaitų puslapį.
- **Negali rasti mano žurnalo:** atsisiųskite skrydį iš aparato puslapyje **Žurnalai** › **Aparate** arba atidarykite jį skiltyje **Žurnalo peržiūra**, tada klauskite dar kartą.
- **Savas serveris neatsako:** patikrinkite Serverio URL, įskaitant `/v1` pabaigoje, ir ar serveris veikia bei yra pasiekiamas iš šio kompiuterio.

Source: https://docs.uavmatrix.com/lt/mavcraft/ai-assistant/
