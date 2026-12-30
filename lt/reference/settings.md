# Nustatymų žinynas

> Visi UAVcast-Pro nustatymai viename puslapyje su tiksliu pavadinimu, numatytąja reikšme ir intervalu: skrydžio valdiklis, NTRIP, antžeminės stotys, kamera, įrašai, modemas, VPN.

Visi nustatymai UAVcast-Pro žiniatinklio sąsajoje, sugrupuoti pagal puslapį, su pavadinimu taip, kaip jis rodomas programoje, ir numatytąja reikšme naujai įdiegtoje sistemoje. Puslapiai, kurie keičia nustatymus gyvai, juos pritaiko iš karto, nebent nurodyta kitaip. Funkcijų puslapiai kiekvieną sritį paaiškina plačiau; šis puslapis skirtas peržiūrai.

## Skrydžio valdiklis → Ryšys

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Ryšys įjungtas** | Įjungta | Įjungia arba išjungia skrydžio valdiklio ryšį. |
| **Ryšio tipas** | **USB** | **USB** (paties skrydžio valdiklio USB prievadas) arba **UART / Serial** (TELEM prievadas ant GPIO kontaktų ar USB–nuoseklusis kabelis). |
| **Prievadas** | **Automatinis** | Automatinis suranda skrydžio valdiklį ir seka jį, jei keičiasi įrenginio numeris. **Pasirinktinis kelias…** priima įrenginį, pavyzdžiui, `/dev/ttyAMA0`. |
| **Perdavimo sparta** | **Automatinis** | Turi sutapti su `SERIALx_BAUD` skrydžio valdiklyje. Automatinis bando 57600, 115200, 921600, 1500000, 460800, 230400 ir 500000. USB ryšiui nenaudojama. |

Mygtukai: **Automatinis aptikimas** (nuskenuoja visus prievadus ir greičius bei įrašo rezultatą), **Prisijungti**, **Perkrauti ryšį**, **Stabdyti**. Pakeitimai taikomi iš karto, be paleidimo iš naujo.

## Skrydžio valdiklis → NTRIP / RTK

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įjungti NTRIP klientą** | Išjungta |  |
| **Serverio adresas** | tuščia | NTRIP serverio pagrindinio kompiuterio vardas. |
| **Prievadas** | `2101` | Kai kurie TLS serveriai naudoja 2102 ar 443. |
| **Montavimo taškas** | tuščia | Pasirinkite su **Naršyti montavimo taškus**. |
| **Naudoti TLS (HTTPS)** | Išjungta | Serveriams, kurie reikalauja TLS. |
| **Naudotojo vardas** / **Slaptažodis** | tuščia | rtk2go.com: kaip naudotojo vardas – el. pašto adresas, slaptažodžio nereikia. |
| **Siųsti GGA į viršų** | Įjungta | Reikalinga VRS ir artimiausio montavimo taško serveriams. |
| **Siuntimo intervalas (sekundėmis)** | `10` |  |
| **Padėties šaltinis** | **Tiesioginė padėtis iš skrydžio valdiklio** | Arba **Fiksuota rankinė padėtis** (**Platuma**, **Ilguma**, **Aukštis (m)**), taip pat naudojama kaip atsarginė prieš pirmąjį GPS fiksavimą. |

## Skrydžio valdiklis → Injektoriai

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įvesties tipas** |  | **HTTP**, **UDP** arba **Nuoseklusis**. Sukūrus negalima pakeisti. |
| **MAVLink sysid** | `1` | Toks pat kaip skrydžio valdiklio. |
| **MAVLink compid** | `194` | Naudotojo duomenys. |
| **Pavadinimo priešdėlis** | tuščia | Iki 8 ASCII simbolių, pridedamų prie kiekvieno signalo pavadinimo. |
| **Dažnio riba (Hz vienam signalui)** |  | Didžiausias matavimų skaičius per sekundę kiekvienam signalo pavadinimui. |
| **Protokolas** (UDP, Nuoseklusis) |  | **Key=Value (eilutėmis)** arba **JSON** (`{name, value}`). |
| **Prievadas** / **Susiejimo adresas** (UDP) |  | Pasirinkite laisvą prievadą, pavyzdžiui, 14600. `0.0.0.0` = visos sąsajos, `127.0.0.1` = tik vietinis. |
| **Įrenginio kelias** / **Perdavimo sparta** (Nuoseklusis) |  | Pavyzdžiui, `/dev/ttyUSB0`; perdavimo sparta turi sutapti su siuntėjo. |

## Antžeminės stotys

Viena kortelė kiekvienai paskirties vietai.

| Nustatymas | Numatytoji reikšmė naujai paskirties vietai | Reikšmės ir pastabos |
| --- | --- | --- |
| **Pavadinimas** | tuščia | Iki 50 simbolių. |
| **Paskirties IP arba serveris** | tuščia | IPv4 adresas. Reikalingas, kol galima įjungti vaizdą ar telemetriją. |
| **Telemetrijos prievadas** | `14550` | 1–65535. |
| **Vaizdo prievadas** | `5600` | 1–65535. |
| **Vaizdo prievadas (kamera 2)** | tuščia (= Vaizdo prievadas + 1) | Rodomas tik tada, kai įjungtas **Dvigubas srautas**. |
| **Įjungti galinį tašką** | Įjungta | Išjungus, į šią paskirties vietą nebesiunčiama nieko: nei telemetrijos, nei vaizdo, nei garso. |
| **Įjungti vaizdą** | **Išjungta** |  |
| **Įjungti telemetriją** | **Išjungta** |  |
| **Tik skaitymui** | Išjungta | Antžeminė stotis gauna telemetriją, bet negali nieko pakeisti aparate. Taikoma nuo UAVcast-Pro 6.5.3; ankstesnėse versijose parinktis „Tik skaitymui“ neblokuoja parametrų įrašymo. |

## Kamera → Kameros nustatymai

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įjungti kamerą?** | Taip |  |
| **Pasirinkti kamerą** | Raspberry Pi kamera | Aptiktos CSI ir USB kameros. |
| **Skiriamoji geba** | 640×480 | Siūlomi tik kameros palaikomi dydžiai. |
| **Pasirinkite kadrų dažnį** | **Auto** | Kamera pati parenka. |
| **Bitų srautas:** | `0` (auto) | 0–10000 kbps. |
| **Srauto atsigavimo greitis** | **Auto** | Raktinių kadrų intervalas. Auto = vienas raktinis kadras per sekundę. Greitesni lygiai greičiau atsigauna po paketų praradimo, bet naudoja daugiau pralaidumo. |
| **Pasukimas:** / **Apvertimo nustatymai** | 0°, be apvertimo | **Horizontalus apvertimas**, **Vertikalus apvertimas**. |
| **Įjungti tiesioginę peržiūrą?** | Taip | Peržiūra šiame puslapyje ir skrydžio žemėlapyje. |
| **Pasirinktinis pipeline** | bandomasis pipeline | Pakeičia antžeminių stočių paskirties vietas. Neįrašykite priešdėlio `gst-launch-1.0`. |
| **Įjungti kamerų perjungimą RC kanalu** | Išjungta |  |
| **RC kanalas** | 7 | PWM < 1500 = kamera 1, PWM > 1500 = kamera 2. |
| **Suderinti su kameros 1 skiriamąja geba** | Išjungta | Kamera 2 filmuoja kameros 1 skiriamąja geba. |
| **Dvigubas srautas** | Išjungta | Transliuoja abi kameras tuo pačiu metu. |
| **Garsas** | Išjungta | Garsas iš mikrofono peržiūroje. |
| **Garso įrenginys** | **Automatinis (kameros mikrofonas, jei yra)** | Arba įrašymo įrenginys, arba **Bandomasis tonas (mikrofonas nereikalingas)**. |
| **Formatas** (garsas) | **Opus** | Arba [AAC](https://docs.uavmatrix.com/lt/uavcast-pro/camera/audio/#aac), skirtas transliacijos serveriams ir grotuvams be Opus palaikymo. Reikia v6.6.5 ar naujesnės versijos. |
| **Bitų srautas** (garsas) | 64 kbps |  |
| **Siųsti garsą antžeminėms stotims** | Išjungta | RTP (Opus arba AAC) kiekvienai vaizdo paskirties vietai Vaizdo prievade + 2. |

## Kamera → Įrašai → Nustatymai

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Saugojimo vieta** | **Vidinė atmintis** | USB diskas ar SSD arba **Arba kitas aplankas**. |
| **Palikti laisvos vietos** | 2 GB | 0,5–1000 GB. |
| **Kai baigiasi vieta, ištrinti seniausius įrašus** | Įjungta | Išjungta = įrašymas sustoja, kai diskas užpildytas. |
| **Ištrinti įrašus senesnius nei** | 0 dienų | 0 – įrašai laikomi, kol reikia vietos. |
| **Įrašyti automatiškai, kai armuota** | Įjungta |  |
| **Įrašyti kamerą 1** / **Įrašyti kamerą 2** | Įjungta / Įjungta | Kamera 2 – tik su dvigubu srautu. |
| **Failo ilgis** | 1 min. | 1–30 minučių vienam failui. |
| **Įrašyti telemetriją** | **Kai armuota** | **Visada, kol prisijungta** arba **Išjungta**. |

## Modemas

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įjungti mobiliojo ryšio modemą?** | Taip |  |
| **Modemo tipas** | **Tradicinis (PPP)** | Arba **HiLink**. |
| **Prieigos taško pavadinimas (neprivaloma)** | tuščia (**Automatinis**) | Palikite tuščią, kad būtų aptiktas automatiškai. |
| **Naudotojo vardas (neprivaloma)** / **Slaptažodis (neprivaloma)** | tuščia | Daugeliui operatorių nereikia nei vieno, nei kito. |
| **PIN kodas (neprivaloma)** | tuščia | SIM PIN kodas, nebent PIN užklausa išjungta. |

## Virtualus privatus tinklas

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įjungti VPN** | Ne |  |
| **Paslaugos** | **ZeroTier** | **ZeroTier** arba **Tailscale**. |
| **Tinklo ID** (ZeroTier) | tuščia | Iš jūsų ZeroTier valdiklio. |
| **Autentifikavimo raktas** / **Pagrindinio kompiuterio vardas (neprivaloma)** (Tailscale) | tuščia | Arba prisijunkite per **Prisijungimas per naršyklę**, arba po susiejimo – per skirtuką **Fleet Manager**. |

## Dinaminis DNS

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įjungti dinaminį DNS?** | Ne |  |
| **DNS sistema** | `noip` | `generic` (su **DNS URL**), `noip`, `dyndns`, `duck`. |
| Naudotojo vardas, **Slaptažodis**, **Pseudonimas** | tuščia | Iš jūsų DNS teikėjo. |

## Tinklai

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Tinklo prioritetas** | sistemos maršrutizavimas | **WiFi prioritetas (vidaus režimas)**, **Modemo prioritetas (lauko režimas)** arba **Automatinis (sistemos numatytasis)**. |

## Parko valdymas

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Įrenginio pavadinimas** | tuščia | Rodomas programoje Fleet Manager. Jei tuščia, naudojamas serverio pavadinimas. |

## Naudotojai

| Nustatymas | Reikšmės ir pastabos |
| --- | --- |
| **Vaidmuo** | **Administratorius – pilna prieiga** arba **Tik skaitymui – tik peržiūra**. Pirmasis naudotojas turi būti administratorius. |

## Programa

| Nustatymas | Numatytoji reikšmė | Reikšmės ir pastabos |
| --- | --- | --- |
| **Serverio prievadas** | `80` | 80 ar didesnis. Taiko **Pateikti ir paleisti serverį iš naujo**; adresas tampa `http://<device>:<port>/`. |
| **Kalba** | Naršyklės kalba | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tamsi tema** |  |  |
| **Žurnalavimas**: žurnalų sąrašas / laiko intervalas | **Visi žurnalai** / **Paskutinės 2 valandos** | Žr. [Žurnalų rinkimas](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/). |

**Duomenų bazė** siūlo **Kurti duomenų bazės atsarginę kopiją**, **Atkurti duomenų bazę** (`.db` failas) ir **Atstatyti duomenų bazę**, kuri ištrina visus nustatymus.

Source: https://docs.uavmatrix.com/lt/reference/settings/
