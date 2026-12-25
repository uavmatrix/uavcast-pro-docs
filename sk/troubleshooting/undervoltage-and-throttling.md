# Podpätie a škrtenie procesora

> UAVcast-Pro hlási Napätie je príliš nízke alebo Spomalené? Dimenzujte zdroj pre Pi, modem a kameru, opravte tenké káble a chladenie a zastavte reštarty.

Riadok **Napájanie** na Dashboard zobrazuje varovanie, modem vypadne, spojenie s riadiacou jednotkou letu sa resetuje alebo sa Raspberry Pi počas letu reštartuje. Na drone spôsobí poddimenzovaný zdroj viac zvláštnych porúch než ktorékoľvek nastavenie softvéru.

![Karta stavu na dashboarde s riadkom Napájanie v časti Systém, ktorý hlási Stabilné](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashboard → karta stavu. Riadok Napájanie je v časti Systém; tu hlási Stabilné. Varovania nahrádzajú tento text, ako je uvedené nižšie.*

| Riadok Napájanie | Význam |
| --- | --- |
| **Stabilné** | Od spustenia nebolo žiadne podpätie ani škrtenie |
| **Napätie je príliš nízke – použite silnejší zdroj napájania** | Napätie zdroja je práve teraz nižšie, než Pi potrebuje |
| **Napätie od štartu kleslo** | Stalo sa to skôr, napríklad pri pripájaní modemu alebo pri roztočení motorov |
| **Spomalené (teplo alebo napájanie)** | Procesor beží pomalšie, aby sa chránil pred teplom alebo nízkym napätím |

Údaje pochádzajú z firmvéru Raspberry Pi, takže sú dostupné iba na Raspberry Pi.

## Kontrola 1: Dimenzujte zdroj pre všetko, čo je naň pripojené

Pi napája modem a USB kameru cez svoje USB porty. 4G modem odoberá špičkový prúd pri pripájaní a pri slabom signáli.

1. Použite regulátor alebo BEC na 5 V s výkonom výrazne nad celkovým prúdom Pi, modemu, kamery a všetkého ostatného na tej istej vetve. Oficiálne špecifikácie napájania Raspberry Pi uvádzajú, čo potrebuje každý model.
2. Pi nikdy nenapájajte z portu TELEM ani z USB riadiacej jednotky letu.
3. Ak modem odoberá viac, než Pi dokáže preniesť, napájajte modem priamo z regulátora, cez napájaný USB hub alebo USB kábel so samostatným napájaním.

## Kontrola 2: Káble a konektory

Tenké alebo dlhé káble pod záťažou strácajú napätie. Na napájanie použite krátke, hrubé vodiče a kvalitný USB kábel pre modem. Kábel, ktorý stačí pre nabíjačku telefónu, môže pri špičkovom prúde stále spôsobiť podpätie.

## Kontrola 3: Teplo

**Teplota** v časti **Informácie o systéme** ukazuje teplotu procesora. Pi, ktoré kóduje video v uzavretom rámu dronu na slnku, sa zahrieva. Pridajte chladič alebo malý ventilátor a zabezpečte prúdenie vzduchu v kryte. Pi 5 na nepretržité kódovanie potrebuje aktívne chladenie.

## Kontrola 4: Kontrola po oprave

**Napätie od štartu kleslo** zostane až do ďalšieho spustenia. Reštartujte, na stole spustite bežnú misiu (modem pripojený, kamera streamuje) a overte, že riadok zostáva **Stabilné**.

## Stále vidíte varovania?

Stiahnutý záznam obsahuje udalosti napájania a USB z jadra v `diagnostics.txt`. [Stiahnite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/) a pošlite ich na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** spolu s fotkou zapojenia napájania.

Súvisiace: [Požiadavky na hardvér](https://docs.uavmatrix.com/sk/get-started/hardware-requirements/) · [Dashboard](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/
