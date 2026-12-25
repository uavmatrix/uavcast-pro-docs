# VPN je připojena, ale na dron nelze dosáhnout

> VPN aplikace Fleet Manager, Tailscale nebo ZeroTier hlásí připojení, ale ping na dron nefunguje? Zkontrolujte autorizaci, síť nebo tailnet, internet a IP adresu pozemní stanice.

Dron i váš notebook hlásí, že jsou ve VPN, ale `ping` na VPN adresu dronu vyprší, webové rozhraní se přes VPN neotevře, nebo telemetrie a video nedorazí.

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Síť ZeroTier ukazuje ACCESS_DENIED, nebo žádnou IP adresu | Dron není na síti autorizován | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Dron je v pořádku, notebook nedostane adresu, nebo špatnou | Notebook se připojil k jiné síti nebo tailnetu | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale fungovala týdny, pak přestala | Platnost klíče zařízení vypršela | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN na dronu se v terénu nikdy nepřipojí | Dron nemá přes modem internet | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping funguje, ale nejdou telemetrie ani video | Cíl pozemní stanice používá špatnou IP adresu | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Kontrola 1: Autorizujte dron na síti

**ZeroTier:**

1. V UAVcast-Pro otevřete **Virtuální privátní síť**. Zkontrolujte, že **Zapnout VPN** je **Ano**, **Služby** jsou **ZeroTier** a **ID sítě** odpovídá síti z vašeho řadiče ZeroTier.
2. Podívejte se na svou síť v **Připojené sítě**. Pokud její štítek stavu ukazuje **ACCESS_DENIED**, dron se připojil, ale není autorizovaný.
3. V řadiči ZeroTier otevřete síť a autorizujte člena s ID uzlu dronu.
4. Zpět v UAVcast-Pro počkejte, až síť ukáže stav `OK` a IP adresu. Tuto adresu používáte z notebooku.

V privátní síti ZeroTier musí být každé zařízení, které se připojí (dron, notebook, tablet), jednou autorizováno v řadiči, než dostane adresu. (Sítě UAVnet jsou také privátní. UAVnet se vyřazuje, takže přejděte na VPN aplikace Fleet Manager.)

**Tailscale:** dron ukazuje **Připojeno** s **IPv4 adresou** (100.x.y.z), když je uvnitř. Pokud ukazuje **Nepřipojeno**, použijte **Přihlášení přes web → Vygenerovat přihlašovací URL**, nebo záložku **Autorizační klíč** s klíčem z administrační konzole Tailscale.

## Kontrola 2: Připojte notebook do stejné sítě

Oba konce musí být ve stejné síti ZeroTier nebo ve stejném tailnetu.

- **ZeroTier**: v notebooku se připojte ke stejnému ID sítě a notebook autorizujte také v řadiči. Ve Windows zkontrolujte ikonu ZeroTier v oznamovací oblasti, v Linuxu spusťte `sudo zerotier-cli listnetworks`. Stav musí být `OK`.
- **Tailscale**: klient Tailscale je v jednu chvíli jen v jednom tailnetu. Na notebooku spusťte `tailscale status`. Dron musí být v seznamu. Pokud není, je notebook přihlášen k jinému účtu nebo tailnetu.
- **Fleet Manager VPN**: pokud byl dron spárován s aplikací Fleet Manager a VPN, je v síti vaší organizace, ne ve vašem osobním Tailscale. Připojte notebook příkazem, který aplikace Fleet Manager uvádí v **Síť** (`tailscale up --login-server=… --authkey=…`), a spusťte jej **na notebooku, nikdy na dronu**. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).

> **Párování může nahradit VPN dronu**
>
> Když spárujete dron v aplikaci Fleet Manager s **Nahradit stávající VPN sítí Fleet Manager**, dron opustí svůj současný Tailscale a připojí se k síti organizace. Notebooky na starém tailnetu se na něj už nedostanou.

## Kontrola 3: Vypršelý klíč Tailscale

Klíče zařízení v Tailscale expirují. Když klíč dronu vyprší, dron z tailnetu vypadne, dokud se znovu nepřihlásí. Pole **Vyprší** na stránce **Virtuální privátní síť** ukazuje datum. V administrační konzoli Tailscale můžete u dronu vypnout expiraci klíče, aby uprostřed projektu nevypadl.

## Kontrola 4: Dron nejdřív potřebuje internet

VPN běží přes vlastní internetové připojení dronu. Pokud modem nemá internet, VPN se ukáže jako odpojená, nebo nikdy nedostane adresu. Nejdřív opravte spojení: [Modem 4G je připojen, ale bez internetu](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).

## Kontrola 5: Dosažitelné, ale bez dat

Pokud `ping <drone-vpn-ip>` funguje:

- **Webové rozhraní**: otevřete `http://<drone-vpn-ip>/`. Živý náhled také potřebuje, aby byl port 8889 dostupný přes VPN.
- **Telemetrie a video**: ty se posílají *z* dronu *na* adresu v **Pozemní stanice → Cílová IP adresa nebo hostitel**. Musí to být VPN adresa notebooku, ne dronu a ne Wi-Fi adresa notebooku. Pak viz [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/), nebo [Žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/).
- **Pomalé, ale funguje**: Tailscale ukazuje, že se používá **Relé**. Spojení přes relé funguje, ale přidává zpoždění. Některé mobilní sítě přímá spojení nepovolují, takže u daného operátora může být relé nejlepší možnost.

## Pořád nedosažitelné?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Správce VPN** a pošlete je na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s výstupem příkazu `zerotier-cli listnetworks` nebo `tailscale status` z dronu i z notebooku.

Související: [Nastavení VPN](https://docs.uavmatrix.com/cs/uavcast-pro/connectivity/vpn/) · [Síť aplikace Fleet Manager](https://docs.uavmatrix.com/cs/fleet-manager/network/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/
