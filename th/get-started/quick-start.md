# เริ่มต้นอย่างรวดเร็ว

> เชื่อมตัวควบคุมการบิน MAVLink กับ UAVcast-Pro แล้วรับเทเลเมทรีและวิดีโอสดใน Mission Planner หรือ QGroundControl ในเครือข่ายท้องถิ่นก่อน จากนั้นผ่าน 4G/LTE

คู่มือนี้จะพาคุณจากโดรนที่ติดตั้ง UAVcast-Pro แล้ว ไปสู่เทเลเมทรีและวิดีโอสดใน Mission Planner หรือ QGroundControl คุณจะทำในเครือข่ายท้องถิ่นก่อน ซึ่งมีอะไรให้ผิดพลาดน้อยกว่า แล้วค่อยเปลี่ยนไปใช้ 4G/LTE ส่วนในเครือข่ายท้องถิ่นใช้เวลาประมาณ 10 นาที

## ก่อนเริ่ม

- ติดตั้ง UAVcast-Pro แล้วและรีบูตอุปกรณ์แล้ว ดู [การติดตั้ง](https://docs.uavmatrix.com/th/get-started/installation/)
- คีย์ไลเซนส์ของคุณ ดู [ไลเซนส์และการเปิดใช้งาน](https://docs.uavmatrix.com/th/get-started/license-activation/)
- ตัวควบคุมการบินต่อกับคอมพิวเตอร์ร่วมผ่าน USB หรือพอร์ต TELEM และมีไฟ
- กล้องที่ต่ออยู่ (ไม่บังคับ)
- แล็ปท็อปที่รัน Mission Planner หรือ QGroundControl และอยู่ใน **เครือข่ายเดียวกัน** กับโดรน จดที่อยู่ IP ของแล็ปท็อปไว้ (`ipconfig` บน Windows, `ip a` บน Linux, **การตั้งค่าระบบ → เครือข่าย** บน macOS)

## 1. เปิดใช้งานไลเซนส์

> คุณต้องมีไลเซนส์ UAVcast-Pro เพื่อเปิดใช้งานโดรน ซื้อได้ในร้านค้า UAVmatrix
>
> [ซื้อ UAVcast-Pro](https://uavmatrix.com/th/checkout) · [ดูแพ็กเกจและราคา](https://uavmatrix.com/th/products)

1. เปิด `http://<drone-ip>` ในเบราว์เซอร์ คุณจะเข้าสู่หน้า **แอปพลิเคชัน**
2. วางคีย์ลงในช่อง **ป้อนคีย์ไลเซนส์** แล้วเลือก **ตรวจสอบ**

แถบด้านข้างจะปลดล็อก จากนั้นไปที่ **ผู้ใช้** เลือก **เพิ่มผู้ใช้** แล้วสร้างบัญชีผู้ดูแลระบบ เพื่อไม่ให้ทุกคนในเครือข่ายเข้าเว็บอินเทอร์เฟซได้

## 2. เชื่อมต่อตัวควบคุมการบิน

1. ไปที่ **ตัวควบคุมการบิน → การเชื่อมต่อ**
2. ที่ **ประเภทลิงก์** เลือก **USB** หรือ **UART / อนุกรม** ให้ตรงกับการเดินสายของคุณ
3. ปล่อย **พอร์ต** และ **อัตราบอด** ไว้ที่ **อัตโนมัติ**
4. หากแผงสถานะแสดง **ลิงก์หยุดแล้ว** ให้เลือก **เชื่อมต่อ**
5. รอจนสถานะเปลี่ยนเป็น **เชื่อมต่อแล้ว** **ข้อมูล Mavlink** จะแสดงชนิดอากาศยาน โหมดการบิน GPS และแบตเตอรี่ และแถบด้านบนจะแสดง **FC เชื่อมต่ออยู่**

![หน้าการเชื่อมต่อของตัวควบคุมการบิน แสดงว่าเชื่อมต่อผ่าน USB แล้ว การตรวจการเชื่อมต่อที่ผ่านสี่ขั้นตอน และ MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*ตัวควบคุมการบิน → การเชื่อมต่อ เมื่อลิงก์ USB ทำงานอยู่*

ค้างอยู่ที่ **กำลังรออุปกรณ์**, **กำลังตรวจหาอัตราบอด** หรือ **ไม่มี heartbeat** ใช่หรือไม่? เลือก **ตรวจหาอัตโนมัติ** แล้วอ่านแผง **การตรวจสอบการเชื่อมต่อ** ซึ่งจะบอกสิ่งแรกที่ผิดปกติ ดูเพิ่มเติมที่ [ตัวควบคุมการบิน](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/)

## 3. ส่งเทเลเมทรีและวิดีโอไปยังแล็ปท็อป

1. ไปที่ **สถานีภาคพื้นดิน** จะมีการ์ดปลายทางที่ยังว่างอยู่หนึ่งใบแล้ว
2. กรอก **ชื่อ** เช่น `Laptop`
3. ที่ **IP หรือโฮสต์ปลายทาง** ใส่ IPv4 ของแล็ปท็อป เช่น `192.168.1.20` แล้วกด Enter เครื่องหมายถูกสีเขียวแสดงว่าบันทึกแล้ว
4. ปล่อย **พอร์ตเทเลเมทรี** เป็น `14550` และ **พอร์ตวิดีโอ** เป็น `5600`
5. เปิดสวิตช์ **เปิดใช้เทเลเมทรี**
6. เปิดสวิตช์ **เปิดใช้วิดีโอ** หากคุณมีกล้อง

ค่าในช่องจะถูกบันทึกทันทีเมื่อคุณเลื่อนออกจากช่องนั้น ไม่มีปุ่มบันทึก

## 4. เริ่มกล้อง

ข้ามขั้นตอนนี้หากคุณไม่มีกล้อง

1. ไปที่ **กล้อง → การตั้งค่ากล้อง**
2. ตั้ง **เปิดใช้กล้องหรือไม่?** เป็น **ใช่**
3. คลิกช่อง **CAM 1** แล้วเลือกกล้องของคุณ เช่น *Raspberry Pi Camera - imx708 (CSI)* หรือเว็บแคม USB ของคุณ
4. ภายใต้ **การตั้งค่ากล้อง** เลือก **ความละเอียด** เริ่มที่ `1280x720` หรือขนาดที่ใกล้ที่สุดที่กล้องรองรับ
5. ปล่อย **เลือก FPS** เป็น **อัตโนมัติ** และ **บิตเรต** เป็น `0` (อัตโนมัติ)
6. ภายใต้ **การตั้งค่าสตรีม** ทำเครื่องหมายที่ช่อง **เปิดใช้ตัวอย่างสดหรือไม่?** แล้วเลือก **เริ่ม** **ตัวอย่างสด** จะแสดงภาพ

## 5. เปิดสถานีภาคพื้นของคุณ

**QGroundControl**

QGroundControl ฟังบนพอร์ต UDP 14550 เป็นค่าเริ่มต้น โดรนจึงปรากฏขึ้นเองภายในไม่กี่วินาที

สำหรับวิดีโอ: คลิกไอคอน **Q** → **Application Settings** → **Video** (ในเวอร์ชันเก่า ให้ใช้ส่วน **Video** ภายใต้ **General**) ตั้ง **Source** เป็น **UDP h.264 Video Stream** และคงพอร์ต UDP `5600` เดิมไว้ วิดีโอจะแสดงในมุมมอง Fly

**Mission Planner**

ที่มุมขวาบน เลือก **UDP** แล้วเลือก **Connect** และยืนยันพอร์ต `14550`

![มุมมอง Flight Data ของ Mission Planner ที่เชื่อมต่อผ่าน UDP กล่องการเชื่อมต่อด้านขวาบนแสดง UDP ลิงก์ UDP14550-1-QUADRO และปุ่ม DISCONNECT ส่วน HUD แสดง DISARMED, Unhealthy AHRS และ GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner เชื่อมต่อผ่าน UDP 14550 กล่องการเชื่อมต่อ (มุมขวาบน) แสดงลิงก์และปุ่ม DISCONNECT การตั้งค่าบนโต๊ะทดสอบนี้ไม่มี GPS จึงเห็น Unhealthy AHRS และ GPS: No Fix บน HUD*

สำหรับวิดีโอ: คลิกขวาที่ HUD → **Video** → **Set GStreamer Source** แล้ววาง:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

คู่มือฉบับเต็มพร้อมภาพหน้าจอและวิธีแก้ปัญหา: [Mission Planner](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/android/) และ GStreamer บน [Windows](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/) หรือ [macOS](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/)

> **ไฟร์วอลล์ของ Windows**
>
> Windows จะบล็อก UDP ขาเข้า เว้นแต่แอปจะขอข้อยกเว้นไว้ หากเทเลเมทรีหรือวิดีโอไม่มาถึง ให้อนุญาต Mission Planner หรือ QGroundControl ผ่านไฟร์วอลล์สำหรับเครือข่าย **ส่วนตัว** และ **สาธารณะ** หรือเปิด UDP 14550 และ 5600

ตอนนี้คุณมีเทเลเมทรีและวิดีโอในเครือข่ายท้องถิ่นแล้ว แถว **สถานีภาคพื้นดิน** บนแดชบอร์ดจะแสดง *Sending · … packets/s*

## 6. บินผ่าน 4G/LTE

เมื่อใช้เครือข่ายมือถือ โดรนจะไม่มีที่อยู่ที่แล็ปท็อปของคุณเข้าถึงได้ ดังนั้นทั้งสองต้องเข้าร่วม VPN เดียวกัน VPN ของ Fleet Manager รวมอยู่กับไลเซนส์ของคุณ

1. เสียบโมเด็ม ที่ **โมเด็ม** ตั้ง **ประเภทโมเด็ม** เป็น **HiLink** หรือ **แบบดั้งเดิม (PPP)** และปล่อย **ชื่อจุดเชื่อมต่อ APN (ไม่บังคับ)** ให้ว่าง UAVcast-Pro จะหา APN เอง ดู [โมเด็มมือถือ](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/cellular-modem/)
2. ล็อกอินเข้า [Fleet Manager](https://fleet-manager.uavmatrix.com/) เปิด **เครือข่าย** แล้วเลือก **เปิดใช้เครือข่าย VPN** หากยังไม่ได้เปิด
3. จับคู่โดรน: ใน UAVcast-Pro ไปที่ การจัดการ → การจัดการฝูงบิน → เชื่อมต่อกับ Fleet Manager จากนั้นป้อนรหัสจับคู่ที่ **ฝูง → จับคู่อุปกรณ์** ใน Fleet Manager และคงการทำเครื่องหมายที่ช่อง **เปิดใช้ VPN สำหรับโดรนลำนี้** ไว้
4. นำแล็ปท็อปเข้า VPN: ติดตั้ง Tailscale แล้วรัน **คำสั่งเชื่อมต่อ GCS** จากหน้า **เครือข่าย** ของ Fleet Manager จากนั้นตั้งค่าแล็ปท็อปเป็น **สถานีควบคุมภาคพื้นดิน (GCS)**
5. ที่ **เครือข่าย → การผูกสตรีม** เพิ่มการผูกจากโดรนไปยังแล็ปท็อป Fleet Manager จะส่งปลายทางไปยังโดรน และคอลัมน์ **พอร์ต** จะแสดงว่าต้องฟังพอร์ตใด
6. ที่ **เครือข่าย** เลือก **ให้โมเด็มมาก่อน (โหมดกลางแจ้ง)** เพื่อให้ทราฟฟิกใช้โมเด็มเมื่อ Wi-Fi หลุด

คู่มือฉบับเต็ม: [บินนอกระยะสายตาผ่าน 4G](https://docs.uavmatrix.com/th/guides/bvlos-4g/) หากคุณมีเครือข่าย Tailscale หรือ ZeroTier ของตัวเองอยู่แล้ว ให้เพิ่มโดรนและแล็ปท็อปเข้าเครือข่ายนั้นแทน แล้วใช้ IP ของ VPN ของแล็ปท็อปเป็นปลายทาง ดู [VPN](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/vpn/)

> **ตั้งระบบป้องกันฉุกเฉิน GCS ก่อนบินผ่าน LTE**
>
> ลิงก์มือถือหลุดได้เสมอ ตรวจว่าตัวควบคุมการบินตั้งค่าระบบป้องกันฉุกเฉิน GCS ไว้แล้ว (`FS_GCS_ENABLE` บน ArduPilot, `NAV_DLL_ACT` บน PX4) แถบด้านบนจะแสดง **เปิดระบบป้องกันฉุกเฉิน GCS แล้ว** หรือ **ปิดระบบป้องกันฉุกเฉิน GCS แล้ว**

## ขั้นตอนถัดไป

- [กล้องสองตัว การสลับด้วย RC และ dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/)
- [บันทึกทุกเที่ยวบินบนโดรน](https://docs.uavmatrix.com/th/uavcast-pro/camera/recordings/)
- [ค่าแก้ RTK ผ่าน 4G ด้วย NTRIP](https://docs.uavmatrix.com/th/uavcast-pro/flight-controller/ntrip-rtk/)
- [จับคู่โดรนกับ Fleet Manager](https://docs.uavmatrix.com/th/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/th/get-started/quick-start/
