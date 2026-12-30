# Simulator

> Pokrenite pravi ArduPilot ili PX4 autopilot sa simuliranim multikopterom, avionom, VTOL-om, roverom ili podmornicom na svom računalu iz aplikacije MavCraft GCS i isprobajte misije prije leta.

Bočna ploča **Simulator** pokreće pravi ArduPilot ili PX4 kod na vašem računalu sa simuliranim vozilom. Koristite je za učenje i za isprobavanje misije ili sigurnosne postavke prije nego što s njom poletite.

Kliknite **Simulator** u gornjoj traci dok nijedno vozilo nije povezano ili desnom tipkom miša kliknite kartu prikaza Let i odaberite **Simuliraj ovdje**.

## Pokretanje simuliranog vozila

![Bočna ploča Simulator: početni položaj, ArduPilot ili PX4, vrste vozila, model, firmver, smjer, brzina simulacije, broj vozila i gumb Pokreni i poveži](https://docs.uavmatrix.com/hr/img/mavcraft/settings/sim-drawer.webp)

1. **Početni položaj:** povucite narančastu iglicu na karti na mjesto s kojeg vozilo treba krenuti.
2. Odaberite **ArduPilot** ili **PX4**, vrstu vozila i **Model**.
3. Odaberite verziju u polju **Firmver**. Uobičajena je **Stabilno**.
4. Kliknite **Pokreni i poveži**.

Simulator se prvi put preuzima, nekoliko MB. Nakon toga radi izvan mreže. Vozilo se tada ponaša kao pravo: armirajte ga, promijenite način, učitajte misiju.

- **Brzina simulacije** ubrzava vrijeme, na primjer za isprobavanje duge misije.
- **Vozila** pokreću roj. Svako vozilo dobiva vlastiti ID, a vozila su međusobno udaljena 5 m.
- **Obriši parametre** pokreće od zadanih postavki umjesto onih iz prošlog puta.
- **Pokrenuto** navodi vozila, s **Ponovno pokreni** i **Zaustavi**.

Za isprobavanje plana otvorite [Plan](https://docs.uavmatrix.com/hr/mavcraft/plan/) i odaberite **Leti u simulatoru**. Plan se učitava za vas.

> **Windows i PX4**
>
> Na Windowsu PX4 radi u WSL-u. Ako ga nemate, jednom pokrenite ovo u PowerShellu kao administrator i ponovno pokrenite Windows:
>
> ```powershell
> wsl --install
> ```

## Napredno

![Odjeljak Napredno: polje za dodatni naredbeni redak s primjerom --rate 400 i opcija Koristi vlastitu SITL izgradnju](https://docs.uavmatrix.com/hr/img/mavcraft/settings/sim-advanced.webp)

- **Dodatna naredba:** opcije koje se prosljeđuju simulatoru. Za PX4 parametre upisujte kao `NAME=VALUE`.
- **Koristi vlastitu SITL izgradnju:** pokreće program koji ste sami izgradili. Potrebno je na macOS-u ili za firmver koji ste promijenili.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# zatim odaberite build/sitl/bin/arducopter
```

Za brz pregled bez ikakvog postavljanja koristite [demo](https://docs.uavmatrix.com/hr/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/hr/mavcraft/simulator/
