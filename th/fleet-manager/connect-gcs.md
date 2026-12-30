# เชื่อมต่อสถานีภาคพื้นดิน

> หลังจับคู่ Fleet Manager จะแสดงโดรนของคุณโดยไม่ต้องใช้ VPN และไม่ต้องตั้งค่าอะไรเพิ่ม บินจาก MavCraft ผ่าน direct link ของโดรน หรือจาก QGroundControl หรือ Mission Planner ผ่าน VPN ของโดรนเอง

เมื่อโดรน[จับคู่](https://docs.uavmatrix.com/th/fleet-manager/pair-uav/)แล้ว Fleet Manager จะแสดงโดรนบนแผนที่สด ส่งเทเลเมทรี และให้คุณควบคุมโดรนได้ โดยไม่ต้องใช้ VPN และไม่ต้องตั้งค่าอะไรเพิ่ม การเชื่อมต่อนี้วิ่งผ่านลิงก์ที่เข้ารหัสของโดรนเอง ดังนั้นสำหรับทีมส่วนใหญ่ **ไม่มีอะไรต้องทำเพิ่มที่หน้านี้** Fleet Manager ทำหน้าที่เป็นสถานีภาคพื้นดินของคุณบนเบราว์เซอร์

คุณต้องอ่านส่วนที่เหลือของหน้านี้ก็ต่อเมื่อต้องการบินโดรนจากซอฟต์แวร์ควบคุมภาคพื้นดินแยกต่างหากบนคอมพิวเตอร์ของคุณเอง

> **ยกเลิก VPN ของ Fleet Manager แล้ว**
>
> Fleet Manager ไม่ได้รัน VPN ส่วนตัวให้องค์กรของคุณอีกต่อไป โดรนเชื่อมต่อกับ Fleet Manager ผ่านการเชื่อมต่อที่เข้ารหัสของตัวเอง ส่วนสถานีภาคพื้นดินจะเชื่อมต่อผ่าน direct link ของโดรน หรือผ่าน VPN ของโดรนเอง ดังที่อธิบายด้านล่าง VPN ของโดรนที่เป็น Tailscale หรือ ZeroTier ซึ่งตั้งค่าใน UAVcast-Pro ยังใช้งานได้ตามปกติ

## บินจาก MavCraft

[MavCraft](https://docs.uavmatrix.com/th/mavcraft/) คือแอปควบคุมภาคพื้นดินของ UAVmatrix สำหรับ Windows, macOS และ Linux แอปนี้เชื่อมต่อตรงกับโดรนผ่าน **direct link** ของโดรน ไม่ต้องใช้ VPN ไม่ต้องทำ port forwarding และไม่ต้องเปิดอะไรบนเราเตอร์

1. **คัดลอก Connect ID ของโดรน** ใน Fleet Manager เปิด **Connect GCS** ที่แถบด้านข้าง โดรนแต่ละลำจะแสดง **Connect ID** ซึ่งเป็นรหัสที่ระบุ direct link ของโดรน คัดลอก Connect ID ของโดรนที่คุณต้องการบิน
2. **เพิ่มการเชื่อมต่อใน MavCraft** ใน MavCraft เพิ่มการเชื่อมต่อแล้ววาง Connect ID ลงไป (การเปิดการ์ด **Open in MavCraft** ของโดรนใน Fleet Manager จะกรอก Connect ID ให้อัตโนมัติ)
3. **อนุมัติสถานีภาคพื้นดินบนโดรน** เปิด UAVcast-Pro ไปที่ **Ground Control Stations** แล้วใต้ **Direct link** เลือก **Allow** ให้สถานีที่กำลังรออยู่ จากนั้นยืนยันรหัส 6 หลักที่ MavCraft แสดง

เมื่อเสร็จแล้ว MavCraft จะรับวิดีโอและเทเลเมทรีของโดรนผ่าน direct link สถานีภาคพื้นดินแต่ละแห่งได้รับการอนุมัติเป็นรายโดรน ดังนั้นผู้ปฏิบัติงานคนหนึ่งจะเข้าถึงโดรนของผู้ปฏิบัติงานอีกคนไม่ได้

## บินจาก QGroundControl หรือ Mission Planner

QGroundControl และ Mission Planner เข้าถึงโดรนผ่านเครือข่ายส่วนตัว ไม่ใช่ direct link Fleet Manager ไม่ได้ให้เครือข่ายนั้นอีกแล้ว จึงให้ใช้ **VPN ของโดรนเอง** แทน:

1. **เปิด VPN ใน UAVcast-Pro** ที่โดรน เปิด UAVcast-Pro แล้วเปิดใช้ **Tailscale** หรือ **ZeroTier** ในการตั้งค่า VPN ดู[เข้าถึงโดรนผ่าน 4G ด้วย VPN](https://docs.uavmatrix.com/th/uavcast-pro/connectivity/vpn/)

2. **ให้สถานีภาคพื้นดินอยู่ในเครือข่ายเดียวกัน** เข้าร่วม tailnet ของ Tailscale หรือเครือข่าย ZeroTier เดียวกันจากแล็ปท็อปที่รัน QGroundControl หรือ Mission Planner เพื่อให้แล็ปท็อปมีที่อยู่ส่วนตัวร่วมกับโดรน

3. **ส่งสตรีมไปยังแล็ปท็อป** ใน UAVcast-Pro เปิด **Ground Control Stations** แล้วเพิ่มที่อยู่ VPN ของแล็ปท็อปเป็นปลายทาง พร้อมพอร์ตเทเลเมทรีและวิดีโอ ดู[ส่งเทเลเมทรีและวิดีโอไปยังสถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/)

4. **เชื่อมต่อซอฟต์แวร์ควบคุมภาคพื้นดิน**

   - **QGroundControl:** เทเลเมทรีที่ UDP 14550 จะเชื่อมต่ออัตโนมัติ สำหรับวิดีโอ เปิด **Application Settings → Video** ตั้ง **Source** เป็น **UDP h.264 Video Stream** และตั้งพอร์ต UDP ให้ตรงกับพอร์ตที่ตั้งไว้ใน UAVcast-Pro
   - **Mission Planner:** เลือก **UDP** ในรายการแบบดรอปดาวน์ของการเชื่อมต่อ เลือก **Connect** แล้วใส่พอร์ตเทเลเมทรี

สำหรับการใช้โดรนหลายลำกับแล็ปท็อปเครื่องเดียว และรูปแบบการจัดพอร์ต ดู[สตรีมไปยังสถานีภาคพื้นดินหลายเครื่อง](https://docs.uavmatrix.com/th/guides/multiple-ground-stations/)

Source: https://docs.uavmatrix.com/th/fleet-manager/connect-gcs/
