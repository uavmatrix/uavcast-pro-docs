# การแก้ไขปัญหาของ Fleet Manager

> แก้ปัญหาทั่วไปของ Fleet Manager: ข้อผิดพลาดในการจับคู่ โดรนค้างที่กำลังจับคู่หรือออฟไลน์ ต้องจับคู่ใหม่ สตรีมหาย และคำสั่งล้มเหลว

เริ่มจากสิ่งที่คุณเห็น แต่ละแถวลิงก์ไปยังวิธีแก้ ทั้งที่อยู่ด้านล่างหรือในหน้า[การแก้ไขปัญหา](https://docs.uavmatrix.com/th/troubleshooting/) ที่ใช้ร่วมกัน

| ที่คุณเห็น | สาเหตุที่เป็นไปได้ | ไปที่ |
| --- | --- | --- |
| **รหัสจับคู่ไม่ถูกต้อง**, **รหัสจับคู่นี้หมดอายุแล้ว**, **รหัสจับคู่นี้ถูกใช้ไปแล้ว** | พิมพ์ผิด รหัสเก่ากว่า 5 นาที หรือถูกใช้ไปแล้ว | [รหัสจับคู่ของ Fleet Manager ไม่ถูกต้องหรือหมดอายุ](https://docs.uavmatrix.com/th/troubleshooting/pairing-code-invalid/) |
| **ไม่มีสมาชิกคนใดในองค์กรนี้เป็นเจ้าของไลเซนส์** | ซื้อไลเซนส์ด้วยอีเมลที่ไม่ได้เป็นสมาชิก | [ไลเซนส์ที่ซื้อด้วยอีเมลอื่น](https://docs.uavmatrix.com/th/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **โดรนลำนี้จับคู่กับองค์กรหนึ่งอยู่แล้ว** | โดรนยังอยู่กับองค์กรอื่น | [ย้ายโดรน](https://docs.uavmatrix.com/th/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro แสดง **ไม่พบไลเซนส์ที่ใช้ได้** หรือ **ไลเซนส์ไม่ถูกต้องหรือไม่ได้เปิดใช้งาน** | ไลเซนส์ยังไม่ได้เปิดใช้งานบนโดรน หมดอายุ หรือถูกคืนเงิน | [ใบอนุญาต UAVcast-Pro เปิดใช้งานไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/license-activation-failed/) |
| ไม่มีปุ่ม **จับคู่อุปกรณ์** | คุณเป็นผู้ชม | [บทบาทและสิทธิ์](https://docs.uavmatrix.com/th/fleet-manager/team/roles-and-permissions/) |
| โดรนค้างที่ **กำลังจับคู่** | โดรนยังไม่ได้เชื่อมต่อกับโบรกเกอร์ | [ค้างที่กำลังจับคู่](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#stuck-on-pairing) |
| โดรนแสดง **ออฟไลน์** | ไม่มีอินเทอร์เน็ต พอร์ต 8883 ถูกบล็อก หรือ UAVcast-Pro ไม่ได้ทำงาน | [โดรนแสดงสถานะออฟไลน์ใน Fleet Manager](https://docs.uavmatrix.com/th/troubleshooting/drone-offline-fleet-manager/) |
| **ต้องจับคู่ใหม่** | ใบรับรองการเชื่อมต่อเก่า | [จับคู่โดรนใหม่](https://docs.uavmatrix.com/th/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **ไม่มี MAVLINK** บนแผนที่ | UAVcast-Pro ไม่มีข้อมูลจากตัวควบคุมการบิน | [ไม่มี MAVLink heartbeat จากตัวควบคุมการบิน](https://docs.uavmatrix.com/th/troubleshooting/no-mavlink-heartbeat/) |
| การผูกล้มเหลว: **ส่งการกำหนดค่าไปยังโดรนไม่สำเร็จ - โดรนอาจออฟไลน์** | โดรนออฟไลน์ หรือไม่ได้ยืนยันภายใน 15 วินาที | [การผูกบันทึกไม่ได้](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#binding-wont-save) |
| มีการผูกแต่ไม่มีเทเลเมทรีหรือวิดีโอในสถานีภาคพื้นดิน | ไฟร์วอลล์ พอร์ตผิด หรือปิดสตรีมอยู่ | [ไม่มีสตรีมที่สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| สถานีภาคพื้นดินเข้าร่วม VPN แล้วแต่เข้าถึงโดรนไม่ได้ | ประเภทอุปกรณ์ โดรนไม่อยู่ใน VPN หรือ UDP ถูกบล็อก | [VPN เชื่อมต่อแล้วแต่เข้าถึงโดรนไม่ได้](https://docs.uavmatrix.com/th/troubleshooting/vpn-cant-reach-drone/) |
| คำสั่งไม่ทำงาน หรือขึ้น **ต้องอัปเกรด UAVcast** | โดรนออฟไลน์ คุณเป็นผู้ชม หรือ UAVcast-Pro เป็นรุ่นเก่า | [คำสั่งล้มเหลว](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#commands-fail) |
| **คำขอหมดเวลา อาจเข้าถึง UAVcast ไม่ได้** เมื่อเปิด UAVcast-Pro จากระยะไกล | ลิงก์ผ่านพร็อกซีช้า | [พร็อกซีช้าหรือโหลดไม่ครบ](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| ไม่ได้รับอีเมลคำเชิญ | ตัวกรองสแปม หรือที่อยู่ผิด | [ไม่ได้รับคำเชิญ](https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/#invitation-not-received) |

## ค้างที่กำลังจับคู่

**กำลังจับคู่** หมายความว่า Fleet Manager ยอมรับรหัสแล้ว และกำลังรอ heartbeat แรกของโดรนผ่าน MQTT

1. ดูหน้า **การจัดการฝูง** ของ UAVcast-Pro หากยังแสดง **กำลังรอให้ Manager ยืนยันการจับคู่...** แสดงว่าโดรนยังไม่ได้รับใบรับรองของตัวเอง ให้ตรวจว่าโดรนมีอินเทอร์เน็ต

2. ตรวจ TCP 8883 ขาออกจากโดรน:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. หากคุณป้อนรหัส**เก่า**จากโดรนเดียวกัน (เช่น หลังเลือก **เชื่อมต่อกับ Fleet Manager** สองครั้ง) UAVcast-Pro จะไม่รอรหัสนั้น ให้เลือก **ตัดการเชื่อมต่อจาก Fleet** หากแสดง แล้วขอรหัสใหม่และจับคู่อีกครั้งเข้ากับองค์กรเดิม โดรนจะยังคงข้อมูลเดิมของมันไว้

โดรนมี 15 นาทีหลังรหัสหมดอายุเพื่อดึงใบรับรองของมัน หลังจากนั้นให้จับคู่อีกครั้ง

## การผูกบันทึกไม่ได้

Fleet Manager จะบันทึกการผูกก็ต่อเมื่อโดรนยืนยันแล้วเท่านั้น ตรวจว่าโดรนแสดง **ออนไลน์** แล้วลองอีกครั้ง หากโดรนออนไลน์แต่การผูกยังล้มเหลว โดรนอาจไม่ได้อยู่ใน VPN ให้ตรวจใน **เครือข่าย → อุปกรณ์ที่เชื่อมต่อ** ว่าโดรนมีประเภท **UAV** หรือใช้ **ส่งไปยังโดรน**

## ไม่มีสตรีมที่สถานีภาคพื้นดิน

1. ใน **เครือข่าย → การผูกสตรีม** ตรวจว่า **วิดีโอ** และ **เทเลเมทรี** เปิดอยู่ และจดค่าใน **พอร์ต** ไว้
2. ตรวจว่าซอฟต์แวร์สถานีภาคพื้นดินรับฟังที่พอร์ตเหล่านั้นทุกประการ มีเพียงโดรนแรกบนแล็ปท็อปที่ใช้ 5600 / 14550 ส่วนโดรนที่เหลือแต่ละลำมีพอร์ตของตัวเอง
3. อนุญาต UDP ขาเข้าบนพอร์ตเหล่านั้นในไฟร์วอลล์ของแล็ปท็อป บน Windows ให้อนุญาต QGroundControl หรือ Mission Planner ทั้งในเครือข่าย **ส่วนตัว** และ **สาธารณะ**
4. รัน `tailscale status` บนแล็ปท็อปแล้วตรวจว่าโดรนอยู่ในรายการ

รายละเอียดเพิ่มเติม: [ไม่มีเทเลเมทรีใน QGroundControl หรือ Mission Planner](https://docs.uavmatrix.com/th/troubleshooting/no-telemetry-in-gcs/) และ[ไม่มีวิดีโอใน QGroundControl หรือ Mission Planner](https://docs.uavmatrix.com/th/troubleshooting/no-video-in-gcs/)

## คำสั่งล้มเหลว

- โดรนต้อง**ออนไลน์**
- เฉพาะเจ้าของและผู้ดูแลระบบเท่านั้นที่ส่งคำสั่งได้ ผู้ชมจะไม่เห็นปุ่มคำสั่ง และเซิร์ฟเวอร์จะปฏิเสธคำสั่งจากผู้ชม
- การอาร์ม การปลดอาร์ม และการสอบเทียบก่อนบินต้องใช้ UAVcast-Pro 6.3.0_rc13 ขึ้นไป [อัปเดต UAVcast-Pro](https://docs.uavmatrix.com/th/get-started/updating/)
- ตัวควบคุมการบินอาจปฏิเสธคำสั่ง เช่น การอาร์มเมื่อการตรวจก่อนอาร์มไม่ผ่าน อ่านข้อความของมันได้ในป๊อปอัปบนแผนที่หรือแท็บ **บันทึก**

## พร็อกซีช้าหรือโหลดไม่ครบ

**เปิดผ่านพร็อกซี** ส่งคำขอของแต่ละหน้าผ่านลิงก์ของโดรน โดยแต่ละคำขอมีเวลา 30 วินาที และไม่รองรับฟีเจอร์แบบสด (WebSocket) หากลิงก์มือถือของคุณอ่อน ให้รอจนหน้าโหลดเสร็จ หรือเข้าร่วม VPN แล้วใช้ **เปิดผ่าน VPN** ดู[เปิด UAVcast-Pro จากระยะไกล](https://docs.uavmatrix.com/th/fleet-manager/fleet/remote-uavcast/)

## ไม่ได้รับคำเชิญ

ขอให้บุคคลนั้นตรวจในโฟลเดอร์สแปม ที่ **ทีม** ให้ตรวจอีเมลภายใต้ **คำเชิญที่รอตอบรับ** หากที่อยู่ผิด ให้เลือก **เพิกถอน** แล้วเชิญใหม่ คำเชิญหมดอายุหลัง 7 วัน

## ยังแก้ไม่ได้

เปิดตั๋วจากปุ่มสนับสนุนพร้อมภาพหน้าจอ หรืออีเมลไปที่ [support@uavmatrix.com](mailto:support@uavmatrix.com) ระบุชื่อโดรนและรหัสอุปกรณ์ (ดูที่หน้าโดรน) และส่งชุดบันทึกของ UAVcast-Pro (ไฟล์ ZIP) ไปที่ [support@uavmatrix.com](mailto:support@uavmatrix.com) พร้อมหมายเลขตั๋วของคุณ เพราะตั๋วรับเฉพาะรูปภาพ ดู[การสนับสนุน](https://docs.uavmatrix.com/th/fleet-manager/support/) และ[รวบรวมบันทึก](https://docs.uavmatrix.com/th/troubleshooting/collect-logs/)

Source: https://docs.uavmatrix.com/th/fleet-manager/troubleshooting/
