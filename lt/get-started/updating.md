# UAVcast-Pro atnaujinimas

> Atnaujinkite UAVcast-Pro iš žiniatinklio sąsajos ar komandinės eilutės, įdiekite senesnę versiją ir sužinokite, kas išlieka po atnaujinimo: nustatymai, serverio prievadas ir įrašai.

Atnaujinkite UAVcast-Pro iš **Programa → Atnaujinti programą** žiniatinklio sąsajoje arba iš naujo paleisdami diegimo programą per SSH. Abu būdai išsaugo nustatymus, naudotojus, licenciją ir įrašus. Dronui reikia interneto ryšio, o atnaujinimui pasibaigus reikia paleisti iš naujo.

> **Niekada neatnaujinkite prieš skrydį**
>
> Atnaujinimas sustabdo visas UAVcast-Pro paslaugas, įskaitant telemetriją ir vaizdą, ir reikalauja paleisti iš naujo. Atnaujinkite ant žemės, kai dronas disarmuotas.

## Atnaujinimas iš žiniatinklio sąsajos

1. Eikite į **Programa**. Kortelėje **Atnaujinti programą** rodomos **Dabartinė versija** ir **Naujausia versija**. Kai yra naujesnė laida, pasirodo žalias pranešimas *New version … available*.
2. Palikite **Pasirinkite versiją atnaujinimui** ties naujausia versija arba pasirinkite kitą.
3. Pasirinkite **Atnaujinti į …** (arba **Atnaujinti dabar**). **Eiga** rodo parsisiuntimo ir diegimo žingsnius. Tai trunka kelias minutes, o Pi Zero 2 W ar Pi 3 – dar ilgiau.
4. Kai pasirodys juosta **Laukiama paleidimo iš naujo**, pasirinkite **Paleisti iš naujo dabar**. Įrenginys paleidžiamas iš naujo.
5. Vėl atidarykite žiniatinklio sąsają ir patikrinkite **Dabartinė versija**.

![Kortelė Atnaujinti programą su dabartine ir naujausia versija, pranešimu apie naują versiją ir mygtuku Atnaujinti](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Programa → Atnaujinti programą, kai yra naujesnė versija.*

## Atnaujinimas iš komandinės eilutės

Paleiskite diegimo programą iš naujo. Ji pakeičia programos failus ir palieka duomenų bazę:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Norėdami įdiegti konkrečią versiją, pirmiausia išvardykite versijas (šaknies teisių nereikia), tada įdiekite vieną su `-b`:

```bash
# Šiam įrenginiui prieinamos versijos
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Įdiegti konkrečią versiją
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Grįžimas prie senesnės versijos

Pasirinkite senesnę versiją lauke **Pasirinkite versiją atnaujinimui** ir atnaujinkite kaip įprasta arba naudokite `-b` komandinėje eilutėje. Naujesnėje versijoje padaryti nustatymai senesnėje gali neegzistuoti.

## Ką atnaujinimas išsaugo ir ką pakeičia

| Išsaugoma | Pakeičiama |
| --- | --- |
| Nustatymų duomenų bazė (`/opt/uavcast-pro/uavcast.db`): antžeminės stotys, kameros, modemas, VPN, naudotojai ir licencija | Programos failai `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Įrašai ir telemetrijos žurnalai | systemd paslaugų failai |
| ZeroTier ir Tailscale narystė | Sistemos paketai, nuo kurių priklauso UAVcast-Pro (atnaujinami per apt) |

Nuo UAVcast-Pro 6.5.3 pasirinktinis **Serverio prievadas**, nustatytas puslapyje Programa, atnaujinant išsaugomas. Ankstesnėse versijose jis nustatomas į 80: atnaujinus iš vienos iš jų, atidarykite žiniatinklio sąsają 80 prievade ir vėl įrašykite savo prievadą.

## Kas pasikeitė

Kiekviena laida su pakeitimais išvardyta [pakeitimų žurnale](https://docs.uavmatrix.com/lt/reference/changelog/). Prieš atnaujindami droną, kuriuo skraidote darbiniams skrydžiams, perskaitykite jį.

Source: https://docs.uavmatrix.com/lt/get-started/updating/
