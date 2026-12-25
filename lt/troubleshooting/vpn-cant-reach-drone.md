# VPN prijungtas, bet dronas nepasiekiamas

> Fleet Manager VPN, Tailscale ar ZeroTier rodo prisijungimą, bet į droną nepavyksta ping? Patikrinkite autorizaciją, tinklą ar tailnet, internetą ir antžeminės stoties IP.

Ir dronas, ir jūsų nešiojamasis kompiuteris rodo, kad yra VPN tinkle, bet `ping` į drono VPN adresą nesulaukia atsakymo, žiniatinklio sąsaja per VPN neatsidaro arba telemetrija ir vaizdas nepasiekia.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| ZeroTier tinkle rodoma ACCESS_DENIED arba nėra IP adreso | Dronas nėra autorizuotas tinkle | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dronas veikia, bet nešiojamasis kompiuteris negauna adreso arba gauna neteisingą | Nešiojamasis kompiuteris prisijungęs prie kito tinklo ar tailnet | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale veikė kelias savaites, o paskui nustojo | Įrenginio raktas pasibaigė | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN drone lauke niekada neprisijungia | Dronas per modemą neturi interneto | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping veikia, bet telemetrijos ar vaizdo nėra | Antžeminės stoties paskirties vietoje naudojamas neteisingas IP | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/#check-5) |

## 1 patikra: autorizuokite droną tinkle

**ZeroTier:**

1. UAVcast-Pro atidarykite **Virtualus privatus tinklas**. Patikrinkite, ar **Įjungti VPN** nustatyta į **Taip**, **Paslaugos** – į **ZeroTier**, o **Tinklo ID** yra jūsų ZeroTier valdiklio.
2. Savo tinklą rasite sąraše **Prijungti tinklai**. Jei jo statuso ženklelyje rodoma **ACCESS_DENIED**, dronas prisijungė, bet nėra autorizuotas.
3. Savo ZeroTier valdiklyje atidarykite tinklą ir autorizuokite narį su drono mazgo ID.
4. Grįžę į UAVcast-Pro palaukite, kol tinklas parodys būseną `OK` ir IP adresą. Tai adresas, kurį naudosite iš nešiojamojo kompiuterio.

Privačiame ZeroTier tinkle kiekvienas prisijungiantis įrenginys (dronas, nešiojamasis kompiuteris, planšetė) turi būti kartą autorizuotas valdiklyje, kol gaus adresą. (UAVnet tinklai taip pat privatūs; UAVnet pasitraukiamas, todėl pereikite prie Fleet Manager VPN.)

**Tailscale:** dronas rodo **Prisijungta** su **IPv4 adresas** (100.x.y.z), kai yra tinkle. Jei rodoma **Neprisijungta**, naudokite **Prisijungimas per naršyklę → Generuoti prisijungimo URL** arba skirtuką **Autentifikavimo raktas** su raktu iš Tailscale administravimo konsolės.

## 2 patikra: prijunkite nešiojamąjį kompiuterį prie to paties tinklo

Abu galai turi būti tame pačiame ZeroTier tinkle arba tame pačiame tailnet.

- **ZeroTier**: nešiojamajame kompiuteryje prisijunkite prie to paties Tinklo ID ir taip pat autorizuokite nešiojamąjį kompiuterį savo valdiklyje. Windows sistemoje patikrinkite ZeroTier piktogramą sistemos dėkle; Linux sistemoje paleiskite `sudo zerotier-cli listnetworks`. Būsena turi būti `OK`.
- **Tailscale**: Tailscale klientas vienu metu būna tik viename tailnet. Nešiojamajame kompiuteryje paleiskite `tailscale status`. Dronas turi būti sąraše. Jei jo nėra, nešiojamasis kompiuteris prisijungęs prie kitos paskyros ar tailnet.
- **Fleet Manager VPN**: jei dronas susietas su Fleet Manager ir VPN, jis yra jūsų organizacijos tinkle, o ne jūsų asmeniniame Tailscale. Prijunkite nešiojamąjį kompiuterį komanda, kurią Fleet Manager pateikia skiltyje **Tinklas** (`tailscale up --login-server=… --authkey=…`), ir paleiskite ją **nešiojamajame kompiuteryje, niekada ne drone**. Žr. [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

> **Susiejimas gali pakeisti drono VPN**
>
> Kai drono susiejimo metu Fleet Manager pasirenkate **Pakeisti esamą VPN į Fleet Manager tinklą**, dronas palieka dabartinį Tailscale tinklą ir prisijungia prie organizacijos tinklo. Nešiojamieji kompiuteriai senajame tailnet nebepasieks drono.

## 3 patikra: pasibaigęs Tailscale raktas

Tailscale įrenginių raktai pasibaigia. Kai pasibaigia drono raktas, jis išeina iš tailnet, kol vėl neprisijungia. Lauke **Baigiasi** puslapyje **Virtualus privatus tinklas** rodoma data. Tailscale administravimo konsolėje drono raktų galiojimo pabaigą galite išjungti, kad jis neišeitų projekto viduryje.

## 4 patikra: dronui pirmiausia reikia interneto

VPN veikia per paties drono interneto ryšį. Jei modemas neturi interneto, VPN rodomas kaip atjungtas arba niekada negauna adreso. Pirmiausia ištaisykite ryšį: [4G modemas prijungtas, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).

## 5 patikra: pasiekiamas, bet be duomenų

Jei `ping <drone-vpn-ip>` veikia:

- **Žiniatinklio sąsaja**: atidarykite `http://<drone-vpn-ip>/`. Tiesioginei peržiūrai per VPN taip pat reikia, kad būtų pasiekiamas 8889 prievadas.
- **Telemetrija ir vaizdas**: šie duomenys siunčiami *iš* drono *į* adresą, nurodytą **Antžeminės stotys → Paskirties IP arba serveris**. Tai turi būti nešiojamojo kompiuterio VPN adresas, o ne drono ir ne nešiojamojo Wi-Fi adresas. Tada žr. [Nėra telemetrijos](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/) arba [Nėra vaizdo](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/).
- **Lėta, bet veikia**: Tailscale rodo naudojamą **Relė**. Ryšys per relę veikia, bet prideda vėlavimo. Kai kurie mobiliojo ryšio tinklai neleidžia tiesioginių ryšių, todėl relė gali būti geriausia, ką tas operatorius leidžia.

## Dronas vis dar nepasiekiamas

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **VPN tvarkytuvė** ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su `zerotier-cli listnetworks` ar `tailscale status` išvestimi iš drono ir nešiojamojo kompiuterio.

Susiję: [VPN nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/) · [Fleet Manager tinklas](https://docs.uavmatrix.com/lt/fleet-manager/network/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/
