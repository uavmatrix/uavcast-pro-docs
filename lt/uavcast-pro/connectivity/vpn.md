# VPN

> Sujunkite droną ir antžeminę stotį į vieną privatų tinklą su Fleet Manager VPN arba savo Tailscale ar ZeroTier tinklu, kad telemetrija ir vaizdas veiktų per 4G/LTE.

Per 4G/LTE dronas gauna adresą iš mobiliojo operatoriaus, kurio antžeminė stotis nepasiekia. VPN tai išsprendžia: dronas ir antžeminė stotis prisijungia prie to paties privataus tinklo ir jame gauna fiksuotus adresus, kur bebūtų ir kokį tinklą naudotų. Šoninėje juostoje atidarykite puslapį **Virtualus privatus tinklas**.

Greičiausias būdas yra **Fleet Manager VPN**, kuris įtrauktas į jūsų UAVcast-Pro licenciją. Jei jau turite savo tailnet (Tailscale) ar ZeroTier tinklą, UAVcast-Pro gali prisijungti prie jo.

![Puslapis Virtualus privatus tinklas su įjungtu VPN, pasirinktu Tailscale, skirtuku Fleet Manager ir VPN informacija, kurioje rodoma Neprijungta](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtualus privatus tinklas su pasirinktu Tailscale drone, kuris dar nesusietas ir neprisijungęs.*

## Kurį pasirinkti?

|  | Fleet Manager VPN | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Paskyra | Jūsų Fleet Manager organizacija (įtraukta į licenciją) | Jūsų paties Tailscale paskyra | Jūsų paties ZeroTier tinklas (valdomas pačių) |
| Nustatymas drone | Vienu paspaudimu susiejant arba po susiejimo | Prisijunkite naudodami naršyklės nuorodą arba autentifikavimo raktą | Įklijuokite tinklo ID |
| Antžeminės stotys | Prisijungiama iš Fleet Manager puslapio **Tinklas**, srautai nustatomi per srautų susiejimus | Prisijunkite prie savo tailnet | Prisijunkite prie savo tinklo |
| Geriausiai tinka | Daugumai operatorių ir visiems parkams | Komandoms, kurios jau naudoja Tailscale | Komandoms, kurios jau naudoja ZeroTier |

Per šį puslapį dronas vienu metu gali būti prijungtas tik prie vieno VPN.

> **UAVnet nutraukiamas**
>
> UAVnet, UAVmatrix valdomas ZeroTier valdiklis adresu uavnet.uavmatrix.com, nutraukiamas, o vietoj jo rekomenduojama Fleet Manager. Jei jūsų dronai naudoja UAVnet tinklą, perkelkite juos į Fleet Manager VPN. Šiame puslapyje esantis mygtukas **Atidaryti UAVNet valdiklį** atidaro UAVnet.

## Fleet Manager VPN

Fleet Manager VPN yra jūsų organizacijos privatus tinklas, kurį Fleet Manager valdo per Tailscale klientą. Tailscale paskyros jums nereikia.

1. Programoje Fleet Manager atidarykite **Tinklas** ir, jei dar neįjungta, pasirinkite **Įjungti VPN tinklą**. Žr. [Tinklas ir VPN](https://docs.uavmatrix.com/lt/fleet-manager/network/).
2. [Susiekite droną](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/) ir susiejimo vedlyje palikite pažymėtą varnele **Įjungti VPN šiam dronui**. Dronas, kuris jau susietas, prisijungia iš šio puslapio skirtuko **Fleet Manager** (žr. žemiau) arba su **Siųsti į droną** Fleet Manager puslapyje **Tinklas**.
3. Kiekvieną antžeminę stotį prijunkite prie tinklo Fleet Manager puslapyje **Tinklas**: [Prijunkite antžeminę stotį](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).
4. Srautus siųskite į ją per [srauto susiejimą](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/). Fleet Manager pats prideda paskirties vietą drono puslapyje [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/).

Išsamus skrydžio paruošimo per 4G aprašymas pateiktas skyriuje [Skrydis už regimojo nuotolio per 4G](https://docs.uavmatrix.com/lt/guides/bvlos-4g/).

## Tailscale

Naudokite tai savo tailnet arba Fleet Manager VPN dronui, kuris jau susietas. UAVcast-Pro įdiegia Tailscale. Vienu iš trijų skirtukų pasirinkite, kaip dronas prisijungia.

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

**Fleet Manager**

Jei dronas [susietas su Fleet Manager](https://docs.uavmatrix.com/lt/uavcast-pro/fleet-pairing/) ir jūsų organizacijoje įjungtas VPN, pasirinkite **Prisijungti prie Fleet Manager VPN**. Prisijungimas gali užtrukti iki 30 sekundžių. Tada būsenoje rodoma **Prijungta prie Fleet Manager**.

Dar nesusieta? Skirtuke rodoma **Nesusieta su Fleet Manager**, o nuoroda veda į **Eiti į Fleet Manager susiejimą**.

Įdiekite Tailscale antžeminėje stotyje, prisijunkite prie to paties tailnet ir kaip paskirties vietą puslapyje Antžeminės stotys naudokite jos Tailscale IP (`100.x.y.z`).

Kai prisijungta, **Išjungti sąsają** išjungia Tailscale sąsają neatsijungiant, **Įjungti sąsają** ją įjungia iš naujo, o **Atsijungti** pašalina įrenginį iš tailnet.

> **Fleet Manager VPN pakeičia jūsų paties Tailscale prisijungimą**
>
> Fleet Manager VPN veikia per Tailscale su Fleet Manager savo prisijungimo serveriu. Prisijungus prie jo, dronas atsijungia nuo jūsų paties tailnet. Jei jūsų SSH sesija veikia per tą tailnet, ji nutrūks. Atlikite tai iš vietinio tinklo.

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

Vis dar nepavyksta? Žr. [VPN prijungtas, bet su dronu negalima susisiekti](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/
