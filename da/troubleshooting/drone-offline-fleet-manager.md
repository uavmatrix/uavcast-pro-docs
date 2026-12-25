# Dronen vises som Offline i Fleet Manager

> Parret UAV vises som Offline eller Ny parring påkrævet i Fleet Manager? Tjek dronens internet, udgående port 8883, Flådestyring i UAVcast-Pro og licensen.

UAV'en er parret, men Fleet Manager viser den som **Offline** (grå på flådekortet), telemetrien er frosset, eller den har et mærke med **Ny parring påkrævet**.

Fleet Manager markerer en UAV som offline, når den ikke har hørt noget fra den i 20 sekunder. Dronen taler med Fleet Manager over en krypteret MQTT-forbindelse, på sin egen internetforbindelse.

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Offline, og UAVcast-Pro Flådestyring siger Afbrudt | Dronen har intet internet, eller port 8883 er blokeret | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Mærket Ny parring påkrævet, eller Denne UAV skal parres igen | Dronen har et gammelt certifikat | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Offline lige efter du geninstallerede eller nulstillede UAVcast-Pro | Parringen blev fjernet på dronen | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Online, men ingen position eller batteri | Flycontrolleren er ikke forbundet til UAVcast-Pro | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Tjek 1: Dronens forbindelse til Fleet Manager

1. Åbn UAVcast-Pro på dronen, og gå til **Flådestyring**. **Fleet-forbindelse** viser **Forbundet** eller **Afbrudt** samt **Sidst forbundet**.
2. Viser den **Afbrudt**, så tjek at dronen har internet: rækken **Mobil** på dashboardet, eller `curl -I https://fleet-manager.uavmatrix.com` på enheden. Ret først forbindelsen med [4G-modem tilsluttet, men intet internet](https://docs.uavmatrix.com/da/troubleshooting/modem-no-internet/).
3. Dronen skal kunne åbne en **udgående TCP-forbindelse på port 8883** (MQTT over TLS). Nogle firmanetværk, offentligt Wi-Fi og enkelte IoT-SIM-abonnementer tillader kun webporte. Prøv et andet netværk, eller bed udbyderen om at åbne 8883.
4. Tjek dato og klokkeslæt på enheden med `date`. Forbindelsen bruger certifikater, og de fejler på en enhed med forkert ur.
5. Sørg for, at licensen på dronen stadig er aktiv (**Applikation → Licensadministration**).

## Tjek 2: Ny parring påkrævet

Fleet Manager har ændret, hvordan droner forbinder, og UAV'er, der blev parret før ændringen, skal parres én gang til. Intet går tabt: UAV'en beholder sit navn og sin historik, og du behøver ikke fjerne den i Fleet Manager.

1. I UAVcast-Pro på dronen åbner du **Flådestyring**, trykker på **Afbryd forbindelsen til Fleet** og bekræfter.
2. Tryk på **Forbind til Fleet Manager**. En 8-cifret **Parringskode** vises med en nedtælling.
3. I Fleet Manager går du til **Flåde → Par enhed**, vælger organisationen og indtaster koden.

## Tjek 3: Dronen har mistet sin parring

En geninstallation med en databasenulstilling, **Nulstil database** eller **Afbryd forbindelsen til Fleet** fjerner parringen på dronen, så den holder op med at rapportere. Par den igen som i tjek 2. Parring i den samme organisation genbruger den eksisterende UAV-post.

## Tjek 4: Online, men ingen telemetri

Position, batteri og flyvetilstand kommer fra flycontrolleren. Hvis UAV'en er online, men felterne er tomme, kan UAVcast-Pro ikke høre flycontrolleren: se [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/).

## Stadig offline?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) fra dronen med **Alle logfiler** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** sammen med UAV'ens navn og organisationen. Flere Fleet Manager-problemer er beskrevet i [Fejlfinding i Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/troubleshooting/).

Relateret: [Fleet Manager-parring i UAVcast-Pro](https://docs.uavmatrix.com/da/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/da/troubleshooting/drone-offline-fleet-manager/
