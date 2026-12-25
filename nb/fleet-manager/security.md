# Sikkerhet og personvern

> Hvordan Fleet Manager sikrer droner med TLS-sertifikat per drone, isolerer organisasjoner på private WireGuard-VPN, håndhever roller og lagrer data.

Denne siden er for dem som må godkjenne Fleet Manager: sikkerhetsansvarlige, IT-ledere og driftsledere.

## Forbindelse til dronen

- **Klientsertifikat per drone.** Ved paring utsteder Fleet Manager hver drone sitt eget TLS-klientsertifikat. Dronen bruker det til å koble seg til MQTT-megleren til Fleet Manager på port **8883**, megleren sin eneste offentlige lytter. Det finnes ikke noe delt passord.
- **Hver drone kan bare bruke sine egne emner.** Identiteten i sertifikatet er dronens enhets-ID, og megleren lar en drone bare publisere og abonnere under sine egne emner. Én kompromittert drone kan dermed ikke lese eller styre en annen.
- **Kun utgående.** Droner kobler seg ut til Fleet Manager. Du åpner ingen innkommende porter på dronen eller nettverket dens.
- **Kort paringsvindu.** Paringskoder er 8 tilfeldige sifre, gyldige i 5 minutter, og kan bare brukes én gang. Kodesjekker er begrenset i hastighet (10 sjekker og 5 paringsforsøk per bruker per minutt). Dronens sertifikat og VPN-nøkkel utleveres bare inntil dronen har koblet seg til for første gang, og aldri senere enn 15 minutter etter at koden utløp.
- **Oppgradering av sertifikater.** Når Fleet Manager stramer inn sertifikatordningen, får eldre droner merket **Må pares på nytt** i stedet for å bli stilltiende godkjent.

## Privat VPN per organisasjon

- Hver organisasjon får sitt eget nettverk på VPN-serveren til Fleet Manager (`vpn-connect.uavmatrix.com`), en selvdrevet kontrollserver som er kompatibel med Tailscale. Trafikken mellom enhetene er ende-til-ende-kryptert med WireGuard. Enheter i én organisasjon kan ikke se enheter i en annen: VPN-serveren håndhever en egen tilgangsregel for hver organisasjon. Hvis Fleet Manager ikke kan bekrefte at isolasjonen holder, skjuler den autentiseringsnøkkelen (*VPN-isolasjonen kunne ikke bekreftes, så autentiseringsnøkkelen er skjult.*) i stedet for å utlevere en nøkkel.
- Å bli med krever en autentiseringsnøkkel som bare eiere og administratorer kan lage. Nøkler utløper etter 90 dager. Droner får nøkkelen automatisk ved paring eller **Send til drone**, og bare med samtykke fra en eier eller administrator.
- Når du fjerner en enhet under **Nettverk**, fjernes den også fra VPN-serveren.

## Tilgangskontroll

- Innlogging går via UAVmatrix-kontoen din. Fleet Manager lagrer ingen passord.
- Tre roller per organisasjon (Eier, Administrator og Observatør), håndhevet på serveren for hver handling. Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/).
- SSH-terminalen og fjerntilgang til UAVcast-Pro er begrenset til eiere og administratorer.
- Invitasjonslenker er kryptert, kan brukes én gang og utløper etter 7 dager.
- UAVmatrix kan suspendere kontoer eller organisasjoner som bryter vilkårene. Suspenderte brukere ser **Kontoen er suspendert** eller **Organisasjonen er suspendert**, med årsaken og en supportkontakt.

## Data Fleet Manager lagrer

| Data | Oppbevares |
| --- | --- |
| Telemetri (posisjon, høyde, fart, kurs, batteri, modus, armert-tilstand, GPS, tjenestestatus), én gang per sekund | Etter organisasjonens innstilling for lagringstid: 7 dager til 1 år (standard 1 år). Komprimeres etter 7 dager. Slettes når dronen fjernes. |
| Lagrede flynavn og tidsrom | Til de slettes, eller dronen fjernes |
| Kommandoer sendt til droner, og hvem som sendte dem | Til dronen fjernes |
| Aktivitetslogg (hvem som parte, fjernet, inviterte og endret roller) | Beholdes når droner eller medlemmer fjernes |
| Oppdrag | Til de slettes, eller organisasjonen slettes |
| Supportsaker og skjermbildene deres | Beholdes for support |

Fleet Manager lagrer ikke video. Video og MAVLink til bakkestasjoner går over VPN-et mellom enhetene dine, og Fleet Manager tar ikke opp dem.

Terminalen og fjernproxyen til UAVcast-Pro går gjennom den krypterte forbindelsen Fleet Manager har til dronen. Innholdet lagres ikke.

VPN-trafikken går direkte mellom enhetene dine når nettverkene tillater det. Når de ikke gjør det (for eksempel bak streng NAT eller hos en mobiloperatør), faller den tilbake til de offentlige relé-serverne til Tailscale (DERP). Trafikken er uansett ende-til-ende-kryptert med WireGuard. UAVmatrix driver ikke noe relé.

## Tredjeparter

- **Kart:** Kartflisene kommer fra Esri, og luftromslaget fra OpenAIP via Fleet Manager.
- **FleetBot:** Chat-meldinger sendes til Anthropic for å generere svar. Ingenting annet fra organisasjonen din sendes. Se [Support og FleetBot](https://docs.uavmatrix.com/nb/fleet-manager/support/#ask-fleetbot).
- **Produktanalyse og feilrapporter:** Fleet Manager bruker PostHog til bruksanalyse, for eksempel hvilke sider som åpnes og hvilke knapper som brukes, og til å rapportere feil i appen.

Source: https://docs.uavmatrix.com/nb/fleet-manager/security/
