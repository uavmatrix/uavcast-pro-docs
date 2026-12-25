# VPN je pripojená, ale k dronu sa nedá dostať

> VPN Fleet Manager, Tailscale alebo ZeroTier hlási pripojenie, ale nedá sa na dron pingnúť? Skontrolujte autorizáciu, sieť alebo tailnet, internet a IP pozemnej stanice.

Dron aj váš notebook hlásia, že sú vo VPN, ale `ping` na VPN adresu dronu vyprší na časovom limite, webové rozhranie sa cez VPN neotvorí alebo telemetria a video nedorazia.

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Sieť ZeroTier hlási ACCESS_DENIED alebo nemá IP adresu | Dron nie je na sieti autorizovaný | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dron je v poriadku, notebook nedostane adresu alebo dostane zlú | Notebook sa pripojil k inej sieti alebo tailnetu | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale fungoval týždne, potom prestal | Kľúč zariadenia expiroval | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN na drone sa v teréne nikdy nepripojí | Dron nemá internet cez modem | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping funguje, ale nie telemetria alebo video | Cieľ pozemnej stanice používa zlú IP adresu | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Kontrola 1: Autorizujte dron v sieti

**ZeroTier:**

1. V UAVcast-Pro otvorte **Virtuálna privátna sieť**. Skontrolujte, že **Zapnúť VPN** je **Áno**, **Služby** je **ZeroTier** a **ID siete** je to z vášho radiča ZeroTier.
2. V časti **Pripojené siete** pozrite svoju sieť. Ak jej stavová značka hlási **ACCESS_DENIED**, dron sa pripojil, ale nie je autorizovaný.
3. V radiči ZeroTier otvorte sieť a autorizujte člena s ID uzla dronu.
4. Vráťte sa do UAVcast-Pro a počkajte, kým sieť zobrazí stav `OK` a IP adresu. Túto adresu použijete z notebooku.

V privátnej sieti ZeroTier musí byť každé zariadenie, ktoré sa pripojí (dron, notebook, tablet), raz autorizované v radiči, skôr než dostane adresu. (Siete UAVnet sú tiež privátne; UAVnet sa vyraďuje, preto prejdite na VPN služby Fleet Manager.)

**Tailscale:** dron zobrazí **Pripojené** s **Adresa IPv4** (100.x.y.z), keď je v sieti. Ak hlási **Nepripojené**, použite **Webové prihlásenie → Vygenerovať prihlasovací odkaz** alebo záložku **Autentifikačný kľúč** s kľúčom z admin konzole Tailscale.

## Kontrola 2: Dajte notebook do rovnakej siete

Obe strany musia byť v tej istej sieti ZeroTier alebo v tom istom tailnete.

- **ZeroTier**: v notebooku sa pripojte k rovnakému ID siete a autorizujte notebook aj vo svojom radiči. V systéme Windows skontrolujte ikonu ZeroTier v systémovej lište; v Linuxe spustite `sudo zerotier-cli listnetworks`. Stav musí byť `OK`.
- **Tailscale**: klient Tailscale je naraz len v jednom tailnete. Na notebooku spustite `tailscale status`. Dron musí byť v zozname. Ak nie je, notebook je prihlásený do iného účtu alebo tailnetu.
- **VPN služby Fleet Manager**: ak bol dron spárovaný s Fleet Manager a VPN, je v sieti organizácie, nie vo vašom osobnom Tailscale. Pripojte notebook príkazom, ktorý Fleet Manager zobrazí v časti **Sieť** (`tailscale up --login-server=… --authkey=…`), a spustite ho **na notebooku, nikdy na drone**. Pozrite si [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

> **Spárovanie môže nahradiť VPN dronu**
>
> Ak v Fleet Manager spárujete dron s možnosťou **Nahradiť existujúcu VPN sieťou Fleet Managera**, dron opustí svoju súčasnú sieť Tailscale a pripojí sa k sieti organizácie. Notebooky na starom tailnete sa k nemu už nedostanú.

## Kontrola 3: Expirovaný kľúč Tailscale

Kľúče zariadení v Tailscale expirujú. Keď kľúč dronu expiruje, dron vypadne zo siete tailnet, kým sa znova neprihlási. Pole **Vyprší** na stránke **Virtuálna privátna sieť** ukazuje dátum. V admin konzole Tailscale môžete pre dron vypnúť expiráciu kľúča, aby nevypadol uprostred projektu.

## Kontrola 4: Dron potrebuje najprv internet

VPN beží cez vlastné internetové pripojenie dronu. Ak modem nemá internet, VPN sa zobrazí ako odpojená alebo nikdy nedostane adresu. Najprv opravte spojenie: [Modem bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).

## Kontrola 5: Dosiahnuteľné, ale bez dát

Ak `ping <drone-vpn-ip>` funguje:

- **Webové rozhranie**: otvorte `http://<drone-vpn-ip>/`. Živý náhľad potrebuje cez VPN aj port 8889.
- **Telemetria a video**: tieto sa posielajú *z* dronu *na* adresu v **Pozemné stanice → Cieľová IP adresa alebo hostiteľ**. Musí to byť VPN adresa notebooku, nie dronu a nie Wi-Fi adresa notebooku. Potom pozrite [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/) alebo [Žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/).
- **Pomaly, ale funguje**: Tailscale zobrazuje **Relé** v použití. Spojenie cez relé funguje, ale pridáva oneskorenie. Niektoré mobilné siete nepovoľujú priame spojenia, takže relé môže byť u daného operátora najlepšie, čo dostanete.

## Stále nedosiahnuteľné?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správca VPN** a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s výstupom príkazov `zerotier-cli listnetworks` alebo `tailscale status` z dronu aj z notebooku.

Súvisiace: [Nastavenia VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/) · [Sieť Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/network/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/vpn-cant-reach-drone/
