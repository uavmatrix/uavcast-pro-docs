# Mission Planner

> Συνδέστε το Mission Planner σε drone UAVcast-Pro: MAVLink μέσω UDP 14550, ζωντανό βίντεο H.264 στο HUD με την ακριβή πηγή GStreamer, τείχος προστασίας των Windows, δεύτερη κάμερα και συνηθισμένα σφάλματα.

Το Mission Planner λαμβάνει την τηλεμετρία του UAVcast-Pro στη θύρα UDP 14550 και δείχνει το ζωντανό βίντεο στο HUD του μέσω πηγής GStreamer στη θύρα 5600. Η τηλεμετρία θέλει ένα κλικ· το βίντεο θέλει ένα pipeline που επικολλάτε μία φορά, και το οποίο θυμάται το Mission Planner.

## Πριν ξεκινήσετε

- Στο drone, ένας προορισμός στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του PC (τη διεύθυνση VPN μέσω 4G), με την **Ενεργοποίηση τηλεμετρίας** ενεργή, και με την **Ενεργοποίηση βίντεο** ενεργή για βίντεο.
- Η κάμερα να στέλνει ροή στο **Κάμερα → Ρυθμίσεις κάμερας**.
- Μια ενημερωμένη έκδοση του Mission Planner σε Windows. Βρείτε τη διεύθυνση IP του PC με `ipconfig` σε Command Prompt.

## Σύνδεση τηλεμετρίας

1. Στην επάνω δεξιά γωνία του Mission Planner, επιλέξτε **UDP** στο αναπτυσσόμενο μενού σύνδεσης. Ο ρυθμός baud αγνοείται.
2. Επιλέξτε **Connect**.
3. Όταν ζητηθεί η θύρα ακρόασης, κρατήστε `14550` (ή τη **Θύρα τηλεμετρίας** που ορίσατε στο drone) και επιλέξτε **OK**.
4. Το Mission Planner κατεβάζει τις παραμέτρους, και το drone εμφανίζεται στον χάρτη.

![Προβολή Flight Data του Mission Planner συνδεδεμένη μέσω UDP: το πλαίσιο σύνδεσης επάνω δεξιά δείχνει UDP, τη σύνδεση UDP14550-1-QUADRO και το κουμπί DISCONNECT· το HUD δείχνει DISARMED, Unhealthy AHRS και GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Συνδεδεμένο. Το πλαίσιο επάνω δεξιά δείχνει UDP και τη σύνδεση UDP14550-1-QUADRO, και το κουμπί γράφει πλέον DISCONNECT. Πρόκειται για δοκιμαστική διάταξη χωρίς GPS, γι' αυτό το HUD δείχνει DISARMED, Unhealthy AHRS και GPS: No Fix.*

## Εμφάνιση του βίντεο στο HUD

1. Κάντε δεξί κλικ στο HUD (τον τεχνητό ορίζοντα) και επιλέξτε **Video → Set GStreamer Source**.

2. Επικολλήστε αυτό το pipeline και επιλέξτε **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Το βίντεο αντικαθιστά το φόντο του HUD μέσα σε λίγα δευτερόλεπτα. Τα στοιχεία πτήσης παραμένουν πάνω του.

*Εικόνα του Mission Planner: μενού δεξιού κλικ στο HUD με επιλεγμένο το Βίντεο και το υποστοιχείο του Ορισμός πηγής GStreamer.*

*Εικόνα Mission Planner, απλουστευμένο. (1) Δεξί κλικ στο HUD, (2) Video, (3) Set GStreamer Source, και μετά επικολλήστε το pipeline.*

Το Mission Planner χρησιμοποιεί δικό του αντίγραφο του GStreamer για το HUD, οπότε για αυτό δεν χρειάζεται ξεχωριστή εγκατάσταση από το [GStreamer σε Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/). Αν το Mission Planner προτείνει να κατεβάσει το GStreamer, αφήστε το.

Κρατήστε το τέλος του pipeline ακριβώς όπως φαίνεται: το Mission Planner χρειάζεται το `video/x-raw,format=BGRA ! appsink name=outsink` για να σχεδιάσει την εικόνα. Αλλάξτε μόνο τη θύρα.

### Μικρότερη καθυστέρηση

Το `rtpjitterbuffer` ισιώνει τα πακέτα που φτάνουν καθυστερημένα, με κόστος περίπου 200 ms καθυστέρησης. Σε καλή σύνδεση μπορείτε να τη μειώσετε:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Σε αδύναμη σύνδεση 4G, κρατήστε το προεπιλεγμένο jitter buffer· η εικόνα κόβεται λιγότερο.

## Επιτρέψτε το Mission Planner μέσω του τείχους προστασίας των Windows

Τα Windows ρωτούν την πρώτη φορά που το Mission Planner ακούει στο δίκτυο. Επιτρέψτε το στα δίκτυα **Private** και **Public**. Ένας προσαρμογέας ZeroTier ή Tailscale κατατάσσεται συχνά ως **Public**, οπότε αν επιλέξετε μόνο το Private, μπλοκάρετε το VPN.

Αν απορρίψατε το μήνυμα, ανοίξτε τις θύρες σε PowerShell με δικαιώματα διαχειριστή:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Δεύτερη κάμερα (διπλή ροή)

Με ενεργή τη [διπλή ροή](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/), η κάμερα 2 στέλνεται στη **Θύρα βίντεο (κάμερα 2)**, από προεπιλογή `5601`. Το HUD του Mission Planner δείχνει μία πηγή. Είτε αλλάξτε την πηγή του HUD στη θύρα 5601 όταν χρειάζεστε την κάμερα 2, είτε δείτε την κάμερα 2 σε ξεχωριστό παράθυρο GStreamer: δείτε [GStreamer σε Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/).

Το Mission Planner αγνοεί τον ήχο (Θύρα βίντεο + 2). Αναπαράγετέ τον με GStreamer.

## Συνηθισμένα προβλήματα

| Σύμπτωμα | Αιτία και λύση |
| --- | --- |
| Συνδέεται μέσω Wi-Fi, αλλά όχι μέσω 4G | Ο προορισμός χρησιμοποιεί τη διεύθυνση LAN. Χρησιμοποιήστε τη διεύθυνση VPN αυτού του PC. |
| *No heartbeat packets received* | Το drone δεν στέλνει σε αυτό το PC: λάθος IP, **Ενεργοποίηση τηλεμετρίας** ανενεργή, ή το τείχος προστασίας μπλοκάρει το UDP 14550. |
| Η τηλεμετρία λειτουργεί, αλλά το HUD μένει μαύρο | Η **Ενεργοποίηση βίντεο** είναι ανενεργή για αυτόν τον προορισμό, η κάμερα δεν τρέχει, ή το UDP 5600 είναι μπλοκαρισμένο. Δοκιμάστε με το [GStreamer σε Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/). |
| Το βίντεο παγώνει ή γίνεται γκρίζο | Απώλεια πακέτων. Μειώστε το bitrate στο drone και ορίστε το **Ρυθμός ανάκτησης ροής** σε 15–30 καρέ. |
| Το βίντεο σταματά όταν ανοίγει άλλο πρόγραμμα | Μόνο ένα πρόγραμμα μπορεί να ακούει σε μια θύρα UDP. Κλείστε το παράθυρο GStreamer ή το QGroundControl που χρησιμοποιεί και αυτό τη 5600. |

Περισσότεροι έλεγχοι: [Κανένα βίντεο σε QGroundControl ή Mission Planner](https://docs.uavmatrix.com/el/troubleshooting/no-video-in-gcs/) και [Καμία τηλεμετρία στον σταθμό εδάφους](https://docs.uavmatrix.com/el/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/mission-planner/
