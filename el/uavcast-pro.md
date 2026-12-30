# UAVcast-Pro

> Αναφορά για το περιβάλλον web του UAVcast-Pro: πίνακας ελέγχου, ελεγκτής πτήσης, χάρτης πτήσης, σταθμοί εδάφους, κάμερα, μόντεμ, VPN, σύζευξη με το Fleet Manager, χρήστες και ρυθμίσεις.

Αυτή η ενότητα εξηγεί κάθε σελίδα του περιβάλλοντος web του UAVcast-Pro, με τη σειρά της πλαϊνής γραμμής της εφαρμογής. Κάθε σελίδα λέει σε τι χρησιμεύει η οθόνη, πώς ρυθμίζεται, και περιγράφει κάθε ρύθμιση με την προεπιλογή της. Νέος στο UAVcast-Pro; Ξεκινήστε από τη [Γρήγορη εκκίνηση](https://docs.uavmatrix.com/el/get-started/quick-start/).

## Λειτουργία

[Πίνακας ελέγχουΥγεία του ελεγκτή πτήσης, του GPS, των συνδέσεων, του βίντεο και της ισχύος με μια ματιά.](https://docs.uavmatrix.com/el/uavcast-pro/dashboard/)[Ροές δεδομένωνΠροσαρμοσμένοι ζωντανοί πίνακες για κάθε τιμή MAVLink ή αισθητήρα.](https://docs.uavmatrix.com/el/uavcast-pro/data-streams/)[Ελεγκτής πτήσηςΣύνδεση USB ή UART με αυτόματο εντοπισμό θύρας και ταχύτητας baud, NTRIP/RTK και injectors.](https://docs.uavmatrix.com/el/uavcast-pro/flight-controller/)[Χάρτης πτήσηςΖωντανός χάρτης, HUD πιλοτηρίου, οπλισμός και αφοπλισμός, λειτουργίες πτήσης, αποστολές, ραδιοζεύξη, επιθεωρητής και ανάλυση αρχείων καταγραφής.](https://docs.uavmatrix.com/el/uavcast-pro/flight-map/)[Σταθμοί εδάφους και βίντεοΠροορισμοί, και βήμα προς βήμα ρύθμιση για Mission Planner, QGroundControl, GStreamer, Android και VLC.](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/)

## Συνδεσιμότητα

[ΜόντεμΜόντεμ 4G/LTE τύπου HiLink και παραδοσιακά, με αυτόματο APN.](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/cellular-modem/)[Εικονικό ιδιωτικό δίκτυο (VPN)Το δικό σας δίκτυο Tailscale ή ZeroTier, ώστε η τηλεμετρία και το βίντεο να λειτουργούν μέσω 4G.](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/vpn/)[Δυναμικό DNSΚρατήστε ένα όνομα κεντρικού υπολογιστή να δείχνει τη δημόσια IP του drone.](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/dynamic-dns/)[ΔίκτυαΔιεπαφές και προτεραιότητα Wi-Fi έναντι μόντεμ.](https://docs.uavmatrix.com/el/uavcast-pro/connectivity/networks/)

## Μέσα

[Ρυθμίσεις κάμεραςΚάμερες CSI και USB, ανάλυση, bitrate, H.264 χαμηλής καθυστέρησης μέσω UDP.](https://docs.uavmatrix.com/el/uavcast-pro/camera/)[Δύο κάμερεςΕναλλαγή με κανάλι RC ή διπλή ροή.](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/)[ΉχοςΉχος μικροφώνου στην προβολή και στους σταθμούς εδάφους.](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/)[ΕγγραφέςΕγγραφή βίντεο και τηλεμετρίας στο drone, με ανασκόπηση πτήσης.](https://docs.uavmatrix.com/el/uavcast-pro/camera/recordings/)

## Διαχείριση

[Διαχείριση στόλουΣύζευξη του drone με το UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/el/uavcast-pro/fleet-pairing/)[ΧρήστεςΣύνδεση διαχειριστή και χρήστες μόνο ανάγνωσης.](https://docs.uavmatrix.com/el/uavcast-pro/users/)[ΕφαρμογήΘύρα, γλώσσα, αρχεία καταγραφής για υποστήριξη, αντίγραφο ασφαλείας και επαναφορά βάσης δεδομένων.](https://docs.uavmatrix.com/el/uavcast-pro/application-settings/)

## Θύρες με μια ματιά

| Θύρα | Κατεύθυνση | Χρησιμοποιείται για |
| --- | --- | --- |
| TCP 80 | Πρόγραμμα περιήγησης → drone | Περιβάλλον web (ρυθμιζόμενο) και injectors HTTP |
| UDP 14550 | Drone → σταθμός εδάφους | Τηλεμετρία MAVLink (ανά προορισμό, ρυθμιζόμενο) |
| UDP 5600 | Drone → σταθμός εδάφους | Βίντεο, κάμερα 1 (ανά προορισμό, ρυθμιζόμενο) |
| UDP 5601 | Drone → σταθμός εδάφους | Βίντεο, κάμερα 2 με διπλή ροή (προεπιλογή Θύρα βίντεο + 1) |
| UDP 5602 | Drone → σταθμός εδάφους | Ήχος (Θύρα βίντεο + 2) |
| TCP 8889, UDP 8189 | Πρόγραμμα περιήγησης → drone | Ζωντανή προβολή (σηματοδοσία και πολυμέσα WebRTC) |
| TCP 8883 | Drone → Fleet Manager | Σύνδεση με το Fleet Manager (MQTT μέσω TLS) |
| TCP 2101 | Drone → διακομιστής NTRIP | Διορθώσεις RTK (θύρα του διακομιστή) |
| UDP 14600 | Αισθητήρας → drone | Injector UDP (προεπιλογή, ρυθμιζόμενο) |

Source: https://docs.uavmatrix.com/el/uavcast-pro/
