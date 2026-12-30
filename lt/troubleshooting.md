# Trikčių šalinimas

> Ištaisykite vaizdo, MAVLink heartbeat, modemo ir VPN problemas, licencijos klaidas ir Fleet Manager susiejimą. Pradėkite nuo to, ką matote, ir sekite patikras.

Pradėkite nuo simptomo. Kiekviename toliau pateikiamame puslapyje tikėtinos priežastys surikiuotos pagal tai, kaip dažnai jos pasitaiko lauke, o patikros sunumeruotos ir naudoja tikslius pavadinimus iš UAVcast-Pro ir Fleet Manager sąsajų.

> **Pirmiausia patikrinkite valdymo skydelį**
>
> Atidarykite **Valdymo skydelis** programoje UAVcast-Pro. Būsenos kortelėje visa būklė apibendrinta vienoje eilutėje (**Visos sistemos veikia įprastai** arba problemų ir įspėjimų skaičius), o kiekvienai sričiai skirta atskira eilutė: **Skrydžio valdiklis**, **Antžeminė stotis**, **Mobilusis ryšys**, **VPN**, **RTK pataisos**, **Vaizdas** ir **Maitinimo šaltinis**. Pirmoji raudona eilutė dažniausiai yra vieta, nuo kurios reikia pradėti.

![UAVcast-Pro valdymo skydelis: būsenos kortelėje 2 problemos, GPS (nėra fiksacijos) ir VPN (neprijungtas)](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Valdymo skydelis → būsenos kortelė. Eilutės su problema tampa raudonos ir įskaičiuojamos į problemų žymeklį; čia tai GPS (nėra fiksacijos) ir VPN (neprijungtas).*

## Simptomai ir priežastys

| Ką matote | Tikėtina priežastis | Kur eiti |
| --- | --- | --- |
| Telemetrija veikia, bet vaizdo sritis QGroundControl ar Mission Planner juoda | **Įjungti vaizdą** išjungtas tai antžeminei stočiai, neteisingas IP arba ugniasienė | [Nėra vaizdo antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/) |
| Vaizdas stringa, išsitepa pilkai arba atsilieka sekundėmis | Bitų srautas per didelis ryšiui arba raktiniai kadrai siunčiami per retai | [Vaizdas stringa, vėluoja ar išsitepa per 4G](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/) |
| Puslapyje **Skrydžio valdiklis** rodoma **Nėra gyvybės signalo**, **Laukiama įrenginio** arba **Nustatomas perdavimo greitis** | Kabelis, laidai, prievadas arba perdavimo sparta | [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro rodo skrydžio valdiklį kaip **Prisijungta**, o antžeminė stotis vis laukia ryšio | Telemetrija nesiunčiama antžeminei stotiai arba antžeminė stotis neklauso | [Nėra telemetrijos antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/) |
| **Kamerų nėra** lauke **Pasirinkti kamerą** | CSI kameros sistema neįdiegta, nutrūkęs juostinis kabelis arba USB kamera nematoma | [Kamera nerandama](https://docs.uavmatrix.com/lt/troubleshooting/camera-not-detected/) |
| **Neteisingas licencijos raktas**, **Pasiektas didžiausias aktyvacijų skaičius** arba **Nepavyko aktyvuoti licencijos** | Neteisingas raktas, nėra laisvos įrenginio vietos arba nėra interneto | [Licencija neaktyvuojasi](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/) |
| Modemas rodo signalą ir operatorių, bet nieko neįkrauna | APN, tinklo prioritetas arba SIM kortelės duomenys | [4G modemas prijungtas, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/) |
| Naršyklė nepasiekia `http://<device-ip>/` po diegimo | Neteisingas adresas, paslauga neveikia arba prievadas pakeistas | [UAVcast-Pro žiniatinklio sąsaja neatsidaro](https://docs.uavmatrix.com/lt/troubleshooting/web-interface-wont-open/) |
| Diegimo programa sustoja su klaida | 32 bitų OS, nėra interneto arba mažai vietos diske | [Diegimas nepavyksta](https://docs.uavmatrix.com/lt/troubleshooting/installation-fails/) |
| ZeroTier ar Tailscale rodo prijungtą ryšį, bet į droną neįmanoma pasiekti (ping arba atidaryti) | Narys nepatvirtintas, neteisingas tinklas arba antžeminė stotis nėra VPN tinkle | [VPN prijungtas, bet dronas nepasiekiamas](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/) |
| NTRIP būsena nėra **Siunčiamos pataisos**, arba pataisa niekada nepasiekia **RTK fixed** | NTRIP serverio nustatymai, GGA arba imtuvas, kuris nemoka RTK | [RTK pataisos nepasiekia](https://docs.uavmatrix.com/lt/troubleshooting/rtk-corrections-not-arriving/) |
| **Įtampa per žema – naudokite galingesnį maitinimo šaltinį** arba **Sulėtinta (dėl karščio ar maitinimo)** | Silpnas maitinimo šaltinis ar laidas, perkaitimas | [Per žema įtampa ir CPU sulėtinimas](https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/) |
| Dronas programoje Fleet Manager rodomas kaip **Neprisijungta** | Dronas neturi interneto, MQTT prievadas užblokuotas arba reikia susieti iš naujo | [Dronas Fleet Manager rodomas kaip neprisijungęs](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/) |
| **Netinkamas susiejimo kodas**, **Šio susiejimo kodo galiojimas baigėsi** arba **Licencija nepriklauso nė vienam šios organizacijos nariui** | Kodas įvestas neteisingai arba pasenęs, arba licencija priklauso asmeniui ne iš organizacijos | [Susiejimo kodas netinkamas arba pasibaigęs](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/) |

## Problema išlieka

1. [Surinkite žurnalų failus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/). Atsisiųstame archyve yra `diagnostics.txt` nuotrauka su jūsų nustatymais ir įranga, todėl palaikymo komandai nereikės jų klausti.
2. Atsiųskite failus el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** nurodydami UAVcast-Pro versiją, naudojamą įrangą ir tai, ką jau išbandėte. Taip pat galite paklausti [UAVmatrix Discord](https://discord.gg/xwqMTXh) serveryje.

Trumpi atsakymai į dažniausius klausimus pateikti [DUK](https://docs.uavmatrix.com/lt/troubleshooting/faq/) puslapyje.

Source: https://docs.uavmatrix.com/lt/troubleshooting/
