# Android och surfplattor

> Ta emot UAVcast-Pro-telemetri och direktvideo på en Android-telefon eller surfplatta med QGroundControl, över Wi-Fi eller 4G via VPN, plus webbläsaralternativet för iPad.

QGroundControl för Android tar emot UAVcast-Pro-telemetri på UDP 14550 och video på UDP 5600, precis som skrivbordsversionen. Över 4G installerar du appen Tailscale eller ZeroTier på surfplattan så att drönaren kan nå den.

## Ställ in QGroundControl på Android

1. Installera **QGroundControl** från [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Anslut surfplattan till nätverket som drönaren skickar till:

   - **Samma Wi-Fi**: hitta surfplattans IP under **Inställningar → Wi-Fi → (ditt nätverk) → Avancerat** eller liknande.
   - **Över 4G**: installera appen [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) eller [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), anslut till samma nätverk som drönaren (se [VPN](https://docs.uavmatrix.com/sv/uavcast-pro/connectivity/vpn/)) och notera surfplattans VPN-adress.

3. På drönaren lägger du till ett mål på [Markstationer](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/) med surfplattans IP, med **Aktivera telemetri** och **Aktivera video** på.

4. Öppna QGroundControl. Farkosten visas när telemetrin kommer in.

5. För video: ikonen **Q** → **Applikationsinställningar** → **Video** (i äldre versioner avsnittet **Video** under **Allmänt**). Sätt **Källa** till **UDP h.264 Video Stream** och kontrollera att UDP-adressen använder port `5600`.

När det fungerar visar vyn **Flyg** drönaren på kartan med flygläge och batteri i verktygsfältet, och kamerabilden i det lilla videofönstret i hörnet. Tryck på fönstret för att byta video och karta.

> **Håll VPN-appen ansluten**
>
> Android kan stoppa VPN-appar i bakgrunden för att spara batteri. Undanta ZeroTier eller Tailscale från batterioptimering, och håll VPN:en påslagen under flygning.

Detaljer om videoinställningar, läge för låg latens och vanliga problem finns på [QGroundControl-sidan](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone och andra enheter: använd webbläsaren

UAVcast-Pro-webbgränssnittet fungerar i alla moderna webbläsare. På en iPad eller telefon öppnar du `http://<drone-ip>` (VPN-adressen över 4G) och använder [Flygkartan](https://docs.uavmatrix.com/sv/uavcast-pro/flight-map/): live-karta, cockpit-HUD, kameravideo, armering och avarmering samt RTL. Videon där är direktförhandsvisningen (WebRTC), så webbläsaren måste nå port 8889 på drönaren.

## Vanliga problem

| Symptom | Åtgärd |
| --- | --- |
| Farkosten visas aldrig över 4G | VPN-appen på surfplattan är av, eller målet använder Wi-Fi-IP:n. Använd surfplattans VPN-adress. |
| Fungerar tills skärmen stängs av | Android pausade VPN-appen. Stäng av batterioptimering för den. |
| Telemetrin fungerar, ingen video | Kontrollera **Aktivera video**, kameran och videoinställningarna i QGroundControl. |

Source: https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/android/
