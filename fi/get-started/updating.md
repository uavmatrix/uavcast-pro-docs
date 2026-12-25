# Päivitä UAVcast-Pro

> Päivitä UAVcast-Pro verkkokäyttöliittymästä tai komentoriviltä, asenna vanhempi versio ja katso, mitä tapahtuu asetuksille, palvelimen portille ja tallenteille.

Päivitä UAVcast-Pro verkkokäyttöliittymän kohdasta **Sovellus → Päivitä sovellus** tai ajamalla asennusohjelma uudelleen SSH:lla. Molemmat säilyttävät asetuksesi, käyttäjäsi, lisenssisi ja tallenteet. Dronella pitää olla internetyhteys, ja päivityksen päätyttyä laite täytyy käynnistää uudelleen.

> **Älä päivitä ennen lentoa**
>
> Päivitys pysäyttää kaikki UAVcast-Pro-palvelut, myös telemetrian ja videon, ja vaatii uudelleenkäynnistyksen. Päivitä maassa, kun ilma-alus on disarmattu.

## Päivitä verkkokäyttöliittymästä

1. Mene kohtaan **Sovellus**. **Päivitä sovellus** -kortissa näkyvät **Nykyinen versio** ja **Uusin versio**. Kun uudempi julkaisu on saatavilla, näkyy vihreä banneri *Uusi versio … saatavilla*.
2. Jätä **Valitse päivitettävä versio** uusimpaan versioon tai valitse toinen.
3. Valitse **Päivitä versioon …** (tai **Päivitä nyt**). **Eteneminen** näyttää lataus- ja asennusvaiheet. Tähän menee muutama minuutti, Pi Zero 2 W:llä tai Pi 3:lla pidempään.
4. Kun banneri **Uudelleenkäynnistys odottaa** ilmestyy, valitse **Käynnistä uudelleen nyt**. Laite käynnistyy uudelleen.
5. Avaa verkkokäyttöliittymä uudelleen ja tarkista **Nykyinen versio**.

![Päivitä sovellus -kortti, jossa nykyinen ja uusin versio, banneri Uusi versio saatavilla ja Päivitä-painike](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Sovellus → Päivitä sovellus, kun uudempi versio on saatavilla.*

## Päivitä komentoriviltä

Aja asennusohjelma uudelleen. Se korvaa ohjelmatiedostot ja säilyttää tietokannan:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Asentaaksesi tietyn version listaa ensin versiot (juurioikeuksia ei tarvita) ja asenna sitten yksi niistä valitsemalla `-b`:

```bash
# Listaa tälle laitteelle saatavilla olevat versiot
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Asenna tietty versio
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Palaa vanhempaan versioon

Valitse vanhempi versio kohdasta **Valitse päivitettävä versio** ja päivitä kuten tavallisesti, tai käytä komentorivillä `-b`-valitsinta. Uudemmassa versiossa tehdyt asetukset eivät ehkä ole vanhemmassa.

## Mitä päivitys säilyttää ja korvaa

| Säilyy | Korvataan |
| --- | --- |
| Asetustietokanta (`/opt/uavcast-pro/uavcast.db`): maa-asemat, kamera, modeemi, VPN, käyttäjät, lisenssi | Ohjelmatiedostot kansiossa `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Tallenteet ja telemetrialokit | systemd-palvelutiedostot |
| ZeroTier- ja Tailscale-jäsenyys | UAVcast-Pro:n tarvitsemat järjestelmäpaketit (päivittää apt) |

UAVcast-Pro 6.5.3:sta alkaen **Palvelimen portti**, jonka asetit Sovellus-sivulla, säilyy päivityksessä. Vanhemmat versiot palauttavat sen arvoon 80: kun olet päivittänyt jostakin niistä, avaa verkkokäyttöliittymä portissa 80 ja tallenna portti uudelleen.

## Katso, mitä muuttui

Jokainen julkaisu on listattu muutoksineen [muutoslokissa](https://docs.uavmatrix.com/fi/reference/changelog/). Lue se ennen kuin päivität dronen, joka lentää työtehtävissä.

Source: https://docs.uavmatrix.com/fi/get-started/updating/
