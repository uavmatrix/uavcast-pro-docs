# Paneli podešavanja

> Šta radi svaki panel podešavanja MavCraft GCS-a, sa vodičem sa slikama za svaki odeljak: vozilo, izlazi, provera pre leta, bezbednost, poruke i upozorenja, video, Idi uživo, mapa i podešavanja aplikacije.

Podešavanja se otvaraju u panelima. Paneli vozila nalaze se na **desnoj ivici** prikaza Let, sa po jednim tabom za svaki panel. Paneli aplikacije su na **levoj traci**. Svako podešavanje je na najviše tri klika.

![Panel Vozilo otvoren na desnoj strani prikaza Let](https://docs.uavmatrix.com/sr/assets/images/drawer-vehicle-4ee9c5c23a5321fda0c1de08313f30e9.webp)

[Idi uživoStrimujte na YouTube, Twitch, Facebook ili SRT prijemnik, korak po korak.](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/)[VideoPronađite strim, HUD preko videa, dekodiranje i snimci.](https://docs.uavmatrix.com/sr/mavcraft/settings/video/)[Izlaz HUD-aPošaljite video sa HUD-om na OBS, VLC ili drugi program.](https://docs.uavmatrix.com/sr/mavcraft/settings/hud-output/)[Vozilo, izlazi i provera pre letaArmovanje, promena režima, pomeranje servo izlaza i releja i kontrolna lista.](https://docs.uavmatrix.com/sr/mavcraft/settings/vehicle/)[BezbednostŠta vozilo radi pri niskom nivou baterije ili izgubljenoj vezi, i geoograda.](https://docs.uavmatrix.com/sr/mavcraft/settings/safety/)[Poruke i upozorenjaIskačuće poruke, glas, nivoi upozorenja i sopstvena pravila upozorenja.](https://docs.uavmatrix.com/sr/mavcraft/settings/messages-and-alerts/)[MapaDobavljači mape, 3D prikaz, mape van mreže i API ključevi.](https://docs.uavmatrix.com/sr/mavcraft/settings/map/)[Slojevi mapeVazdušni prostor, vremenske prilike, ADS-B saobraćaj, oznake i linije pravca.](https://docs.uavmatrix.com/sr/mavcraft/settings/map-overlays/)[Aplikacija, zapisi i pomoćTema, jezik, jedinice, ažuriranja, zapisi letova i dijagnostika.](https://docs.uavmatrix.com/sr/mavcraft/settings/app/)

## Rad sa panelom

- **Otvorite** panel klikom na njegov tab. Kliknite tab ponovo ili pritisnite **Esc** da ga zatvorite. Pritisak van panela koji nije zakačen takođe ga zatvara.
- **Zakačite** panel ikonicom **Pin**, pa ostaje otvoren dok koristite mapu.
- **Promenite širinu** panela prevlačenjem njegove unutrašnje ivice. Dvostruki klik na ivicu vraća podrazumevanu širinu.
- **Skupi sve** ili **Proširi sve** sažimaju ili otvaraju sve odeljke dvema ikonama na vrhu panela podešavanja.
- **Pročitaj više** u otvorenom odeljku otvara vodič za taj odeljak u vašem pregledaču.
- Upozorenje u panelu navedeno je na vrhu, sa dugmetom koje vodi do panela koji ga popravlja.

> **savet**
>
> Pritisnite **Ctrl+K** (**⌘K** na Macu) i upišite šta tražite. Podešavanja se pronalaze po imenu, a pravi panel i odeljak se otvaraju sami.

## Vozilo

Tab **Vozilo** služi za vozilo ispred vas: armovanje, poletanje, povratak, sletanje i promenu režima leta, proveru stanja i otvaranje stranica za podešavanje. Pogledajte [Vozilo](https://docs.uavmatrix.com/sr/mavcraft/settings/vehicle/).

## Izlazi

Tab **Izlazi** ručno pomera servo izlaze i prebacuje releje, za hvatač, svetlo ili okidač kamere. Pogledajte [Izlazi](https://docs.uavmatrix.com/sr/mavcraft/settings/vehicle/#outputs).

## Provera pre leta

Tab **Provera pre leta** prikazuje kontrolnu listu pre leta, sa proverama koje MavCraft radi za vas i proverama koje sami štiklirate. Pogledajte [Provera pre leta](https://docs.uavmatrix.com/sr/mavcraft/settings/vehicle/#preflight).

## Bezbednost

Tab **Bezbednost** podešava failsafe-ove: šta vozilo radi kad je baterija niska, kad se izgubi radio ili stanica na zemlji, ili kad dođe do geoograde. Pogledajte [Bezbednost](https://docs.uavmatrix.com/sr/mavcraft/settings/safety/).

## Poruke i upozorenja

Tab **Poruke i upozorenja** određuje kako saznajete za probleme: iskačuće poruke, glas, nivoe upozorenja i vaša pravila. Pogledajte [Poruke i upozorenja](https://docs.uavmatrix.com/sr/mavcraft/settings/messages-and-alerts/).

## Video

Tab **Video** određuje odakle dolazi video, kako se prikazuje, snima i šalje dalje.

- [Video](https://docs.uavmatrix.com/sr/mavcraft/settings/video/): izvor, HUD preko videa, dekodiranje i snimci.
- [Idi uživo](https://docs.uavmatrix.com/sr/mavcraft/settings/go-live/): strimovanje na YouTube, Twitch, Facebook ili SRT prijemnik.
- [Izlaz HUD-a](https://docs.uavmatrix.com/sr/mavcraft/settings/hud-output/): slanje videa sa HUD-om drugim programima.

## Mapa

![Panel Mapa sa zatvorenim odeljcima](https://docs.uavmatrix.com/img/mavcraft/drawer-map.webp)

Tab **Mapa** kontroliše mapu i ono što je na njoj iscrtano.

- [Mapa](https://docs.uavmatrix.com/sr/mavcraft/settings/map/): dobavljač, 3D prikaz, sintetička vizija, mape van mreže, API ključevi i keš pločica.
- [Slojevi mape](https://docs.uavmatrix.com/sr/mavcraft/settings/map-overlays/): vazdušni prostor, vremenske prilike, vazdušni saobraćaj, linije pravca, oznake, podrazumevana podešavanja za planiranje i okvir sa informacijama o kursoru.

## Status

Tab **Status** navodi svaku vrednost koju vozilo šalje uživo. Označite vrednost zvezdicom da je dodate u gadžet **Brze vrednosti**, ili je dodajte iz samog gadžeta. Pogledajte [Gadžeti](https://docs.uavmatrix.com/sr/mavcraft/gadgets/#quick-values).

## Deli

Tab **Deli** pravi privatnu veb vezu, šifrovanu od kraja do kraja, za ovu mapu i vozila koja izaberete. Svako sa vezom može da gleda u pregledaču, a niko ko gleda ne može ništa da upravlja. Birate naslov, vozila, šta se deli, kvalitet videa, koliko dugo veza važi i koliko ljudi može da gleda.

Pogledajte [Deljenje veze i privatnost](https://docs.uavmatrix.com/sr/mavcraft/share/) za to kako sve radi i šta se čuva, a šta ne.

## Paneli aplikacije

Leva traka sadrži panele za celu aplikaciju.

- **Veze:** otvaraju se iz čipa za vezu u gornjoj traci. Pogledajte [Veze](https://docs.uavmatrix.com/sr/mavcraft/connections/).
- **Zapisi:** zapisi letova na ovom računaru, sa reprodukcijom. Pogledajte [Zapisi](https://docs.uavmatrix.com/sr/mavcraft/settings/app/#logs).
- **Aplikacija:** tema, jezik, jedinice, dodaci, ažuriranja i [AI asistent](https://docs.uavmatrix.com/sr/mavcraft/ai-assistant/). Pogledajte [Aplikacija](https://docs.uavmatrix.com/sr/mavcraft/settings/app/).
- **Pomoć:** dijagnostika za podršku, veze i prečice. Pogledajte [Pomoć](https://docs.uavmatrix.com/sr/mavcraft/settings/app/#help).

Source: https://docs.uavmatrix.com/sr/mavcraft/settings/
