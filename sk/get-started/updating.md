# Aktualizácia UAVcast-Pro

> Aktualizujte UAVcast-Pro z webového rozhrania alebo z príkazového riadka, nainštalujte staršiu verziu a zistite, čo sa stane s nastaveniami, portom servera a nahrávkami.

Aktualizujte UAVcast-Pro cez **Aplikácia → Aktualizovať aplikáciu** vo webovom rozhraní alebo spustením inštalátora znova cez SSH. Obe možnosti zachovajú nastavenia, používateľov, licenciu a nahrávky. Dron potrebuje pripojenie na internet a po dokončení aktualizácie musíte reštartovať.

> **Nikdy neaktualizujte pred letom**
>
> Aktualizácia zastaví všetky služby UAVcast-Pro vrátane telemetrie a videa a vyžaduje reštart. Aktualizujte na zemi, keď je lietadlo disarmované.

## Aktualizácia z webového rozhrania

1. Prejdite na **Aplikácia**. Karta **Aktualizovať aplikáciu** zobrazuje **Aktuálna verzia** a **Najnovšia verzia**. Keď je k dispozícii novšie vydanie, objaví sa zelený banner *Je dostupná nová verzia …*.
2. Nechajte **Vyberte verziu na aktualizáciu** na najnovšej verzii alebo vyberte inú.
3. Vyberte **Aktualizovať na …** (alebo **Aktualizovať teraz**). **Priebeh** zobrazuje kroky sťahovania a inštalácie. Trvá to niekoľko minút, na Raspberry Pi Zero 2 W alebo Pi 3 dlhšie.
4. Keď sa objaví banner **Čaká sa na reštart**, vyberte **Reštartovať teraz**. Zariadenie sa reštartuje.
5. Otvorte webové rozhranie znova a skontrolujte **Aktuálna verzia**.

![Karta Aktualizovať aplikáciu s aktuálnou a najnovšou verziou, banner Je dostupná nová verzia a tlačidlo Aktualizovať](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikácia → Aktualizovať aplikáciu, keď je k dispozícii novšia verzia.*

## Aktualizácia z príkazového riadka

Spustite inštalátor znova. Nahradí programové súbory a databázu zachová:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Ak chcete nainštalovať konkrétnu verziu, najprv vypíšte verzie (nie je treba root), potom nainštalujte jednu s `-b`:

```bash
# Vypíše verzie dostupné pre toto zariadenie
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Nainštaluje konkrétnu verziu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Návrat k staršej verzii

Vyberte staršiu verziu v **Vyberte verziu na aktualizáciu** a aktualizujte ako zvyčajne, alebo použite `-b` na príkazovom riadku. Nastavenia vytvorené v novšej verzii nemusia v staršej existovať.

## Čo aktualizácia zachová a čo nahradí

| Zachované | Nahradené |
| --- | --- |
| Databáza nastavení (`/opt/uavcast-pro/uavcast.db`): pozemné stanice, kamera, modem, VPN, používatelia, licencia | Programové súbory v `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Nahrávky a záznamy telemetrie | Súbory služieb systemd |
| Členstvo v ZeroTier a Tailscale | Systémové balíky, na ktorých UAVcast-Pro závisí (aktualizuje ich apt) |

Od UAVcast-Pro 6.5.3 sa vlastný **Port servera** nastavený na stránke Aplikácia zachová pri aktualizácii. Staršie verzie ho pri aktualizácii vrátia na 80: po aktualizácii z jednej z nich otvorte webové rozhranie na porte 80 a port znova uložte.

## Pozrite si zmeny

Každé vydanie je uvedené so svojimi zmenami v [zozname zmien](https://docs.uavmatrix.com/sk/reference/changelog/). Pred aktualizáciou dronu, ktorý lieta na prevádzkové účely, si ho prečítajte.

Source: https://docs.uavmatrix.com/sk/get-started/updating/
