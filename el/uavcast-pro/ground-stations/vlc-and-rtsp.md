# VLC και RTSP

> Αναπαραγάγετε τη ροή βίντεο H.264 RTP του UAVcast-Pro στο VLC με αρχείο SDP, ή τραβήξτε την κάμερα του drone μέσω RTSP στη θύρα 8554 για υπολογιστή εγγραφής, τοίχο βίντεο ή λογισμικό τρίτων.

Το VLC μπορεί να αναπαράγει τη ροή του UAVcast-Pro με ένα μικρό αρχείο SDP που την περιγράφει. Αν προτιμάτε να τραβήξετε το βίντεο από το drone αντί να σας το στέλνει, ο διακομιστής πολυμέσων του drone προσφέρει επίσης κάθε κάμερα μέσω RTSP. Και οι δύο τρόποι προσθέτουν περισσότερη καθυστέρηση από το QGroundControl, το Mission Planner ή το GStreamer, οπότε χρησιμοποιήστε τους για παρακολούθηση και εγγραφή, όχι για πτήση.

## Αναπαραγωγή της ροής UDP στο VLC

1. Στο drone, προσθέστε προορισμό στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του υπολογιστή και ενεργοποιήστε την **Ενεργοποίηση βίντεο**.

2. Αποθηκεύστε αυτό ως `uavcast.sdp`:

   ```text
   v=0
   o=- 0 0 IN IP4 127.0.0.1
   s=UAVcast-Pro
   c=IN IP4 0.0.0.0
   t=0 0
   m=video 5600 RTP/AVP 96
   a=rtpmap:96 H264/90000
   ```

3. Ανοίξτε το στο VLC με **Media → Open File**.

Για την κάμερα 2 στη διπλή ροή, φτιάξτε αντίγραφο με `m=video 5601`. Για να προσθέσετε το κομμάτι του ήχου, προσθέστε στο τέλος:

```text
m=audio 5602 RTP/AVP 97
a=rtpmap:97 opus/48000/2
```

Με τη **Μορφή** ήχου στο [AAC](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/#aac), προσθέστε αντί γι' αυτό:

```text
m=audio 5602 RTP/AVP 98
a=rtpmap:98 MPEG4-GENERIC/48000/2
a=fmtp:98 streamtype=5;profile-level-id=1;mode=AAC-hbr;sizelength=13;indexlength=3;indexdeltalength=3;config=1190
```

Για να μειώσετε την καθυστέρηση, χαμηλώστε το **Network caching** στο VLC (**Tools → Preferences → Show settings: All → Input / Codecs**). Περιμένετε πάντως περισσότερη καθυστέρηση από το GStreamer.

## Τραβήξτε το βίντεο από το drone μέσω RTSP

Όσο τρέχει η κάμερα με την **Ενεργοποίηση ζωντανής προβολής;** επιλεγμένη, ή με ενεργή την εγγραφή κάμερας, ο διακομιστής πολυμέσων του drone δημοσιεύει κάθε κάμερα μέσω RTSP (μόνο TCP) στη θύρα 8554:

```text
rtsp://<drone-ip>:8554/camera     # κάμερα 1
rtsp://<drone-ip>:8554/camera2    # κάμερα 2 (διπλή ροή)
```

Με ενεργό το **Ήχος**, ο ήχος είναι στην ίδια ροή, στη [μορφή που επιλέξατε](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/#aac).

Ανοίξτε τη στο VLC (**Media → Open Network Stream**), σε σύστημα διαχείρισης βίντεο, ή με GStreamer:

```bash
gst-launch-1.0 rtspsrc location=rtsp://192.168.1.50:8554/camera latency=100 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Χρησιμοποιήστε το στο τοπικό δίκτυο ή μέσω VPN. Μην προωθείτε τη θύρα 8554 στο internet: η ροή δεν έχει κωδικό πρόσβασης.

## Ποια μέθοδο να χρησιμοποιήσω;

| Θέλετε | Χρησιμοποιήστε |
| --- | --- |
| Να πετάξετε με βίντεο | [QGroundControl](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/qgroundcontrol/) ή [Mission Planner](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/mission-planner/) |
| Γρήγορη δοκιμή, παράθυρο δεύτερης κάμερας ή ήχο | GStreamer σε [Windows](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-linux/) ή [macOS](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC, επειδή είναι ήδη εγκατεστημένο | Το αρχείο SDP παραπάνω |
| Έναν υπολογιστή ή σύστημα που πρέπει να τραβά το βίντεο μόνο του | RTSP |

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/vlc-and-rtsp/
