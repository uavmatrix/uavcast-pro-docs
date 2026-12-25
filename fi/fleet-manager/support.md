# Tuki ja FleetBot

> Hae apua Fleet Managerissa: kysy FleetBot-avustajalta, avaa tukipyyntö kuvakaappauksella, seuraa sen tilaa ja tarkista järjestelmän tila.

Apu on yhden napsautuksen päässä jokaisella Fleet Managerin sivulla. Oikeassa alareunassa oleva pyöreä tukipainike avaa paneelin, jossa on kaksi välilehteä: **FleetBot** ja **Tukipyyntö**.

## Kysy FleetBotilta

**FleetBot** on tekoälyavustaja, joka tuntee Fleet Managerin sivut ja toiminnot. Kysy siltä esimerkiksi ”Miten yhdistän toisen maa-aseman?”, ja se vastaa linkeillä oikealle sivulle.

![Tukipaneeli FleetBot-välilehdellä, kysymys ja vastaus, jossa on linkki Verkko-sivulle](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Tukipaneeli, FleetBot-välilehti. Vastaus kertoo, miten lisätään striimikytkentä, ja siinä on linkki sivulle Verkko → Striimikytkennät.*

- Kirjoita kysymyksesi kenttään **Kysy FleetBotilta...** ja lähetä se.
- Keskustelussa voi olla enintään 20 viestiä, joista kukin on enintään 2 000 merkkiä. Jos saavutat rajan, aloita uusi keskustelu.
- FleetBot voi olla väärässä, erityisesti numeroiden kohdalla. Jos se on eri mieltä näistä ohjeista, ohjeet ratkaisevat.

> **Mitä FleetBot näkee**
>
> FleetBot saa vain sen, minkä kirjoitat chatiin. Dronien tietoja se ei näe. Viestit lähetetään Anthropicin Claude-tekoälymallille, joka tuottaa vastauksen. Älä liitä chatiin todennusavaimia, salasanoja tai lisenssiavaimia.

## Avaa tukipyyntö

1. Avaa tukipaneeli ja valitse välilehti **Tukipyyntö**.
2. Valitse **Luokka**: **Vikailmoitus**, **Ominaisuustoive**, **Yleinen tiedustelu** tai **Kysymys**.
3. Anna **Aihe** (5–200 merkkiä) ja **Viesti** (20–5 000 merkkiä). Kerro, mikä drone on kyseessä, mitä teit ja mitä odotit.
4. Halutessasi lisää kuvakaappaus. **Kaappaa** ottaa kuvan näytöstä selaimesi kautta (valitset ikkunan itse), ja **Lähetä** liittää kuvatiedoston, enintään 5 Mt.
5. Valitse **Lähetä tukipyyntö**.

![Tukipaneeli Tukipyyntö-välilehdellä, jossa ovat luokka, aihe, viesti ja kuvakaappauskentät](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Tukipyyntö-välilehti täytettynä vikailmoituksena dronesta, joka on jumissa tilassa PARITUS. Kaappaa ja Lähetä ovat valinnaista kuvakaappausta varten.*

Saat tukipyyntönumeron, esimerkiksi `SUP-7KQ2XA`. Fleet Manager tallentaa myös sivun, jolla olit, ja selaimesi, jotta tuki voi toistaa ongelman.

> **Liitä lokit dronen ongelmiin**
>
> Dronen puolen ongelmissa lokeista on eniten hyötyä. Tukipyyntöön voi liittää vain kuvan, joten lähetä UAVcast-Pron lokipaketti (ZIP-tiedosto, katso [Kerää lokit](https://docs.uavmatrix.com/fi/troubleshooting/collect-logs/)) tai **Lataa lokit** -tiedosto dronen **Lokit**-välilehdeltä osoitteeseen **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Laita aiheeseen tukipyyntösi numero, esimerkiksi `SUP-7KQ2XA`.

## Seuraa tukipyyntöjäsi

**Asetukset → Tuki** listaa tukipyyntösi tiloineen: **Avoin**, **Käsittelyssä**, **Ratkaistu** tai **Suljettu**. Avaa pyyntö nähdäksesi tiedot ja liitetyn kuvakaappauksen. Valitse **Sulje tukipyyntö**, kun ongelmasi on ratkaistu. Voit luoda tukipyynnön myös siellä painikkeella **Luo tukipyyntö**.

## Piilota tukipainike

Valitse paneelin yläreunan piilotuskuvake (**Piilota tukikupla**) tai kytke **Tukikeskustelun kupla** pois päältä kohdassa **Asetukset → Tuki**. Kytke se takaisin samasta kohdasta. Voit aina avata tukipyyntöjä kohdasta **Asetukset → Tuki**.

## Muita tapoja saada apua

- **Järjestelmän tila:** **Järjestelmä → Tila** näyttää aktiiviset ja aiemmat häiriöt. Jos monta dronea menee offline-tilaan yhtä aikaa, tarkista se ensin. Katso [Tilamerkit ja ilmoitukset](https://docs.uavmatrix.com/fi/fleet-manager/alerts-and-status/#status-page).
- **Sähköposti:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Yhteisö:** [UAVmatrixin Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/fi/fleet-manager/support/
