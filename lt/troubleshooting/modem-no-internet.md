# 4G modemas prijungtas, bet interneto nėra

> LTE modemas rodo signalą ir operatorių, bet dronas neturi interneto? Patikrinkite modemo tipą, APN, SIM PIN ir duomenis, tinklo prioritetą bei numatytąjį maršrutą.

Puslapyje **Modemas** rodomas signalas, operatorius ir galbūt IP adresas, tačiau dronas neturi interneto: VPN neprisijungia, licencijos patikrinti negalima, o vaizdas ir telemetrija per LTE nepasiekia antžeminės stoties.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Modemas neprijungtas | Linux jo nemato arba jam trūksta maitinimo | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/#check-1) |
| Klaida, kurioje minimas HiLink modemas, arba nėra mygtuko Prisijungti USB modemui | Neteisingas modemo tipas | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/#check-2) |
| Prisiregistravo tinkle, bet nėra IPv4 adreso | Neteisingas APN, PIN arba SIM kortelėje nėra duomenų | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/#check-3) |
| Modemas turi IP adresą, bet internetas vis eina per Wi-Fi | Tinklo prioritetas teikia pirmenybę Wi-Fi | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/#check-4) |
| Namuose veikia, lauke ne (arba atvirkščiai) | Tarptinklinis ryšys, aprėptis arba namų tinklas modemo potinklyje | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/#check-5) |

![UAVcast-Pro puslapis Modemas su pasirinktu Tradicinis (PPP) ir skydeliu Modemas neprijungtas](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Puslapis Modemas su pasirinktu Tradicinis (PPP) ir neprijungtu modemu. Prijungus modemą, dešinėje kortelėje rodomi signalo kokybė, būsena, operatorius ir IPv4 informacija.*

## 1 patikra: ar modemas aptiktas?

Jei puslapyje rodoma **Modemas neprijungtas**:

1. Patikrinkite, ar modemo maitinimo lemputė šviečia ir modemas tvirtai įstatytas į USB prievadą.
2. Modemas gali traukti daugiau srovės, nei Raspberry Pi USB prievadas gali duoti. Stebėkite valdymo skydelio eilutę **Maitinimo šaltinis**. Jei rodoma **Įtampa per žema – naudokite galingesnį maitinimo šaltinį**, pirma ištaisykite maitinimą: [Per žema įtampa ir CPU sulėtinimas](https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/).
3. Pi įrenginyje komanda `lsusb` parodo modemą, o `mmcli -L` – ar ModemManager jį rado. HiLink modemas `mmcli` nerodomas; jis matomas kaip tinklo sąsaja `ip addr` išvestyje.

Kai modemas aptinkamas, jis puslapyje pasirodo savaime.

## 2 patikra: pasirinkite tinkamą modemo tipą

USB modemai būna dviejų tipų, o **Modemo tipas** turi atitikti jūsų modemą.

|  | **HiLink** | **Tradicinis (PPP)** |
| --- | --- | --- |
| Kaip Linux jį mato | Tinklo adapteris (pats modemas yra mažas maršrutizatorius) | Modemas, kuriuo valdo ModemManager |
| Kas prisijungia | Pats modemas, automatiškai | UAVcast-Pro, su mygtukais **Prisijungti** ir **Atjungti** |
| Huawei pavyzdys | E3372**h** | E3372**s** |

Jei HiLink modemui pasirinksite **Tradicinis (PPP)**, žurnale rodoma *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Pakeiskite **Modemo tipas** ir klaida dings.

## 3 patikra: APN, PIN ir SIM kortelė

Jei naudojate **Tradicinis (PPP)** modemą:

1. Pirmiausia palikite tuščią lauką **Prieigos taško pavadinimas (neprivaloma)**. Tada UAVcast-Pro bando numatytąjį tinklo APN ir žinomus SIM kortelės APN bei prisimena tą, kuris veikia (žurnale: *Found a working … it will be used from now on*).
2. Jei tai nepavyksta, įveskite APN, kurį operatorius nurodo mobiliesiems duomenims. Kai kuriems operatoriams reikia ir **Naudotojo vardas (neprivaloma)**, ir **Slaptažodis (neprivaloma)**.
3. Jei SIM kortelė turi PIN kodą, įveskite jį lauke **PIN kodas (neprivaloma)** arba išjunkite PIN įdėdami SIM kortelę į telefoną. Skiltyje **Modemo informacija** **Reikia atrakinti** rodo, ar SIM kortelė užrakinta.
4. Įdėkite SIM kortelę į telefoną ir patikrinkite, ar veikia mobilieji duomenys ir ar plane dar yra duomenų.

HiLink modemo APN nustatomas paties modemo žiniatinklio puslapyje, dažniausiai adresu `http://192.168.8.1`. Atidarykite jį iš Pi arba prijunkite modemą prie nešiojamojo kompiuterio.

> **UAVcast-Pro bando toliau**
>
> Tradicinis modemas prisijungia paleidimo metu ir po signalo praradimo prisijungia iš naujo pats. Jei modemas prisijungia, bet adreso negauna, UAVcast-Pro perjungia jį į raw-IP režimą ir bando dar kartą. Prieš keisdami nustatymus, palaukite minutę po paleidimo.

## 4 patikra: nustatykite modemą kaip numatytąjį maršrutą

Jei Pi taip pat prijungtas prie Wi-Fi ar Ethernet, srautas eina per sąsają su pirmenybe, o ne būtinai per modemą.

1. Eikite į **Tinklai**.
2. Skiltyje **Tinklo prioritetas** prieš skrydį pasirinkite **Modemo prioritetas (lauko režimas)**. **WiFi prioritetas (vidaus režimas)** namuose taupo mobiliuosius duomenis, bet visą srautą siunčia per Wi-Fi.
3. Skiltyje **Tinklo sąsajos** patikrinkite, ar modemo sąsaja pažymėta **Numatytoji**, o **Numatytasis šliuzas** rodo *via* modemo sąsają.

![Puslapis Tinklai su nustatytu Automatinis (sistemos numatytasis) ir sąsajų lentele, kurioje wlan0 pažymėta kaip numatytoji](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Puslapis Tinklai su aktyviu Automatinis (sistemos numatytasis) ir Wi-Fi (wlan0) kaip numatytuoju maršrutu. Maršrutui per modemą pasirinkite Modemo prioritetas (lauko režimas).*

Pi įrenginyje išbandykite vien per modemą:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Tradicinis modemas (sąsajos pavadinimas gali skirtis)
ip route                     # pirmoji eilutė su „default via“ rodo naudojamą maršrutą
```

## 5 patikra: tik lauko problemos

- **Tarptinklinis ryšys**: su SIM kortele, naudojama užsienyje, operatorius gali reikalauti įjungti tarptinklinį ryšį. Patikrinkite telefone su ta pačia SIM kortele.
- **Aprėptis**: žiūrėkite **Signalo kokybė** ir **Technologija**. Kai kurios IoT SIM kortelės veikia tik tam tikrais dažniais ar technologijomis.
- **Potinklių konfliktas**: HiLink modemai išdalija adresus `192.168.8.x`. Jei jūsų namų ar biuro tinkle taip pat naudojamas `192.168.8.0/24`, maršrutai nustoja veikti. Pakeiskite LAN ar modemo potinklį.

## Problema išlieka

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Modemo tvarkytuvė**, pridėkite `mmcli -m 0` ir `ip route` išvestį ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** nurodydami modemo modelį ir operatorių.

Susiję: [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/) · [Tinklai](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/
