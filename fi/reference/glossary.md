# Sanasto

> Selkeät selitykset UAVcast-Pro- ja Fleet Manager -oppaiden termeille: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Korkeus maanpinnan yläpuolella (tässä: lähtöpisteen yläpuolella) ja merenpinnan yläpuolella. UAVcast-Pro käyttää näitä termejä versiosta 6.5.0 alkaen, ja ne korvaavat termit REL ja MSL.

### APN (yhteyspisteen nimi)

Operaattorin yhdyskäytävän nimi, jonka kautta mobiilimodeemi yhdistää. UAVcast-Pro tunnistaa sen automaattisesti, kun **Yhteyspisteen nimi (APN, valinnainen)** on tyhjä.

### ArduPilot

Avoimen lähdekoodin autopilottiohjelmisto monikopterille, lentokoneille, VTOL-koneille, roverille ja veneille. UAVcast-Pro toimii ArduPilotin kanssa ja minkä tahansa muun MAVLink-lentokontrollerin kanssa, kuten PX4:n. Sen lentotilapainikkeissa käytetään ArduPilotin tilanimiä.

### Todennusavain

Tailscale-avain, joka kirjaa laitteen tailnetiin ilman selainta. Fleet Manager käyttää todennusavaimia asettaakseen maa-asemat organisaation VPN:ään.

### Bittinopeus

Kuinka monta bittiä sekunnissa videokoodain tuottaa. Sen pitää mahtua yhteytesi lähetyskaistaan, ja varaa pitää jäädä.

### CSI-kamera

Kamera Raspberry Pi:n nauhakaapeliliittimessä, esimerkiksi Camera Module 3.

### Kohde

UAVcast-Prossa maa-aseman merkintä kohdassa **Maa-asemat**: IP-osoite telemetriaportilla ja videoportilla.

### Kaksoisvirta

Kahden kameran striimaus maa-asemalle yhtä aikaa kahdessa videoportissa.

### Fleet Manager

UAVmatrixin verkkokojelauta, jolla valvotaan ja ohjataan monia UAVcast-Pro-dronia yhdessä organisaatiossa.

### GCS (maa-asema)

Ohjelmisto ja tietokone, jolla se toimii, ja jota käytät dronen valvontaan ja ohjaukseen: QGroundControl, Mission Planner, MAVProxy.

### GCS-failsafe

Lentokontrollerin asetus, joka saa dronen toimimaan itsenäisesti (palaa, laskeutuu, pysyy paikallaan), kun se ei enää kuule maa-asemaa.

### GGA

NMEA-lause, joka sisältää sijaintisi. VRS-palvelut ja lähimmän liityntäpisteen NTRIP-palvelimet tarvitsevat sitä laskeakseen korjaukset sijainnillesi.

### H.264

Videon pakkausmuoto, jota UAVcast-Pro lähettää. Jokainen yleinen maa-asema osaa purkaa sen.

### Heartbeat-viesti

MAVLink-viesti, jonka lentokontrolleri lähettää noin kerran sekunnissa ilmoittaakseen: ”Olen tässä”. *Ei sydämenlyöntiä* tarkoittaa, että yhteys ei kuljeta luettavaa MAVLinkiä.

### HiLink-modeemi

USB-modeemi, jossa on sisäänrakennettu reititin. Se yhdistää itse ja näkyy Linuxille verkkosovittimena.

### Injektori

UAVcast-Pron kuuntelija (HTTP, UDP tai sarja), joka muuttaa omat anturiarvosi MAVLink-viesteiksi `NAMED_VALUE_FLOAT`.

### Avainkehys

Täydellinen videokehys, josta purkaja voi aloittaa. Useammin esiintyvät avainkehykset palautuvat pakettihäviöstä nopeammin. Asetetaan kohdassa **Virran palautumisnopeus**.

### MAVLink

Viestintäprotokolla lentokontrollerien ja maa-asemien välillä.

### Liityntäpiste

Nimetty korjausvirta NTRIP-palvelimella, yleensä yhteen tukiasemaan tai VRS-palveluun sidottu.

### MQTT

Viestintäprotokolla, jolla dronet puhuvat Fleet Managerin kanssa. Se salataan TLS:llä portissa 8883.

### NTRIP / NTRIP-palvelin

Protokolla ja palvelin GNSS-korjausten striimaamiseen internetin yli.

### Parituskoodi

8-numeroinen koodi, jonka UAVcast-Pro näyttää, kun yhdistät dronen Fleet Manageriin. Voimassa 5 minuuttia, kertakäyttöinen.

### Vain luku (kohde)

Maa-asemakohde, joka vastaanottaa telemetriaa mutta ei voi muuttaa mitään ajoneuvossa: sen komennot, tilamuutokset sekä parametri- ja tehtäväkirjoitukset estetään. Tämä koskee UAVcast-Pro 6.5.3:a ja uudempia. Aiemmissa versioissa **Vain luku** ei estä parametrien kirjoituksia.

### Vain luku (käyttäjä)

UAVcast-Pron käyttäjärooli, joka voi katsella sivuja mutta ei muuttaa asetuksia eikä ohjata dronea.

### RTCM3

GNSS-korjausten yleinen viestimuoto.

### RTK, RTK Float ja RTK Fixed

Reaaliaikainen kinemaattinen paikannus korjauksilla. Float on likimääräinen ratkaisu, Fixed on senttimetritason ratkaisu.

### RTP / UDP

Siirtoprotokolla, jota UAVcast-Pro käyttää videoon ja telemetriaan: nopea eikä lähetä uudelleen, mikä pitää viiveen pienenä.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilotin parametrit, jotka määräävät, mitä sarjaportti puhuu (2 = MAVLink2) ja kuinka nopeasti.

### Striimikytkentä

Fleet Managerissa yhteys, joka lähettää yhden dronen videon ja telemetrian yhdelle maa-asemalle omissa porteissaan.

### sysid / compid

MAVLink-järjestelmätunnus (mikä ajoneuvo) ja komponenttitunnus (mikä sen osa). Lentokontrolleri on yleensä sysid 1, compid 1.

### Tailnet

Yksityinen Tailscale-verkko.

### Tailscale

WireGuard-pohjainen VPN. UAVcast-Pro voi liittyä tailnetiisi tai Fleet Managerin organisaatioverkkoon.

### UAVnet

UAVmatrixin ylläpitämä ZeroTier-verkkokontrolleri osoitteessa uavnet.uavmatrix.com. Sen käyttö lopetetaan, ja Fleet Managerin VPN korvaa sen. Olemassa olevien käyttäjien pitää siirtyä Fleet Manageriin.

### VRS (virtuaalinen tukiasema)

Korjauspalvelu, joka laskee sijaintisi korjaukset tukiasemaverkosta. Tarvitsee GGA-lähetyksen ylävirtaan.

### ZeroTier

Vertaisverkkoon perustuva VPN. UAVcast-Pro voi liittyä omaan ZeroTier-verkkoosi.

Source: https://docs.uavmatrix.com/fi/reference/glossary/
