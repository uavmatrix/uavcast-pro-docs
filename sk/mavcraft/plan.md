# Zobrazenie Plán

> Vytvorte misiu v zobrazení Plán v MavCraft GCS, zapíšte ju do vozidla, spustite alebo obnovte, skontrolujte jej štatistiky, pridajte mapovacie vzory a geofence a uložte jej mapu na offline lietanie.

Zobrazenie Plán je miesto, kde vytvárate misiu: body trasy, položky vzletu, pristátia a návratu, ktoré vozidlo letí. Otvorte ho tlačidlom **Plán** v ľavom páse.

> **Softvér v alfa verzii**
>
> MavCraft GCS je v alfa verzii. Každú misiu skontrolujte na mape a v zozname skôr, než ju zapíšete, a najprv ju vyskúšajte v simulátore.

## Prehľad

![Zobrazenie Plán: mapa hore so šesťpoložkovou misiou nad satelitným snímkou Mestie v Gruzínsku a zoznam misie v paneli pod ňou, s tlačidlom Zapísať a kartami Misia, Geofence a Rally na paneli nástrojov](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Mapa vypĺňa hornú časť obrazovky. **Zoznam misie** beží pozdĺž spodku: jeden riadok na položku, s príkazom, jeho parametrami, polohou, výškou a ref. rámcom a vzdialenosťou, stúpaním, smerom a odhadovaným časom od predchádzajúcej položky. Prvý riadok, **Domov**, je tam vždy.

Plánovať môžete aj bez vozidla. Body pridávajte, presúvajte a ukladajte aj bez pripojeného vozidla. **Načítať** a **Zapísať** potrebujú vozidlo, ktoré MavCraft vidí, takže zostanú sivé, kým sa nejaké nepripojí. Zmenený plán ukazuje značku **Neuložené**.

## Vytvorenie misie

- **Pridanie bodu trasy:** kliknite na mapu. Bod trasy pôjde na koniec misie, s predvolenou výškou a rámcom nastavenými na paneli nástrojov.
- **Pridanie ďalších položiek:** použite **+Vzlet**, **+Bod trasy**, **+Pristátie** alebo **+RTL** na paneli nástrojov, alebo tlačidlo **+** na riadku, ktorým pridáte položku za ním.
- **Úprava riadka:** zmeňte jeho príkaz v zozname alebo napíšte jeho hodnoty priamo do riadka.
- **Zmena poradia:** potiahnite riadok za úchyt na nové miesto v zozname. Alebo vyberte riadok a použite šípky **Presunúť hore** a **Presunúť dole**.
- **Odstránenie:** vyberte riadok a stlačte **Delete**, alebo použite tlačidlo na odstránenie na riadku.

Domov vždy zostane prvý. Bod trasy na 0° 0° nemá polohu: MavCraft ho tak označí, lebo ArduPilot by ho preletel ako „tam, kde je vozidlo teraz“. Kliknite na značku tohto riadka a potiahnite ju na miesto, ktoré chcete.

## Zapísanie misie do vozidla

![Detail riadkov zoznamu misie, so štítkom Zapísané do vozidla 1, tlačidlami Načítať a Zapísať nad nimi a stĺpcami Príkaz, P1 až P4, Šírka, Dĺžka a Výška](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Stlačte tlačidlo **Zapísať** na paneli nástrojov, aby sa misia odoslala pripojenému vozidlu. **Načítať** urobí opak: načíta misiu vozidla na mapu.

![Panel nástrojov Plán so kartami Misia, Geofence a Rally, zeleným štítkom Zapísané do vozidla 1, 6 položiek, 19:16 a tlačidlami Načítať a Zapísať](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Štítok vedľa tlačidiel hovorí, čo má vozidlo:

- **Zapisuje sa do vozidla, s ukazovateľom priebehu:** položky sa prenášajú. Štítok ich počíta, keď sa odosielajú.
- **Zapísané do vozidla, s počtom položiek a časom:** vozidlo má tento plán.
- **Ešte nie je vo vozidle:** plán na obrazovke sa od zápisu alebo načítania zmenil. Stlačte **Zapísať**, aby sa odoslal.
- **Má iný plán:** plán vozidla bol nahradený z inej pozemnej stanice alebo skriptom. Načítajte ho, alebo zapíšte tento.
- **Nezapísané, s dôvodom:** vozidlo odmietlo položku. Dôvod uvádza, čo nie je v poriadku, napríklad „neplatná položka“ alebo „ich výškový rámec nie je podporovaný“. Kliknutím na správu vyberte položku, ktorej sa týka, zmeňte ju a zapíšte znova.

## Spustenie misie

Zapísanú misiu spustite v sekcii **Akcie** v paneli **Vozidlo** na zobrazení Let. Spustiť misiu pred spustením požiada o potvrdenie. **Armovať a spustiť misiu** najprv armuje vozidlo, ak nie je armované.

- **Obnovenie misie:** ak sa vozidlo zastavilo uprostred, napríklad po RTL alebo pristátí, karta **Obnoviť misiu** na zobrazení Let ponúkne pokračovanie od bodu trasy, ktorý vyberiete. Bod trasy posúvajte šípkami a potom pokračujte. Ak ešte nebol dosiahnutý žiadny bod trasy, karta uvedie, že misia začne od začiatku.
- **Prerušenie pristátia:** kým je vozidlo armované, v režime AUTO a letí položku pristátia, sa zobrazí **Prerušiť pristátie**. Vozidlo stúpne na výšku prerušenia pristátia a pristátie znova preletí. Je to len pre ArduPlane a QuadPlane.
- **Zmena rýchlosti:** zobrazenie Let dokáže meniť cestovnú rýchlosť počas letu. ArduPlane ju prijme v režimoch AUTO, GUIDED alebo AVOID_ADSB. Copter ju prijme v režimoch AUTO, GUIDED, RTL, FOLLOW alebo AVOID_ADSB. Zvýšenie o 5 m/s alebo viac vyžaduje potvrdenie.
- **Krúžiť nad miestom:** kliknite pravým tlačidlom na bod na mape a zvoľte **Krúžiť nad miestom…**, aby ste nastavili jeho polomer, smer, rýchlosť a výšku. Potrebuje lietajúce vozidlo, ktoré dokáže krúžiť.

## Štatistiky misie

Počet položiek na konci paneli nástrojov otvorí panel štatistík misie (jeho popisok hovorí „Zobraziť štatistiky misie“). Vypočíta, čo misia zaberie, skôr než ju odletíte.

![Skupina Čas letu v paneli štatistík misie: celkom 12:23, cestovanie 11:18, stúpanie 0:12, klesanie 0:53, držanie a oneskorenia 0:00 a návrat domov 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Čas letu:** celkový čas a to, koľko z neho tvorí cestovanie, stúpanie, klesanie, držanie a oneskorenia, a návrat domov.
- **Trasa:** vzdialenosť, koľko z nej sa letí späť domov, najvzdialenejší bod od domovskej polohy a výška nad domovskou polohou a nad zemou.
- **Batéria:** spotrebovaný náboj a čo zostane pri pristátí. Na to je potrebná kapacita batérie nastavená v **Konfigurácia › Batéria**. Priemerný prúd pochádza z letov tohto vozidla trvajúcich minútu alebo viac, alebo môžete zadať vlastnú hodnotu.
- **Ostatné:** počet fotografických položiek, ako misia končí a rýchlosti stúpania a klesania.

Výšky nad zemou potrebujú údaje o výške terénu, nastavené v **Nastavenia mapy**. Bez nich MavCraft počíta výšky terénu ako výšky nad domovskou polohou.

## Mapovanie, geofence a rally

- **+Mapovanie:** pridá mapovací vzor. **Mriežka** lieta pruhy tam a späť nad oblasťou. **Koridor** lieta pruhy pozdĺž cesty, rieky alebo elektrického vedenia. **Stavba** lieta kruhy okolo budovy alebo veže, vrstvu po vrstve. Typ vozidla, ktorý nedokáže lietať mapovacie misie, zobrazí tieto možnosti ako nedostupné.
- **Geofence:** karta **Geofence** kreslí oblasti a kruhy keep-in a keep-out. Oblasti keep-in sú miesta, kde musí vozidlo zostať. Oblasti keep-out sú miesta, kam nesmie vletieť. Čo vozidlo urobí na hranici geofence, nastavte v paneli **Bezpečnosť**. Pozri [Panely nastavení](https://docs.uavmatrix.com/sk/mavcraft/settings/).
- **Rally:** karta **Rally** pridáva body rally. Kliknutím na mapu umiestnite každý z nich.

![Karta Geofence na paneli nástrojov Plán, s tlačidlami Načítať a Zapísať, štyrmi tlačidlami Oblasť keep-in, Kruh keep-in, Oblasť keep-out a Kruh keep-out a správou, že zatiaľ nie sú nastavené žiadne zóny](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Karty Geofence a Rally majú vlastné tlačidlá **Načítať**, **Zapísať**, **Načítať** a **Uložiť**.

## Uloženie misie na offline používanie

**Pripraviť túto misiu offline** (ikona oblaku na paneli nástrojov) stiahne mapové dlaždice a terén okolo misie, aby ste ju mohli lietať bez internetu. Bodka na tlačidle ukazuje, či je oblasť uložená (zelená) alebo čiastočne uložená (oranžová). Položka kontroly pred letom offline, v **Plán › Pripraviť túto misiu offline**, uvádza, čo chýba.

Source: https://docs.uavmatrix.com/sk/mavcraft/plan/
