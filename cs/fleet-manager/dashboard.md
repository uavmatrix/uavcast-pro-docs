# Nástěnka

> Přehled nástěnky aplikace Fleet Manager na první pohled: počet dronů celkem a online, počet členů týmu, seznam stavu dronů, kontrolní seznam pro začátek a nedávná aktivita.

**Nástěnka** je první stránka po přihlášení. Odpoví na tři otázky: kolik dronů je právě v provozu, které to jsou a co váš tým nedávno změnil.

![Nástěnka aplikace Fleet Manager se čtyřmi kartami statistik, seznamem stavu dronů a nedávnou aktivitou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nástěnka: čtyři karty statistik, stav dronů s baterií a GPS u každého dronu a nedávná aktivita týmu.*

## Karty statistik

| Karta | Zobrazuje |
| --- | --- |
| **Drony celkem** | Drony spárované s organizací, kterou máte otevřenou (*V této organizaci*). |
| **Online** | Drony v této organizaci, které jsou právě připojené a ozvaly se během posledních 20 sekund (*Aktuálně připojené*). |
| **Organizace** | Organizace, jejichž jste členem. |
| **Členové týmu** | Členové organizace, kterou máte otevřenou. |

Jinou organizaci zobrazíte tak, že v postranním panelu přepnete organizaci.

## Stav dronů

Seznam dronů, které jste naposledy viděli, se stavem, baterií a posledním přihlášením. Vyberte dron a otevřete jeho [stránku dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/), nebo vyberte **Zobrazit vše** a přejděte na [Flotilu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/).

## Začínáme

Nové organizace vidí dvoukrokový kontrolní seznam, dokud nejsou hotové oba kroky:

1. **Vytvořte organizaci nebo se k ní připojte** (**Přejít na Tým**)
2. **Spárujte dron (UAVcast)** (**Spárovat zařízení**), dokončeno ve chvíli, kdy organizace má alespoň jeden dron

Pro druhý krok postupujte podle [Přidání prvního dronu](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/).

## Nedávná aktivita

Posledních 10 událostí v organizaci spolu s tím, kdo je provedl. Fleet Manager mimo jiné zapisuje:

- spárování, opětovná spárování a odebrání dronů
- vytvoření a odebrání přiřazení streamů a přiřazení pozemních stanic
- pozvání a odebrání členů, změny rolí a předání vlastnictví
- zapnutí nebo vypnutí VPN

Záznam aktivity se zachová i po odebrání dronu nebo člena, takže pořád uvidíte, kdo co dělal.

Source: https://docs.uavmatrix.com/cs/fleet-manager/dashboard/
