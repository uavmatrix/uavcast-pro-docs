# Mobilusis modemas (4G/LTE)

> Prijunkite HiLink arba tradicinį 4G/LTE USB modemą prie UAVcast-Pro: automatinis APN nustatymas, SIM PIN kodas, automatinis prisijungimas iš naujo ir modemo signalo informacija skrydžiams mobiliuoju ryšiu.

Mobilusis 4G/LTE modemas suteikia dronui interneto ryšį visur, kur yra mobilusis ryšys, todėl telemetrija ir vaizdas pasiekia antžeminę stotį toli už Wi-Fi zonos. UAVcast-Pro palaiko **HiLink** modemus, kurie prisijungia patys, ir **Tradicinis (PPP)** modemus, prie kurių UAVcast-Pro prisijungia per ModemManager. Tradiciniams modemams programa pati suranda APN, prisijungia paleidus sistemą ir prisijungia iš naujo, jei ryšys nutrūksta. Šoninėje juostoje atidarykite puslapį **Modemas**.

![Puslapis Modemas, pasirinktas Tradicinis (PPP), APN paliktas Automatinis ir rodomas skydelis Modemas neprijungtas](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Puslapis Modemas su pasirinktu Tradicinis (PPP) ir APN paliktu Automatinis, prieš prijungiant modemą.*

## Koks mano modemo tipas?

|  | HiLink | Tradicinis (PPP) |
| --- | --- | --- |
| Kaip jis rodomas | Tinklo kortelė (`usb0` arba `eth1`). Modemas turi savo maršrutizatorių ir tinklalapį, dažnai adresu `192.168.8.1`. | Modemo įrenginys, kuriuo valdo ModemManager. Ryšys paprastai rodomas kaip `ppp0` arba `wwan0`. |
| Kas prisijungia | Pats modemas. | UAVcast-Pro, per ModemManager ir NetworkManager. |
| Nustatymai UAVcast-Pro | Nėra. Jei reikia, APN nustatykite modemo tinklalapyje. | APN (neprivaloma), naudotojo vardas, slaptažodis, PIN kodas. |
| Pavyzdžiai | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Nesate tikri? Įjunkite modemą ir drone paleiskite `mmcli -L`. Jei ModemManager jį parodo, pasirinkite **Tradicinis (PPP)**. Jei ne, o puslapyje **Tinklai** atsiranda nauja tinklo sąsaja, tai HiLink modemas.

## Tradicinio modemo nustatymas

1. Įdėkite duomenų SIM kortelę ir prijunkite modemą prie borto kompiuterio.
2. Eikite į puslapį **Modemas**. Nustatykite **Įjungti modemą** į **Taip**, o **Modemo tipas** į **Tradicinis (PPP)**.
3. Laukelį **Prieigos taško pavadinimas (neprivaloma)** palikite tuščią. UAVcast-Pro jį pats aptinka.
4. Jei SIM kortelė reikalauja PIN kodo, įveskite jį lauke **PIN kodas (neprivaloma)**.
5. Palaukite nuo 30 iki 90 sekundžių. Kai modemas prisijungia, **Modemo informacija** rodo operatorių ir technologiją, o **IPv4 informacija** pasirodo prisijungus.

Prijungtas modemas prisijungia automatiškai. Jei pasirinksite **Atjungti**, jis liks atjungtas, kol vėl prisijungsite, taip pat ir po paleidimo iš naujo.

### Kaip veikia automatinis APN

Kai APN laukelis tuščias, UAVcast-Pro bando šia tvarka:

1. APN, kuris paskutinį kartą veikė su šios SIM kortelės operatoriumi,
2. tinklo numatytąjį APN (tuščią APN),
3. APN, su kuriuo modemas prisijungė prie LTE,
4. operatoriaus interneto APN iš mobiliojo interneto paslaugų duomenų bazės.

Pirmasis APN, kuriuo gaunamas interneto adresas, išsaugomas tam operatoriui. Įdėjus kito operatoriaus SIM kortelę, APN aptinkamas iš naujo. Jei jūsų operatoriui reikia specialaus APN (privataus APN, M2M ar įmonių SIM kortelių), įveskite jį patys. Jei APN įvestas rankiniu būdu, bandomas tik jis.

## HiLink modemo nustatymas

1. Prijunkite modemą. Palaukite, kol modemo lemputė šviečia nuolat.
2. Puslapyje **Modemas** nustatykite **Įjungti modemą** į **Taip**, o **Modemo tipas** į **HiLink**.
3. Patikrinkite **HiLink modemo informacija**: turėtumėte matyti **Sąsaja** ir **IP adresas**.

HiLink modemai patys prisijungia, pasirenka tinklą ir prisijungia iš naujo, todėl prijungimo mygtukų nėra. APN, PIN kodą ar tinklo režimą keiskite paties modemo tinklalapyje (atidarykite jį iš drono tinklo, dažnai adresu `http://192.168.8.1`).

## Nustatymų žinynas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti modemą** | **Taip** | **Taip**, **Ne** |  |
| **Modemo tipas** | **Tradicinis (PPP)** | **HiLink**, **Tradicinis (PPP)** |  |
| **Prieigos taško pavadinimas (neprivaloma)** | tuščias (**Automatinis**) | APN iš jūsų operatoriaus | Tik tradiciniams modemams. |
| **Naudotojo vardas (neprivaloma)** / **Slaptažodis (neprivaloma)** | tuščia |  | Tik tradiciniams modemams. Daugumai operatorių nei vieno, nei kito nereikia. |
| **PIN kodas (neprivaloma)** | tuščia | SIM PIN kodas | Tik tradiciniams modemams. Palikite tuščią, jei SIM kortelė neturi PIN kodo. |

## Modemo informacija

Tradiciniams modemams skiltyje **Modemo informacija** rodoma **Signalo kokybė**, **Technologija** (LTE, UMTS …), **Reikia atrakinti**, **Būsena**, **Gamintojas**, **IMEI**, tinklas (**Operatorius**, **Kodas**, **Registracija**), **IPv4 informacija** (**IP adresas**, **Šliuzas**, **DNS**, **MTU**) ir **Ryšio savybės** (**APN**, **IP tipas**, **Tarptinklinis ryšys**).

Suvestinės eilutėje **Mobilusis ryšys** rodoma ta pati signalo santrauka.

## Prieš skrydį mobiliuoju ryšiu

- Skiltyje [Tinklai](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/networks/) pasirinkite **Modemo prioritetas (lauko režimas)**, kad duomenys eitų per modemą, net jei pakilimo metu Wi-Fi dar pasiekiamas.
- Naudokite [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/): mobiliojo ryšio operatoriai dronui nesuteikia adreso, kurį pasiektų jūsų antžeminė stotis.
- Skrydžio valdiklyje įjunkite GCS failsafe.
- Patikrinkite signalą aukštyje: mobiliojo ryšio zona planuojama žemei, o signalas kylant keičiasi.

## Trikčių šalinimas

| Simptomas | Ką patikrinti |
| --- | --- |
| *Modemas neprijungtas* | Modemas neaptiktas. Patikrinkite USB jungtį ir modemo maitinimo lemputę. Jei Raspberry Pi perkrauna, kai prisijungia modemas, naudokite maitinamą USB šakotuvą. |
| Eilutė **Reikia atrakinti** rodo *užrakinta* | Įveskite SIM PIN kodą arba išjunkite PIN kodą telefone. |
| Užregistruota, bet nėra IP adreso | Neteisingas APN. Įveskite operatoriaus APN vietoj automatinio. |
| Prisijungia, o po to nutrūksta esant apkrovai | Dažniausiai dėl maitinimo. Patikrinkite suvestinės eilutę **Maitinimo šaltinis**. |

**Veiksmų žurnalai** rodo kiekvieną APN bandymą ir priežastį, kodėl jis nepavyko. Daugiau pagalbos rasite skyriuje [Modemas prijungtas, bet nėra interneto](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/
