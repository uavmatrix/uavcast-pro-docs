# Υποστηριζόμενο υλικό

> Πλακέτες, λειτουργικά συστήματα, ελεγκτές πτήσης, κάμερες, modem LTE και δέκτες RTK που λειτουργούν με το UAVcast-Pro v6: Raspberry Pi, Jetson και άλλες πλακέτες arm64, και PC x86.

Το UAVcast-Pro v6 τρέχει σε κάθε υπολογιστή Linux 64-bit με Raspberry Pi OS, Debian ή Ubuntu, σε **arm64** ή **amd64** (πλακέτες arm64 εκτός Raspberry Pi από το UAVcast-Pro 6.5.3). Οι παρακάτω πίνακες δείχνουν όσα ανιχνεύονται και έχουν δοκιμαστεί. Για τροφοδοσία, καλωδίωση και συμβουλές αγοράς, δείτε [Απαιτήσεις υλικού](https://docs.uavmatrix.com/el/get-started/hardware-requirements/).

## Συνοδευτικοί υπολογιστές

| Πλακέτα | Αρχιτεκτονική | Σειριακή θύρα για TELEM | Σημειώσεις |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | Η καλύτερη απόδοση βίντεο. Χρειάζεται ενεργή ψύξη για συνεχή κωδικοποίηση. |
| Raspberry Pi 4 | arm64 | GPIO UART | Η συνιστώμενη επιλογή για όλες τις χρήσεις. |
| Raspberry Pi 3 | arm64 | GPIO UART | Επαρκές για τηλεμετρία και μία κάμερα με μέτριες ρυθμίσεις. |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | Λειτουργεί, αλλά η εγκατάσταση είναι αργή και το βίντεο περιορισμένο. Μία κάμερα, χαμηλή ανάλυση. |
| Raspberry Pi Compute Module | arm64 | Εξαρτάται από την πλακέτα φορέα | Η υποστήριξη του εγκαταστάτη διορθώθηκε στην έκδοση 6.3.1. |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` στον σύνδεσμο 40 ακροδεκτών | Κάμερες USB. Οι κάμερες CSI του Jetson δεν διαχειρίζεται ο διακομιστής κάμερας· χρειάζονται χειροποίητο **Προσαρμοσμένο pipeline**. |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*`, ανάλογα με το μοντέλο | Κάμερες USB. Το UART μπορεί να χρειάζεται ενεργοποίηση στο device tree. |
| Banana Pi και άλλες πλακέτες arm64 | arm64 | Ανάλογα με το μοντέλο | Κάμερες USB. |
| PC x86 mini, Intel NUC, φορητός υπολογιστής | amd64 | Προσαρμογέας USB-σειριακής | Κάμερες USB. |

> **Πλακέτες arm64 εκτός Raspberry Pi**
>
> Οι Jetson, Orange Pi, Banana Pi και άλλες πλακέτες arm64 που δεν είναι Raspberry Pi χρειάζονται UAVcast-Pro 6.5.3 ή νεότερο. Οι παλαιότεροι εγκαταστάτες σταματούν σε αυτές με το μήνυμα *Device is not a Raspberry Pi*.

**Μόνο Raspberry Pi:** οι κάμερες CSI (rpicam/libcamera) χρειάζονται Raspberry Pi, και στο Pi ο εγκαταστάτης ενεργοποιεί το UART, αφαιρεί την κονσόλα σειριακής και, στα Pi 3/4/Zero 2 W, απενεργοποιεί το Bluetooth ώστε το πλήρες UART να είναι ελεύθερο.

## Λειτουργικά συστήματα

| Λειτουργικό | Κατάσταση |
| --- | --- |
| Raspberry Pi OS (64-bit) | Συνιστάται σε Raspberry Pi. Απαιτείται για κάμερες CSI. |
| Debian (64-bit) | Υποστηρίζεται. |
| Ubuntu (64-bit), συμπεριλαμβανομένου του Ubuntu για Raspberry Pi | Υποστηρίζεται. Οι κάμερες CSI σε Pi δεν λειτουργούν στο Ubuntu, επειδή η στοίβα κάμερας του Raspberry Pi δεν είναι πακεταρισμένη· οι κάμερες USB λειτουργούν. |
| Οποιοδήποτε λειτουργικό 32-bit | **Δεν υποστηρίζεται.** Ο εγκαταστάτης σταματά με το μήνυμα *No installation candidate*. |

## Ελεγκτές πτήσης

Το UAVcast-Pro v6 λειτουργεί με οποιονδήποτε ελεγκτή πτήσης MAVLink μέσω USB ή θύρας TELEM: ArduPilot (Copter, Plane, Rover, VTOL και άλλους τύπους οχημάτων) και PX4, σε πλακέτες της οικογένειας Pixhawk και Cube, Matek, Holybro, CUAV και άλλων. Τα ονόματα λειτουργιών πτήσης και τα κουμπιά λειτουργίας στον Χάρτη πτήσης και στο Fleet Manager ακολουθούν το ArduPilot· με PX4, αλλάζετε λειτουργίες από τον σταθμό εδάφους σας.

## Κάμερες

| Τύπος | Παραδείγματα | Σημειώσεις |
| --- | --- | --- |
| CSI του Raspberry Pi | Camera Module 2 και 3, HQ Camera, άλλοι αισθητήρες libcamera (imx219, imx708 …) | Raspberry Pi OS ή Debian. Δύο κάμερες CSI σε πλακέτες με δύο συνδέσμους (Pi 5, Compute Module). |
| USB (UVC) | Logitech C920, C615 και τις περισσότερες webcam UVC | Οποιοδήποτε λειτουργικό. |
| Κάμερες δικτύου | Κάμερες IP και gimbal με RTSP (H.264, H.265, MJPEG) | Προστίθενται ως [κάμερα δικτύου](https://docs.uavmatrix.com/el/uavcast-pro/camera/network-camera/). |
| Άλλες πηγές | Λήψη HDMI | Μέσω **Προσαρμοσμένου pipeline**. |

Έως δύο κάμερες, εναλλασσόμενες ή μεταδιδόμενες ταυτόχρονα. Ήχος από μικρόφωνο USB ή από το ενσωματωμένο μικρόφωνο κάμερας.

## Modem LTE / 4G

| Τύπος | Πώς λειτουργεί | Παραδείγματα |
| --- | --- | --- |
| **HiLink** | Το modem είναι ένας μικρός δρομολογητής και εμφανίζεται ως προσαρμογέας δικτύου (οδηγοί `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **Παραδοσιακό (PPP)** | Το διαχειρίζεται το ModemManager· το UAVcast-Pro το συνδέει, επιλέγει το APN και επανασυνδέεται | Huawei E3372s, modules Quectel και Sierra Wireless σε φορείς USB |

Τα παραδοσιακά modem πρέπει να υποστηρίζονται από το ModemManager: δείτε τη [λίστα συσκευών του ModemManager](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/). Επιλέξτε μοντέλο του οποίου οι ζώνες ταιριάζουν με τον πάροχό σας.

## Δέκτες GPS RTK

Οι διορθώσεις NTRIP χρειάζονται δέκτη με δυνατότητα RTK (φάση φέροντος) στον ελεγκτή πτήσης, για παράδειγμα μονάδες βασισμένες στο u-blox ZED-F9P, CubePilot Here3+ ή Septentrio Mosaic. Οι συνηθισμένες μονάδες πλοήγησης, όπως οι M8N, M9N ή M10, δεν μπορούν να χρησιμοποιήσουν διορθώσεις RTK.

Source: https://docs.uavmatrix.com/el/reference/supported-hardware/
