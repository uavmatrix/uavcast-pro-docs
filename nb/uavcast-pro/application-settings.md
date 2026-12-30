# Innstillinger, logger og sikkerhetskopier

> Endre webporten og språket i UAVcast-Pro, last ned logger for support med feilsøkingsmodus, og ta sikkerhetskopi, gjenopprett eller tilbakestill innstillingsdatabasen fra App-siden.

Siden **App** inneholder alt om selve UAVcast-Pro: lisensen, oppdateringer, grensesnittinnstillinger, nedlasting av logger og innstillingsdatabasen. Den vises bare for administratorer, og det er den eneste siden som fungerer før enheten er lisensiert. Åpne **Administrasjon → App**.

![App-siden med Lisensbehandler og Oppdater applikasjon til venstre, og kortene Innstillinger, Logging og Database til høyre](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Administrasjon → App.*

| Kort | Beskrevet i |
| --- | --- |
| **Lisensbehandler** | [Lisens og aktivering](https://docs.uavmatrix.com/nb/get-started/license-activation/) |
| **Oppdater applikasjon** | [Oppdater UAVcast-Pro](https://docs.uavmatrix.com/nb/get-started/updating/) |
| **Innstillinger**, **Logging**, **Database** | Denne siden |

## Innstillinger

| Innstilling | Standard | Verdier | Merknader |
| --- | --- | --- | --- |
| **Ta en omvisning** |  |  | Starter den veiledede omvisningen i grensesnittet på nytt. |
| **Mørkt tema** | På | På, av | Lagres per nettleser. Finnes også i temaveksleren øverst. |
| **Serverport** | `80` | 1–65535 | Porten til nettgrensesnittet. Se under. |
| **Språk** | Nettleserens språk, ellers engelsk | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Finnes også i brukermenyen nederst i sidepanelet. |

### Endre porten til nettgrensesnittet

1. Skriv inn den nye porten i **Serverport**.
2. Velg **Send og start serveren på nytt**. En dialog viser den **Ny URL**, for eksempel `http://192.168.1.50:8080`.
3. Vent noen sekunder, og åpne den nye URL-en.

Bokmerker og lenker til den gamle adressen slutter å virke. En endret port vises med advarselen *Serverporten er endret fra standardporten 80.* Fra UAVcast-Pro 6.5.3 beholdes porten når du oppdaterer. Eldre versjoner setter den tilbake til 80.

## Logging

UAVcast-Pro logger hver tjeneste for seg. Last dem ned når noe går galt, og send dem til support.

1. Slå på **Feilsøkingsmodus** for mer detaljer. Gjenskap problemet.
2. Under **Velg loggene som skal lastes ned**, la **Alle logger** stå, eller velg én tjeneste.
3. Under **Velg tidsrom**, velg et tidsrom som dekker problemet (fra **Siste 10 minutter** til **Hele tiden**).
4. Velg **Last ned**. Du får en zip-fil.
5. Send filen til [support@uavmatrix.com](mailto:support@uavmatrix.com) med en kort beskrivelse av hva som skjedde. Slå av **Feilsøkingsmodus** igjen etterpå.

Nedlastingen inneholder et øyeblikksbilde, `diagnostics.txt` (innstillinger, seriellporter, strøm- og USB-hendelser), som gjør støtten raskere.

| Logg | Dekker |
| --- | --- |
| **Mavlink-behandler**, **Mavlink-publiserer** | Forbindelsen til flykontrolleren, videresending til bakkestasjoner |
| **Kameraserver**, **Kameradetektor** | Videopipeline, kameraoppdagelse |
| **Modembehandler**, **Modemdetektor** | Forbindelse til modemet, APN-forsøk |
| **VPN-behandler** | ZeroTier og Tailscale |
| **NTRIP-klient** | RTK-korreksjoner |
| **DNS-behandler** | Oppdateringer av dynamisk DNS |
| **Lisensbehandler** | Aktivering, og lisenssjekken hver fjerde time |
| **Applikasjonsoppdaterer**, **Applikasjonsinstallasjon** | Oppdateringer og installasjoner |
| **Backend API-server** | Det interne API-et |

**Slett alle logger** fjerner alle loggfilene. Det kan ikke angres, så gjør det før du gjenskaper et problem, hvis du vil ha en ren logg. På dronen ligger loggene i `/opt/uavcast-pro/logs`.

Alle sider har også en konsoll, **Handlingslogger**, som viser direkte loggen for tjenesten på den siden.

## Database

Alle innstillinger (bakkestasjoner, flykontroller, kamera, modem, VPN, NTRIP, brukere, dashbord, injektorer og lisensdata) ligger i én SQLite-database, `/opt/uavcast-pro/uavcast.db`.

| Handling | Hva den gjør |
| --- | --- |
| **Sikkerhetskopier database** | Laster ned databasen som `uavcast_backup.db`. |
| **Gjenopprett database** | Laster opp en `.db`-sikkerhetskopi og erstatter gjeldende innstillinger, også brukerne. |
| **Tilbakestill database** | Tilbakestiller innstillingene for bakkestasjoner, flykontroller, kamera, VPN og dynamisk DNS til standardverdiene. Brukere, lisens, modem, NTRIP, opptaksinnstillinger, dashbord, injektorer og paringen med Fleet Manager beholdes. Kan ikke angres. |

Bruk sikkerhetskopier for å ta vare på en konfigurasjon som fungerer før du gjør endringer, eller for å sette opp en ny drone på samme måte. Start på nytt etter en gjenoppretting, slik at alle tjenester starter med de gjenopprettede innstillingene.

> **Gjenoppretting på annen maskinvare**
>
> Lisensdataene i databasen er knyttet til enheten de kommer fra. Etter å ha gjenopprettet en sikkerhetskopi på en annen Raspberry Pi eller et annet SD-kort, må du aktivere lisensen på den nye enheten. Gjenopprettingen tar også med brukerne og passordene fra sikkerhetskopien.

Source: https://docs.uavmatrix.com/nb/uavcast-pro/application-settings/
