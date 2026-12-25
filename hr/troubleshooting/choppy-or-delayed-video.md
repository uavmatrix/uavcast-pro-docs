# Isprekidan, kasni ili siv video preko 4G-a

> Riješite štucanje, sive smetnje i kašnjenje u videu UAVcast-Pro preko LTE-a ili VPN-a tako da bitrate, razlučivost, FPS i brzinu oporavka toka uskladite s vezom.

Slika stiže, ali štuca, zamrzava se, sivim blokovima se razmazuje po ekranu ili kasni nekoliko sekundi. Gotovo uvijek tok traži više nego što veza može prenijeti, ili enkoder šalje ključne kadrove prerijetko da bi se oporavio od izgubljenih paketa.

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Sivi ili zeleni razmazi koji nestanu nakon sekunde ili dvije | Izgubljeni paketi i premalo ključnih kadrova za oporavak | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/#check-2) |
| Glatko na Wi-Fi-ju, štuca ili se zamrzava preko LTE-a | Bitrate veći od onoga što mobilna uplink veza može prenijeti | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/#check-1) |
| Štuca i na lokalnoj mreži | Ograničenje CPU-a na dronu ili zemaljska stanica ne može dekodirati dovoljno brzo | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video kasni nekoliko sekundi za dronom | Gledate pregled u pregledniku ili zemaljska stanica zadržava podatke u međuspremniku | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/#check-4) |

## Provjera 1: Smanjite bitrate i razlučivost

Mobilna uplink veza znatno je sporija od brzine preuzimanja i mijenja se dok se dron kreće između ćelija. Počnite nisko i postupno povećavajte.

1. Idite na **Kamera → Postavke kamere**.
2. Postavite **Razlučivost** na 1280×720 ili niže.
3. Postavite **Odaberite FPS** na 15 ili 20.
4. Pomaknite klizač **Bitrate:** na oko 1000–1500 kbps. `0` znači automatski.
5. Postavke se spremaju dok ih mijenjate, a kamera ih odmah preuzima.
6. Letite ili vozite rutu koja vam je važna. Ako ona drži, povećavajte po jednu vrijednost.

![Kartica Postavke kamere s poljima Razlučivost, Odaberite FPS, Bitrate i Brzina oporavka toka](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Postavke kamere: Razlučivost, Odaberite FPS, Bitrate i Brzina oporavka toka su vrijednosti koje podešavate prema vezi.*

> **Koliko veza može prenijeti?**
>
> **Nadzorna ploča → Mrežni promet** prikazuje TX brzinu uživo po sučelju. Ako se sučelje modema stalno zaustavlja na istoj granici, bez obzira na postavljeni bitrate, ta granica je vaš uplink.

## Provjera 2: Postavite veću brzinu oporavka toka

Sivi prekrivači dolaze od izgubljenih paketa. Dekoder može popraviti sliku tek na sljedećem ključnom kadru. **Brzina oporavka toka** određuje koliko se često šalju ključni kadrovi.

1. U **Kamera → Postavke kamere** pronađite **Brzina oporavka toka**.
2. Pomaknite klizač od **Auto** prema **Vrlo brzo**: manje sličica između ključnih kadrova brže popravlja sliku, ali troši više propusnosti. Prema **Štednja propusnosti** štedi propusnost, ali se sporo oporavlja. Napomena ispod klizača (na primjer *Prikladno za VPN/WiFi*) govori za što je svaki položaj pogodan.
3. Spremite i usporedite. Ako je veza jako spora, kombinirajte brži oporavak s nižim bitrateom (provjera 1).

Na postavci **Auto** UAVcast-Pro šalje jedan ključni kadar u sekundi (jedan na svakih *FPS* sličica, odnosno svakih 30 sličica kad je FPS na automatskom).

## Provjera 3: Pogledajte opterećenje CPU-a

UAVcast-Pro kodira H.264 softverski. Na Raspberry Pi Zero 2 W ili kad dvije kamere šalju tok istovremeno, CPU može ostati bez resursa.

1. Otvorite **Kamera → Postavke kamere** i pogledajte karticu **Opterećenje sustava**.
2. Ako piše **CPU je blizu granice. Smanjite razlučivost ili bitni protok.**, učinite upravo to.
3. Uz uključen **Dvostruki tok** smanjite razlučivost ili bitrate jednog toka ili isključite drugi tok.
4. Na stranici **Nadzorna ploča** provjerite prikazuje li se pod **Napajanje** poruka **Usporeno (toplina ili napajanje)**. CPU kojem je smanjena brzina kodira sporije. Pogledajte [Podnapon i usporavanje](https://docs.uavmatrix.com/hr/troubleshooting/undervoltage-and-throttling/).

## Provjera 4: Znajte koji tok gledate

**Pregled uživo** u pregledniku i prozor s videom na **Karti leta** prolaze kroz ugrađeni medijski poslužitelj, koji dodaje kašnjenje. Namijenjeni su postavljanju, a ne letenju. Tok prema zemaljskoj stanici ide izravno preko UDP-a i ima puno manje kašnjenje.

Ako sama zemaljska stanica kasni:

- U programu QGroundControl provjerite je li način rada s malim kašnjenjem uključen u postavkama videa.
- U GStreamer cjevovodima koristite `sync=false` na video sinku, kao u [naredbi za testiranje](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-5).
- Preko VPN-a provjerite da ZeroTier ili Tailscale dopire do drona izravno, a ne preko releja. Tailscale prikazuje relej koji koristi pod **Relej** na stranici **Virtualna privatna mreža**.

## Provjera 5: Provjerite signal mobilne mreže

Idite na **Modem** i pogledajte **Kvaliteta signala** i **Tehnologija** pod **Informacije o modemu**. Slab signal ili pad s LTE-a na 3G smanjuje uplink. Odmaknite modem od kontrolera leta, ESC-ova i žica za napajanje ili koristite modem s vanjskim antenama.

## Još uvijek štuca?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) (**Poslužitelj kamere**, zadnjih 30 minuta) i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** s modelom kamere, razlučivošću, FPS-om, bitrateom i vrstom veze kojom letite.

Povezano: [Postavke kamere](https://docs.uavmatrix.com/hr/uavcast-pro/camera/) · [Mobilni modem](https://docs.uavmatrix.com/hr/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/
