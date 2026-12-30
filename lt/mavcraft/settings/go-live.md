# Eiti tiesiogiai

> Kur rasti YouTube transliacijos raktą, kur jį įklijuoti MavCraft GCS ir kaip transliuoti tiesiogiai su HUD ant vaizdo. Taip pat Twitch, Facebook, bet koks RTMP serveris ir SRT.

**Eiti tiesiogiai** siunčia dronų vaizdą su ant jo nupieštu HUD tiesiai iš MavCraft į YouTube, Twitch, Facebook, jūsų serverį ar transliacijos imtuvą. OBS ar kitos programos jums nereikia.

Atidarykite skirtuką **Vaizdas** dešiniajame krašte ir atverkite skyrių **Eiti tiesiogiai**.

## Transliacija į YouTube

Iš YouTube jums reikia vieno dalyko: jūsų **transliacijos rakto**. Jis nurodo YouTube, kuriam kanalui priklauso vaizdas.

### 1. Transliacijos rakto nukopijavimas

*YouTube Studio iliustracija: 1 mygtukas Sukurti viršutiniame dešiniajame kampe su Go live meniu, 2 Stream kairiajame meniu, 3 Stream key laukas su mygtuku Kopijuoti šalia.*

*Iliustracija Kur YouTube Studio yra transliacijos raktas.*

1. MavCraft programoje skyriuje **Eiti tiesiogiai** spustelėkite **Atverti YouTube Studio** ir prisijunkite prie savo kanalo.
2. Viršutiniame dešiniajame kampe spustelėkite **Create**, tada **Go live**.
3. Kairiajame meniu spustelėkite **Stream**. Pirmą kartą spustelėkite **Create stream** ir įveskite pavadinimą.
4. Šalia **Stream key** spustelėkite **Copy**.

Tos srauto URL nereikia. MavCraft jau žino YouTube adresą ir siunčia vaizdą užšifruotą.

> **Pirmas kartas šiame kanale?**
>
> YouTube tiesioginei transliacijai įjungti gali prireikti **iki 24 valandų**, o kanalą reikia patvirtinti. Tai padarykite likus dienai iki reikalingos transliacijos. Žr. [Get started with live streaming](https://support.google.com/youtube/answer/2474026) YouTube pagalboje.

### 2. Rakto įklijavimas į MavCraft ir tiesioginė transliacija

![Skyrius Eiti tiesiogiai su penkiais numeruotais žymekliais: Transliuoti į nustatyta į YouTube, laukas Transliacijos raktas užpildytas taškeliais, Siųsti nustatyta į Vaizdas + HUD, bitų srautas ir oranžinis mygtukas Eiti tiesiogiai](https://docs.uavmatrix.com/lt/img/mavcraft/settings/golive-youtube.webp)

1. Nustatykite **Transliuoti į** į **YouTube**.
2. Įklijuokite raktą į lauką **Transliacijos raktas** ir paspauskite **Enter**. Jis įrašomas šio kompiuterio raktinėje, todėl tai darote tik vieną kartą.
3. Pasirinkite, ką **Siųsti**. Dažniausiai naudojamas **Vaizdas + HUD**.
4. Pirmam bandymui palikite dydį ir bitų srautą, kaip yra. Žr. [Vaizdo kokybė](https://docs.uavmatrix.com/lt/mavcraft/settings/go-live/#quality).
5. Spustelėkite **Eiti tiesiogiai**.

### 3. Tiesioginės transliacijos patikrinimas

![Eiti tiesiogiai skyriaus apačia transliacijos metu: mygtukas Sustabdyti transliaciją ir eilutė su raudonu tašku, Tiesiogiai, 1280×720, 30 kadrų per sekundę, 4,1 Mbit/s, GPU koderis, garsas įjungtas](https://docs.uavmatrix.com/lt/img/mavcraft/settings/golive-live.webp)

Eilutė po mygtuku rodo **Tiesiogiai**, kai YouTube priima vaizdą. Tai trunka kelias sekundes.

Viršutinėje juostoje visuose puslapiuose lieka raudonas žymuo **TIESIOGIAI** su transliacijos trukme, kad niekada nepamirštumėte, jog transliacija įjungta. Spustelėkite jį, kad grįžtumėte į šiuos nustatymus.

![Raudonas žymuo TIESIOGIAI su transliacijos trukme viršutinėje juostoje](data:image/webp;base64,UklGRhIMAABXRUJQVlA4IAYMAADQRgCdASpYAkwAPm0ylkgkIqIhJVMaUIANiWNu4CuY4Gjey/wY/Rtbw8H5p/N/fJ9O245e89H+S9RHmAfqZ+pnrOfpX7jfML+wH7Ve67/pf2W95v2m/AR/W/+B1nfoT+Wt+33wff2b/bftl7Q//41mzzZ/iu2f+9fkp12Pr72q5l70H3C/HfmP7Ad9Pxw1AvWv+V3ysAH1T74L+L9FPEA/WH/deVN4H1AD83+hn/0+ZL6v9gv9WetMS2sC1KRL0+wLUpEvT7AtSkS9PsBN/G+OuIjWQevuA3Jm1eS8RwIdIh44XBsREzCJJMSztiUlHRBjLGbh+/U6p3KEL642oC6ttY64j7qDWdcY/GSLKOy2cDoPF9dWDx3pom93hesDMrgABkQUi6L4j68uxXA2cWZzHP9NKe1RTOhXKsMDfMRbjQKf2AJStFx5iLhLhRtC28fjLqq0guNTSyipz+nbGDG+iUSs92uQloorVqbS+Tqn4j/OX776HbmdOfrq37PGhWAdaQ4rqzpBXS6w987HoaFGRTBAKH7j+EyQwqfSafseZjb9HvoOqxz3b6LYLE8Vz9ovSntXe1O4aGkIkpukhhS79n/ElJaT+wRVZ6zbAp7RzENx5pTrX7GDuRh7mInAdKvIGdjKcPzUcSo7mnxt+0hx35g//AOJXOylkBPI1IG5pUAuzFoXXBybtkNPQnHtCrquKhCEWNmIQDwNilnHU9yh8q4mTLS8n0KDPMOrWGKp/KsuuAunBp6kvdkygkCHAAD++3jAAAAAIApaKksJ/mZbd2e8qQ3YDiJVQGw1YJb0e1JXRjHTHViQOFc6MYBp4D3+S8XsyH0YZ01fs4vo/xNcMZndTFbcfwqYr8PkBCZ+ZnCV036sL9freTMvCJskzWeD/5sl/OaDl51QjYqSaYoQG4MJk5YQzJDG9P1uBKPypj0WP85eGRPlBeHExD93L/BJrJ1s0a0lJPEo3s7Cj1iNNiABVAZbdJA/f8GGsDx/9CI8uOM0X5SSZfgj8xgzb8kJvic1OksgJ4Iyu4k7cdwGTiIOnH1f/5hrRdR5mH3VONcemqUbJYdtf2jIgmPlXBWODwY2BFq+ArabJyLOxwbDBpOiRJBD/v19IKIGFTWGEB1an/mdbj8Am7yM6wj5G87GXGETCutLPNm3MUeFfiPTXhIJE0u76aIZuGdos4ak06u8dA7thpy8viMqvl6xPNmkVUusHfbL9iPY4W0GQ3h172r9N1r5cji9dW6ckCD4c6yxD4yReuwAA4arBQY1zbhJ/yNX1Jtiehsr2vCyDZth8bJ9IzrYH20cLTpMlkzWLbXPLgT0mtwG1aRmFQtNfecY6n6Y6PKugSzjCvjEf31TZAdjbxI9bm2zrJT7pxH4ENGr57q/QQyh7FzIFDFO3wXbqcV5DOR5a1P6SP09mmIM+JQ8b2r2KnK+59VeQXgz6o0zT/5OJfI0xww+5eLPDIcol3VkBdiHDwFvfHlxCGjRDjuOAScKjDiZ6yTWBJZRSa8os2zJMmsUh1n+yf1+B05uRzX+NSZR8RKZnaZWbpPxhXYLcyHcGLpkrvzyeimNtRjswbh3UO528GzLgBSJRtISjzHUkvTSbaqyX1shjQtn3DwlkhRxS4xMlgPFJD4d/YcCBIK4KwQMuO0VK7TKSs1rCv/K3fTipN8/oUzVKUvBy6lYMsWrNvZy3LWZo0PiwYomkV+6jEEHa3o/gNBtVK8JSaxmeTU6/l7NjSDz74uLhEB/ef/MrVcquEg/PEcwYjReZtG4z1kB2sien4NtQPSHMY3cXMNnsG7IQpRm6dG3Zq7tJy+6bO0Ai25P32zVdTWr6wJ312ZHcjgPz2NDXxFRk/AYcEM4/o9e+RA/RsLivlKaqi3PGPIKijbm69EsNsEU0rvHgE21BlNbNlIf9Q5cqxTFB0iMz2iJ2sPNPkbfTsMMinQWCnsHUNAg2t/mWuaU2C9+JDPSPJMenk79o+ZrS/2L9H3DCQW32p2S3R6Cm5TYRaE8Y0SGwwzefAOSpWTIdwVWUulEtRRK1TseXhDVFGL96+24wBCriN/yTj7JfY/3SYcATSV0XauxD3/Ipe+SWHxtZkLod9ffeplbLJ3kZPWkqXhmxfdzft0VRRjf6PA46sgT674Sfj8LrTIGpCN2POPjJE17hmIrYQeyVN9J7xoTfyGY1BBernkm03oMPOQF1XckNOW9q2QoaCGNVVtm7q2b+XBXs7uAzyGnSO22Zpe9giA7sahzXO7gLtO8hltIq95RzpnkxZJUBvFBj5lxhGd2/T1GnNxjwLG5fGH/jMlmaBj+bT6njFp5Izp11bnNE0a8LkAIZSKZXsPod3dDvseG7NmVW5D/EdkcbQ473gdAbV1qIHlv8vzdyOBGPgJUAPczbNYoh9lNLYKOK8ZH4gWL2z3a6XE5It9N9esIUI/KzZVSfwY/p71+8GGhW0fdvOnzX6EmcqegRfIz9nMMQXLrWpRYEyvZfQYWBOLL9e/SHFLnCUZHqEVFM24jKDQrZmCDwYHai9m4IbqwMSUYyGCpmMgYjULjhLQSwONIayLK04MB9d43lIHrt5WkwLN+BodQ983MDpFT+ueRVl/NDAhZLhZzCMMTiJ/NuP5Gp6gJn/7A59/nosYsW5o4wSBxb+jnTebfaEmM1szuZDceRPzDwvwJmJ2pfbRn5nR45Y/MjAe9gi9XsU8puXwtrQ/We7XXmjwpY8/pizrTtTyiCIyRT6d7cLdK5kyW8/+eW6Hvfxh3GFzpYRASESppG+844/bgeyYiPgaSNM5wQXaEhVLbQnWmbb4E31VQIHLL9myWr25GobBl0OIlAeEfF5SKmFSlZ5r3q1u16nYEu2Z4uCQezVnEtgxaZUbG/s+LSS3J0Bz860KBI6mbWw7T5eSmWw9cMe69kVHnWLCQRCnjiHyx3YhT5wWCt1OM2e4RZfKta9MB2qMmJ7ziY/jGL334/Tz35rxpDRCq6jYQT/26bYPhHSqa+6+HWfNjqZ9vJDaR2+bdqD0Q6Rt7nC4zPREzGdgDqbrbyiHTsT/Yv2xxb1/I67InVWrUnysxv4xi5KzyzA+WCPg89UexYUwN/qjQHIq42yLDV59cqwnMkr2BUt54wNnREdYL/LjXTMFRnJDtR4MyS3NHpDtcnf78g44C3ShcIWfy0e/Z1GovJUV/RyOGj09A8rAUBge6cV07suddM1H3fANaNcxZqWiHh/utRAvJrJxuzMCZu93EMH9JM4fnMI2ThNssdx6/qKIoJmVviFsslWCxF/bi3kfdDWngCB3dpQKRTJJ7xWm7dJ6Y89SgO4EtrIFg8KApbmqb7ovuC24/rIZ1yy4+9fkOdpXGdSFKxieMZ99ZWjFubzuCuU/asYYzD+8kQDb5LgQGJrKMAVRc91jG7EOllqOf50B/V5OoETu7OfdqKXkwVdxA8FDGtsPe2JgWnbEoCowv3xcuecH0gEv07ELkdRU+lVVA9BM46osfy+ydKu+v3kXXZTw+4z/OKptdzv+AbkU/dnwODv/JrjKKi7n01pwnwL+10ADu+nUDwzVJWE2Lh5a1O5k13Zmv8+6aFK0FNGJP/5A8qj/Cu0p+SqF3a0mo/v7yNTSQcM5BJCyAKmrhI7p/zisSdvx+NrSvcACpqDPxnzyLhDHspzugO21vCH/WsgYAdq/DjWinfdAHcpIkZv7erR1ceMdEn8yt3/qt7lrYvlKY+wSImtYU5bIlaJ9X80AHqyiFxH8lCX/bDU8Ha4aR5aSUZk+7gf9tPklvbKPy4Q6KM5wRP2Sl/NDTtGXo2PGf+rvhdK/2WYZjp3laAinIcEuirSMoW5D870PJUeT/eqsvvFd+msaZvWTOXaJyY4BFtMKFtPNv+PZYpUVsLusvVfyhawKLwNiCCjb/aXvYijUoC/VuPyL6g+Nv1BgD4sKVz+n9eF6b8a5aoj6S3RqBcT7l6QwpwMN0ydC5o+4YOZ7mpMDjAfr1P2OnzbKFWPPMgJ41e4VxyPwfH4wL0m/bZ4kSvI0+c6fo0h42Nidve559iqUwtqccslYa/8YxUs3igvvq3pEy3n4uc9Nv0PXVzAA5XfT1gAAAAAAAAb5JvZQAAAA=)

YouTube Studio vaizdą parodo kelias sekundes vėliau. Jei jūsų transliacijai išjungta **auto-start**, dar paspauskite **Go live** YouTube Studio.

Baigę spustelėkite **Sustabdyti transliaciją** MavCraft programoje.

> **Pirmiausia išbandykite privačiai**
>
> Prieš bandymą YouTube Studio nustatykite transliaciją kaip **Private** arba **Unlisted**. Žiūrovai mato viską, ką rodo HUD.

> **Transliacijos raktą laikykite paslaptyje**
>
> Kiekvienas, turintis jūsų raktą, gali transliuoti į jūsų kanalą. MavCraft niekada nerodo įrašyto rakto, o jis niekada neįrašomas į nustatymų failus ar žurnalus. Jei raktas nutekėjo, pavyzdžiui, ekrano kopijoje, YouTube Studio šalia jo spustelėkite **Reset** ir įklijuokite naują raktą į MavCraft.

## Twitch, Facebook ir kiti RTMP serveriai

![Skyrius Eiti tiesiogiai su nustatymu Transliuoti į – RTMP, serverio adresu, prasidedančiu rtmps://live.example.com/app, ir transliacijos raktu, rodomu taškeliais](https://docs.uavmatrix.com/lt/img/mavcraft/settings/golive-rtmp.webp)

1. Nustatykite **Transliuoti į** į **RTMP**.
2. Įveskite **Serveris** adresą iš lentelės žemiau.
3. Įklijuokite **Transliacijos raktas** ir paspauskite **Enter**.
4. Spustelėkite **Eiti tiesiogiai**.

Jei gavote vieną ilgą adresą, kurio gale yra raktas, įklijuokite visą jį į **Serveris**. MavCraft perkelia raktą į jo lauką.

| Paslauga | Serveris | Kur rasti raktą |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **Server URL**, rodomas šalia rakto | Live Producer › Streaming software |
| Vimeo, Wowza ir kiti | RTMP arba RTMPS adresas renginio nustatymuose | Ta pati vieta |
| Jūsų MediaMTX arba nginx-rtmp serveris | `rtmp://192.168.1.10/live` | Bet koks pavadinimas, pavyzdžiui, `drone` |

Jei paslauga siūlo, pasirinkite adresą, prasidedantį `rtmps://`. Tada vaizdas kelyje užšifruojamas.

## SRT, skirtas valdymo centrui ar transliuotojui

SRT pakartotinai siunčia prarastus vaizdo paketus, todėl su prastu tinklu tvarkosi geriau nei RTMP. Naudokite jį, kai to reikalauja imtuvas.

![Skyrius Eiti tiesiogiai su nustatymu Transliuoti į – SRT, serveris 203.0.113.5:9000, transliacijos ID ir slaptafrazė rodomi taškeliais, o vėlavimas 200 ms](https://docs.uavmatrix.com/lt/img/mavcraft/settings/golive-srt.webp)

1. Nustatykite **Transliuoti į** į **SRT**.
2. Lauke **Serveris** įveskite imtuvo adresą ir prievadą, pavyzdžiui, `203.0.113.5:9000`.
3. Jei gavote, užpildykite **Transliacijos ID** ir **Slaptafrazė**. Slaptafrazė turi nuo 10 iki 79 simbolių ir šifruoja srautą.
4. Nustatykite **Vėlavimas**. Naudokite maždaug keturis kartus didesnį už atsako laiką iki imtuvo, o prastame tinkle – dar didesnį. 200 ms yra geras pradas.
5. Spustelėkite **Eiti tiesiogiai**.

Taip pat galite įklijuoti visą SRT adresą į **Serveris**. MavCraft iš jo užpildo kitus laukus:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Norėdami išbandyti su [MediaMTX](https://mediamtx.org/) savo tinkle, naudokite serverį `192.168.1.10:8890` ir transliacijos ID `publish:drone`. Tada stebėjimui atverkite `http://192.168.1.10:8888/drone` naršyklėje.

## Vaizdo kokybė

| Jūsų interneto ryšys | Dydis | Kadrų dažnis | Bitų srautas |
| --- | --- | --- | --- |
| Silpnas 4G, apie 3 Mbit/s įkėlimui | 480p | 25 | 1500 kbit/s |
| Įprastas 4G arba 5G, 6 Mbit/s įkėlimui ar daugiau | 720p | 30 | 4000 kbit/s (numatytoji) |
| Greitas, 12 Mbit/s įkėlimui ar daugiau | 1080p | 30 | 8000 kbit/s |

Tai geros pradinės reikšmės. Įkėlimo greitis turėtų būti maždaug pusantro karto didesnis nei bitų srautas, nes ryšys niekada nėra stabilus. YouTube turi savo [rekomenduojamų bitų srautų](https://support.google.com/youtube/answer/2853702) sąrašą.

- **Siųsti:** **Vaizdas + HUD** piešia prietaisus ant vaizdo. **Tik HUD** siunčia tik prietaisus be kameros vaizdo. **Tik vaizdas** perduoda paties kameros srautą nepakeistą, todėl beveik nenaudoja procesoriaus.
- **HUD:** **Pilnas** arba **Minimalus** prietaisai transliacijoje. Tai nekeičia jūsų ekrano.
- **Garsas:** siunčia pagrindinio vaizdo garsą, net kai jūsų garsiakalbiai išjungti. Jį galite perjungti ir tada, kai esate tiesiogiai.

Kiti nustatymai tiesioginės transliacijos metu užrakinti. Norėdami juos pakeisti, sustabdykite transliaciją.

## Trikčių šalinimas

| Pranešimas | Ką daryti |
| --- | --- |
| **Laukiama vaizdo** | Pagrindinis vaizdas dar negroja. Paleiskite jį skiltyje [Vaizdas › Šaltinis](https://docs.uavmatrix.com/lt/mavcraft/settings/video/#source). |
| **Serveris atmetė transliaciją. Patikrinkite transliacijos raktą** | Nukopijuokite raktą dar kartą. Įsitikinkite, kad tai šio kanalo raktas ir jis nebuvo atstatytas. |
| **Serveris nuolat nutraukia ryšį** | Raktas neteisingas arba šiam kanalui dar neįjungta tiesioginė transliacija. |
| **Nerastas serverio pavadinimas** arba **Nepavyksta pasiekti serverio** | Patikrinkite serverio adresą ir šio kompiuterio interneto ryšį. Kai kurie įmonių tinklai blokuoja 1935 prievadą (RTMP). Pabandykite adresą `rtmps://`. |
| **Interneto ryšys nespėja** | Sumažinkite **Bitų srautą**, tada **Dydį**. |
| **Šis kompiuteris nespėja pakankamai greitai atvaizduoti srauto** | Sumažinkite **Dydį** arba **Kadrų dažnį**, arba naudokite **Tik vaizdas**. |
| **Imtuvas neatsako** (SRT) | Patikrinkite adresą ir ar imtuvas veikia bei klauso to UDP prievado. |
| **Neteisinga slaptafrazė arba tik viena pusė naudoja slaptafrazę** (SRT) | Abiejose pusėse įveskite tą pačią slaptafrazę arba abiejose palikite tuščią lauką. |
| **Jungiamasi iš naujo** | Ryšys nutrūko. MavCraft bando pati, be jūsų pagalbos. |

Transliuojant [demonstraciją](https://docs.uavmatrix.com/lt/mavcraft/connections/#demo), HUD pažymėtas **DEMO**, kad niekas nepainiotų jo su tikru skrydžiu.

Jei norite siųsti vaizdą programai savo tinkle, žr. [HUD išvestis](https://docs.uavmatrix.com/lt/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/lt/mavcraft/settings/go-live/
