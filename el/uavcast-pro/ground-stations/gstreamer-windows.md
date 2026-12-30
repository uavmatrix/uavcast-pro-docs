# GStreamer σε Windows

> Εγκαταστήστε το GStreamer σε Windows (MSVC 64-bit, Complete), προσθέστε το στο PATH και αναπαράγετε το βίντεο H.264 και τον ήχο Opus του UAVcast-Pro με gst-launch-1.0 σε PowerShell ή cmd. Τείχος προστασίας και λύσεις.

Το GStreamer αναπαράγει τη ροή βίντεο του UAVcast-Pro στο δικό του παράθυρο, χωρίς πρόγραμμα σταθμού εδάφους. Χρησιμοποιήστε το για να δείτε αν το βίντεο φτάνει στον υπολογιστή, για να παρακολουθήσετε δεύτερη κάμερα δίπλα στο Mission Planner ή στο QGroundControl, ή για να ακούσετε το κομμάτι του ήχου. Θέλει περίπου πέντε λεπτά για να ρυθμιστεί.

## Πριν ξεκινήσετε

Στο drone, προσθέστε προορισμό στους [Σταθμούς εδάφους](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/) με τη διεύθυνση IP αυτού του PC (`ipconfig` τη δείχνει· χρησιμοποιήστε τη διεύθυνση VPN μέσω 4G) και ενεργοποιήστε την **Ενεργοποίηση βίντεο**.

## Βήμα 1: Εγκατάσταση του GStreamer

1. Μεταβείτε στο [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) και κατεβάστε τον εγκαταστάτη **runtime** για Windows, για **MSVC 64-bit** (όχι τον εγκαταστάτη ανάπτυξης, και όχι το MinGW).
2. Εκτελέστε τον και επιλέξτε **Complete** όταν σας ζητηθεί ο τύπος εγκατάστασης.
3. Σημειώστε τον φάκελο εγκατάστασης. Οι νεότεροι εγκαταστάτες χρησιμοποιούν `C:\Program Files\gstreamer\1.0\msvc_x86_64`, οι παλαιότεροι `C:\gstreamer\1.0\msvc_x86_64`.

> **Επιλέξτε Complete, όχι Typical**
>
> Η εγκατάσταση **Typical** αφήνει έξω τον αποκωδικοποιητή H.264 (`avdec_h264`). Τότε η εντολή παρακάτω αποτυγχάνει με *no element "avdec_h264"*. Εκτελέστε ξανά τον εγκαταστάτη και επιλέξτε **Complete**.

## Βήμα 2: Προσθήκη του GStreamer στο PATH

Για να τρέχετε το `gst-launch-1.0` από οποιονδήποτε φάκελο, προσθέστε τον φάκελο `bin` του στο PATH του χρήστη σας. Στο PowerShell (δεν χρειάζονται δικαιώματα διαχειριστή), με τον φάκελο εγκατάστασής σας:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Κλείστε και ανοίξτε ξανά το τερματικό, και μετά ελέγξτε:

```powershell
gst-launch-1.0 --version
```

Ή χρησιμοποιήστε τις ρυθμίσεις των Windows: αναζητήστε το **Edit environment variables for your account**, επιλέξτε **Path** → **Edit** → **New** και επικολλήστε τον φάκελο `bin`.

## Βήμα 3: Αναπαραγωγή του βίντεο

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Κρατήστε τα μονά εισαγωγικά γύρω από το `caps=…`: χωρίς αυτά, το PowerShell χωρίζει την τιμή στα κόμματα.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Ένα παράθυρο ανοίγει μόλις φτάσει το πρώτο keyframe. Κλείστε το, ή πατήστε **Ctrl+C** στο τερματικό, για να σταματήσετε.

> **Τι πρέπει να δείτε**
>
> 1. Το τερματικό εμφανίζει `Setting pipeline to PLAYING ...` και περιμένει βίντεο.
> 2. Όταν φτάσουν τα πρώτα πακέτα, το `-v` εμφανίζει γραμμές με `caps = application/x-rtp`.
> 3. Ανοίγει ένα παράθυρο βίντεο με την εικόνα της κάμερας.
>
> Αν σταματήσει μετά το βήμα 1, δεν φτάνει βίντεο σε αυτόν τον υπολογιστή: δείτε τον πίνακα αντιμετώπισης προβλημάτων παρακάτω.

Για την κάμερα 2 στη [διπλή ροή](https://docs.uavmatrix.com/el/uavcast-pro/camera/multi-camera/), εκτελέστε την ίδια εντολή σε δεύτερο τερματικό με `port=5601`.

### Παραλλαγή χαμηλότερης καθυστέρησης

Σε καλή σύνδεση, αφαιρέστε την καθυστέρηση του jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Στο 4G, κρατήστε το προεπιλεγμένο jitter buffer (η πρώτη εντολή)· κρύβει τα καθυστερημένα πακέτα.

### Συντόμευση με διπλό κλικ

Αποθηκεύστε το ως `uavcast-video.cmd` στην επιφάνεια εργασίας και κάντε διπλό κλικ πάνω του:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Αν το GStreamer δεν είναι στο PATH, προσθέστε ως δεύτερη γραμμή την εντολή `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"`.

## Ακούστε τον ήχο

Ενεργοποιήστε τα **Ήχος** και **Αποστολή ήχου στους σταθμούς εδάφους** στη σελίδα **Κάμερα** του drone. Ο ήχος φτάνει στη **Θύρα βίντεο + 2**:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Με τη **Μορφή** ήχου στο [AAC](https://docs.uavmatrix.com/el/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Επιτρέψτε το μέσω του τείχους προστασίας

Την πρώτη φορά που το `gst-launch-1.0` ακούει, τα Windows ρωτούν αν θα το επιτρέψετε. Επιλέξτε **Private** και **Public** (οι προσαρμογείς VPN είναι συχνά Public). Για να ανοίξετε τις θύρες για οποιοδήποτε πρόγραμμα, σε PowerShell με δικαιώματα διαχειριστή:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Αντιμετώπιση προβλημάτων

| Μήνυμα ή σύμπτωμα | Λύση |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | Το GStreamer δεν είναι στο PATH. Κάντε το βήμα 2 και ανοίξτε νέο τερματικό, ή τρέξτε την εντολή από τον φάκελο `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Εγκατάσταση Typical. Εγκαταστήστε ξανά με **Complete**. |
| *no element "rtph264depay"* ή *"udpsrc"* | Η ίδια αιτία: τα σύνολα plugin δεν εγκαταστάθηκαν. Εγκαταστήστε ξανά με **Complete**. |
| Τρέχει, αλλά δεν ανοίγει παράθυρο | Δεν φτάνει τίποτα. Ελέγξτε τη διεύθυνση IP προορισμού στο drone (διεύθυνση VPN μέσω 4G), την **Ενεργοποίηση βίντεο**, την κάμερα και το τείχος προστασίας. Με `-v`, εμφανίζεται γραμμή με `caps = application/x-rtp` μόλις φτάσουν τα πακέτα. |
| *Could not get/set settings from/on resource* ή σφάλμα bind | Άλλο πρόγραμμα (Mission Planner, QGroundControl, δεύτερο GStreamer) ακούει ήδη σε αυτή τη θύρα. Κλείστε το. |
| Η εικόνα γίνεται γκρίζα και θολή ή παγώνει | Απώλεια πακέτων. Μειώστε το bitrate στο drone και ορίστε το **Ρυθμός ανάκτησης ροής** σε 15–30 καρέ. |
| *erroneous pipeline: could not parse caps* στο PowerShell | Λείπουν τα εισαγωγικά γύρω από το `caps=…`, ή είναι διπλά εισαγωγικά με κενά. Χρησιμοποιήστε την εντολή PowerShell ακριβώς όπως φαίνεται. |

Linux ή Mac; Δείτε [GStreamer σε Linux](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-linux/) ή [GStreamer σε macOS](https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/el/uavcast-pro/ground-stations/gstreamer-windows/
