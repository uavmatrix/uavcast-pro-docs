# Flotila

> Použijte panel Flotila v pohledu Let v MavCraft GCS k výběru, ovládání a letu více dronů, k vedení formace a k odeslání jednoho plánu celé flotile.

MavCraft GCS je v alfa verzi. Počítejte s chybami a každý nový postup pečlivě vyzkoušejte, než se na něj spolehnete.

Panel **Flotila** vypisuje každé vozidlo, které jste s MavCraft GCS spárovali. Vyberte v něm jedno nebo více vozidel, pak jim posílejte příkazy, nechte je letět ve formaci nebo jim dejte stejný plán.

## Panel Flotila

![Panel Flotila v pohledu Let se čtyřmi vozidly: Kopter 1 je aktivní a armovaný ve výšce 42 m s baterií na 76 %; Kopter 2 je také armovaný a vybraný; Kopter 3 je odarmovaný v Kroužení s upozorněním na baterii; Kopter 4 je armovaný se zastaralým spojením. Lišta příkazů je dole v panelu](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Každý řádek ukazuje jedno vozidlo:

- Jeho název, u aktivního vozidla s označením **Aktivní** a korunkou.
- Jeho letový režim, výšku nad domovem a vzdálenost od domova, nebo upozornění jako *Baterie na 31 %*.
- **Armováno**, nebo **Odarmováno**, stav baterie a tečku pro spojení: zelená, když jsou data aktuální, žlutá, když jsou zastaralá, červená, když je spojení ztraceno.

V záhlaví panelu je vidět, kolik vozidel je vybráno z celkového počtu.

## Výběr a nastavení aktivního vozidla

- Kliknutím na řádek vyberete vozidlo. Shift+klik nebo Ctrl+klik přidá vozidlo do výběru.
- Dvojklikem na řádek nebo stisknutím klávesy Enter na něm nastavíte vozidlo jako **aktivní**. HUD, Nastavení a Parametry se řídí aktivním vozidlem, pokud HUD nezůstane na jednom vozidle s volbou **Ponechat HUD na tomto vozidle**.
- **Vybrat vše** vybere všechna vozidla. **Vymazat** výběr vyprázdní.
- Při dvou nebo více vybraných vozidlech pojmenujete výběr tlačítkem **Uložit jako skupinu**. Uložené skupiny se zobrazují jako štítky nad řádky: kliknutím na štítek vyberete jeho členy a jeho tlačítkem pro smazání skupinu odeberete.
- Kliknutím pravým tlačítkem na řádek otevřete jeho nabídku.

![Nabídka pravého tlačítka pro Kopter 2 v panelu Flotila: Zobrazit na mapě, Nastavit jako aktivní, Ponechat HUD na tomto vozidle, Následovat mě, Vést formaci, Nastavení, Parametry, Video, Název a barva, Ikona vozidla, Popisky vozidel, Skupiny, Režim, Návrat na start, Přistát, Zastavit a držet, Odpojit a Zrušit párování](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Nabídka má pro jedno vozidlo tyto akce:

- **Zobrazit na mapě** vycentruje mapu na vozidlo a bude ho sledovat.
- **Nastavit jako aktivní**, **Ponechat HUD na tomto vozidle**, **Nastavení**, **Parametry** a **Video**.
- **Následovat mě…** a **Vést formaci**.
- **Název a barva**, **Ikona vozidla**, **Popisky vozidel** a **Skupiny**.
- **Režim**, **Návrat na start**, **Přistát** a **Zastavit a držet**, které působí jen na toto vozidlo.
- **Odpojit** přestane naslouchat vozidlu, ale vozidlo zůstane spárované. **Zrušit párování** ho odebere z flotily.

## Ovládání výběru

Lišta příkazů dole v panelu posílá příkazy vybraným vozidlům. Když nic vybráno není, posílá je celé flotile a popisek to říká (*Příkaz, všech 4 vozidel*).

![Lišta příkazů flotily pro dvě vybraná vozidla: tlačítka Arm, Vzlet, Mise, Režim, RTL, Přistát a Disarm v řadě; pod nimi tlačítko Formace a červený pruh Podržte pro zastavení všech](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Tlačítka jsou **Arm**, **Vzlet**, **Mise**, **Režim**, **RTL**, **Přistát** a **Disarm**. **Režim** vypíše letové režimy, které všechny cíle sdílejí, a potom ty, které mají jen některé z nich.

Každý příkaz před odesláním otevře náhled. Náhled říká, co se stane s každým vozidlem, například *Přistane zde ze 40 m*, a vypíše vozidla, která budou přeskočena, a proč, například *Už odarmováno*. Výšky můžete rozestoupit, takže každé vozidlo stoupne o krok výš než předchozí, a nastavit časový rozestup v sekundách, aby vozidla startovala jedno za druhým. Posuňte pro odeslání.

**Podržte pro zastavení všech** zastaví každé armované vozidlo tam, kde je. Stiskněte a držte jednu sekundu.

## Let ve formaci

Formace má jednoho vedoucího a křídlaře. Vedoucí letí jako obvykle a křídlaři si drží svá místa kolem něj.

![Dialog Let ve formaci s Kopterem 1 jako vedoucím, vybraným tvarem V, rozestupem 15 m a výškovými vrstvami 5 m. Kopter 2 je zaškrtnutý jako křídlař ve vrstvě 1 a o 5 m výše; Kopter 3 je zaškrtnutý, ale nelétá; Kopter 4 není zaškrtnutý. Posuvník dole říká Posuňte pro start s 1 křídlařem](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Chcete-li formaci spustit:

1. Vyberte vozidla, dvě nebo více, a v liště příkazů zvolte **Formace**. Nebo klikněte pravým tlačítkem na vozidlo a zvolte **Vést formaci**.
2. Vyberte **Vedoucí**. Jako první se nabídne aktivní vozidlo.
3. Vyberte tvar: Tvar V, Řada vedle sebe, Kolona, Echelon vpravo, Echelon vlevo, Diamant, Čtverec nebo Kruh.
4. Nastavte **Rozestup**, od 5 do 200 m mezi sousedními místy, a **Výškové vrstvy**, od 0 do 20 m, aby žádní dva křídlaři nelétali ve stejné výšce.
5. Zaškrtněte křídlaře. Křídlař se musí připojit jako armované, létající vozidlo s polohou. Vozidlo, které není připravené, řekne proč, například *Nelétá*.
6. Posuňte pro start.

Od té chvíle křídlaři přejdou do režimu Guided a budou sledovat polohu a kurz vedoucího. Letět na místo, Mise, Držet, výška a rychlost odeslané skupině půjdou vedoucímu a křídlaři ho budou následovat. Návrat, Přistání a změny režimu jdou každému vozidlu. Křídlař opustí formaci, když se změní jeho režim, nebo když mu pošlete vlastní příkaz. Letadla letí v bodě před svým místem a zrychlují nebo zpomalují, aby ho udržela.

**Zastavit** v liště formace v panelu Flotila formaci ukončí a křídlaři zůstanou na místě, dokud jim nepošlete příkaz. Pokud se vedoucí ztratí nebo odarmuje, všichni křídlaři přejdou do režimu Držet.

## Odeslání jednoho plánu flotile

Na pohledu Plán tlačítko **Do flotily** na liště nástrojů pošle jeden plán více vozidlům, každému na vlastní trase. Potřebujete dvě nebo více vozidel ve flotile.

![Lišta nástrojů pohledu Plán se záložkami Mise, Geofence a Rally, tlačítky Načíst a Zapsat, tlačítkem Do flotily s ikonou skupiny a částečně viditelným tlačítkem Let](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Každé vozidlo dostane vlastní kopii plánu. Vy určíte, jak se trasy rozdělí:

- **Vedle sebe** dá každému vozidlu celý plán, posunutý do strany od sousedního, s mezerou mezi trasami.
- **Rozdělit pruhy** rozdělí body trasy, takže každé vozidlo letí svůj úsek průzkumných pruhů.

Můžete také nastavit výškový krok mezi vozidly, časový rozestup v sekundách a vzdálenost, kterou musí trasy dodržovat od sebe. Než se cokoli odešle, MavCraft trasy vůči sobě v čase zkontroluje a upozorní, pokud se dvě vozidla přiblíží blíž, než je vzdálenost, kterou mají dodržovat.

## Přidání dronu

![Záhlaví panelu Flotila: nadpis Flotila, počet 2 z 4 vybraných, odkazy Vymazat a Vybrat vše, tlačítko + Přidat a ikony minimalizace a otevření v samostatném okně](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kliknutím na **+ Přidat** v záhlaví panelu Flotila připojíte další vozidlo vedle těch, která jsou už připojená. Zadejte jeho Connect ID, UDP port, adresu TCP nebo port USB. Stejný formulář otevře **Přidat vozidlo** ve vysouvacím panelu Připojení.

Vozidla, která MavCraft na spojení slyší, ale nejsou ve flotile, se objeví v sekci **Spatřeno nové vozidlo**. Příkazy dostanou jen vozidla, která jste přidali. Vozidlo, které sdílí ID systému s jiným vozidlem, vás požádá, abyste mu dali nové ID.

## Minimalizace a samostatné okno

Záhlaví panelu Flotila má také dvě tlačítka:

- **Minimalizovat** přesune flotilu do navigace.
- **Otevřít flotilu v samostatném okně** zobrazí panel v odděleném okně. Výběr a nastavení sledování zůstávají sladěné mezi hlavním oknem a oknem Flotila.

Ovládání za letu, které působí na vybraná vozidla, najdete v [Ovládání letu](https://docs.uavmatrix.com/cs/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/cs/mavcraft/fleet/
