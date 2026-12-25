# Gadgets

> Tilføj gadgets til MavCraft GCS' Flyv-visning, brug Hurtige værdier, skift en gadgets udseende og byg et kontrolpanel med dine egne handlingsknapper.

Gadgets er instrumenter, du placerer i Flyv-visningen: en skive, et tal, en søjle, en graf, et sæt Hurtige værdier eller et kontrolpanel med dine egne knapper. Du kan flytte, ændre størrelse på, låse og åbne enhver gadget i et eget vindue.

## Tilføj en gadget

![Gadget-menuen: færdige paneler som Kontrolpanel og Batteri, Gemte paneler og Cockpits, en liste over Foreslået med deres typer, og formularen Brugerdefineret med typerne Skive, Tal, Søjle og Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klik på **Gadget** øverst til højre i Flyv-visningen.

2. Vælg fra menuen:

   - **Kontrolpanel**, **Flyvekontroller**, **Nyttelaststyring**, **Nærhed** og **Batteri** er færdige paneler.
   - **Gemte paneler** og **Cockpits** rummer paneler og kort, du har gemt før.
   - **Foreslået** lister almindelige værdier, fx Lufthastighed, Jordhastighed, Højde, Stigehastighed og Batterispænding. Vælg en for at tilføje den.
   - **Brugerdefineret** tilføjer enhver værdi. Søg efter den, fx `servo3` eller `ekf vel`, vælg derefter typen: **Skive**, **Tal**, **Søjle** eller **Graf**, og vælg **Tilføj gadget**.

Højreklik på en gadget for at åbne dens menu:

- **Rediger…** ændrer, hvad den viser, dens område og dens advarselsniveauer.
- **Stil** og **Udseende…** ændrer, hvordan den ser ud (se nedenfor).
- **Dupliker**, **Lås position**, **Åbn i sit eget vindue** og **Fjern**.

Træk en gadget for at flytte den. En låst gadget kan ikke flyttes, før du låser den op.

## Hurtige værdier

**Hurtige værdier** er en lille liste over værdier, én pr. række, som du selv vælger. Brug den til at følge de få tal, du holder mest af.

- Tilføj en værdi med **Tilføj værdi…**, eller marker en med stjerne i **Status**-panelet. Markerer du en værdi i Status, vises den her.
- Fjern en værdi med **Fjern værdi**, og fjern hele gadgeten med **Fjern gadget**.
- En tom gadget siger *Tilføj en værdi, eller markér en med stjerne i Status-skuffen*.

## Udseende

Højreklik på en gadget, og vælg **Udseende…** for at ændre dens look. Panelet har disse indstillinger:

![Udseende-panelet for en skivegadget, med indstillingerne Baggrund, Tekst, Farve og Skala, og knapperne Nulstil og Anvend på alle gadgets nederst](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Baggrund:** uigennemsigtighed, sløring, kant og skygge.
- **Tekst:** vis navnet, tekstkontur, lysstyrke for navnet, lysstyrke for værdien og værdiens størrelse.
- **Farve:** accentfarven, fra de ti farver på panelet (orange er temafarven).
- **Skala:** skalatal, lysstyrke og størrelse for akseteksten, og sporet.

Klik på **Nulstil** for at gå tilbage til standardlooket. Klik på **Anvend på alle gadgets** for at give alle gadgets, og nye, dette udseende.

## Kontrolpanel

![Kontrolpanel-gadgeten med standardknapperne: Retur, Land, Hold, Start mission, Arm og Afarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Et kontrolpanel er en gruppe knapper, der sender kommandoer til køretøjet. Brug det til de handlinger, du gentager: retur, land, hold, start en mission, arm, skift tilstand eller sæt en udgang.

### Tilføj og redigér knapper

Højreklik på panelet, og vælg **Tilføj knap**. Højreklik på en knap for at redigere den, duplikere den, flytte den eller fjerne den. Hver knap har:

- **Handling:** retur, land, hold, start mission, takeoff, arm, afarm, flyvetilstand, sæt servo, relæ, aux-funktion, tag billede eller skift hastighed.
- **Etiket, ikon og farve**, og en titel til panelet.
- **Bekræft:** hvordan knappen spørger, før den sender. Vælg **Straks**, **2 klik** (klik, og klik igen inden for 3 sekunder), **Hold** (tryk og hold, til knappen fyldes) eller **Skub** (skub hen over for at sende).

Nogle handlinger kræver altid en bekræftelse. Mens køretøjet er armeret, kan en knap bede om mere.

Hver knap viser, hvorfor den er slået fra, når den ikke kan bruges, fx *Intet køretøj forbundet*, *Fartøjet er ikke armeret* eller *Dette fartøj har ingen sådan kommando*.

### Knapper og skift af køretøj

En knap er sat op til det køretøj, den blev lavet til. Hvis du vælger en anden køretøjstype, viser knappen **Sæt op til ..., ikke denne ...** og venter. Klik på den for at tilknytte den igen, tjek indstillingerne, og tryk derefter på **Færdig** for at bruge den på dette køretøj.

Paneler, du laver, gemmes under **Gemte paneler**, så du kan tilføje dem igen, efter du har lukket dem.

## Flyvekontroller

**Flyvekontroller** er et færdigt panel med de sædvanlige flyveknapper: Pause, Højde, Hastighed og dine egne knapper. Det er et godt sted at starte, før du bygger dit eget kontrolpanel.

Source: https://docs.uavmatrix.com/da/mavcraft/gadgets/
