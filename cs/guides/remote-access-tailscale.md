# Vzdálený přístup přes Tailscale

> Připojte se k dronu přes LTE pomocí Tailscale a UAVcast-Pro bez přesměrování portů: přihlášení přes URL nebo autorizační klíč, notebook jako GCS a vypnutí expirace klíčů.

Tailscale je VPN založená na WireGuardu. Pokud ji váš tým už používá, je to nejrychlejší způsob, jak se přes 4G dostat k dronu. Dron i notebook se připojí do stejného tailnetu a budou spolu komunikovat na adresách `100.x.y.z`.

Nemáte tailnet? VPN aplikace Fleet Manager, která je součástí vaší licence, dělá totéž bez účtu Tailscale. Viz [Lety mimo vizuální dohled přes 4G](https://docs.uavmatrix.com/cs/guides/bvlos-4g/) a [Zprovoznění flotily](https://docs.uavmatrix.com/cs/guides/fleet-onboarding/).

**Co potřebujete:** UAVcast-Pro s internetem na dronu (Wi-Fi nebo modem), účet Tailscale a klienta Tailscale na notebooku.

## 1. Přihlášení dronu do Tailscale

1. V UAVcast-Pro otevřete **Virtuální privátní síť**.

2. Nastavte **Zapnout VPN** na **Ano** a **Služby** na **Tailscale**.

3. Zvolte způsob přihlášení:

   - **Přihlášení přes web**: stiskněte **Vygenerovat přihlašovací URL**, potom **Ověřit toto zařízení** a přihlaste se svým účtem Tailscale na stránce, která se otevře.
   - **Autorizační klíč**: vytvořte klíč v administrační konzoli Tailscale, vložte ho do pole **Autorizační klíč**, volitelně nastavte **Název hostitele (nepovinné)** a stiskněte **Připojit pomocí autorizačního klíče**. Použijte to, když nastavujete drony pro jiného člověka, nebo naráz více dronů.

4. Počkejte na stav **Připojeno**. Poznamenejte si **Adresa IPv4** (100.x.y.z).

![Stránka Virtuální privátní síť s Zapnout VPN na Ano, Služby na Tailscale, záložkami Fleet Manager, Přihlášení přes web a Autorizační klíč a sekcí Informace o VPN se stavem Nepřipojeno](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtuální privátní síť se Službami nastavenými na Tailscale, před přihlášením dronu (Nepřipojeno). Po přihlášení sekce Informace o VPN ukáže podrobnosti spojení.*

> **Vypněte expiraci klíčů pro drony**
>
> Klíče zařízení v Tailscale expirují. Dron s expirovaným klíčem vypadne z tailnetu, dokud se do něj někdo znovu nepřihlásí. Pole **Vyprší** ukazuje, kdy to nastane. V administrační konzoli Tailscale vypněte expiraci klíčů u dronů, které nasazujete.

## 2. Připojení notebooku do stejného tailnetu

Nainstalujte Tailscale na notebook a přihlaste se stejným účtem nebo tailnetem. Spusťte `tailscale status`: dron musí být v seznamu. Potom:

```bash
ping <drone tailscale ip>
```

Webové rozhraní dronu otevřete na adrese `http://<drone tailscale ip>/`.

## 3. Odesílání telemetrie a videa do notebooku

1. V UAVcast-Pro přejděte na **Pozemní stanice** a stiskněte **Přidat cíl**.
2. Do pole **Cílová IP adresa nebo hostitel** zadejte IPv4 adresu **notebooku** v Tailscale (na notebooku spusťte `tailscale ip -4`).
3. Zapněte **Zapnout telemetrii** a **Zapnout video**.
4. Na firewallu notebooku povolte příchozí UDP 14550 a 5600. Windows často bere adaptér Tailscale jako veřejnou síť.

Otevřete QGroundControl nebo Mission Planner. Telemetrie přijde na UDP 14550 a video na UDP 5600.

## 4. Kontrola kvality spojení

Pole **Relé** na stránce **Virtuální privátní síť** ukazuje, zda provoz jde přes relé Tailscale. Cesta přes relé funguje, ale přidává zpoždění. Někteří mobilní operátoři nepovolují přímá spojení, proto testujte u operátora, se kterým budete létat.

## Řešení problémů

- Ping na dron nefunguje: [VPN je připojena, ale dron nedosáhne](https://docs.uavmatrix.com/cs/troubleshooting/vpn-cant-reach-drone/)
- Ping funguje, ale telemetrie chybí: [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/)
- Pokud dron později spárujete s aplikací Fleet Manager a zvolíte **Nahradit stávající VPN sítí Fleet Manager**, opustí váš tailnet a připojí se do sítě organizace.

Source: https://docs.uavmatrix.com/cs/guides/remote-access-tailscale/
