# ถ่ายทอดสด

> หาคีย์สตรีม YouTube ได้ที่ไหน วางคีย์ใน MavCraft GCS ที่ใด และถ่ายทอดสดพร้อม HUD บนวิดีโออย่างไร รวมถึง Twitch, Facebook, เซิร์ฟเวอร์ RTMP ใดก็ได้ และ SRT

**ถ่ายทอดสด** ส่งวิดีโอของโดรนพร้อม HUD ที่วาดทับอยู่ ตรงจาก MavCraft ไปยัง YouTube, Twitch, Facebook เซิร์ฟเวอร์ของคุณเอง หรือตัวรับการออกอากาศ คุณไม่จำเป็นต้องใช้ OBS หรือโปรแกรมอื่นเลย

เปิดแท็บ **วิดีโอ** ที่ขอบด้านขวา แล้วเปิดส่วน **ถ่ายทอดสด**

## ถ่ายทอดสดไปยัง YouTube

คุณต้องมีสิ่งเดียวจาก YouTube คือ **คีย์สตรีม** ของคุณ คีย์นี้บอก YouTube ว่าวิดีโอเป็นของช่องใด

### 1. คัดลอกคีย์สตรีม

*ภาพประกอบของ YouTube Studio: 1 ปุ่ม Create ที่มุมขวาบนพร้อม Go live ในเมนู 2 Stream ในเมนูด้านซ้าย 3 ช่อง Stream key พร้อมปุ่ม Copy อยู่ข้าง ๆ*

*ภาพประกอบ ตำแหน่งของคีย์สตรีมใน YouTube Studio.*

1. ใน MavCraft คลิก **เปิด YouTube Studio** ในส่วนถ่ายทอดสด แล้วเข้าสู่ระบบด้วยช่องของคุณ
2. คลิก **สร้าง** ที่มุมขวาบน แล้วคลิก **ถ่ายทอดสด**
3. คลิก **สตรีม** ในเมนูด้านซ้าย ครั้งแรกให้คลิก **สร้างสตรีม** แล้วตั้งชื่อ
4. ถัดจาก **คีย์สตรีม** คลิก **คัดลอก**

คุณไม่ต้องใช้ URL ของสตรีมในหน้านั้น MavCraft รู้ที่อยู่ของ YouTube อยู่แล้ว และส่งวิดีโอแบบเข้ารหัส

> **ใช้ช่องนี้เป็นครั้งแรกใช่ไหม?**
>
> YouTube อาจใช้เวลา**ถึง 24 ชั่วโมง**ในการเปิดการถ่ายทอดสด และช่องต้องได้รับการยืนยันก่อน ให้ทำก่อนวันที่คุณต้องใช้หนึ่งวัน ดู[เริ่มต้นใช้งานการถ่ายทอดสด](https://support.google.com/youtube/answer/2474026) ใน YouTube Help

### 2. วางคีย์ใน MavCraft แล้วถ่ายทอดสด

![ส่วนถ่ายทอดสดพร้อมเครื่องหมายตัวเลขห้าจุด: ส่งสตรีมไปที่เป็น YouTube ช่องคีย์สตรีมที่กรอกเป็นจุด ส่งเป็นวิดีโอ + HUD บิตเรต และปุ่มถ่ายทอดสดสีส้ม](https://docs.uavmatrix.com/th/img/mavcraft/settings/golive-youtube.webp)

1. ตั้ง **ส่งสตรีมไปที่** เป็น **YouTube**
2. วางคีย์ใน **คีย์สตรีม** แล้วกด **Enter** คีย์จะถูกเก็บไว้ในที่เก็บรหัสของคอมพิวเตอร์เครื่องนี้ จึงทำเพียงครั้งเดียว
3. เลือกว่าจะ **ส่ง** อะไร **วิดีโอ + HUD** เป็นตัวเลือกที่ใช้บ่อยที่สุด
4. ใช้ขนาดและบิตเรตเดิมไว้สำหรับการลองครั้งแรก ดู[คุณภาพภาพ](https://docs.uavmatrix.com/th/mavcraft/settings/go-live/#quality)
5. คลิก **ถ่ายทอดสด**

### 3. ตรวจสอบว่ากำลังถ่ายทอดสด

![ส่วนถ่ายทอดสดด้านล่างขณะกำลังสตรีม: ปุ่มหยุดสตรีม และบรรทัดที่มีจุดสีแดง สด 1280×720 30 fps 4.1 Mbit/s ตัวเข้ารหัส GPU เสียงเปิดอยู่](https://docs.uavmatrix.com/th/img/mavcraft/settings/golive-live.webp)

บรรทัดใต้ปุ่มจะแสดง **สด** เมื่อ YouTube รับวิดีโอแล้ว ใช้เวลาไม่กี่วินาที

ชิป **LIVE** สีแดงพร้อมเวลาที่ออกอากาศจะอยู่ในแถบด้านบนทุกหน้า เพื่อไม่ให้คุณลืมว่ากำลังเปิดอยู่ คลิกเพื่อกลับไปยังการตั้งค่าเหล่านี้

![ชิป LIVE พร้อมเวลาที่ออกอากาศในแถบด้านบน](data:image/webp;base64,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)

YouTube Studio จะแสดงภาพหลังจากนั้นไม่กี่วินาที หาก **เริ่มอัตโนมัติ** ปิดอยู่สำหรับสตรีมของคุณ ให้กด **ถ่ายทอดสด** ใน YouTube Studio ด้วย

เมื่อเสร็จแล้ว คลิก **หยุดสตรีม** ใน MavCraft

> **ลองแบบส่วนตัวก่อน**
>
> ก่อนทดสอบ ให้ตั้งสตรีมเป็น **ส่วนตัว** หรือ **ไม่แสดงในรายการ** ใน YouTube Studio ผู้ชมจะเห็นทุกอย่างที่ HUD แสดง

> **เก็บคีย์สตรีมเป็นความลับ**
>
> ใครก็ตามที่มีคีย์ของคุณสามารถสตรีมไปยังช่องของคุณได้ MavCraft จะไม่แสดงคีย์ที่บันทึกไว้เลย และจะไม่เขียนลงไฟล์การตั้งค่าหรือบันทึกเด็ดขาด หากคีย์รั่วไหล เช่นอยู่ในภาพหน้าจอ ให้คลิก **รีเซ็ต** ข้างคีย์นั้นใน YouTube Studio แล้ววางคีย์ใหม่ใน MavCraft

## Twitch, Facebook และเซิร์ฟเวอร์ RTMP อื่น

![ส่วนถ่ายทอดสดที่ ส่งสตรีมไปที่เป็น RTMP ที่อยู่เซิร์ฟเวอร์ขึ้นต้นด้วย rtmps://live.example.com/app และคีย์สตรีมที่แสดงเป็นจุด](https://docs.uavmatrix.com/th/img/mavcraft/settings/golive-rtmp.webp)

1. ตั้ง **ส่งสตรีมไปที่** เป็น **RTMP**
2. พิมพ์ที่อยู่ **เซิร์ฟเวอร์** จากตารางด้านล่าง
3. วาง **คีย์สตรีม** แล้วกด **Enter**
4. คลิก **ถ่ายทอดสด**

หากคุณได้รับที่อยู่ยาวหนึ่งรายการที่มีคีย์อยู่ท้าย ให้วางทั้งหมดใน **เซิร์ฟเวอร์** MavCraft จะย้ายคีย์ไปยังช่องของมันเอง

| บริการ | เซิร์ฟเวอร์ | หาคีย์ได้ที่ไหน |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › การตั้งค่า › Stream, **Primary Stream key** |
| Facebook | ที่อยู่ **Server URL** ที่แสดงถัดจากคีย์ | Live Producer › Streaming software |
| Vimeo, Wowza และอื่น ๆ | ที่อยู่ RTMP หรือ RTMPS ในการตั้งค่าของอีเวนต์ | หน้าเดียวกัน |
| เซิร์ฟเวอร์ MediaMTX หรือ nginx-rtmp ของคุณเอง | `rtmp://192.168.1.10/live` | ชื่อใดก็ได้ที่คุณต้องการ เช่น `drone` |

เลือกที่อยู่ที่ขึ้นต้นด้วย `rtmps://` เมื่อบริการเสนอให้ วิดีโอจะถูกเข้ารหัสระหว่างทาง

## SRT สำหรับศูนย์ควบคุมหรือผู้ออกอากาศ

SRT จะส่งวิดีโอที่สูญหายซ้ำ จึงรับมือกับเครือข่ายที่ไม่ดีได้ดีกว่า RTMP ใช้เมื่อตัวรับขอให้ใช้

![ส่วนถ่ายทอดสดที่ ส่งสตรีมไปที่เป็น SRT เซิร์ฟเวอร์ 203.0.113.5:9000 รหัสสตรีมและวลีรหัสแสดงเป็นจุด และความหน่วง 200 ms](https://docs.uavmatrix.com/th/img/mavcraft/settings/golive-srt.webp)

1. ตั้ง **ส่งสตรีมไปที่** เป็น **SRT**
2. ใน **เซิร์ฟเวอร์** พิมพ์โฮสต์และพอร์ตของตัวรับ เช่น `203.0.113.5:9000`
3. กรอก **รหัสสตรีม** และ **วลีรหัส** หากคุณได้รับมา วลีรหัสมี 10 ถึง 79 ตัวอักษร และเข้ารหัสสตรีม
4. ตั้ง **ความหน่วง** ใช้ค่าประมาณสี่เท่าของเวลาไปกลับไปยังตัวรับ และมากกว่านั้นในเครือข่ายที่ไม่ดี 200 ms เป็นจุดเริ่มต้นที่ดี
5. คลิก **ถ่ายทอดสด**

คุณยังวางที่อยู่ SRT ทั้งหมดใน **เซิร์ฟเวอร์** ได้ด้วย MavCraft จะกรอกช่องอื่นจากที่อยู่นั้นให้เอง:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

หากต้องการทดสอบด้วย [MediaMTX](https://mediamtx.org/) บนเครือข่ายของคุณเอง ให้ใช้เซิร์ฟเวอร์ `192.168.1.10:8890` และรหัสสตรีม `publish:drone` จากนั้นเปิด `http://192.168.1.10:8888/drone` ในเบราว์เซอร์เพื่อดู

## คุณภาพภาพ

| การเชื่อมต่ออินเทอร์เน็ตของคุณ | ขนาด | อัตราเฟรม | บิตเรต |
| --- | --- | --- | --- |
| 4G อ่อน ส่งขึ้นประมาณ 3 Mbit/s | 480p | 25 | 1500 kbit/s |
| 4G หรือ 5G ปกติ ส่งขึ้น 6 Mbit/s ขึ้นไป | 720p | 30 | 4000 kbit/s (ค่าเริ่มต้น) |
| เร็ว ส่งขึ้น 12 Mbit/s ขึ้นไป | 1080p | 30 | 8000 kbit/s |

เหล่านี้เป็นจุดเริ่มต้นที่ดี ความเร็วอัปโหลดของคุณควรอยู่ราวหนึ่งเท่าครึ่งของบิตเรต เพราะการเชื่อมต่อไม่เคยคงที่ YouTube มี[รายการบิตเรตที่แนะนำ](https://support.google.com/youtube/answer/2853702)ของตัวเอง

- **ส่ง:** **วิดีโอ + HUD** วาดเครื่องมือวัดทับบนวิดีโอ **HUD อย่างเดียว** ส่งเฉพาะเครื่องมือวัดโดยไม่มีภาพจากกล้อง **วิดีโออย่างเดียว** ส่งต่อสตรีมของกล้องตามที่เป็น ซึ่งแทบไม่ใช้ CPU เลย
- **HUD:** **เต็ม** หรือ **น้อยที่สุด** สำหรับเครื่องมือวัดในสตรีม การตั้งค่านี้ไม่เปลี่ยนหน้าจอของคุณเอง
- **เสียง:** ส่งเสียงของวิดีโอหลัก แม้ลำโพงของคุณจะปิดอยู่ คุณสลับได้ขณะกำลังถ่ายทอดสด

การตั้งค่าอื่นจะถูกล็อกขณะที่คุณถ่ายทอดสด หยุดสตรีมเพื่อเปลี่ยนค่าเหล่านั้น

## หากใช้ไม่ได้

| ข้อความ | ต้องทำอย่างไร |
| --- | --- |
| **กำลังรอวิดีโอ** | วิดีโอหลักยังไม่เล่น เริ่มได้ที่ [วิดีโอ › แหล่งที่มา](https://docs.uavmatrix.com/th/mavcraft/settings/video/#source) |
| **เซิร์ฟเวอร์ปฏิเสธสตรีม ตรวจสอบคีย์สตรีม** | คัดลอกคีย์อีกครั้ง ตรวจว่าเป็นคีย์ของช่องนี้และยังไม่ได้ถูกรีเซ็ต |
| **เซิร์ฟเวอร์ปิดการเชื่อมต่อซ้ำ ๆ** | คีย์ไม่ถูกต้อง หรือยังไม่ได้เปิดการถ่ายทอดสดสำหรับช่องนี้ |
| **ไม่พบชื่อเซิร์ฟเวอร์** หรือ **ติดต่อเซิร์ฟเวอร์ไม่ได้** | ตรวจที่อยู่เซิร์ฟเวอร์และการเชื่อมต่ออินเทอร์เน็ตของคอมพิวเตอร์เครื่องนี้ เครือข่ายขององค์กรบางแห่งบล็อกพอร์ต 1935 (RTMP) ลองใช้ที่อยู่ `rtmps://` |
| **การเชื่อมต่ออินเทอร์เน็ตตามไม่ทัน** | ลด **บิตเรต** ก่อน แล้วค่อยลด **ขนาด** |
| **คอมพิวเตอร์เครื่องนี้วาดสตรีมได้ไม่เร็วพอ** | ลด **ขนาด** หรือ **อัตราเฟรม** หรือใช้ **วิดีโออย่างเดียว** |
| **ตัวรับไม่ตอบสนอง** (SRT) | ตรวจที่อยู่ และตรวจว่าตัวรับทำงานอยู่และรับสัญญาณบนพอร์ต UDP นั้น |
| **รหัสผ่านไม่ถูกต้อง หรือมีเพียงฝั่งเดียวที่ใช้รหัสผ่าน** (SRT) | พิมพ์วลีรหัสเดียวกันทั้งสองฝั่ง หรือเว้นว่างไว้ทั้งสองฝั่ง |
| **กำลังเชื่อมต่อใหม่** | การเชื่อมต่อขาดไป MavCraft จะลองใหม่เองต่อไป |

เมื่อคุณถ่ายทอด[เดโม](https://docs.uavmatrix.com/th/mavcraft/connections/#demo) HUD จะมีตราประทับ **DEMO** เพื่อไม่ให้ใครเข้าใจผิดว่าเป็นเที่ยวบินจริง

หากต้องการส่งภาพไปยังโปรแกรมในเครือข่ายของคุณเอง ดู[เอาต์พุต HUD](https://docs.uavmatrix.com/th/mavcraft/settings/hud-output/)แทน

Source: https://docs.uavmatrix.com/th/mavcraft/settings/go-live/
