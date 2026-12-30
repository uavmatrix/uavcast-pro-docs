# VPN

> Sujunkite droną ir antžeminę stotį į vieną privatų tinklą su savo Tailscale ar ZeroTier tinklu, kad telemetrija ir vaizdas veiktų per 4G/LTE.

Per 4G/LTE dronas gauna adresą iš mobiliojo operatoriaus, kurio antžeminė stotis nepasiekia. VPN tai išsprendžia: dronas ir antžeminė stotis prisijungia prie to paties privataus tinklo ir jame gauna fiksuotus adresus, kur bebūtų ir kokį tinklą naudotų. Šoninėje juostoje atidarykite puslapį **Virtualus privatus tinklas**.

UAVcast-Pro prijungia droną prie jūsų pačių **Tailscale** tailnet ar **ZeroTier** tinklo. Pasirinkite tą, kurį jau naudojate, arba tą, kurį jūsų komandai lengviausia nustatyti.

![Puslapis Virtualus privatus tinklas su įjungtu VPN, pasirinktu Tailscale ir VPN informacija, kurioje rodoma Neprijungta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualus privatus tinklas su pasirinktu Tailscale drone, kuris dar neprisijungęs.*

> **Fleet Manager nebeturi savo VPN**
>
> Fleet Manager parodo jūsų dronus gyvame žemėlapyje ir valdo juos per kiekvieno drono šifruotą ryšį, be jokio VPN nustatymo. Šis VPN puslapis skirtas tik telemetrijai ir vaizdui siųsti tiesiai į antžeminę stotį, pavyzdžiui, QGroundControl ar Mission Planner. Norėdami skraidinti susietą droną iš antžeminės stoties, žr. [Antžeminės stoties prijungimas prie Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

## Kurį pasirinkti?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Paskyra | Jūsų paties Tailscale paskyra | Jūsų paties ZeroTier tinklas (valdomas pačių) |
| Nustatymas drone | Prisijunkite naudodami naršyklės nuorodą arba autentifikavimo raktą | Įklijuokite tinklo ID |
| Antžeminės stotys | Prisijunkite prie savo tailnet | Prisijunkite prie savo tinklo |
| Geriausiai tinka | Komandoms, kurios jau naudoja Tailscale | Komandoms, kurios jau naudoja ZeroTier |

Per šį puslapį dronas vienu metu gali būti prijungtas tik prie vieno VPN.

> **UAVnet nutraukiamas**
>
> UAVnet, UAVmatrix valdomas ZeroTier valdiklis adresu uavnet.uavmatrix.com, nutraukiamas. Jei jūsų dronai naudoja UAVnet tinklą, perkelkite juos į savo Tailscale ar ZeroTier tinklą. Šiame puslapyje esantis mygtukas **Atidaryti UAVNet valdiklį** atidaro UAVnet.

## Tailscale

UAVcast-Pro įdiegia Tailscale. Vienu iš dviejų skirtukų pasirinkite, kaip dronas prisijungia.

**Prisijungimas per naršyklę**

1. Nustatykite **Įjungti VPN** į **Taip** ir skiltyje **Paslaugos** pasirinkite **Tailscale**.
2. Skiltyje **Prisijungimas per naršyklę** pasirinkite **Generuoti prisijungimo URL**, tada **Autentifikuoti šį įrenginį**.
3. Naujame skirtuke prisijunkite prie Tailscale ir patvirtinkite droną.
4. Grįžus į UAVcast-Pro būsena pasikeičia į **Prisijungta**, o rodomi **IPv4 adresas**, **Pagrindinio kompiuterio vardas** ir **Tailnet**.

**Autentifikavimo raktas**

1. [Tailscale administratoriaus konsolėje](https://login.tailscale.com/admin/settings/keys) sugeneruokite autentifikavimo raktą. Padarykite jį iš anksto patvirtintą, o jei nustatote kelis dronus, – daugkartinį.
2. UAVcast-Pro programoje pasirinkite **Tailscale**, atidarykite skirtuką **Autentifikavimo raktas**, įklijuokite raktą (`tskey-auth-…`) ir, jei norite, nustatykite **Pagrindinio kompiuterio vardas (neprivaloma)**.
3. Pasirinkite **Prisijungti su autentifikavimo raktu**.

Tai naudokite, kai po ranka nėra naršyklės, arba kai daug dronų norite nustatyti vienodai.

Įdiekite Tailscale antžeminėje stotyje, prisijunkite prie to paties tailnet ir kaip paskirties vietą puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) naudokite jos Tailscale IP (`100.x.y.z`).

Kai prisijungta, **Išjungti sąsają** išjungia Tailscale sąsają neatsijungiant, **Įjungti sąsają** ją įjungia iš naujo, o **Atsijungti** pašalina įrenginį iš tailnet.

## ZeroTier

Naudokite, jei turite savo ZeroTier tinklą, pavyzdžiui, ZeroTier Central ar savo valdiklyje.

### Prijungimas prie drono

1. UAVcast-Pro programoje eikite į puslapį **Virtualus privatus tinklas**.
2. Nustatykite **Įjungti VPN** į **Taip**.
3. Skiltyje **Paslaugos** pasirinkite **ZeroTier**.
4. Įklijuokite 16 ženklų tinklo ID į laukelį **Tinklo ID** ir pasirinkite **Prisijungti prie tinklo**.
5. Jei tinklas privatus, patvirtinkite droną savo ZeroTier valdiklyje. Tada skydelyje **ZeroTier tinklas** rodoma **Prisijungta** ir **Įrenginio IP**.

**ACCESS_DENIED** reiškia, kad narys dar nepatvirtintas.

### Prisijungimas prie antžeminės stoties

1. Antžeminės stoties kompiuteryje įdiekite [ZeroTier One](https://www.zerotier.com/download/).
2. Prisijunkite prie to paties tinklo ID: Windows ir macOS atveju iš ZeroTier piktogramos sistemos juostoje ar meniu juostoje (**Prisijungti prie naujo tinklo**); Linux atveju su `sudo zerotier-cli join <network-id>`.
3. Patvirtinkite jį savo valdiklyje ir užsirašykite gautą IP adresą.

Puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) nustatykite **Paskirties IP arba serveris** į antžeminės stoties **ZeroTier** IP. Telemetrija ir vaizdas dabar keliauja per VPN.

> **Perjungimas tarp Wi-Fi ir 4G**
>
> ZeroTier ir Tailscale seka geriausiai pasiekiamą tinklą. Galite pradėti Wi-Fi aikštelėje, o ryšys persijungs į modemą, kai Wi-Fi nebepasieks, be jokio adreso keitimo.

## Nustatymų žinynas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Įjungti VPN** | **Ne** | **Taip**, **Ne** |  |
| **Paslaugos** | **ZeroTier** | **ZeroTier**, **Tailscale** | Neaktyvu, kol neįjungtas VPN. |
| **Tinklo ID** (ZeroTier) | tuščia | 16 ženklų ZeroTier tinklo ID | Iš jūsų paties ZeroTier valdiklio. |
| **Autentifikavimo raktas** (Tailscale) | tuščia | `tskey-auth-…` |  |
| **Pagrindinio kompiuterio vardas (neprivaloma)** (Tailscale) | sistemos vardas | tekstas | Vardas, rodomas Tailscale administratoriaus konsolėje. |

## Trikčių šalinimas

| Simptomas | Ką patikrinti |
| --- | --- |
| ZeroTier rodo **ACCESS_DENIED** | Patvirtinkite narį savo ZeroTier valdiklyje. |
| Prisijungta, bet antžeminėje stotyje nėra telemetrijos | Paskirties vieta vis dar naudoja LAN IP. Naudokite antžeminės stoties VPN IP ir jos ugniasienėje leiskite UDP 14550 ir 5600. |
| *VPN informacijos nėra* | VPN išjungtas arba paslauga neveikia. Patikrinkite **Įjungti VPN** ir **Veiksmų žurnalai**. |
| Tailscale prisijungimas per naršyklę rodo *Nėra autentifikavimo URL* | Vietoj to naudokite skirtuką **Autentifikavimo raktas**. |

Sąsajos rodomos puslapyje [Tinklai](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/networks/) kaip `zt…` (ZeroTier) arba `tailscale0`, pažymėtos **VPN**.

Vis dar nepavyksta? Žr. [VPN prijungtas, bet dronas nepasiekiamas](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/
