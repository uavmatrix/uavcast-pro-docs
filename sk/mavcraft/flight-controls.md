# Ovládanie letu

> Použite gadget Ovládanie letu v zobrazení Let v MavCraft GCS na pozastavenie alebo pokračovanie vozidla, zmenu jeho výšky alebo rýchlosti, prerušenie pristátia a obnovenie zastavenej misie.

MavCraft GCS je v alfa verzii. Počítajte s chybami a príkazy počas letu dôkladne otestujte, skôr než sa na ne spoliehate.

Gadget **Ovládanie letu** je malý rad tlačidiel na zobrazení Let. Pôsobí na vozidlá, ktoré ste vybrali v paneli [Flotila](https://docs.uavmatrix.com/sk/mavcraft/fleet/), alebo na aktívne vozidlo, keď nie je nič vybraté.

## Gadget Ovládanie letu

![Rad Ovládanie letu: oranžové tlačidlo Pozastaviť, tlačidlo výšky ukazujúce 42 m so šípkou hore a dole a tlačidlo rýchlosti ukazujúce 6,5 m/s s meračom. Rad má tmavé zaoblené pozadie](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Rad je gadget na zobrazení Let. Nachádza sa v pravom hornom rohu, hneď vľavo od **+ Gadget**, a zobrazenie Let ho spustí raz na začiatku. Jeho tlačidlá ukazujú živé hodnoty: výšku a rýchlosť vozidla, ktoré ovládate.

- Odstránite ho ako každý gadget. Ak ho chcete vrátiť, zvoľte **Gadget** a potom **Ovládanie letu**. Na jedno zobrazenie Let pripadá jeden rad.
- Presúvať, upravovať štýl alebo zamknúť ho môžete ako každý iný gadget. Rad berie šírku od svojich tlačidiel a nedá sa zmeniť jeho veľkosť.
- Kliknite pravým tlačidlom na rad a zvoľte **Upraviť ovládanie letu**, aby ste pridali, odstránili alebo presunuli tlačidlá. Môžete pridať aj vlastné akčné tlačidlá, stlačované s rovnakým potvrdením ako v ovládacom paneli.
- Každý typ vozidla má vlastný zoznam: multikoptéry, lietadlá, VTOL lietadlá, rovery a lode, ponorky a ostatné vozidlá. **Obnoviť pre ...** vráti jeden zoznam na predvolené hodnoty.

Rad zobrazuje vstavané ovládacie prvky nižšie. Ovládací prvok sa zobrazí len vtedy, keď ho vybrané vozidlá môžu použiť.

| Ovládací prvok | Zobrazí sa, keď | Funguje, keď |
| --- | --- | --- |
| Pozastaviť, potom Pokračovať | Vozidlo má režim Hold | Pozastaviť: je armované a nie je pozastavené. Pokračovať: je pozastavené |
| Výška | Vozidlo dokáže meniť výšku | Je armované a lieta |
| Rýchlosť | Vozidlo dokáže meniť rýchlosť | Je armované |
| Polomer | Vozidlo je lietadlo | Vždy |
| Prerušiť pristátie | Aktívne vozidlo letí pristátie v misii | Vždy |

## Pozastavenie a pokračovanie

![Rad Ovládanie letu počas pozastavenia vozidla: tlačidlo Pozastaviť sa zmenilo na oranžové tlačidlo Pokračovať s ikonou prehrávania, za ním tlačidlo výšky s 42 m a tlačidlo rýchlosti s 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pozastaviť** zastaví vybrané vozidlá tam, kde sú. V misii **Pokračovať** misiu obnoví. Keď je vozidlo pozastavené, jeho tlačidlo Pozastaviť sa zmení na **Pokračovať** a tlačidlo zostane zvýraznené.

Tam, kde môže letový režim vozidla zastaviť na mieste, Pozastaviť ho v tom režime ponechá. V iných režimoch Pozastaviť prepne vozidlo do jeho režimu Hold. Pokračovať si vyžiada náhľad a posunutie, ako ostatné príkazy, ktoré idú do vozidla.

Pozastaviť predvolene vyžaduje druhé kliknutie. Môžete to zmeniť v **Upraviť ovládanie letu**.

## Zmena výšky

![Panel Zmeniť výšku: údaj Teraz 42 m, tlačidlo mínus, pole s 42 a jednotkou m, tlačidlo plus, riadok Nad domovskou polohou a oranžové tlačidlo s textom Prejsť na 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Kliknite na tlačidlo výšky a otvorte **Zmeniť výšku**. Panel ukazuje aktuálnu výšku ako **Teraz** a cieľovú výšku nad domovskou polohou v jednotke, ktorú používate. Nastavte ju tlačidlami **−** a **+** alebo ju napíšte, potom stlačte **Prejsť na** novú výšku. Keď je cieľ rovnaký ako aktuálna výška, panel to povie a tlačidlo je vypnuté.

Keď je vybratých viac vozidiel, panel začína od najvyššieho z nich. Príkaz ide cez rovnaký náhľad ako ostatné príkazy flotily, takže môžete každé vozidlo skontrolovať skôr, než posuniete na odoslanie.

Výšku možno nastaviť aj tak, aby sa pri každom kliknutí posunula o pevnú hodnotu, namiesto otvárania panela. Pre ňu zvoľte **Kroky** v **Upraviť ovládanie letu**.

## Zmena rýchlosti

![Panel Rýchlosť nad zemou: údaj Teraz 6,5 m/s, tlačidlo mínus, pole s 7 a jednotkou m/s, tlačidlo plus a oranžové tlačidlo s textom Nastaviť 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Kliknite na tlačidlo rýchlosti a otvorte panel rýchlosti. Pre väčšinu vozidiel má názov **Rýchlosť nad zemou**, pri lietadlách **Vzdušná rýchlosť**, a aktuálnu hodnotu ukazuje ako **Teraz**. Cieľ nastavte tlačidlami **−** a **+** alebo ho napíšte, potom stlačte **Nastaviť** s novou rýchlosťou.

Zmena rýchlosti sa prijme len v režimoch Auto alebo Guided. V každom inom režime náhľad upozorní, že sa *Neprijme v ...*, takže najprv zmeňte režim.

## Polomer (lietadlá)

Tlačidlo **Polomer** sa zobrazí len pri lietadlách. Nastavuje polomer kruhu, po ktorom lietadlá krúžia v režimoch Loiter, Guided, Return a pri krúžení v misiách. Nastavte ho aj pred vzletom.

## Krúženie nad miestom

**Krúžiť nad miestom** nie je na rade. Kliknite pravým tlačidlom na bod na mape a zvoľte **Krúžiť nad miestom…**. Karta sa spýta na polomer, smer, rýchlosť a výšku a na mape kruh ukáže obežnú dráhu, ktorú môžete potiahnutím zmeniť.

Len vozidlá, ktoré dokážu krúžiť okolo bodu, ju ponúkajú. Pri multikoptére páka plynu stále stúpa a klesá v režime kruhu, takže ju počas krúženia držte v strede. Náhľad povie, kedy vozidlo najprv v režime Guided letí do stredu a potom von na kruh.

## Prerušiť pristátie

**Prerušiť pristátie** sa zobrazí len vtedy, keď aktívne vozidlo letí časť pristátia v misii. Je to odlet a nový pokus: vozidlo stúpa na výšku prerušenia pristátia a pristátie znova preletí. Predvolene vyžaduje druhé kliknutie.

Tlačidlo sa zobrazí len pri vozidlách, ktoré dokážu odletieť, napríklad ArduPlane a QuadPlane.

## Obnovenie misie

**Obnoviť misiu** je karta na zobrazení Let. Zobrazí sa po zastavení misie, napríklad po Návrate, Pristátí alebo disarmovaní, a sleduje, kde sa vozidlo zastavilo:

- Kým je vozidlo ešte armované, karta ponúka **Pokračovať v misii od WP** a číslo bodu trasy.
- Keď je vozidlo disarmované, vyberte **Obnoviť od** bodu trasy pomocou krokovača. Karta potom môže **Nahrať misiu od WP** a napísať *Armujte vozidlo a potom spustite misiu*.
- Keď vozidlo pristane za posledným bodom trasy, karta uvedie *Pristálo za posledným bodom trasy* a spýta sa, či chcete misiu odstrániť z vozidla. **Ponechať** ju tam nechá.

Pokračovanie preskočí body trasy, ktoré už boli preletené, a zachová nastavenia vzletu, rýchlosti a kamery z plánu.

Source: https://docs.uavmatrix.com/sk/mavcraft/flight-controls/
