# ลิงก์แชร์และความเป็นส่วนตัว

> วิธีการทำงานของลิงก์แชร์ MavCraft GCS: การเข้ารหัสตั้งแต่ต้นทางบนคอมพิวเตอร์ของคุณ รีเลย์ UAVmatrix ที่อ่านข้อมูลของคุณไม่ได้ ผู้ชมที่ดูได้อย่างเดียว วันหมดอายุของลิงก์ และสิ่งที่ถูกเก็บและไม่ถูกเก็บ (GDPR)

ลิ้นชัก **แชร์** สร้างลิงก์เว็บส่วนตัวไปยังแผนที่และอากาศยานที่คุณเลือก ทุกคนที่คุณส่งลิงก์ให้จะดูสดได้ในเบราว์เซอร์ บนโทรศัพท์หรือคอมพิวเตอร์ โดยไม่ต้องติดตั้งอะไร ผู้ที่ดูจะควบคุมอะไรไม่ได้เลย

หน้านี้อธิบายว่าลิงก์ทำงานอย่างไร ใครเป็นผู้ดูแลเซิร์ฟเวอร์ที่ลิงก์ผ่าน และสิ่งใดถูกเก็บหรือไม่ถูกเก็บ

## สร้างลิงก์

เปิดแท็บ **แชร์** ที่ขอบขวาของมุมมองบิน แล้วเลือก:

- **ชื่อเรื่อง:** แสดงที่ด้านบนของหน้า
- **อากาศยาน:** อากาศยานทั้งหมด รวมถึงลำที่เชื่อมต่อในภายหลัง หรือเฉพาะลำที่คุณเลือก
- **สิ่งที่จะแชร์:** ตำแหน่งและเส้นทาง ความสูงและความเร็ว สถานะ ภารกิจและเฟนซ์ วิดีโอ และตำแหน่ง home ค่า home ปิดอยู่เป็นค่าเริ่มต้น สิ่งที่คุณไม่เลือกจะไม่ถูกส่งเด็ดขาด
- **คุณภาพวิดีโอ:** อัตโนมัติ ต่ำ ปานกลาง หรือสูง
- **ลิงก์สิ้นสุดหลังจาก:** 1, 4, 8 หรือ 24 ชั่วโมง คุณเพิ่มได้ครั้งละหนึ่งชั่วโมงขณะแชร์ โดยรวมไม่เกิน 24 ชั่วโมง
- **ผู้รับชมพร้อมกัน:** ค่าเริ่มต้นคือ 25 และมากที่สุด 100
- **แชร์ต่อหลัง MavCraft รีสตาร์ต:** ลิงก์จะถูกเก็บไว้ในที่เก็บคีย์ของคอมพิวเตอร์ และกลับมาเมื่อ MavCraft เริ่มทำงานอีกครั้ง หากไม่เปิดตัวเลือกนี้ ลิงก์จะสิ้นสุดราว 10 นาทีหลังจาก MavCraft ปิด หากเปิด จะราว 1 ชั่วโมง

กด **เริ่มแชร์** แล้วคัดลอกลิงก์หรือแสดง QR code ของลิงก์ **หยุดแชร์** จะสิ้นสุดลิงก์ทันทีสำหรับทุกคน

## วิธีการทำงาน

![MavCraft เข้ารหัสมุมมองบนคอมพิวเตอร์ของคุณ แล้วส่งข้อมูลที่ล็อกไว้ไปยังรีเลย์ UAVmatrix ที่ view.uavmatrix.com รีเลย์จะส่งต่อให้เบราว์เซอร์ที่เปิดลิงก์ คีย์เดินทางอยู่ในลิงก์ที่คุณส่งเองเท่านั้น](data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4ODAgMzgwIiByb2xlPSJpbWciIGFyaWEtbGFiZWxsZWRieT0idCBkIiBmb250LWZhbWlseT0ic3lzdGVtLXVpLCAtYXBwbGUtc3lzdGVtLCBTZWdvZSBVSSwgUm9ib3RvLCBzYW5zLXNlcmlmIj4KICA8dGl0bGUgaWQ9InQiPkhvdyBhIE1hdkNyYWZ0IHNoYXJlIGxpbmsgd29ya3M8L3RpdGxlPgogIDxkZXNjIGlkPSJkIj5NYXZDcmFmdCBlbmNyeXB0cyB0aGUgdmlldyBvbiB5b3VyIGNvbXB1dGVyIGFuZCBzZW5kcyBvbmx5IGxvY2tlZCBkYXRhIHRvIHRoZSBVQVZtYXRyaXggcmVsYXkgYXQgdmlldy51YXZtYXRyaXguY29tLiBUaGUgcmVsYXkgcGFzc2VzIGl0IG9uIHRvIHRoZSBicm93c2VycyB0aGF0IG9wZW4gdGhlIGxpbmsuIFRoZSBrZXkgdHJhdmVscyBvbmx5IGluc2lkZSB0aGUgbGluayB5b3Ugc2VuZCB5b3Vyc2VsZiwgYWZ0ZXIgdGhlICMgc2lnbiwgYW5kIG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LiBWaWV3ZXJzIGNhbiBvbmx5IHNlbmQgYSBrZWVwLWFsaXZlIHBpbmcgYmFjay48L2Rlc2M+CiAgPGRlZnM+CiAgICA8bWFya2VyIGlkPSJhIiB2aWV3Qm94PSIwIDAgMTAgMTAiIHJlZlg9IjkiIHJlZlk9IjUiIG1hcmtlcldpZHRoPSI3IiBtYXJrZXJIZWlnaHQ9IjciIG9yaWVudD0iYXV0by1zdGFydC1yZXZlcnNlIj48cGF0aCBkPSJNMCAwTDEwIDVMMCAxMHoiIGZpbGw9IiNmOTczMTYiLz48L21hcmtlcj4KICAgIDxtYXJrZXIgaWQ9ImciIHZpZXdCb3g9IjAgMCAxMCAxMCIgcmVmWD0iOSIgcmVmWT0iNSIgbWFya2VyV2lkdGg9IjciIG1hcmtlckhlaWdodD0iNyIgb3JpZW50PSJhdXRvLXN0YXJ0LXJldmVyc2UiPjxwYXRoIGQ9Ik0wIDBMMTAgNUwwIDEweiIgZmlsbD0iIzY0NzQ4YiIvPjwvbWFya2VyPgogICAgPG1hcmtlciBpZD0iayIgdmlld0JveD0iMCAwIDEwIDEwIiByZWZYPSI5IiByZWZZPSI1IiBtYXJrZXJXaWR0aD0iNyIgbWFya2VySGVpZ2h0PSI3IiBvcmllbnQ9ImF1dG8tc3RhcnQtcmV2ZXJzZSI+PHBhdGggZD0iTTAgMEwxMCA1TDAgMTB6IiBmaWxsPSIjMTZhMzRhIi8+PC9tYXJrZXI+CiAgPC9kZWZzPgogIDxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSI4ODAiIGhlaWdodD0iMzgwIiByeD0iMTYiIGZpbGw9IiMwZjE3MmEiLz4KCiAgPCEtLSBNYXZDcmFmdCAtLT4KICA8cmVjdCB4PSIyNCIgeT0iOTYiIHdpZHRoPSIyMjAiIGhlaWdodD0iMTUwIiByeD0iMTIiIGZpbGw9IiMxZTI5M2IiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHRleHQgeD0iMTM0IiB5PSIxMjgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmOGZhZmMiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSI3MDAiPk1hdkNyYWZ0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5vbiB5b3VyIGNvbXB1dGVyPC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMTg2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5NYWtlcyB0aGUgc2VjcmV0PC90ZXh0PgogIDx0ZXh0IHg9IjEzNCIgeT0iMjA2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjZTJlOGYwIiBmb250LXNpemU9IjEzIj5FbmNyeXB0cyBldmVyeXRoaW5nIGhlcmU8L3RleHQ+CiAgPHRleHQgeD0iMTM0IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPihBRVMtMjU2LUdDTSk8L3RleHQ+CgogIDwhLS0gUmVsYXkgLS0+CiAgPHJlY3QgeD0iMzMwIiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjNjQ3NDhiIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI0NDAiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+VUFWbWF0cml4IHJlbGF5PC90ZXh0PgogIDx0ZXh0IHg9IjQ0MCIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj52aWV3LnVhdm1hdHJpeC5jb208L3RleHQ+CiAgPHRleHQgeD0iNDQwIiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlBhc3NlcyBvbiBsb2NrZWQgZGF0YTwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIwNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+SGFzIG5vIGtleSwgY2FuJ3QgcmVhZCBpdDwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjIyNiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2UyZThmMCIgZm9udC1zaXplPSIxMyI+RW5kcyB0aGUgbGluayBvbiB0aW1lPC90ZXh0PgoKICA8IS0tIFZpZXdlcnMgLS0+CiAgPHJlY3QgeD0iNjM2IiB5PSI5NiIgd2lkdGg9IjIyMCIgaGVpZ2h0PSIxNTAiIHJ4PSIxMiIgZmlsbD0iIzFlMjkzYiIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIiLz4KICA8dGV4dCB4PSI3NDYiIHk9IjEyOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9IjcwMCI+UGVvcGxlIHdhdGNoaW5nPC90ZXh0PgogIDx0ZXh0IHg9Ijc0NiIgeT0iMTUwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5hbnkgd2ViIGJyb3dzZXI8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIxODYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlVubG9jayB3aXRoIHRoZSBrZXk8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMDYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPmZyb20gdGhlIGxpbms8L3RleHQ+CiAgPHRleHQgeD0iNzQ2IiB5PSIyMjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNlMmU4ZjAiIGZvbnQtc2l6ZT0iMTMiPlZpZXcgb25seSwgbm8gY29udHJvbHM8L3RleHQ+CgogIDwhLS0gZGF0YSBhcnJvd3MgLS0+CiAgPGxpbmUgeDE9IjI0OCIgeTE9IjE1MCIgeDI9IjMyNCIgeTI9IjE1MCIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utd2lkdGg9IjMiIG1hcmtlci1lbmQ9InVybCgjYSkiLz4KICA8dGV4dCB4PSIyODYiIHk9IjE0MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2ZkYmE3NCIgZm9udC1zaXplPSIxMiI+bG9ja2VkPC90ZXh0PgogIDxsaW5lIHgxPSI1NTQiIHkxPSIxNTAiIHgyPSI2MzAiIHkyPSIxNTAiIHN0cm9rZT0iI2Y5NzMxNiIgc3Ryb2tlLXdpZHRoPSIzIiBtYXJrZXItZW5kPSJ1cmwoI2EpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIxNDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNmZGJhNzQiIGZvbnQtc2l6ZT0iMTIiPmxvY2tlZDwvdGV4dD4KICA8bGluZSB4MT0iNjMwIiB5MT0iMjAwIiB4Mj0iNTU0IiB5Mj0iMjAwIiBzdHJva2U9IiM2NDc0OGIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWRhc2hhcnJheT0iNSA0IiBtYXJrZXItZW5kPSJ1cmwoI2cpIi8+CiAgPHRleHQgeD0iNTkyIiB5PSIyMjAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM5NGEzYjgiIGZvbnQtc2l6ZT0iMTIiPnBpbmcgb25seTwvdGV4dD4KCiAgPCEtLSBrZXkgcGF0aCAtLT4KICA8cGF0aCBkPSJNMTM0IDI1MCBWMzE2IEg3NDYgVjI1MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMTZhMzRhIiBzdHJva2Utd2lkdGg9IjIuNSIgc3Ryb2tlLWRhc2hhcnJheT0iNyA1IiBtYXJrZXItZW5kPSJ1cmwoI2spIi8+CiAgPHJlY3QgeD0iMjUwIiB5PSIzMDAiIHdpZHRoPSIzODAiIGhlaWdodD0iMzIiIHJ4PSIxNiIgZmlsbD0iIzA1MmUxNiIgc3Ryb2tlPSIjMTZhMzRhIi8+CiAgPHRleHQgeD0iNDQwIiB5PSIzMjEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNiYmY3ZDAiIGZvbnQtc2l6ZT0iMTMiPllvdSBzZW5kIHRoZSBsaW5rIHlvdXJzZWxmOiB2aWV3LnVhdm1hdHJpeC5jb20vIzx0c3BhbiBmb250LXdlaWdodD0iNzAwIj5rZXk8L3RzcGFuPjwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjM1NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzk0YTNiOCIgZm9udC1zaXplPSIxMiI+QnJvd3NlcnMgbmV2ZXIgc2VuZCB0aGUgcGFydCBhZnRlciAjIHRvIGEgc2VydmVyLCBzbyB0aGUga2V5IG5ldmVyIHJlYWNoZXMgdGhlIHJlbGF5LjwvdGV4dD4KCiAgPHRleHQgeD0iNDQwIiB5PSI0OCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI2Y4ZmFmYyIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjcwMCI+SG93IGEgc2hhcmUgbGluayB3b3JrczwvdGV4dD4KICA8dGV4dCB4PSI0NDAiIHk9IjcyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjOTRhM2I4IiBmb250LXNpemU9IjEzIj5DbG91ZGZsYXJlIHNpdHMgaW4gZnJvbnQgb2YgdGhlIHJlbGF5IGFuZCwgbGlrZSB0aGUgcmVsYXksIG9ubHkgZXZlciBzZWVzIGxvY2tlZCBkYXRhLjwvdGV4dD4KPC9zdmc+Cg==)

1. **MavCraft สร้างความลับ** บนคอมพิวเตอร์ของคุณ เป็นอักขระสุ่ม 22 ตัว จากความลับนี้ MavCraft ได้มาสองอย่าง คือ **channel id** ที่บอกรีเลย์ว่าเป็นลิงก์ไหน และ **คีย์ AES-256-GCM** ที่ล็อกข้อมูล
2. **MavCraft เข้ารหัสทุกอย่างบนคอมพิวเตอร์ของคุณ** ไม่ว่าจะเป็นอากาศยาน ภารกิจ เฟนซ์ และวิดีโอ ก่อนที่จะส่งออกไปจากเครื่อง
3. **ข้อมูลที่ล็อกแล้วจะถูกส่งไปยังรีเลย์ UAVmatrix** ที่ `view.uavmatrix.com` ซึ่งจะส่งต่อให้ทุกคนที่ดูลิงก์นั้น รีเลย์มีเพียง channel id เท่านั้น มันไม่มีคีย์เลย จึงอ่านตำแหน่ง ชื่อ วิดีโอ หรือสิ่งอื่นที่คุณแชร์ไม่ได้
4. **คุณส่งลิงก์เองด้วยตนเอง** ทางแชต อีเมล หรือ QR code ลิงก์จะมีลักษณะเช่น `https://view.uavmatrix.com/#…` คีย์อยู่ในส่วนหลัง `#` เบราว์เซอร์ไม่เคยส่งส่วนนั้นไปยังเซิร์ฟเวอร์ คีย์จึงไม่ไปถึงรีเลย์ Cloudflare หรือใครก็ตามที่อยู่ระหว่างทาง
5. **เบราว์เซอร์จะปลดล็อกข้อมูล** ด้วยคีย์จากลิงก์ และแสดงแผนที่ อากาศยาน และวิดีโอ

### ดูได้อย่างเดียว

เบราว์เซอร์ของผู้ชมส่งกลับได้เพียงอย่างเดียว คือสัญญาณ keep-alive ไม่มีวิธีส่งคำสั่ง เปลี่ยนการตั้งค่า หรือเข้าถึงอากาศยานผ่านลิงก์แชร์ MavCraft เองรู้เพียงจำนวนผู้ที่กำลังดูและเวลาที่ลิงก์สิ้นสุดเท่านั้น

### ลิงก์สิ้นสุด

ลิงก์จะสิ้นสุดเมื่อคุณกด **หยุดแชร์** เมื่อหมดเวลา (มากที่สุด 24 ชั่วโมง) หรือเมื่อ MavCraft หายไป 10 นาที (1 ชั่วโมงหากเปิด **แชร์ต่อหลัง MavCraft รีสตาร์ต**) หลังจากนั้นหน้าจะแสดงว่าลิงก์สิ้นสุดแล้ว ลิงก์ที่สิ้นสุดแล้วจะเปิดอีกหรือทำให้กลับมาใช้ได้โดยใครก็ไม่ได้ ดังนั้นหากต้องการแชร์อีก ให้สร้างลิงก์ใหม่

### ใครเป็นผู้ดูแลรีเลย์

รีเลย์ดำเนินการโดย **UAVmatrix** ซึ่งบริหารงานโดย **Kodea Solutions Egeland ENK** (นอร์เวย์ org. nr. 911 782 162) รีเลย์ทำงานบนเซิร์ฟเวอร์ที่เช่าจาก **Hetzner Online GmbH** โดยมี **Cloudflare** อยู่ด้านหน้าเพื่อป้องกันการโจมตี Cloudflare และ Hetzner เห็นเพียงข้อมูลแชร์ที่เข้ารหัสเท่านั้น เช่นเดียวกับรีเลย์

รีเลย์เป็นส่วนหนึ่งของบริการ UAVmatrix ส่วน MavCraft เองเป็นซอฟต์แวร์ฟรีและโอเพนซอร์ส และโค้ดการเข้ารหัสอยู่ใน [คลัง MavCraft](https://github.com/uavmatrix/mavcraft) สาธารณะ (`crates/mavcraft-share`)

## ความเป็นส่วนตัวและ GDPR

เราออกแบบลิงก์แชร์ให้เรา **ไม่สามารถเห็นสิ่งที่คุณแชร์** เราไม่เก็บข้อมูลส่วนบุคคลใดเกี่ยวกับผู้แชร์หรือผู้ที่ดู เพื่อดำเนินบริการและป้องกันการใช้ในทางที่ผิด รีเลย์จะจัดการข้อมูลทางเทคนิคจำนวนเล็กน้อย ซึ่งระบุไว้ครบถ้วนในหน้านี้

### สิ่งที่รีเลย์มองไม่เห็น

- ตำแหน่ง เส้นทาง ความสูง ชื่อ ภารกิจ เฟนซ์ ตำแหน่ง home หรือวิดีโอของอากาศยาน ข้อมูลเหล่านี้ถูกเข้ารหัสด้วยคีย์ที่เราไม่เคยมี
- คีย์ของลิงก์ หรือลิงก์ทั้งหมด
- ชื่อเรื่องของการแชร์

### สิ่งที่รีเลย์เก็บไว้ขณะลิงก์เปิดอยู่

- **channel id** ของลิงก์ที่เปิดอยู่แต่ละลิงก์ แฮชของโทเคนลับที่ MavCraft ใช้จัดการลิงก์ เวลาที่สร้าง เวลาที่สิ้นสุด และจำนวนผู้ชมสูงสุด ข้อมูลนี้บันทึกลงดิสก์ของเซิร์ฟเวอร์ (`shares.json`) เพียงเพื่อให้ลิงก์ที่เปิดอยู่ยังทำงานต่อได้หากรีเลย์รีสตาร์ต ไม่มีคีย์และไม่มีข้อมูลใดเกี่ยวกับคุณ ข้อมูลนี้จะถูกลบเมื่อลิงก์สิ้นสุด
- **id ของลิงก์ที่สิ้นสุดแล้ว** เป็นเวลาไม่เกิน 25 ชั่วโมงหลังสิ้นสุด เพื่อไม่ให้ใครสร้างลิงก์ใหม่ด้วย id เดิมได้ จากนั้นจะถูกลบ
- **เฟรมที่เข้ารหัสล่าสุด** ของแต่ละประเภท (อากาศยาน ภารกิจ เส้นทาง) เก็บไว้ในหน่วยความจำเท่านั้น เพื่อให้คนที่เปิดลิงก์เห็นแผนที่ทันที ข้อมูลยังคงถูกเข้ารหัส และจะหายไปเมื่อลิงก์สิ้นสุด
- **ที่อยู่ IP เก็บไว้ในหน่วยความจำเท่านั้น** เพื่อจำกัดว่าที่อยู่หนึ่งสร้างลิงก์ได้กี่ลิงก์ต่อชั่วโมง และเปิดการดูได้กี่ครั้ง ข้อมูลเหล่านี้จะไม่ถูกเขียนลงดิสก์หรือล็อก และจะถูกลืมเมื่อปิดการดูหรือเมื่อครบหนึ่งชั่วโมง

### จำนวนการใช้งานแบบไม่ระบุตัวตน

รีเลย์เก็บ **ตัวนับรายวัน** โดยไม่มีข้อมูลที่ระบุตัวบุคคล ลิงก์ หรือที่อยู่ IP ตัวนับเหล่านี้ช่วยให้เราเห็นว่าฟีเจอร์นี้มีคนใช้และทำงานดีหรือไม่:

- จำนวนลิงก์ที่สร้าง จำนวนลิงก์ที่ถูกดู จำนวนครั้งที่เปิดลิงก์ จำนวนผู้ชมพร้อมกันสูงสุด และระยะเวลาที่ลิงก์อยู่
- ลิงก์สิ้นสุดอย่างไร (หยุดแล้ว หมดอายุ หรือ MavCraft หายไป)
- เวอร์ชัน MavCraft และระบบปฏิบัติการของผู้แชร์ (เช่น `0.2.30`, `windows`)
- **ประเทศ** ของผู้แชร์และของผู้ชมแต่ละคน เป็นรหัสสองตัวอักษร (เช่น `NO`) ได้มาจากส่วนหัวประเทศของ Cloudflare ไม่ได้เก็บที่อยู่ IP
- **ประเภทอุปกรณ์** ของผู้ชม (โทรศัพท์ แท็บเล็ต หรือเดสก์ท็อป) และ **เบราว์เซอร์** (Chrome, Edge, Safari, Firefox หรืออื่น ๆ) ซึ่งอ่านจาก User-Agent ของเบราว์เซอร์ ไม่ได้เก็บ User-Agent เอง
- วิดีโอถูกแชร์และถูกดูหรือไม่ และส่งข้อมูลที่เข้ารหัสไปเท่าใด

ตัวนับเหล่านี้จะเก็บไว้ **400 วัน** แล้วจึงลบ เนื่องจากเป็นเพียงยอดรวมต่อวัน จึงไม่สามารถย้อนกลับไปหาคุณหรือลิงก์ได้

### สิ่งที่ไม่ได้เก็บ

- **ไม่มีบันทึกการเข้าถึง** การบันทึกการเข้าถึงของเว็บเซิร์ฟเวอร์ปิดอยู่สำหรับ `view.uavmatrix.com`
- **ไม่มีคุกกี้และไม่มีสคริปต์ติดตาม** ในหน้าของผู้ชม หน้านี้จำได้เพียงการเลือกแผนที่สว่างหรือมืดของคุณในเบราว์เซอร์ของคุณเอง (local storage)
- **ไม่มีบัญชี** คุณไม่ต้องเข้าสู่ระบบเพื่อแชร์หรือเพื่อดู

### บริการอื่นที่เกี่ยวข้อง

- **Cloudflare** จัดการการเชื่อมต่อไปยัง `view.uavmatrix.com` และเห็นที่อยู่ IP ของผู้เข้าชม เช่นเดียวกับเว็บไซต์อื่นที่อยู่หลัง Cloudflare มันเห็นเพียงข้อมูลแชร์ที่เข้ารหัส ดู[นโยบายความเป็นส่วนตัวของ Cloudflare](https://www.cloudflare.com/privacypolicy/)
- **ไทล์แผนที่** ในหน้าของผู้ชมโหลดจาก [OpenFreeMap](https://openfreemap.org/) โดยเบราว์เซอร์ของผู้ชมโดยตรง เช่นเดียวกับบริการแผนที่ทั่วไป บริการนี้เห็นที่อยู่ IP ของผู้ชมและพื้นที่แผนที่ที่แสดง

### สิทธิของคุณ

ฐานทางกฎหมายสำหรับข้อมูลทางเทคนิคข้างต้นคือผลประโยชน์โดยชอบด้วยกฎหมายของเราในการดำเนินบริการที่ใช้งานได้และปลอดภัย (GDPR มาตรา 6(1)(f)) เนื่องจากเราไม่เก็บข้อมูลส่วนบุคคลของผู้แชร์หรือผู้ชม โดยปกติจึงไม่มีสิ่งใดเกี่ยวกับคุณที่เราจะค้น แก้ไข หรือลบได้ หากมีคำถาม ติดต่อเราที่ [uavmatrix@uavmatrix.com](mailto:uavmatrix@uavmatrix.com) หรืออ่าน[นโยบายความเป็นส่วนตัวของ UAVmatrix](https://uavmatrix.com/privacy-policy)

### เก็บลิงก์ของคุณเป็นความลับ

ทุกคนที่มีลิงก์จะดูได้จนกว่าลิงก์จะสิ้นสุด จึงควรแชร์เฉพาะกับคนที่คุณไว้ใจ หากลิงก์ไปถึงคนที่ไม่ควรได้รับ ให้กด **หยุดแชร์** แล้วสร้างลิงก์ใหม่

Source: https://docs.uavmatrix.com/th/mavcraft/share/
