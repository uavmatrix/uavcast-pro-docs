# Käyttäjät ja käyttöoikeudet

> Suojaa UAVcast-Pron verkkokäyttöliittymä ylläpitäjän kirjautumisella, lisää vain luku -käyttäjiä, jotka voivat seurata telemetriaa ja videota mutta eivät ohjata dronea, ja vaihda tai palauta salasanat.

Uudessa UAVcast-Pro-asennuksessa ei ole käyttäjiä eikä kirjautumista: jokainen, joka voi avata verkkokäyttöliittymän, saa täydet ylläpitäjän oikeudet. Kytke kirjautuminen päälle lisäämällä ylläpitäjäkäyttäjä. Sen jälkeen voit lisätä **Vain luku** -käyttäjiä tarkkailijoille, asiakkaille tai hyötykuorman operaattoreille, jotka saavat nähdä kaiken mutta eivät muuttaa mitään. Avaa **Hallinta → Käyttäjät**.

![Käyttäjät-sivu, jolla Lisää uusi käyttäjä -ikkuna on auki ja siinä käyttäjätunnus-, salasana-, vahvista salasana- ja roolikentät](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Hallinta → Käyttäjät, Lisää uusi käyttäjä -ikkuna auki.*

## Kirjautumisen käyttöönotto

1. Avaa **Käyttäjät** ja valitse **Lisää käyttäjä**.
2. Kirjoita **Käyttäjätunnus** (vähintään 3 merkkiä), **Salasana** (vähintään 6 merkkiä) ja **Vahvista salasana**.
3. Valitse **Luo käyttäjä**. Ensimmäinen käyttäjä on aina **Ylläpitäjä** (*Ensimmäisen käyttäjän on oltava ylläpitäjä*).

Tästä eteenpäin jokainen kävijä näkee kirjautumissivun. Kirjautuminen on voimassa seitsemän päivää kyseisessä selaimessa tai siihen asti, kunnes valitset sivupalkin alareunan käyttäjävalikosta **Kirjaudu ulos**.

> **Verkkokäyttöliittymä käyttää tavallista HTTP:tä**
>
> Kirjautumiset ja asetukset kulkevat salaamattomina. Se on hyvä oman lähiverkon sisällä tai [VPN](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/)-yhteyden sisällä, mutta älä koskaan ohjaa verkkokäyttöliittymän porttia internetiin.

## Roolit

| Voi… | **Ylläpitäjä** | **Vain luku** |
| --- | --- | --- |
| Nähdä sivut Yleisnäkymä, Datavirrat, Lentokontrolleri, Lentokartta, Maa-asemat ja Kamera | Kyllä | Kyllä |
| Katsoa live-videota ja telemetriaa, nähdä kojelaudat ja tallenteet | Kyllä | Kyllä |
| Muuttaa mitä tahansa asetusta | Kyllä | Ei |
| Armata, disarmata, vaihtaa tilaa, aloittaa tai tyhjentää tehtäviä | Kyllä | Ei |
| Käynnistää tai pysäyttää tallennuksia | Kyllä | Ei |
| Avata sivut Modeemi, VPN, Dynaaminen DNS, Verkot, Laivastonhallinta, Käyttäjät ja Sovellus | Kyllä | Ei (piilotettu) |

Et voi luoda **Vain luku** -käyttäjää ennen kuin ylläpitäjä on olemassa (*Luo ensin ylläpitäjä, ennen kuin lisäät vain luku -käyttäjiä*).

Verkkokäyttöliittymän vain luku -käyttäjät eivät ole sama asia kuin maa-aseman kohteen **Vain luku** -kytkin, joka estää komennot maa-asemaohjelmasta. Katso [Maa-asemat](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/).

## Salasanan vaihtaminen

Valitse **Vaihda salasana**, kirjoita **Nykyinen salasana** ja **Uusi salasana** kahdesti ja valitse **Päivitä salasana**. Salasanat tallennetaan bcrypt-tiivisteinä.

## Käyttäjän poistaminen

Valitse käyttäjän rivillä **Poista** ja vahvista.

- Et voi poistaa omaa tiliäsi, kun muita käyttäjiä on olemassa.
- Viimeisen käyttäjän poistaminen kytkee kirjautumisen taas pois päältä: *Poiston jälkeen sovellus on avoin ilman kirjautumista, kunnes uusi käyttäjä luodaan.*

## Ylläpitäjän salasana unohtui

Palautuslinkkiä ei ole, koska dronella ei ole sähköpostia eikä salasanan palautus ole itsepalvelua.

- Jos toinen ylläpitäjä pääsee vielä kirjautumaan, hän voi poistaa käyttäjäsi kohdasta **Käyttäjät** ja luoda sen uudelleen.
- Jos kukaan ylläpitäjän roolilla ei pääse kirjautumaan, ota yhteyttä tukeen osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Liitä mukaan lisenssiavaimesi (tai sähköposti, jolla ostit sen), laitteen isäntänimi tai nimi sellaisena kuin se näkyy kohdassa **Sovellus → Lisenssien hallinta → Aktivoidut laitteet**, UAVcast-Pron versio ja se, onko laitteeseen mahdollista päästä SSH:lla.

Source: https://docs.uavmatrix.com/fi/uavcast-pro/users/
