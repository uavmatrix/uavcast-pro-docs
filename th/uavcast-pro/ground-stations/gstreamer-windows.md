# GStreamer บน Windows

> ติดตั้ง GStreamer บน Windows (MSVC 64-bit, ตัวเลือก Complete) เพิ่มลงใน PATH และเล่นวิดีโอ H.264 กับเสียง Opus ของ UAVcast-Pro ด้วย gst-launch-1.0 ใน PowerShell หรือ cmd พร้อมการตั้งค่าไฟร์วอลล์และวิธีแก้

GStreamer เล่นสตรีมวิดีโอของ UAVcast-Pro ในหน้าต่างของตัวเอง โดยไม่ต้องใช้โปรแกรมสถานีภาคพื้น ใช้ทดสอบว่าวิดีโอเข้าถึงพีซีหรือไม่ ดูกล้องตัวที่สองควบคู่กับ Mission Planner หรือ QGroundControl หรือฟังแทร็กเสียง ใช้เวลาตั้งค่าประมาณห้านาที

## ก่อนเริ่ม

บนโดรน เพิ่มปลายทางในหน้า[สถานีภาคพื้นดิน](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/) ด้วย IP ของพีซีเครื่องนี้ (`ipconfig` จะแสดงให้ ใช้ที่อยู่ VPN เมื่อใช้ 4G) และเปิด **เปิดใช้วิดีโอ**

## ขั้นที่ 1: ติดตั้ง GStreamer

1. ไปที่ [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) แล้วดาวน์โหลดตัวติดตั้ง **runtime** ของ Windows สำหรับ **MSVC 64-bit** (ไม่ใช่ตัวติดตั้ง development และไม่ใช่ MinGW)
2. รันตัวติดตั้งแล้วเลือก **Complete** เมื่อถูกถามถึงประเภทการติดตั้ง
3. จดโฟลเดอร์ที่ติดตั้ง ตัวติดตั้งรุ่นใหม่ใช้ `C:\Program Files\gstreamer\1.0\msvc_x86_64` รุ่นเก่าใช้ `C:\gstreamer\1.0\msvc_x86_64`

> **เลือก Complete ไม่ใช่ Typical**
>
> การติดตั้งแบบ **Typical** จะไม่รวมตัวถอดรหัส H.264 (`avdec_h264`) คำสั่งด้านล่างจะล้มเหลวพร้อมข้อความ *no element "avdec_h264"* ให้รันตัวติดตั้งอีกครั้งแล้วเลือก **Complete**

## ขั้นที่ 2: เพิ่ม GStreamer ลงใน PATH

เพื่อให้รัน `gst-launch-1.0` จากโฟลเดอร์ใดก็ได้ ให้เพิ่มโฟลเดอร์ `bin` ลงใน PATH ของผู้ใช้ ใน PowerShell (ไม่ต้องใช้สิทธิ์ผู้ดูแล) โดยใช้โฟลเดอร์ที่ติดตั้งของคุณ:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

ปิดแล้วเปิดเทอร์มินัลใหม่ จากนั้นตรวจ:

```powershell
gst-launch-1.0 --version
```

หรือใช้การตั้งค่าของ Windows: ค้นหา **Edit environment variables for your account** เลือก **Path** → **Edit** → **New** แล้ววางโฟลเดอร์ `bin`

## ขั้นที่ 3: เล่นวิดีโอ

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

เก็บเครื่องหมายคำพูดเดี่ยวรอบ `caps=…` ไว้ ไม่เช่นนั้น PowerShell จะตัดค่าที่เครื่องหมายจุลภาค

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

หน้าต่างจะเปิดทันทีที่เฟรมหลักแรกมาถึง ปิดหน้าต่าง หรือกด **Ctrl+C** ในเทอร์มินัลเพื่อหยุด

> **สิ่งที่คุณควรเห็น**
>
> 1. เทอร์มินัลแสดง `Setting pipeline to PLAYING ...` และรอวิดีโอ
> 2. เมื่อแพ็กเก็ตแรกมาถึง `-v` จะพิมพ์บรรทัดที่มี `caps = application/x-rtp`
> 3. หน้าต่างวิดีโอจะเปิดพร้อมภาพจากกล้อง
>
> ถ้าหยุดหลังขั้นตอนที่ 1 แสดงว่าไม่มีวิดีโอเข้ามาที่คอมพิวเตอร์นี้ ดูตารางการแก้ไขปัญหาด้านล่าง

สำหรับกล้อง 2 ใน[dual stream](https://docs.uavmatrix.com/th/uavcast-pro/camera/multi-camera/) รันคำสั่งเดียวกันในเทอร์มินัลที่สองด้วย `port=5601`

### รูปแบบความหน่วงต่ำ

บนลิงก์ที่ดี ลดการหน่วงของ jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

บน 4G ให้ใช้ jitter buffer ค่าเริ่มต้น (คำสั่งแรก) เพราะช่วยซ่อนแพ็กเก็ตที่มาช้า

### ทางลัดดับเบิลคลิก

บันทึกเป็น `uavcast-video.cmd` บนเดสก์ท็อปแล้วดับเบิลคลิก:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

ถ้า GStreamer ไม่อยู่ใน PATH ให้เพิ่ม `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` เป็นบรรทัดที่สอง

## ฟังเสียง

เปิด **เสียง** และ **ส่งเสียงไปยังสถานีภาคพื้นดิน** ในหน้า **กล้อง** ของโดรน เสียงจะเข้าที่พอร์ตวิดีโอ + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

เมื่อตั้ง **ฟอร์แมต** ของเสียงเป็น [AAC](https://docs.uavmatrix.com/th/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## อนุญาตผ่านไฟร์วอลล์

ครั้งแรกที่ `gst-launch-1.0` รอรับการเชื่อมต่อ Windows จะถามว่าจะอนุญาตหรือไม่ ทำเครื่องหมาย **Private** และ **Public** (อะแดปเตอร์ VPN มักเป็น Public) หรือหากต้องการเปิดพอร์ตให้โปรแกรมใดก็ได้ ให้ทำใน PowerShell ที่รันด้วยสิทธิ์ผู้ดูแล:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## การแก้ไขปัญหา

| ข้อความหรืออาการ | วิธีแก้ |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer ไม่อยู่ใน PATH ทำขั้นที่ 2 แล้วเปิดเทอร์มินัลใหม่ หรือรันจากโฟลเดอร์ `bin` |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | การติดตั้งแบบ Typical ติดตั้งใหม่โดยเลือก **Complete** |
| *no element "rtph264depay"* หรือ *"udpsrc"* | สาเหตุเดียวกัน คือไม่ได้ติดตั้งชุดปลั๊กอิน ติดตั้งใหม่โดยเลือก **Complete** |
| ทำงานได้ แต่ไม่มีหน้าต่างเปิด | ไม่มีอะไรเข้ามา ตรวจ IP ปลายทางบนโดรน (IP ของ VPN เมื่อใช้ 4G) **เปิดใช้วิดีโอ** กล้อง และไฟร์วอลล์ ถ้าใช้ `-v` บรรทัดที่มี `caps = application/x-rtp` จะปรากฏเมื่อแพ็กเก็ตมาถึง |
| *Could not get/set settings from/on resource* หรือ bind error | โปรแกรมอื่น (Mission Planner, QGroundControl หรือ GStreamer ตัวที่สอง) ใช้พอร์ตนั้นอยู่แล้ว ปิดโปรแกรมนั้น |
| ภาพเป็นลายเบลอสีเทาหรือค้าง | แพ็กเก็ตสูญหาย ลดบิตเรตบนโดรน และตั้ง **อัตราการกู้คืนสตรีม** เป็น 15–30 เฟรม |
| *erroneous pipeline: could not parse caps* ใน PowerShell | ขาดเครื่องหมายคำพูดรอบ `caps=…` หรือใช้เครื่องหมายคำพูดคู่ที่มีช่องว่าง ใช้คำสั่ง PowerShell ตามที่แสดงทุกประการ |

ใช้ Linux หรือ Mac? ดู [GStreamer บน Linux](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-linux/) หรือ [GStreamer บน macOS](https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-macos/)

Source: https://docs.uavmatrix.com/th/uavcast-pro/ground-stations/gstreamer-windows/
