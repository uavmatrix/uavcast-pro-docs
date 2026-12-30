# ไม่พบกล้อง

> UAVcast-Pro ขึ้น ไม่มีกล้องที่พร้อมใช้งาน? ตรวจสายริบบอน CSI, rpicam-hello, การรองรับกล้องบน Ubuntu และ v4l2-ctl สำหรับกล้อง USB

**กล้อง → การตั้งค่ากล้อง** แสดง **ไม่มีกล้องที่พร้อมใช้งาน** ใน **เลือกกล้อง** กล้องที่ต้องการไม่อยู่ในรายการ หรือ **บันทึกการดำเนินการ** แสดงข้อความ *No camera detected*

| สิ่งที่คุณเห็น | สาเหตุที่เป็นไปได้ | เริ่มที่ |
| --- | --- | --- |
| ไม่เห็นกล้อง Raspberry Pi CSI (สายริบบอน) | สาย ขั้วต่อ หรือชุดซอฟต์แวร์กล้อง | [ตรวจสอบ 1](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/#check-1) |
| กล้อง CSI บน Ubuntu | Ubuntu ไม่มีชุดซอฟต์แวร์กล้อง Raspberry Pi มาให้โดยค่าเริ่มต้น | [ตรวจสอบ 2](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/#check-2) |
| ไม่เห็นกล้อง USB | Linux มองไม่เห็น หรือไม่ใช่อุปกรณ์รับภาพวิดีโอ | [ตรวจสอบ 3](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/#check-3) |
| เห็นกล้องในรายการ แต่วิดีโอไม่เริ่ม | ความละเอียดที่ไม่รองรับ หรือโปรแกรมอื่นใช้กล้องอยู่ | [ตรวจสอบ 4](https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/#check-4) |

## การตรวจที่ 1: กล้อง Raspberry Pi CSI

1. ปิดเครื่อง Pi เสียบสายริบบอนกลับให้แน่นทั้งสองด้าน โดยให้หน้าสัมผัสหันถูกทาง แล้วปิดตัวล็อกขั้วต่อ Pi 5 และ Pi Zero 2 W ต้องใช้สายแบบ 22 พินที่แคบกว่า

2. เปิดเครื่องและรันคำสั่งนี้บน Pi

   ```bash
   rpicam-hello --list-cameras
   ```

   บนอิมเมจ Raspberry Pi OS รุ่นเก่า ใช้คำสั่ง `libcamera-hello --list-cameras`

3. ถ้ากล้องไม่ปรากฏในรายการ แสดงว่า Linux มองไม่เห็นกล้อง ลองเปลี่ยนสายหรือกล้องอีกตัวก่อนแก้ไขอะไรใน UAVcast-Pro

4. ถ้ากล้องปรากฏในรายการ ให้รีสตาร์ตกล้องจากหน้ากล้อง (**รีสตาร์ต** หรือ **หยุด** แล้ว **เริ่ม**) จากนั้นเปิด **เลือกกล้อง** อีกครั้ง กล้อง CSI แต่ละตัวจะแสดงเป็นรายการของตัวเอง เช่น *CSI Camera 0 - imx708 (libcamera)*

> **กล้อง CSI สองตัว**
>
> ถ้าใช้กล้องสองตัว ไดรเวอร์กล้องต้องใช้หน่วยความจำมากขึ้น ตั้งแต่ v6.2.2 ตัวติดตั้งจะเพิ่มค่า CMA memory ใน `config.txt` ให้อัตโนมัติสำหรับการตั้งค่าหลายกล้อง หากคุณเพิ่มกล้องตัวที่สองทีหลัง ให้รีบูตหลังติดตั้ง

## การตรวจที่ 2: กล้อง CSI บน Ubuntu หรือ Debian

UAVcast-Pro ใช้ `rpicam-vid` สำหรับกล้อง CSI ตัวติดตั้งจะติดตั้ง `rpicam-apps` (หรือ `rpicam-apps-core`) บน Raspberry Pi OS และ Debian แต่บน Ubuntu ไม่มีชุดซอฟต์แวร์กล้อง Raspberry Pi มาให้ และบันทึกจะแสดงข้อความ *CSI camera not available: Ubuntu requires building libcamera from source. USB cameras are supported.*

ถ้าต้องใช้กล้อง CSI ให้ใช้ Raspberry Pi OS 64 บิต หรือใช้กล้อง USB บน Ubuntu

## การตรวจที่ 3: กล้อง USB

1. เสียบกล้องเข้ากับคอมพิวเตอร์ร่วมโดยตรง อย่าเสียบผ่านฮับที่ไม่มีไฟเลี้ยง

2. รันคำสั่ง:

   ```bash
   v4l2-ctl --list-devices
   ```

3. ถ้าไม่เห็นกล้อง แสดงว่า Linux มองไม่เห็น ตรวจด้วย `lsusb` และลองพอร์ตกับสายอื่น

4. ถ้ากล้องปรากฏในรายการ ให้รีสตาร์ตกล้องด้วย **รีสตาร์ต** ในหน้ากล้อง แล้วเปิด **เลือกกล้อง** อีกครั้ง

เว็บแคม UVC ส่วนใหญ่ใช้งานได้ เช่น Logitech C920 และ C615 กล้องที่ส่งออกเฉพาะฟอร์แมตที่ตัวเข้ารหัสรับไม่ได้ หรืออุปกรณ์ที่ไม่ใช่อุปกรณ์รับภาพวิดีโอ (บางการ์ดแคปเจอร์) จะไม่ถูกแสดงในรายการ

## การตรวจที่ 4: เห็นกล้องแต่วิดีโอไม่เริ่ม

- ถ้าบันทึกแสดงข้อความ *Camera … does not support …x… - streaming at …x… instead* ให้เลือกความละเอียดที่กล้องรองรับใน **ความละเอียด**
- ปิดโปรแกรมอื่นที่ใช้กล้องอยู่ ในเวลาหนึ่งมีโปรแกรมเดียวที่เปิดกล้องได้
- ถ้า **เปิดใช้กล้องหรือไม่?** แสดง *Insufficient permissions* ให้อัปเดตเป็น v6.5.2 ขึ้นไป ซึ่งแก้ปัญหานี้แล้ว

## ยังไม่พบกล้อง?

[ดาวน์โหลดบันทึก](https://docs.uavmatrix.com/th/troubleshooting/collect-logs/) โดยเลือก **บันทึกทั้งหมด** เพิ่มผลลัพธ์ของ `rpicam-hello --list-cameras` หรือ `v4l2-ctl --list-devices` แล้วส่งทั้งหมดไปที่ **[support@uavmatrix.com](mailto:support@uavmatrix.com)**

ที่เกี่ยวข้อง: [การตั้งค่ากล้อง](https://docs.uavmatrix.com/th/uavcast-pro/camera/) · [ฮาร์ดแวร์ที่รองรับ](https://docs.uavmatrix.com/th/reference/supported-hardware/)

Source: https://docs.uavmatrix.com/th/troubleshooting/camera-not-detected/
