# Parkas

> Puslapyje Parkas pateikiami visi organizacijos dronai: gyva būsena, akumuliatoriaus lygis ir paskutinis ryšys. Čia susiejate dronus ir atidarote valdymą.

**Parkas** (šoninė juosta **Parko valdymas → Parkas**) rodo visus pasirinktos organizacijos dronus. Puslapis atnaujinamas gyvai, todėl galite palikti jį atvirą ekrane ant sienos šalia [žemėlapio](https://docs.uavmatrix.com/lt/fleet-manager/map/).

![Puslapis Parkas su dronų kortelėmis: prisijungę ir neprisijungę dronai, akumuliatoriaus lygis ir paskutinis ryšys](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Puslapis Parkas su dronais (46): kortelės PRISIJUNGĘS su akumuliatoriaus lygiais ir užtemintos kortelės NEPRISIJUNGĘS su laikais „Paskutinį kartą matytas“.*

## Dronų kortelės

Antraštėje rodoma **Dronai (n)**. Kiekvienoje kortelėje rodoma:

- **Pavadinimas** ir būsenos ženklelis: **PRISIJUNGĘS**, **NEPRISIJUNGĘS** arba **SUSIEJAMA**.
- **Akumuliatorius** procentais. Jis tampa geltonas, kai yra mažesnis nei 50%, ir raudonas, kai mažesnis nei 20%.
- **Paskutinį kartą matytas**: santykinis laikas. Neprisijungusios kortelės užtemdomos.
- **Reikia susieti iš naujo**, kai droną reikia susieti dar kartą (žr. [Drono susiejimas iš naujo](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dronas laikomas neprisijungusiu, jei **20 sekundžių** nesulaukiama jokios žinutės iš UAVcast-Pro, kuri siunčia heartbeat signalą kas 5 sekundes.

Kiekvienoje kortelėje yra du mygtukai:

- **Operacijos** atidaro [valdymo skydelį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/): skrydžio režimus, armavimą ir disarmavimą, misijas.
- **Išsamiau** atidaro [drono puslapį](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/): gyvą telemetriją, terminalą, žurnalus, sistemos veiksmus, pervadinimą ir pašalinimą.

## Mygtukai puslapyje

- **Susieti įrenginį** paleidžia [susiejimo vedlį](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/). Tik savininkams ir administratoriams.
- **Atnaujinti** perkrauna sąrašą.
- **Reikia daugiau įrenginių?** → **Peržiūrėti planus** atidaro UAVmatrix parduotuvę, kurioje galite įsigyti daugiau UAVcast-Pro licencijų. Žr. [Licencijos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/).

## Susiejimo iš naujo juosta

Kai vienas ar keli dronai naudoja senesnį ryšio sertifikatą, viršuje rodoma juosta **n dronų reikia susieti iš naujo**. Kiekvieną nurodytą droną susiekite iš naujo vieną kartą; jis išlaiko savo pavadinimą ir istoriją. Žr. [Drono susiejimas iš naujo](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Parko puslapis su susiejimo iš naujo juosta ir ženkleliais Reikia susieti iš naujo dviejose kortelėse](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Parko puslapis su juosta „2 dronų reikia susieti iš naujo“ ir ženkleliu „Reikia susieti iš naujo“ ant dviejų paveiktų kortelių.*

## Patarimai dideliems parkams

- **Pavadinkite dronus pagal žemėlapį.** Pavadinimai rodomi žemėlapio žymose ir priskyrimų sąrašuose. Bortinis numeris arba vaidmuo („Inspection-07“) geresnis nei numatytasis kompiuterio vardas. Pervadinkite iš drono puslapio.
- **Kiekvienam dronui nustatykite savo spalvą.** Fleet Manager spalvas automatiškai parenka iš 24 spalvų paletės. Valdymo skydelyje (**Keisti spalvą žemėlapyje**) nustatykite pastovią spalvą dronams, kuriuos komanda turi atpažinti iš pirmo žvilgsnio.
- **Klientus atskirkite organizacijomis.** Dronas priklauso tik vienai organizacijai. Jei dirbate keliems klientams, kurie turi matyti tik savo dronus, kiekvienam jų sukurkite organizaciją.

Source: https://docs.uavmatrix.com/lt/fleet-manager/fleet/
