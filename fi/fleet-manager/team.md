# Kutsu tiimisi

> Kutsu lentäjät, operaattorit ja asiakkaat Fleet Manager -organisaatioosi sähköpostilla, vaihda roolit, peruuta kutsut ja siirrä omistajuus.

Jokainen henkilö kirjautuu sisään omalla UAVmatrix-tilillään ja saa organisaatioosi roolin: **ylläpitäjä** tai **katselija** (omistajia on aina yksi). Fleet Manager ei rajoita jäsenten määrää, eikä jäsenet kuluta lisenssejä. Katso tarkat oikeudet kohdasta [Roolit ja käyttöoikeudet](https://docs.uavmatrix.com/fi/fleet-manager/team/roles-and-permissions/).

Tämä tapahtuu kohdassa **Tiimi** (sivun otsikko **Tiimin hallinta**). Omistajat ja ylläpitäjät voivat hallita jäseniä. Katselijat näkevät vain jäsenluettelon.

![Tiimin hallinta -sivu, jolla luetellaan organisaation jäsenet rooleineen ja odottavat kutsut](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Tiimin hallinta operaattorille, jolla on 13 jäsentä: yksi omistaja, neljä ylläpitäjää ja kahdeksan katselijaa.*

## Jäsenen kutsuminen

1. Valitse kohdassa **Tiimi** **Kutsu jäsen**.
2. Valitse ikkunassa **Kutsu tiimin jäsen** henkilön **Sähköpostiosoite**, **Organisaatio** (jos hallitset useampaa) ja **Rooli**: **Ylläpitäjä** tai **Katselija**.
3. Valitse **Lähetä kutsu**.

![Kutsu tiimin jäsen -ikkuna, jossa ovat sähköpostiosoite, organisaatio ja roolikentät](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Kutsu tiimin jäsen -ikkuna, jossa Rooli on asetettu arvoon Katselija asiakasyhteyshenkilölle.*

Fleet Manager lähettää kutsulinkin sähköpostilla. Kutsu näkyy kohdassa **Odottavat kutsut**, kunnes se hyväksytään, ja vanhenee **7 päivän** kuluttua. Samaan sähköpostiosoitteeseen ei voi lähettää toista kutsua, jos sillä on jo odottava kutsu: peruuta vanha ensin.

> **Kutsu sillä sähköpostiosoitteella, jolla lisenssit on ostettu**
>
> Jos tällä henkilöllä on UAVcast-Pro-lisenssejä dronejä varten, jotka haluat parittaa, kutsu sama sähköpostiosoite, jota hän käytti UAVmatrix-kaupassa. Fleet Manager yhdistää lisenssien omistajat jäseniin sähköpostin perusteella. Katso [Lisenssit](https://docs.uavmatrix.com/fi/fleet-manager/licenses/).

## Kutsun hyväksyminen

Kutsuttu henkilö avaa linkin sähköpostista. Kutsusivulla näkyvät organisaatio, **Kutsu lähetetty osoitteeseen** ja **Roolisi** sekä lyhyt kuvaus roolista.

- Jos olet jo kirjautunut sisään: valitse **Hyväksy kutsu**.
- Jos et ole kirjautunut sisään: valitse **Kirjaudu sisään** kohdan **Kirjaudu sisään hyväksyäksesi tämän kutsun** alta. Uudet käyttäjät valitsevat **Luo tili**, joka avaa UAVmatrix-rekisteröitymisen sähköpostiosoite valmiina, ja palaavat kutsuun sen jälkeen.

![Kutsusivu, jolla on organisaation nimi, kutsutun sähköposti, roolin kuvaus ja painike Hyväksy kutsu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Kutsusivu kutsutun näkemänä: Roolisi Katselija, pelkkä katseluoikeus dronejen ja parven tietoihin sekä painike Hyväksy kutsu.*

Jos sivulla lukee **Kutsu on vanhentunut**, **Kutsu on jo käytetty** tai **Olet jo jäsen**, pyydä omistajaa tai ylläpitäjää lähettämään uusi kutsu tai kirjaudu vain sisään.

## Jäsenen roolin vaihtaminen

Avaa jäsenen vieressä oleva valikko ja valitse **Vaihda rooli → Ylläpitäjä** tai **Katselija**. Muutos tulee voimaan heti, mutta jäsen saattaa joutua lataamaan sivun uudelleen nähdäkseen sen. Ylläpitäjät voivat vaihtaa muiden ylläpitäjien roolin. Omistajan roolia ei voi vaihtaa kukaan: sen sijaan [siirrä omistajuus](https://docs.uavmatrix.com/fi/fleet-manager/team/#transfer-ownership).

![Jäsenen toimintovalikko: Vaihda rooli, Siirrä omistajuus ja Poista jäsen](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Omistajan avaama jäsenvalikko, jossa näkyvät Vaihda rooli, Siirrä omistajuus ja Poista jäsen.*

## Jäsenen poistaminen tai kutsun peruminen

- **Jäsenen poistaminen:** avaa jäsenen valikko ja valitse **Poista jäsen**. Hän menettää pääsyn heti. Omistajaa ei voi poistaa.
- **Kutsun peruminen:** valitse kohdassa **Odottavat kutsut** **Peruuta**. Linkki lakkaa toimimasta.

> **Ei vahvistusvaihetta**
>
> **Poista jäsen** ja **Siirrä omistajuus** toimivat heti, kun valitset ne. Tarkista nimi ennen napsauttamista.

Jäsenen poistaminen ei koske dronejä. Jos henkilö kuitenkin omistaa lisenssit dronejä, jotka haluat parittaa myöhemmin, niiden paritus epäonnistuu, kunnes hän on taas jäsen.

## Omistajuuden siirto

Vain omistaja voi tehdä tämän. Avaa sen jäsenen valikko, joka ottaa omistajuuden, ja valitse **Siirrä omistajuus**. Siitä jäsenestä tulee **omistaja**, ja sinusta tulee **ylläpitäjä**.

Käytä tätä, kun organisaation perustanut henkilö lähtee, tai ennen oman UAVmatrix-tilisi poistamista: Fleet Manager ei poista tiliä, joka omistaa vielä organisaation.

## Työskentely asiakkaiden ja yhteistyökumppanien kanssa

Käyttäjä voi olla jäsenenä useissa organisaatioissa, ja hänellä voi olla eri rooli kussakin. Tyypillisiä järjestelyjä ovat:

- **Palveluntarjoaja:** henkilökuntasi on ylläpitäjiä organisaatiossasi. Jokainen asiakas saa katselijan roolin, jotta he voivat seurata lentojaan kartalla reaaliajassa.
- **Alihankkija:** yhteistyökumppani kutsuu lentäjäsi ylläpitäjäksi omaan organisaatioonsa. Lentäjäsi vaihtaa kahden organisaation välillä organisaatiovalitsimella.

Source: https://docs.uavmatrix.com/fi/fleet-manager/team/
