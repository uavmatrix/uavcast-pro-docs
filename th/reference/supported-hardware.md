# ฮาร์ดแวร์ที่รองรับ

> บอร์ด ระบบปฏิบัติการ ตัวควบคุมการบิน กล้อง โมเด็ม LTE และตัวรับ RTK ที่ใช้งานได้กับ UAVcast-Pro v6: Raspberry Pi, Jetson และบอร์ด arm64 อื่น และพีซี x86

UAVcast-Pro v6 ทำงานได้บนคอมพิวเตอร์ Linux 64 บิตใดก็ได้ที่รัน Raspberry Pi OS, Debian หรือ Ubuntu บน **arm64** หรือ **amd64** (บอร์ด arm64 ที่ไม่ใช่ Raspberry Pi ใช้ได้ตั้งแต่ UAVcast-Pro 6.5.3) ตารางด้านล่างแสดงสิ่งที่ตรวจพบและทดสอบแล้ว สำหรับแหล่งจ่ายไฟ การเดินสาย และคำแนะนำในการซื้อ ดู [ข้อกำหนดฮาร์ดแวร์](https://docs.uavmatrix.com/th/get-started/hardware-requirements/)

## คอมพิวเตอร์ร่วม

| บอร์ด | สถาปัตยกรรม | พอร์ตอนุกรมสำหรับ TELEM | หมายเหตุ |
| --- | --- | --- | --- |
| Raspberry Pi 5 | arm64 | GPIO UART (`uart0`) | ประสิทธิภาพวิดีโอดีที่สุด ต้องมีพัดลมระบายความร้อนเมื่อเข้ารหัสต่อเนื่อง |
| Raspberry Pi 4 | arm64 | GPIO UART | ตัวเลือกที่แนะนำสำหรับใช้งานทั่วไป |
| Raspberry Pi 3 | arm64 | GPIO UART | ใช้ได้ดีสำหรับเทเลเมทรีและกล้องหนึ่งตัวที่การตั้งค่าปานกลาง |
| Raspberry Pi Zero 2 W | arm64 | GPIO UART | ใช้งานได้ แต่ติดตั้งช้าและจำกัดสำหรับวิดีโอ กล้องหนึ่งตัวที่ความละเอียดต่ำ |
| Raspberry Pi Compute Module | arm64 | ขึ้นอยู่กับบอร์ดรองรับ (carrier) | รองรับตัวติดตั้งตั้งแต่ v6.3.1 |
| NVIDIA Jetson (Nano, Orin Nano, Xavier NX, AGX, TX2) | arm64 | `ttyTHS*` บนขา 40 ขา | กล้อง USB กล้อง CSI ของ Jetson ไม่ได้รับการจัดการโดยเซิร์ฟเวอร์กล้อง ต้องใช้ **ไปป์ไลน์กำหนดเอง** ที่เขียนขึ้นเอง |
| Orange Pi (Zero, Zero 2, 3, 4, 5, Plus) | arm64 | `ttyS*` ขึ้นอยู่กับรุ่น | กล้อง USB อาจต้องเปิดใช้ UART ใน device tree |
| Banana Pi และบอร์ด arm64 อื่น | arm64 | ขึ้นอยู่กับรุ่น | กล้อง USB |
| มินิพีซี x86, Intel NUC, แล็ปท็อป | amd64 | อะแดปเตอร์ USB-serial | กล้อง USB |

> **บอร์ด arm64 ที่ไม่ใช่ Raspberry Pi**
>
> Jetson, Orange Pi, Banana Pi และบอร์ด arm64 อื่นที่ไม่ใช่ Raspberry Pi ต้องใช้ UAVcast-Pro 6.5.3 ขึ้นไป ตัวติดตั้งรุ่นเก่าจะหยุดพร้อมข้อความ *Device is not a Raspberry Pi*

**เฉพาะ Raspberry Pi:** กล้อง CSI (rpicam/libcamera) ต้องใช้ Raspberry Pi และบน Pi ตัวติดตั้งจะเปิดใช้ UART ลบคอนโซลอนุกรมออก และบน Pi 3/4/Zero 2 W จะปิด Bluetooth เพื่อให้ UART ว่างทั้งหมด

## ระบบปฏิบัติการ

| OS | สถานะ |
| --- | --- |
| Raspberry Pi OS (64 บิต) | แนะนำบน Raspberry Pi จำเป็นสำหรับกล้อง CSI |
| Debian (64 บิต) | รองรับ |
| Ubuntu (64 บิต) รวมถึง Ubuntu สำหรับ Raspberry Pi | รองรับ กล้อง CSI บน Pi ใช้ไม่ได้กับ Ubuntu เพราะสแต็กกล้องของ Raspberry Pi ไม่ได้มีแพ็กเกจให้ ส่วนกล้อง USB ใช้ได้ |
| OS 32 บิตทุกตัว | **ไม่รองรับ** ตัวติดตั้งจะหยุดพร้อมข้อความ *No installation candidate* |

## ตัวควบคุมการบิน

UAVcast-Pro v6 ทำงานกับตัวควบคุมการบิน MAVLink ใดก็ได้ผ่าน USB หรือพอร์ต TELEM ได้แก่ ArduPilot (Copter, Plane, Rover, VTOL และประเภทอากาศยานอื่น) และ PX4 บนบอร์ดตระกูล Pixhawk และ Cube, Matek, Holybro, CUAV และอื่น ๆ ชื่อโหมดการบินและปุ่มโหมดในแผนที่การบินและ Fleet Manager เป็นไปตาม ArduPilot เมื่อใช้ PX4 ให้เปลี่ยนโหมดจากสถานีภาคพื้นของคุณ

## กล้อง

| ประเภท | ตัวอย่าง | หมายเหตุ |
| --- | --- | --- |
| CSI ของ Raspberry Pi | Camera Module 2 และ 3, HQ Camera และเซนเซอร์ libcamera อื่น (imx219, imx708 …) | Raspberry Pi OS หรือ Debian บอร์ดที่มีขั้วต่อสองช่อง (Pi 5, Compute Module) ใช้กล้อง CSI สองตัวได้ |
| USB (UVC) | Logitech C920, C615 และเว็บแคม UVC ส่วนใหญ่ | ใช้ได้กับ OS ทุกตัว |
| กล้องเครือข่าย | กล้อง IP และกิมบอลที่ใช้ RTSP (H.264, H.265, MJPEG) | เพิ่มเป็น[กล้องเครือข่าย](https://docs.uavmatrix.com/th/uavcast-pro/camera/network-camera/) |
| แหล่งอื่น | การจับภาพ HDMI | ผ่าน **ไปป์ไลน์กำหนดเอง** |

รองรับสูงสุดสองกล้อง สลับหรือสตรีมพร้อมกันได้ เสียงมาจากไมโครโฟน USB หรือไมโครโฟนในตัวของกล้อง

## โมเด็ม LTE / 4G

| ประเภท | วิธีการทำงาน | ตัวอย่าง |
| --- | --- | --- |
| **HiLink** | โมเด็มเป็นเราเตอร์ขนาดเล็กและปรากฏเป็นอะแดปเตอร์เครือข่าย (ไดรเวอร์ `cdc_ether`, `huawei_cdc_ncm`, `rndis_host`) | Huawei E3372h, E8372h |
| **แบบดั้งเดิม (PPP)** | จัดการโดย ModemManager UAVcast-Pro เชื่อมต่อ เลือก APN และเชื่อมต่อใหม่ | Huawei E3372s, โมดูล Quectel และ Sierra Wireless บนตัวพาแบบ USB |

โมเด็มแบบดั้งเดิมต้องได้รับการรองรับโดย ModemManager ดู [รายการอุปกรณ์ที่ ModemManager รองรับ](https://www.freedesktop.org/wiki/Software/ModemManager/SupportedDevices/) เลือกรุ่นที่รองรับย่านความถี่ของผู้ให้บริการมือถือของคุณ

## ตัวรับ RTK GPS

การแก้ไข NTRIP ต้องใช้ตัวรับที่รองรับ RTK (carrier-phase) บนตัวควบคุมการบิน เช่น โมดูลที่ใช้ u-blox ZED-F9P, CubePilot Here3+ หรือ Septentrio Mosaic โมดูลนำทางมาตรฐานอย่าง M8N, M9N หรือ M10 ใช้การแก้ไข RTK ไม่ได้

Source: https://docs.uavmatrix.com/th/reference/supported-hardware/
