# Aktualizace UAVcast-Pro

> Aktualizujte UAVcast-Pro z webového rozhraní nebo z příkazové řádky, nainstalujte starší verzi a zjistěte, co se stane s nastavením, portem serveru a záznamy.

Aktualizujte UAVcast-Pro přes **Aplikace → Aktualizovat aplikaci** ve webovém rozhraní, nebo spuštěním instalátoru znovu přes SSH. Obojí zachová nastavení, uživatele, licenci i záznamy. Dron potřebuje přístup k internetu a po dokončení aktualizace musíte restartovat.

> **Nikdy neaktualizujte těsně před letem**
>
> Aktualizace zastaví všechny služby UAVcast-Pro, včetně telemetrie a videa, a vyžaduje restart. Aktualizujte na zemi, když je dron odarmovaný.

## Aktualizace z webového rozhraní

1. Přejděte na **Aplikace**. Karta **Aktualizovat aplikaci** ukazuje **Aktuální verzi** a **Nejnovější verzi**. Když je k dispozici novější vydání, objeví se zelený banner *Je dostupná nová verze …*.
2. Nechte **Vyberte verzi k aktualizaci** na nejnovější verzi, nebo vyberte jinou.
3. Vyberte **Aktualizovat na …** (nebo **Aktualizovat nyní**). **Průběh** ukazuje kroky stahování a instalace. Trvá to několik minut, na Pi Zero 2 W nebo Pi 3 déle.
4. Až se objeví banner **Čeká na restart**, vyberte **Restartovat nyní**. Zařízení se restartuje.
5. Otevřete webové rozhraní znovu a zkontrolujte **Aktuální verzi**.

![Karta Aktualizovat aplikaci s aktuální a nejnovější verzí, bannerem Je dostupná nová verze a tlačítkem Aktualizovat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikace → Aktualizovat aplikaci, když je k dispozici novější verze.*

## Aktualizace z příkazové řádky

Spusťte instalátor znovu. Nahradí programové soubory a databázi ponechá:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Chcete-li nainstalovat konkrétní verzi, nejdřív vypište verze (root nepotřebujete) a pak jednu nainstalujte přepínačem `-b`:

```bash
# Vypište verze dostupné pro toto zařízení
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Nainstalujte konkrétní verzi
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Návrat na starší verzi

Vyberte starší verzi v **Vyberte verzi k aktualizaci** a aktualizujte jako obvykle, nebo použijte `-b` v příkazové řádce. Nastavení vytvořená v novější verzi nemusí ve starší existovat.

## Co aktualizace zachová a co nahradí

| Zachováno | Nahrazeno |
| --- | --- |
| Databáze nastavení (`/opt/uavcast-pro/uavcast.db`): pozemní stanice, kamera, modem, VPN, uživatelé, licence | Programové soubory v `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Záznamy a logy telemetrie | Soubory služeb systemd |
| Členství v ZeroTier a Tailscale | Systémové balíčky, na kterých UAVcast-Pro závisí (aktualizuje apt) |

Od UAVcast-Pro 6.5.3 se vlastní **Port serveru** nastavený na stránce Aplikace při aktualizaci zachová. Starší verze ho vracely na 80. Po aktualizaci z některé z nich otevřete webové rozhraní na portu 80 a port znovu uložte.

## Co se změnilo

Každé vydání má svůj seznam změn v [seznamu změn](https://docs.uavmatrix.com/cs/reference/changelog/). Přečtěte si ho, než budete aktualizovat dron, který létá provozně.

Source: https://docs.uavmatrix.com/cs/get-started/updating/
