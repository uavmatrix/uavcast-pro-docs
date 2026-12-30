# GStreamer σε macOS

> Εγκαταστήστε το GStreamer σε Mac με Homebrew ή με το επίσημο πακέτο και αναπαράγετε το βίντεο H.264 και τον ήχο Opus του UAVcast-Pro με gst-launch-1.0, μαζί με το αίτημα τείχους προστασίας του macOS.

Το GStreamer αναπαράγει τη ροή βίντεο του UAVcast-Pro σε ένα παράθυρο από το Terminal. Χρησιμοποιήστε το για να δοκιμάσετε τη διαδρομή του βίντεο, να δείτε μια δεύτερη κάμερα δίπλα στο QGroundControl ή να ακούσετε τον ήχο. Λειτουργεί σε Mac με Apple silicon και σε Intel Mac.

## Πριν ξεκινήσετε

Στο drone, προσθέστε προορισμό στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του Mac (**Ρυθμίσεις συστήματος → Δίκτυο**· χρησιμοποιήστε τη διεύθυνση VPN μέσω 4G) και ενεργοποιήστε την **Ενεργοποίηση βίντεο**.

## Εγκατάσταση του GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Ο τύπος (formula) του Homebrew περιλαμβάνει τα σύνολα plugin base, good, bad, ugly και libav, οπότε το `avdec_h264` υπάρχει.

**Επίσημο πακέτο**

1. Κατεβάστε το πακέτο **runtime** για macOS από το [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) και εγκαταστήστε το.

2. Προσθέστε το στο PATH στο Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Ελέγξτε την εγκατάσταση με `gst-launch-1.0 --version`, και τον αποκωδικοποιητή H.264 με `gst-inspect-1.0 avdec_h264` (εμφανίζει τα στοιχεία του στοιχείου· το *No such element or plugin* σημαίνει ότι λείπει).

## Αναπαραγωγή του βίντεο

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Την πρώτη φορά, το macOS ρωτά αν το `gst-launch-1.0` επιτρέπεται να δέχεται εισερχόμενες συνδέσεις δικτύου. Επιλέξτε **Allow**. Ένα παράθυρο ανοίγει μόλις φτάσει το πρώτο keyframe· πατήστε **Ctrl+C** στο Terminal για να σταματήσετε.

> **Τι πρέπει να δείτε**
>
> 1. Το τερματικό εμφανίζει `Setting pipeline to PLAYING ...` και περιμένει βίντεο.
> 2. Όταν φτάσουν τα πρώτα πακέτα, το `-v` εμφανίζει γραμμές με `caps = application/x-rtp`.
> 3. Ανοίγει ένα παράθυρο βίντεο με την εικόνα της κάμερας.
>
> Αν σταματήσει μετά το βήμα 1, δεν φτάνει βίντεο σε αυτόν τον υπολογιστή: δείτε τον πίνακα αντιμετώπισης προβλημάτων παρακάτω.

- **Κάμερα 2** στη [διπλή ροή](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/): εκτελέστε το ξανά με `port=5601`.
- **Μικρότερη καθυστέρηση** σε καλή σύνδεση: αντικαταστήστε το `rtpjitterbuffer` με `rtpjitterbuffer latency=0`.
- Αν δεν εμφανιστεί παράθυρο, ενώ φτάνουν πακέτα, αντικαταστήστε το `autovideosink` με `osxvideosink`.

## Ακούστε τον ήχο

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Με τη **Μορφή** ήχου στο [AAC](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ο ήχος χρειάζεται ενεργά τα **Ήχος** και **Αποστολή ήχου στους σταθμούς εδάφους** στη σελίδα **Κάμερα** του drone.

## Αντιμετώπιση προβλημάτων

| Μήνυμα ή σύμπτωμα | Λύση |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: εκτελέστε το `brew doctor`. Επίσημο πακέτο: προσθέστε τον φάκελο `bin` του framework στο PATH, όπως φαίνεται παραπάνω. |
| *no element "avdec_h264"* | Λείπει το plugin libav. Εγκαταστήστε ξανά με το Homebrew, ή εγκαταστήστε το πλήρες επίσημο πακέτο runtime. |
| Τρέχει, αλλά δεν υπάρχει παράθυρο | Δεν φτάνει τίποτα. Ελέγξτε τη διεύθυνση IP προορισμού, την **Ενεργοποίηση βίντεο** και ότι επιτρέψατε τις εισερχόμενες συνδέσεις (**Ρυθμίσεις συστήματος → Δίκτυο → Τείχος προστασίας → Επιλογές**). |
| Σφάλμα bind κατά την εκκίνηση | Το QGroundControl ή άλλο GStreamer χρησιμοποιεί ήδη τη θύρα. Κλείστε το. |

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-macos/
