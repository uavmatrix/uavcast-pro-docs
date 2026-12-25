# Licenciu UAVcast-Pro sa nedarí aktivovať

> Oprava chýb Neplatný licenčný kľúč, Dosiahnutý maximálny počet aktivácií a Aktivácia licencie zlyhala v UAVcast-Pro: kľúč, internet, voľné sloty a vymenený hardvér.

Kľúč zadáte v **Aplikácia → Správa licencií**, kliknete na **Overiť** a namiesto **Licencia bola úspešne aktivovaná** dostanete chybu. Kým na tomto zariadení nie je aktívna licencia, každá stránka vás vráti na **Aplikácia**.

> Na aktiváciu dronu potrebujete licenciu UAVcast-Pro. Kúpte si ju v obchode UAVmatrix.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

![Stránka Aplikácia so Správou licencií, poľom licenčného kľúča, Podrobnosťami licencie a tabuľkou Aktivované zariadenia](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikácia → Správa licencií na aktivovanom zariadení: Podrobnosti licencie a tabuľka Aktivované zariadenia, pričom toto zariadenie je označené ako Aktuálne.*

| Čo vidíte | Pravdepodobná príčina | Začnite na |
| --- | --- | --- |
| Neplatný licenčný kľúč alebo neplatný formát kľúča | Preklep, medzery alebo kľúč pre iný produkt | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-1) |
| Dosiahnutý maximálny počet aktivácií | Všetky sloty zariadení na kľúči sú obsadené | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-2) |
| Fungovalo predtým, po novej SD karte alebo doske sa pýta znova | Zariadenie sa považuje za nové | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-3) |
| Aktivácia licencie zlyhala alebo sa nič nestane | Žiadny internet alebo zlý čas na zariadení | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-4) |
| Nedá sa pripojiť k licenčnej službe | Služba UAVcast-Pro na pozadí nebeží | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-5) |
| Stav licencie: Vypršaná | Licencia na určitý čas sa vyčerpala | [Kontrola 6](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/#check-6) |

## Kontrola 1: Samotný kľúč

1. Skopírujte kľúč z e-mailu s objednávkou alebo z účtu na [uavmatrix.com](https://uavmatrix.com/) a vložte ho do poľa **Licenčný kľúč**. Písanie ručne je najčastejší zdroj chýb.
2. Uistite sa, že pred kľúčom ani za ním nie sú medzery.
3. Kliknite na **Overiť**.

## Kontrola 2: Uvoľnite slot pre zariadenie

Každá licencia povoľuje pevný počet zariadení (**Povolené zariadenia**). Keď je **Zostávajúce zariadenia** 0, aktivácia zlyhá s hlásením **Dosiahnutý maximálny počet aktivácií. Najprv deaktivujte iné zariadenie alebo si zakúpte vyššiu licenciu.**

1. Na ľubovoľnom zariadení, kde je licencia aktívna, otvorte **Aplikácia → Správa licencií → Aktivované zariadenia**.
2. Nájdite zariadenie, ktoré už nepoužívate, a kliknite na **Zrušiť registráciu**. Slot sa uvoľní hneď.
3. Aktivujte nové zariadenie.

Ak sa nedostanete k žiadnemu aktivovanému zariadeniu, kontaktujte **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s licenčným kľúčom a slot vám uvoľnia. Ak chcete pridať sloty, dokúpte zariadenia k licencii na [uavmatrix.com](https://uavmatrix.com/).

## Kontrola 3: Vymenili ste SD kartu alebo dosku

Licencia je viazaná na hardvér vrátane úložného média. Nová SD karta, nový SSD alebo nová doska sa počíta ako nové zariadenie a zaberie nový slot. Starý záznam zrušte v **Aktivované zariadenia** pred presunom alebo po ňom, ako v kontrole 2. **Licencia je na tomto zariadení už aktivovaná** nie je chyba: kľúč bol na tomto zariadení už aktívny.

## Kontrola 4: Internet a čas

Aktivácia kontaktuje licenčný server UAVmatrix cez HTTPS (port 443), takže zariadenie v tom okamihu potrebuje funkčný internet.

1. Na zariadení spustite `curl -I https://uavmatrix.com`. Mali by ste dostať odpoveď HTTP, nie časový limit.
2. Ak používate mobilný modem, skontrolujte, či skutočne má internet: [Modem bez internetu](https://docs.uavmatrix.com/sk/troubleshooting/modem-no-internet/).
3. Skontrolujte dátum príkazom `date`. Zariadenie so zlými hodinami nedokáže otvoriť HTTPS spojenia. Dosky bez reálneho hodinového obvodu nastavia čas z internetu až po štarte, takže počkajte minútu po štarte a skúste znova.

## Kontrola 5: Nedá sa pripojiť k licenčnej službe

Toto hlásenie znamená, že webové rozhranie sa nedostane k službe UAVcast-Pro na pozadí, nie k internetu. Reštartujte ju a skúste znova:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Ak nezostane v stave **active (running)**, [zozbierajte záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správa licencií**.

## Kontrola 6: Vypršaná licencia

Podrobnosti licencie zobrazujú **Stav licencie:** a **Dátum vypršania:**. Vypršanú licenciu treba predĺžiť na [uavmatrix.com](https://uavmatrix.com/).

> **64-bitový operačný systém**
>
> UAVcast-Pro v6 beží iba na 64-bitovom systéme. Ak ste sa dostali až sem, systém je v poriadku; na 32-bitovom systéme inštalátor už skončí s hlásením *No installation candidate*.

## Stále to nefunguje?

[Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) s vybratou položkou **Správa licencií**. Obsahujú odpoveď licenčného servera, napríklad `code 550` pri chýbajúcich slotoch. Pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s prvými a poslednými štyrmi znakmi vášho kľúča.

Používate Fleet Manager? Licencia, ktorá sa aktivuje v poriadku, môže byť pri párovaní stále odmietnutá. Pozrite si [Párovací kód je neplatný alebo vypršal](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/).

Súvisiace: [Aktivácia licencie](https://docs.uavmatrix.com/sk/get-started/license-activation/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/
