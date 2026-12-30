# GStreamer σε Linux

> Εγκαταστήστε το GStreamer σε Ubuntu, Debian ή Fedora και αναπαράγετε το βίντεο H.264 και τον ήχο Opus του UAVcast-Pro με gst-launch-1.0, με δεύτερη κάμερα, χαμηλή καθυστέρηση και ufw.

Το GStreamer αναπαράγει τη ροή βίντεο του UAVcast-Pro σε ένα παράθυρο με μία εντολή. Χρησιμοποιήστε το για να δοκιμάσετε τη διαδρομή του βίντεο, να δείτε μια δεύτερη κάμερα ή να ακούσετε τον ήχο. Λειτουργεί σε κάθε επιτραπέζιο Linux, συμπεριλαμβανομένου ενός Raspberry Pi που χρησιμοποιείται ως σταθμός εδάφους.

## Πριν ξεκινήσετε

Στο drone, προσθέστε προορισμό στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του υπολογιστή (`ip -4 addr`· χρησιμοποιήστε τη διεύθυνση VPN μέσω 4G) και ενεργοποιήστε την **Ενεργοποίηση βίντεο**.

## Εγκατάσταση του GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

Το `gstreamer1.0-libav` παρέχει τον αποκωδικοποιητή H.264 (`avdec_h264`). Χωρίς αυτόν, η εντολή παρακάτω αποτυγχάνει.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Τα δικά του αποθετήρια του Fedora αφήνουν έξω το μεγαλύτερο μέρος της υποστήριξης H.264 για λόγους πατεντών, οπότε το `avdec_h264` ίσως λείπει ακόμα μετά από αυτό. Αν αποτύχει ο παρακάτω έλεγχος, ενεργοποιήστε το [RPM Fusion](https://rpmfusion.org/) και ακολουθήστε τον οδηγό πολυμέσων του, για να πάρετε τις πλήρεις βιβλιοθήκες codec.

Ελέγξτε ότι υπάρχει ο αποκωδικοποιητής H.264:

```bash
gst-inspect-1.0 avdec_h264
```

Εμφανίζει τα στοιχεία του στοιχείου. Το *No such element or plugin* σημαίνει ότι ο αποκωδικοποιητής λείπει.

## Αναπαραγωγή του βίντεο

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ένα παράθυρο ανοίγει μόλις φτάσει το πρώτο keyframe. Πατήστε **Ctrl+C** για να σταματήσετε.

> **Τι πρέπει να δείτε**
>
> 1. Το τερματικό εμφανίζει `Setting pipeline to PLAYING ...` και περιμένει βίντεο.
> 2. Όταν φτάσουν τα πρώτα πακέτα, το `-v` εμφανίζει γραμμές με `caps = application/x-rtp`.
> 3. Ανοίγει ένα παράθυρο βίντεο με την εικόνα της κάμερας.
>
> Αν σταματήσει μετά το βήμα 1, δεν φτάνει βίντεο σε αυτόν τον υπολογιστή: δείτε τον πίνακα αντιμετώπισης προβλημάτων παρακάτω.

- **Κάμερα 2** στη [διπλή ροή](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/): εκτελέστε το ξανά με `port=5601`.
- **Μικρότερη καθυστέρηση** σε καλή σύνδεση: αντικαταστήστε το `rtpjitterbuffer` με `rtpjitterbuffer latency=0`. Κρατήστε την προεπιλογή στο 4G.

## Ακούστε τον ήχο

Με την **Αποστολή ήχου στους σταθμούς εδάφους** ενεργή, ο ήχος φτάνει στη **Θύρα βίντεο + 2**:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Με τη **Μορφή** ήχου στο [AAC](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Τείχος προστασίας

Τα περισσότερα επιτραπέζια συστήματα δεν μπλοκάρουν τα εισερχόμενα UDP. Αν το `ufw` είναι ενεργό:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Αντιμετώπιση προβλημάτων

| Μήνυμα ή σύμπτωμα | Λύση |
| --- | --- |
| *no element "avdec_h264"* | Εγκαταστήστε το `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Εγκαταστήστε το `gstreamer1.0-plugins-good`. |
| Τρέχει, αλλά δεν υπάρχει παράθυρο | Δεν φτάνει τίποτα. Ελέγξτε τη διεύθυνση IP προορισμού στο drone, την **Ενεργοποίηση βίντεο** και το τείχος προστασίας. Η εντολή `sudo tcpdump -ni any udp port 5600` δείχνει αν τα πακέτα φτάνουν στον υπολογιστή. |
| Σφάλμα bind κατά την εκκίνηση | Άλλο πρόγραμμα (QGroundControl, άλλο GStreamer) ακούει στη θύρα. Κλείστε το. |
| Το παράθυρο ανοίγει, αλλά η εικόνα γίνεται γκρίζα και θολή | Απώλεια πακέτων. Μειώστε το bitrate στο drone και ορίστε το **Ρυθμός ανάκτησης ροής** σε 15–30 καρέ. |

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-linux/
