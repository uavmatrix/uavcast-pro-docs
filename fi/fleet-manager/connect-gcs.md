# Yhdistä maa-asema Fleet Manageriin

> Parituksen jälkeen Fleet Manager näyttää dronen ilman VPN:ää, eikä mitään tarvitse määrittää. Lennä MavCraftilla dronen suoran yhteyden kautta tai QGroundControlilla tai Mission Plannerilla dronen oman VPN:n kautta.

Kun drone on [paritettu](https://docs.uavmatrix.com/fi/fleet-manager/pair-uav/), Fleet Manager näyttää sen jo elävällä kartalla, striimaa sen telemetrian ja antaa ohjata sitä ilman VPN:ää eikä mitään tarvitse määrittää. Yhteys kulkee dronen oman salatun yhteyden kautta, joten useimmille tiimeille **tässä ei ole enää tehtävää**: Fleet Manager on itse maa-asemasi selaimessa.

Tämän sivun loppuosaa tarvitset vain, jos haluat lentää dronea myös erillisellä maa-ohjelmistolla omalla tietokoneellasi.

> **Fleet Managerin VPN on lopetettu**
>
> Fleet Manager ei enää pyöritä organisaatiolle omaa yksityistä VPN:ää. Dronet yhdistävät Fleet Manageriin omaa salattua yhteyttään pitkin, ja maa-asema yhdistää joko dronen suoran yhteyden kautta tai dronen oman VPN:n kautta, kuten alla. Dronen oma Tailscale- tai ZeroTier-verkko, joka on määritetty UAVcast-Prossa, toimii yhä.

## Lennä MavCraftilla

[MavCraft](https://docs.uavmatrix.com/fi/mavcraft/) on UAVmatrixin maa-asemasovellus Windowsille, macOS:lle ja Linuxille. Se yhdistää suoraan dronelle dronen **Direct link** -yhteyden kautta. Ei VPN:ää, ei porttiohjausta eikä mitään avattavaa reitittimessä.

1. **Kopioi dronen Connect ID.** Avaa Fleet Managerissa sivupalkista **Connect GCS**. Jokaisella dronellasi näkyy **Connect ID**, koodi, joka tunnistaa sen suoran yhteyden. Kopioi sen lennettävän dronen Connect ID.
2. **Lisää yhteys MavCraftiin.** Lisää MavCraftissa yhteys ja liitä Connect ID. (Kun avaat dronen **Open in MavCraft** -kortin Fleet Managerissa, Connect ID täyttyy puolestasi.)
3. **Hyväksy maa-asema dronella.** Avaa UAVcast-Pro, siirry kohtaan **Ground Control Stations** ja valitse kohdassa **Direct link** odottavalle maa-asemalle **Allow**. Vahvista MavCraftin näyttämä 6-numeroinen koodi.

MavCraft vastaanottaa nyt dronen videon ja telemetrian suoran yhteyden kautta. Jokainen maa-asema hyväksytään erikseen dronekohtaisesti, joten kukaan ei tavoita toisen operaattorin dronea.

## Lennä QGroundControlilla tai Mission Plannerilla

QGroundControl ja Mission Planner tavoittavat dronen yksityisen verkon kautta eivätkä suoran yhteyden kautta. Fleet Manager ei enää tarjoa tätä verkkoa, joten käytä dronen **omaa VPN:ää**:

1. **Ota VPN käyttöön UAVcast-Prossa.** Avaa dronella UAVcast-Pro ja ota käyttöön **Tailscale** tai **ZeroTier** VPN-asetuksissa. Katso [Tavoita drone 4G:n yli VPN:llä](https://docs.uavmatrix.com/fi/uavcast-pro/connectivity/vpn/).

2. **Liitä maa-asema samaan verkkoon.** Liitä QGroundControlia tai Mission Planneria ajava kannettava samaan Tailscale-tailnetiin tai ZeroTier-verkkoon, jolloin se jakaa yksityisen osoitteen dronen kanssa.

3. **Lähetä striimit sinne.** Avaa UAVcast-Prossa **Ground Control Stations** ja lisää kannettavan VPN-osoite kohteeksi telemetria- ja videoportteineen. Katso [Lähetä telemetria ja video maa-asemalle](https://docs.uavmatrix.com/fi/uavcast-pro/ground-stations/).

4. **Yhdistä maa-asema-ohjelmisto.**

   - **QGroundControl:** telemetria UDP-portissa 14550 yhdistyy automaattisesti. Videota varten avaa **Sovelluksen asetukset → Video**, aseta **Source** arvoon **UDP h.264 Video Stream** ja UDP-portiksi se, jonka asetit UAVcast-Prossa.
   - **Mission Planner:** valitse yhteysvalikosta **UDP**, valitse **Connect** ja syötä telemetriaportti.

Usean dronen yhdistäminen yhdelle kannettavalle sekä porttien asettelu: katso [Striimaa useisiin maa-asemiin](https://docs.uavmatrix.com/fi/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/fi/fleet-manager/connect-gcs/
