# QGroundControl

> Φέρτε την τηλεμετρία UAVcast-Pro και το ζωντανό βίντεο H.264 στο QGroundControl σε Windows, macOS ή Linux: αυτόματη σύνδεση UDP 14550, πηγή βίντεο UDP h.264 στη θύρα 5600, λειτουργία χαμηλής καθυστέρησης και λύσεις.

Το QGroundControl ακούει το MAVLink στη θύρα UDP 14550 από προεπιλογή, οπότε ένα drone UAVcast-Pro εμφανίζεται μόλις φτάσει η τηλεμετρία του. Για το βίντεο, ορίστε μία φορά την πηγή βίντεο σε **UDP h.264 Video Stream** στη θύρα 5600. Το QGroundControl έχει ενσωματωμένο το GStreamer, οπότε δεν χρειάζεται να εγκαταστήσετε τίποτα άλλο. Λειτουργεί το ίδιο σε Windows, macOS και Linux· για tablet, δείτε [Android](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/android/).

## Πριν ξεκινήσετε

- Στο drone, ένας προορισμός στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του υπολογιστή (τη διεύθυνση VPN μέσω 4G), με την **Ενεργοποίηση τηλεμετρίας** ενεργή, και με την **Ενεργοποίηση βίντεο** ενεργή για βίντεο.
- Η κάμερα να στέλνει ροή στο **Κάμερα → Ρυθμίσεις κάμερας**.
- Το QGroundControl από το [qgroundcontrol.com](https://qgroundcontrol.com/).

## Τηλεμετρία

Ξεκινήστε το QGroundControl. Μέσα σε λίγα δευτερόλεπτα από το πρώτο πακέτο, το όχημα εμφανίζεται και η επάνω γραμμή δείχνει τη λειτουργία πτήσης και την μπαταρία του.

![Προβολή Fly του QGroundControl συνδεδεμένη σε όχημα ArduPilot: επάνω γραμμή με Not Ready και Stabilize, αποστολή πέντε σημείων στον χάρτη με No GPS Lock for Vehicle, και παράθυρο βίντεο κάτω αριστερά με WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Η τηλεμετρία λειτουργεί: η επάνω γραμμή δείχνει την κατάσταση του οχήματος και τη λειτουργία πτήσης (Not Ready, Stabilize). Πρόκειται για δοκιμαστική διάταξη χωρίς GPS, γι' αυτό το No GPS Lock for Vehicle. Το παράθυρο βίντεο (κάτω αριστερά) γράφει WAITING FOR VIDEO μέχρι να ρυθμιστεί το βίντεο παρακάτω.*

Δεν εμφανίζεται τίποτα; Ελέγξτε ότι είναι ενεργή η αυτόματη σύνδεση UDP: εικονίδιο **Q** → **Application Settings**, και μετά **AutoConnect to the following devices** → **UDP** επιλεγμένο (η προεπιλογή). Ανάλογα με την έκδοση του QGroundControl, η λίστα AutoConnect βρίσκεται στη σελίδα **Comm Links** ή στη σελίδα **General**. Αν ορίσατε στο drone **Θύρα τηλεμετρίας** διαφορετική από την 14550, προσθέστε σύνδεση: **Application Settings** → **Comm Links** → **Add**, τύπος **UDP**, η θύρα που επιλέξατε, και μετά **Connect**.

## Βίντεο

1. Κάντε κλικ στο εικονίδιο **Q** (επάνω αριστερά) → **Application Settings**.
2. Ανοίξτε τη σελίδα **Video**. Σε παλαιότερες εκδόσεις, το βίντεο είναι ενότητα **Video** στη σελίδα **General**.
3. Ορίστε το **Source** σε **UDP h.264 Video Stream**.
4. Ελέγξτε τη διεύθυνση UDP. Η προεπιλογή `0.0.0.0:5600` ακούει στη θύρα 5600, που ταιριάζει με την προεπιλεγμένη **Θύρα βίντεο** του drone. Αν αλλάξατε τη **Θύρα βίντεο** στο drone, χρησιμοποιήστε εδώ αυτή τη θύρα. Οι τρέχουσες εκδόσεις ονομάζουν το πεδίο **UDP URL**· οι παλαιότερες δείχνουν έναν αριθμό **UDP Port**.
5. Επιστρέψτε στην προβολή **Fly**. Το βίντεο εμφανίζεται στο μικρό παράθυρο στη γωνία. Κάντε κλικ πάνω του για να αλλάξετε θέση βίντεο και χάρτη.

*Εικόνα των Ρυθμίσεων εφαρμογής του QGroundControl: η σελίδα Βίντεο με Πηγή ορισμένη σε UDP h.264 Video Stream, τη διεύθυνση UDP 0.0.0.0:5600 και Λειτουργία χαμηλής καθυστέρησης.*

*Εικόνα QGroundControl, απλουστευμένο. (1) Εικονίδιο Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL με θύρα 5600.*

### Λειτουργία χαμηλής καθυστέρησης

Στις ίδιες ρυθμίσεις βίντεο, ενεργοποιήστε το **Low Latency Mode**. Το QGroundControl τότε πετάει τα καθυστερημένα καρέ αντί να τα αποθηκεύει, οπότε η καθυστέρηση μειώνεται αισθητά σε καλή σύνδεση. Σε αδύναμη σύνδεση 4G μπορεί να κάνει την εικόνα να τρεμοπαίζει· απενεργοποιήστε το ξανά αν συμβαίνει αυτό.

## Τείχος προστασίας

- **Windows**: επιτρέψτε το QGroundControl στα δίκτυα **Private** και **Public** όταν το ζητήσουν τα Windows. Οι προσαρμογείς VPN (ZeroTier, Tailscale) κατατάσσονται συχνά ως Public. Για να ανοίξετε τις θύρες με το χέρι, δείτε [Mission Planner: τείχος προστασίας των Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall)· ισχύουν οι ίδιοι κανόνες.
- **macOS**: επιτρέψτε τις εισερχόμενες συνδέσεις για το QGroundControl όταν το ζητήσει το macOS.
- **Linux**: αν το `ufw` είναι ενεργό, εκτελέστε `sudo ufw allow 14550/udp` και `sudo ufw allow 5600:5602/udp`.

## Δεύτερη κάμερα και ήχος

Το QGroundControl παίζει μία ροή βίντεο. Με ενεργή τη [διπλή ροή](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/), η κάμερα 2 στέλνεται στη θύρα 5601: αλλάξτε τη θύρα UDP σε `5601` για να τη δείτε, ή ανοίξτε την κάμερα 2 σε παράθυρο GStreamer ([Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-macos/)) δίπλα στο QGroundControl.

Το QGroundControl αγνοεί τον ήχο. Αναπαράγετέ τον με GStreamer στη **Θύρα βίντεο + 2** (`5602`).

## Συνηθισμένα προβλήματα

| Σύμπτωμα | Αιτία και λύση |
| --- | --- |
| *Waiting For Vehicle Connection* | Δεν φτάνει τηλεμετρία σε αυτόν τον υπολογιστή. Ελέγξτε τη διεύθυνση IP προορισμού (τη διεύθυνση VPN μέσω 4G), την **Ενεργοποίηση τηλεμετρίας** και το τείχος προστασίας. |
| Η τηλεμετρία λειτουργεί, αλλά το παράθυρο βίντεο λέει ότι δεν υπάρχει βίντεο | Η **Ενεργοποίηση βίντεο** είναι ανενεργή, η κάμερα δεν τρέχει, η πηγή δεν είναι η **UDP h.264 Video Stream**, ή το UDP 5600 είναι μπλοκαρισμένο. |
| Το βίντεο εμφανίζεται και μετά παγώνει μέσω 4G | Απώλεια πακέτων. Μειώστε το bitrate στο drone, ορίστε το **Ρυθμός ανάκτησης ροής** σε 15–30 καρέ και απενεργοποιήστε το **Low Latency Mode**. |
| Το όχημα εμφανίζεται δύο φορές | Δύο προορισμοί δείχνουν σε αυτόν τον υπολογιστή, ή μια δεύτερη σύνδεση διπλασιάζει την αυτόματη σύνδεση. Αφαιρέστε τον έναν. |
| Το βίντεο σταματά όταν ξεκινάτε δοκιμή GStreamer | Μόνο ένα πρόγραμμα μπορεί να ακούει σε μια θύρα UDP. Κλείστε το ένα από τα δύο. |

Περισσότεροι έλεγχοι: [Κανένα βίντεο σε QGroundControl ή Mission Planner](https://docs.uavmatrix.com/el/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/qgroundcontrol/
