# Simulaattori

> Käynnistä oikea ArduPilot- tai PX4-autopilotti simuloidulla kopterilla, lentokoneella, VTOL:lla, maa-ajoneuvolla tai sukellusveneellä omalla tietokoneellasi MavCraft GCS:stä ja testaa tehtäviä ennen lentoa.

**Simulaattori**-sivupaneeli ajaa oikeaa ArduPilot- tai PX4-koodia tietokoneellasi simuloidulla kulkuneuvolla. Käytä sitä oppimiseen sekä tehtävän tai turvallisuusasetuksen testaamiseen ennen lentoa.

Napsauta yläpalkin **Simulaattori**-painiketta, kun mitään kulkuneuvoa ei ole yhdistettynä, tai napsauta Lennä-karttaa hiiren oikealla painikkeella ja valitse **Simuloi täällä**.

## Aloita simuloitu kulkuneuvo

![Simulaattori-sivupaneeli: kotipaikka, ArduPilot tai PX4, kulkuneuvotyypit, malli, laiteohjelmisto, suunta, simulaation nopeus, kulkuneuvojen määrä sekä Käynnistä ja yhdistä -painike](https://docs.uavmatrix.com/fi/img/mavcraft/settings/sim-drawer.webp)

1. **Koti:** vedä kartan oranssia neulaa siihen kohtaan, josta kulkuneuvon pitäisi lähteä.
2. Valitse **ArduPilot** tai **PX4**, kulkuneuvon tyyppi ja **Malli**.
3. Valitse **Laiteohjelmisto**-versio. **Vakaa** on tavallinen valinta.
4. Napsauta **Käynnistä ja yhdistä**.

Simulaattori ladataan ensimmäisellä kerralla, muutama MB. Sen jälkeen se toimii ilman internetiä. Kulkuneuvo käyttäytyy sen jälkeen kuin oikea: armaa se, vaihda tilaa ja lähetä tehtävä.

- **Simulaation nopeus** nopeuttaa aikaa, esimerkiksi pitkän tehtävän testaamiseen.
- **Kulkuneuvot** käynnistää parven. Jokaisella kulkuneuvolla on oma tunnus, 5 m:n päässä toisistaan.
- **Tyhjennä parametrit** aloittaa oletusasetuksista sen sijaan, että aloittaisi viimeksi käytetyistä.
- **Käynnissä** luettelee kulkuneuvot, ja mukana ovat **Käynnistä uudelleen** ja **Pysäytä**.

Testataksesi suunnitelmaa avaa [Suunnittele](https://docs.uavmatrix.com/fi/mavcraft/plan/) ja valitse **Lennä simulaattorissa**. Suunnitelma lähetetään puolestasi.

> **Windows ja PX4**
>
> Windowsissa PX4 toimii WSL:ssä. Jos sinulla ei ole sitä, suorita tämä kerran PowerShellissä järjestelmänvalvojana ja käynnistä Windows uudelleen:
>
> ```powershell
> wsl --install
> ```

## Lisäasetukset

![Lisäasetukset-osio: kenttä lisäkomentoriville, jossa esimerkkinä on --rate 400, ja Käytä omaa SITL-versiota](https://docs.uavmatrix.com/fi/img/mavcraft/settings/sim-advanced.webp)

- **Lisäkomentorivi:** simulaattorille annettavat valinnat. PX4:lle kirjoita parametrit muodossa `NAME=VALUE`.
- **Käytä omaa SITL-versiota:** ajaa itse rakentamasi ohjelman. Tarvitset sen macOS:lla tai muutetulle laiteohjelmistolle.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# valitse sitten build/sitl/bin/arducopter
```

Pikaiseen tutustumiseen ilman asennusta käytä sen sijaan [demoa](https://docs.uavmatrix.com/fi/mavcraft/connections/#demo).

Source: https://docs.uavmatrix.com/fi/mavcraft/simulator/
