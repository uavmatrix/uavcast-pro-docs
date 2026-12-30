# Vaizdas stringa, vėluoja ar išsitepa per 4G

> Ištaisykite UAVcast-Pro vaizdo stringimą, pilkas dėmes ir vėlavimą per LTE ar VPN, suderindami bitų srautą, skiriamąją gebą, kadrų dažnį ir Srauto atsigavimo greitį su ryšiu.

Vaizdas ateina, bet stringa, sustoja, išsitepa pilkais blokais per visą ekraną arba atsilieka sekundėmis. Beveik visada priežastis ta, kad srautas reikalauja daugiau, nei ryšys gali perduoti, arba kodavimo įrenginys per retai siunčia raktinius kadrus, kad atsigautų po prarastų paketų.

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Pilkos arba žalios dėmės, kurios išnyksta po sekundės ar dviejų | Paketai prarasti, o raktinių kadrų per mažai atsigavimui | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/#check-2) |
| Per Wi-Fi sklandu, per LTE stringa arba sustoja | Bitų srautas viršija tai, ką perduoda mobilusis ryšys | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/#check-1) |
| Stringa net vietiniame tinkle | CPU riba drone arba antžeminė stotis nespėja dekoduoti pakankamai greitai | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/#check-3) |
| Vaizdas vėluoja sekundėmis nuo drono | Žiūrite naršyklės peržiūrą arba antžeminė stotis buferizuoja | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/#check-4) |

## 1 patikra: Sumažinkite bitų srautą ir skiriamąją gebą

Mobiliojo ryšio siuntimo sparta gerokai mažesnė už atsisiuntimo ir keičiasi, kai dronas juda tarp bokštų. Pradėkite nuo mažų verčių ir didinkite žingsniais.

1. Eikite į **Kamera → Kameros nustatymai**.
2. Nustatykite **Skiriamoji geba** į 1280×720 ar mažiau.
3. Nustatykite **Pasirinkite kadrų dažnį** į 15 arba 20.
4. Perkelkite slankiklį **Bitų srautas:** į maždaug 1000–1500 kbps. `0` reiškia automatinį režimą.
5. Nustatymai išsaugomi, kai juos keičiate, ir kamera juos pritaiko.
6. Skriskite arba važiuokite maršrutu, kuris jums svarbus. Jei jis veikia, didinkite po vieną vertę.

![Kameros nustatymų kortelė su Skiriamoji geba, Pasirinkite kadrų dažnį, Bitų srautas ir Srauto atsigavimo greitis](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Kameros nustatymai: Skiriamoji geba, Pasirinkite kadrų dažnį, Bitų srautas ir Srauto atsigavimo greitis – vertės, kurias derinti pagal siunčiamąjį ryšį.*

> **Kiek perduoda ryšys?**
>
> **Valdymo skydelis → Tinklo srautas** rodo tiesioginį TX greitį kiekvienai tinklo sąsajai. Jei modemo sąsaja išlieka prie tos pačios ribos, kad ir kokį bitų srautą nustatytumėte, tai ir yra jūsų siunčiamojo ryšio riba.

## 2 patikra: Nustatykite greitesnį Srauto atsigavimo greitį

Pilki perdengimai atsiranda dėl prarastų paketų. Dekoderis gali atkurti vaizdą tik su kitu raktiniu kadru. **Srauto atsigavimo greitis** nustato, kaip dažnai siunčiami raktiniai kadrai.

1. Skiltyje **Kamera → Kameros nustatymai** raskite **Srauto atsigavimo greitis**.
2. Perkelkite slankiklį nuo **Auto** link **Itin greitas**: kuo mažiau kadrų tarp raktinių, tuo greičiau atkuriamas vaizdas, bet naudojama daugiau pralaidumo. Link **Taupus pralaidumas** taupoma pralaidumas, bet atsigaunama lėtai. Užuomina po slankikliu (pavyzdžiui, *Tinka VPN / WiFi*) parodo, kam tinka kiekviena padėtis.
3. Išsaugokite ir palyginkite. Jei ryšys labai lėtas, derinkite greitesnį atsigavimo greitį su mažesniu bitų srautu (1 patikra).

Režimu **Auto** UAVcast-Pro siunčia vieną raktinį kadrą per sekundę (kas *FPS* kadrų arba kas 30 kadrų, kai kadrų dažnis nustatytas į automatinį).

## 3 patikra: Patikrinkite CPU apkrovą

UAVcast-Pro koduoja H.264 programiškai. Ant Raspberry Pi Zero 2 W arba kai dvi kameros transliuoja vienu metu, CPU gali nebesuspėti.

1. Atidarykite **Kamera → Kameros nustatymai** ir pažiūrėkite į kortelę **Sistemos apkrova**.
2. Jei rodoma **Procesorius beveik pasiekė ribą. Sumažinkite skiriamąją gebą arba bitų srautą.**, būtent tai ir padarykite.
3. Kai įjungtas **Dvigubas srautas**, sumažinkite vieno srauto skiriamąją gebą arba bitų srautą, arba išjunkite antrąjį srautą.
4. Valdymo skydelyje patikrinkite, ar eilutėje **Maitinimo šaltinis** nerodoma **Sulėtinta (dėl karščio ar maitinimo)**. Sulėtintas CPU koduoja lėčiau. Žr. [Per žema įtampa ir CPU sulėtinimas](https://docs.uavmatrix.com/lt/troubleshooting/undervoltage-and-throttling/).

## 4 patikra: Žinokite, kurį srautą žiūrite

**Tiesioginė peržiūra** naršyklėje ir vaizdo langas, rodomas **Skrydžio žemėlapis**, eina per įmontuotą medijos serverį, kuris prideda delsos. Jie skirti sąrankai, o ne skrydžiui. Srautas į antžeminę stotį siunčiamas tiesiai per UDP ir turi gerokai mažesnę delsą.

Jei pati antžeminė stotis vėluoja:

- QGroundControl patikrinkite, ar vaizdo nustatymuose įjungtas mažos delsos režimas.
- GStreamer grandinėse vaizdo išvade naudokite `sync=false`, kaip [bandymo komandoje](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-5).
- Per VPN įsitikinkite, kad ZeroTier ar Tailscale pasiekia droną tiesiogiai, o ne per relę. Tailscale naudojamą relę rodo puslapyje **Virtualus privatus tinklas**, skiltyje **Relė**.

## 5 patikra: Patikrinkite mobiliojo ryšio signalą

Eikite į **Modemas** ir pažiūrėkite **Signalo kokybė** bei **Technologija** skiltyje **Modemo informacija**. Silpnas signalas arba grįžimas iš LTE į 3G suprastina siunčiamąjį ryšį. Perkelkite modemą toliau nuo skrydžio valdiklio, ESC ir maitinimo laidų arba naudokite modemą su išorinėmis antenomis.

## Vaizdo stringimas išlieka

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) (**Kameros serveris**, paskutinės 30 minučių) ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** kartu su kameros modeliu, skiriamąja geba, kadrų dažniu, bitų srautu ir ryšio tipu, kuriuo skrendate.

Susiję: [Kameros nustatymai](https://docs.uavmatrix.com/lt/uavcast-pro/camera/) · [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/choppy-or-delayed-video/
