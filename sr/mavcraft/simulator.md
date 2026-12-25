# Simulator

> Pokrenite pravi ArduPilot ili PX4 autopilot sa simuliranim multikopterom, avionom, VTOL-om, roverom ili podmornicom na sopstvenom računaru iz MavCraft GCS-a i testirajte misije pre leta.

Panel **Simulator** pokreće pravi ArduPilot ili PX4 kod na vašem računaru, sa simuliranim vozilom. Koristite ga za učenje i za proveru misije ili bezbednosnog podešavanja pre leta.

Kliknite **Simulator** u gornjoj traci dok nijedno vozilo nije povezano, ili kliknite desnim tasterom na mapu u prikazu Let i izaberite **Simuliraj ovde**.

## Pokretanje simuliranog vozila

![Panel Simulator: početni položaj, ArduPilot ili PX4, tipovi vozila, model, firmver, pravac, brzina simulacije, broj vozila i dugme Pokreni i poveži](https://docs.uavmatrix.com/sr/img/mavcraft/settings/sim-drawer.webp)

1. **Početni položaj:** prevucite narandžastu iglicu na mapi tamo gde vozilo treba da počne.
2. Izaberite **ArduPilot** ili **PX4**, tip vozila i **Model**.
3. Izaberite verziju **Firmware**. **Stabilno** je najčešći izbor.
4. Kliknite **Pokreni i poveži**.

Simulator se prvi put preuzima, nekoliko MB. Posle toga radi i van mreže. Vozilo se tada ponaša kao pravo: armujte ga, promenite režim i otpremite misiju.

- **Brzina simulacije** ubrzava vreme, na primer za proveru duge misije.
- **Vozila** pokreću roj. Svako vozilo dobija svoj ID, a razmak između njih je 5 m.
- **Obriši parametre** pokreće simulaciju sa podrazumevanim podešavanjima, a ne sa onima iz prošlog puta.
- **Radi** prikazuje vozila, sa dugmadima **Ponovo pokreni** i **Zaustavi**.

Da proverite plan, otvorite [Plan](https://docs.uavmatrix.com/sr/mavcraft/plan/) i izaberite **Leti u simulatoru**. Plan se za vas otprema automatski.

> **Windows i PX4**
>
> Na Windows-u PX4 radi u WSL-u. Ako ga nemate, pokrenite ovu komandu jednom u PowerShell-u kao administrator i ponovo pokrenite Windows:
>
> ```powershell
> wsl --install
> ```

## Napredno

![Odeljak Napredno: polje za dodatnu komandnu liniju sa --rate 400 kao primerom i Koristi sopstveni SITL build](https://docs.uavmatrix.com/sr/img/mavcraft/settings/sim-advanced.webp)

- **Dodatna komandna linija:** opcije koje se prosleđuju simulatoru. Za PX4 upisujte parametre kao `NAME=VALUE`.
- **Koristi sopstveni SITL build:** pokreće program koji ste sami napravili. Potrebno vam je na macOS-u ili za firmver koji ste menjali.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# zatim izaberite build/sitl/bin/arducopter
```

Za brz pregled bez ikakvog podešavanja koristite [demo](https://docs.uavmatrix.com/sr/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/sr/mavcraft/simulator/
