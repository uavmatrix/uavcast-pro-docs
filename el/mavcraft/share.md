# Σύνδεσμος κοινοποίησης και απόρρητο

> Πώς λειτουργεί ένας σύνδεσμος κοινοποίησης του MavCraft GCS: κρυπτογράφηση από άκρο σε άκρο στον υπολογιστή σας, ο αναμεταδότης του UAVmatrix στο view.uavmatrix.com που δεν μπορεί να διαβάσει τα δεδομένα σας, προβολή μόνο, λήξη συνδέσμου, και τι αποθηκεύεται και τι όχι (GDPR).

Το συρτάρι **Κοινοποίηση** δημιουργεί ιδιωτικό σύνδεσμο web προς τον χάρτη σας και τα οχήματα που επιλέγετε. Όποιος λάβει τον σύνδεσμο μπορεί να παρακολουθεί ζωντανά σε πρόγραμμα περιήγησης, σε τηλέφωνο ή σε υπολογιστή, χωρίς να εγκαταστήσει τίποτα. Κανείς από όσους παρακολουθούν δεν μπορεί να ελέγξει τίποτα.

Αυτή η σελίδα εξηγεί πώς λειτουργεί ο σύνδεσμος, ποιος διαχειρίζεται τον διακομιστή από τον οποίο περνά, και ακριβώς τι αποθηκεύεται και τι όχι.

## Δημιουργία συνδέσμου

Ανοίξτε την καρτέλα **Κοινοποίηση** στη δεξιά άκρη της προβολής Πτήση και επιλέξτε:

- **Τίτλος:** εμφανίζεται στο πάνω μέρος της σελίδας.
- **Οχήματα:** όλα τα οχήματα, συμπεριλαμβανομένων εκείνων που θα συνδεθούν αργότερα, ή μόνο εκείνα που επιλέγετε.
- **Τι να κοινοποιηθεί:** θέση και διαδρομή, υψόμετρο και ταχύτητα, κατάσταση, αποστολή και γεωφράκτης, βίντεο, και θέση Home. Το Home είναι ανενεργό από προεπιλογή. Ό,τι αφήσετε ανενεργό δεν στέλνεται ποτέ.
- **Ποιότητα βίντεο:** Αυτόματο, Χαμηλή, Μεσαία ή Υψηλή.
- **Ο σύνδεσμος λήγει μετά από:** 1, 4, 8 ή 24 ώρες. Μπορείτε να προσθέσετε μία ώρα ενώ κοινοποιείτε, έως 24 ώρες συνολικά.
- **Άτομα που παρακολουθούν ταυτόχρονα:** 25 από προεπιλογή, το πολύ 100.
- **Συνέχιση κοινοποίησης μετά την επανεκκίνηση του MavCraft:** ο σύνδεσμος φυλάσσεται στην κλειδοθήκη του υπολογιστή σας και επιστρέφει όταν ξανανοίξει το MavCraft. Χωρίς αυτή την επιλογή, ο σύνδεσμος λήγει περίπου 10 λεπτά μετά το κλείσιμο του MavCraft. Με αυτήν, περίπου 1 ώρα.

Πατήστε **Έναρξη κοινοποίησης**, και μετά αντιγράψτε τον σύνδεσμο ή δείξτε τον κωδικό QR του. Το **Διακοπή κοινοποίησης** τερματίζει τον σύνδεσμο αμέσως για όλους.

## Πώς λειτουργεί

![Το MavCraft κρυπτογραφεί την προβολή στον υπολογιστή σας και στέλνει κλειδωμένα δεδομένα στον αναμεταδότη του UAVmatrix στο view.uavmatrix.com. Ο αναμεταδότης τα περνά στα προγράμματα περιήγησης που ανοίγουν τον σύνδεσμο. Το κλειδί ταξιδεύει μόνο μέσα στον σύνδεσμο που στέλνετε εσείς.](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **Το MavCraft δημιουργεί ένα μυστικό** στον υπολογιστή σας: 22 τυχαίους χαρακτήρες. Από αυτό το MavCraft παράγει δύο πράγματα: ένα **αναγνωριστικό καναλιού**, που λέει στον αναμεταδότη ποιος είναι ο σύνδεσμος αυτός, και ένα **κλειδί AES-256-GCM**, που κλειδώνει τα δεδομένα.
2. **Το MavCraft κρυπτογραφεί τα πάντα στον υπολογιστή σας**, τα οχήματα, την αποστολή, τους γεωφράκτες και το βίντεο, πριν βγει οτιδήποτε από αυτόν.
3. **Τα κλειδωμένα δεδομένα πηγαίνουν στον αναμεταδότη του UAVmatrix** στο `view.uavmatrix.com`, που τα προωθεί σε όποιον παρακολουθεί αυτόν τον σύνδεσμο. Ο αναμεταδότης έχει μόνο το αναγνωριστικό καναλιού. Ποτέ δεν έχει το κλειδί, οπότε δεν μπορεί να διαβάσει θέσεις, ονόματα, βίντεο ή οτιδήποτε άλλο κοινοποιείτε.
4. **Στέλνετε εσείς τον σύνδεσμο**, με συνομιλία, email ή κωδικό QR. Μοιάζει με `https://view.uavmatrix.com/#…`. Το κλειδί βρίσκεται στο μέρος μετά το `#`. Τα προγράμματα περιήγησης δεν στέλνουν ποτέ αυτό το μέρος σε διακομιστή, οπότε το κλειδί δεν φτάνει ποτέ στον αναμεταδότη, στο Cloudflare ή σε κάποιον άλλο ενδιάμεσο.
5. **Το πρόγραμμα περιήγησης ξεκλειδώνει τα δεδομένα** με το κλειδί από τον σύνδεσμο, και δείχνει τον χάρτη, τα οχήματα και το βίντεο.

### Μόνο προβολή

Το πρόγραμμα περιήγησης ενός θεατή μπορεί να στείλει πίσω μόνο ένα πράγμα: ένα σήμα keep-alive. Δεν υπάρχει τρόπος να στείλει εντολές, να αλλάξει ρυθμίσεις ή να φτάσει στο όχημα μέσω συνδέσμου κοινοποίησης. Το ίδιο το MavCraft μαθαίνει μόνο πόσοι παρακολουθούν και πότε λήγει ο σύνδεσμος.

### Λήξη συνδέσμων

Ένας σύνδεσμος λήγει όταν πατήσετε **Διακοπή κοινοποίησης**, όταν τελειώσει ο χρόνος του (το πολύ 24 ώρες), ή όταν το MavCraft έχει απουσιάσει για 10 λεπτά (1 ώρα με **Συνέχιση κοινοποίησης μετά την επανεκκίνηση του MavCraft**). Μετά, η σελίδα λέει ότι ο σύνδεσμος έληξε. Ένας σύνδεσμος που έχει λήξει δεν μπορεί να ανοίξει ξανά ούτε να επαναφερθεί από κανέναν, οπότε φτιάξτε νέο σύνδεσμο αν θέλετε να κοινοποιήσετε ξανά.

### Ποιος διαχειρίζεται τον αναμεταδότη

Τον αναμεταδότη διαχειρίζεται το **UAVmatrix**, το οποίο λειτουργεί η **Kodea Solutions Egeland ENK** (Νορβηγία, οργ. αρ. 911 782 162). Τρέχει σε διακομιστή νοικιασμένο από την **Hetzner Online GmbH**, με το **Cloudflare** μπροστά του για προστασία από επιθέσεις. Το Cloudflare και η Hetzner βλέπουν μόνο κρυπτογραφημένα δεδομένα κοινοποίησης, το ίδιο όπως ο αναμεταδότης.

Ο αναμεταδότης είναι μέρος της υπηρεσίας UAVmatrix. Το ίδιο το MavCraft είναι δωρεάν και ανοιχτού κώδικα, και ο κώδικας κρυπτογράφησης βρίσκεται στο δημόσιο [αποθετήριο του MavCraft](https://github.com/uavmatrix/mavcraft) (`crates/mavcraft-share`).

## Απόρρητο και GDPR

Φτιάξαμε τον σύνδεσμο κοινοποίησης έτσι ώστε εμείς **να μην μπορούμε να δούμε ό,τι κοινοποιείτε**. Δεν κρατάμε προσωπικά δεδομένα για αυτόν που κοινοποιεί ή για όσους παρακολουθούν. Για να λειτουργεί η υπηρεσία και να προστατεύεται από κατάχρηση, ο αναμεταδότης επεξεργάζεται μια μικρή ποσότητα τεχνικών δεδομένων, που αναφέρονται πλήρως εδώ.

### Τι δεν μπορεί να δει ο αναμεταδότης

- Θέσεις οχημάτων, διαδρομές, υψόμετρα, ονόματα, αποστολές, γεωφράκτες, θέση Home ή βίντεο. Είναι κρυπτογραφημένα με κλειδί που εμείς δεν έχουμε ποτέ.
- Το κλειδί του συνδέσμου ή ολόκληρος ο σύνδεσμος.
- Ο τίτλος της κοινοποίησης.

### Τι κρατά ο αναμεταδότης όσο ένας σύνδεσμος είναι ανοιχτός

- **Το αναγνωριστικό καναλιού** κάθε ανοιχτού συνδέσμου, ένα hash του μυστικού διακριτικού που χρησιμοποιεί το MavCraft για να τον διαχειρίζεται, πότε δημιουργήθηκε, πότε λήγει και το όριο θεατών. Αποθηκεύεται στον δίσκο του διακομιστή (`shares.json`) μόνο για να συνεχίζουν να λειτουργούν οι ανοιχτοί σύνδεσμοι αν επανεκκινηθεί ο αναμεταδότης. Δεν περιέχει κλειδί ούτε τίποτα για εσάς. Αφαιρείται όταν λήξει ο σύνδεσμος.
- **Το αναγνωριστικό ενός συνδέσμου που έληξε** για έως 25 ώρες μετά τη λήξη του, ώστε κανείς να μην μπορεί να ανοίξει νέο σύνδεσμο με το ίδιο αναγνωριστικό. Μετά διαγράφεται.
- **Το πιο πρόσφατο κρυπτογραφημένο καρέ** κάθε είδους (οχήματα, αποστολή, διαδρομές), μόνο στη μνήμη, ώστε όποιος ανοίγει τον σύνδεσμο να βλέπει αμέσως τον χάρτη. Παραμένει κρυπτογραφημένο, και σβήνει όταν λήξει ο σύνδεσμος.
- **Διευθύνσεις IP, μόνο στη μνήμη,** για να περιορίζεται πόσους συνδέσμους μπορεί να δημιουργήσει μία διεύθυνση ανά ώρα και πόσες προβολές μπορεί να έχει ανοιχτές. Ποτέ δεν γράφονται στον δίσκο ή στα αρχεία καταγραφής, και ξεχνιούνται όταν κλείσει η προβολή ή μετά την ώρα.

### Ανώνυμα στατιστικά χρήσης

Ο αναμεταδότης κρατά **μετρητές ανά ημέρα**, χωρίς τίποτα που να ταυτοποιεί άτομο, σύνδεσμο ή διεύθυνση IP. Αυτά μας βοηθούν να δούμε αν χρησιμοποιείται η λειτουργία και αν λειτουργεί καλά:

- Συνδέσεις που δημιουργήθηκαν, συνδέσεις που παρακολουθήθηκαν, πόσες φορές άνοιξε ένας σύνδεσμος, το μέγιστο πλήθος θεατών ταυτόχρονα, και πόση ώρα διήρκεσαν οι σύνδεσμοι.
- Πώς έληξαν οι σύνδεσμοι (διακόπηκαν, έληξαν, ή το MavCraft έχει φύγει).
- Η έκδοση του MavCraft και το λειτουργικό σύστημα του αποστολέα (για παράδειγμα `0.2.30`, `windows`).
- **Χώρα** του αποστολέα και κάθε θεατή, ως δύο γράμματα (για παράδειγμα `NO`). Προέρχεται από την κεφαλίδα χώρας του Cloudflare. Η ίδια η διεύθυνση IP δεν αποθηκεύεται.
- Ο **τύπος συσκευής** του θεατή (τηλέφωνο, tablet ή υπολογιστής) και το **πρόγραμμα περιήγησης** (Chrome, Edge, Safari, Firefox ή άλλο), που διαβάζονται από το User-Agent του προγράμματος περιήγησης. Το ίδιο το User-Agent δεν αποθηκεύεται.
- Αν κοινοποιήθηκε και παρακολουθήθηκε βίντεο, και πόσα κρυπτογραφημένα δεδομένα προωθήθηκαν.

Αυτοί οι μετρητές κρατιούνται για **400 ημέρες**, και μετά διαγράφονται. Επειδή είναι μόνο σύνολα ανά ημέρα, δεν μπορούν να αναχθούν σε εσάς ή σε σύνδεσμο.

### Τι δεν κρατείται

- **Χωρίς αρχεία πρόσβασης.** Η καταγραφή πρόσβασης του διακομιστή web είναι απενεργοποιημένη για το `view.uavmatrix.com`.
- **Χωρίς cookies και χωρίς σενάρια παρακολούθησης** στη σελίδα προβολής. Θυμάται μόνο την επιλογή σας για φωτεινό ή σκούρο χάρτη στο δικό σας πρόγραμμα περιήγησης (τοπική αποθήκευση).
- **Χωρίς λογαριασμό.** Δεν συνδέεστε για να κοινοποιήσετε ή να παρακολουθήσετε.

### Άλλες υπηρεσίες που εμπλέκονται

- Το **Cloudflare** χειρίζεται τη σύνδεση προς το `view.uavmatrix.com` και βλέπει τη διεύθυνση IP του επισκέπτη, όπως σε κάθε ιστότοπο πίσω από το Cloudflare. Βλέπει μόνο κρυπτογραφημένα δεδομένα κοινοποίησης. Δείτε την [πολιτική απορρήτου του Cloudflare](https://www.cloudflare.com/privacypolicy/).
- **Τα πλακίδια του χάρτη** στη σελίδα προβολής φορτώνονται από το [OpenFreeMap](https://openfreemap.org/), απευθείας από το πρόγραμμα περιήγησης του θεατή. Όπως κάθε υπηρεσία χαρτών, βλέπει τη διεύθυνση IP του θεατή και ποια περιοχή του χάρτη εμφανίζεται.

### Τα δικαιώματά σας

Η νομική βάση για τα τεχνικά δεδομένα παραπάνω είναι το έννομο συμφέρον μας να λειτουργούμε μια λειτουργική, ασφαλή υπηρεσία (άρθρο 6 παράγραφος 1 στοιχείο στ΄ του GDPR). Επειδή δεν αποθηκεύουμε προσωπικά δεδομένα για αποστολείς ή θεατές, συνήθως δεν υπάρχει τίποτα που θα μπορούσαμε να αναζητήσουμε, να διορθώσουμε ή να διαγράψουμε για εσάς. Αν έχετε ερωτήσεις, επικοινωνήστε μαζί μας στο [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) ή διαβάστε την [πολιτική απορρήτου του UAVmatrix](https://uavmatrix.com/privacy-policy).

### Κρατήστε τον σύνδεσμό σας ιδιωτικό

Όποιος έχει τον σύνδεσμο μπορεί να παρακολουθεί μέχρι να λήξει, οπότε κοινοποιήστε τον μόνο σε ανθρώπους που εμπιστεύεστε. Αν ένας σύνδεσμος φτάσει στο λάθος άτομο, πατήστε **Διακοπή κοινοποίησης** και φτιάξτε νέο.

Source: https://docs.uavmatrix.com/el/mavcraft/share/
