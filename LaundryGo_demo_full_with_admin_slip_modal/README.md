# LaundryGo Demo Front‑End

โปรเจกต์ตัวอย่างสำหรับโครงงาน **LaundryGo – Online Laundry Pickup & Delivery**

ไฟล์ชุดนี้ถูกออกแบบให้สามารถเปิดด้วย VS Code / Live Server แล้วลองเล่นหน้าเว็บได้ทันที
และใช้เป็นโครงเพื่อต่อยอดเชื่อมกับ Supabase หรือ Backend จริงในภายหลัง

## โครงสร้างไฟล์

- `index.html` – หน้า Landing + Login + Register + Customer Dashboard + Admin Dashboard (ทุกอย่างอยู่หน้าเดียว)
- `app.js` – logic ฝั่ง Front‑end ทั้งหมด (เก็บข้อมูลลง Local Storage เพื่อเดโม่)
- `styles.css` – base styles เล็กน้อยสำหรับพื้นหลังและ tab
- `supabase_schema_example.sql` – ตัวอย่างโครงสร้างตารางสำหรับ Supabase / PostgreSQL
- `sample_slip.png` – ตัวอย่างภาพสลิปโอนเงินสำหรับใช้ทดสอบอัปโหลด

## วิธีเปิดโปรเจกต์

1. แตกไฟล์ ZIP
2. เปิดโฟลเดอร์ใน VS Code (หรือ Editor อื่น)
3. แนะนำให้ใช้ส่วนเสริม Live Server (VS Code)
4. คลิกขวาที่ `index.html` → **Open with Live Server**
5. ทดลองใช้งาน:
   - สมัครสมาชิก (เดโม่)
   - เข้าสู่ระบบลูกค้า
   - สร้างออเดอร์ใหม่
   - อัปสลิปในแท็บ "แจ้งชำระเงิน"
   - เข้าสู่ระบบแอดมินด้วย `admin / 1234` เพื่อดูแดชบอร์ด

## หมายเหตุด้าน Supabase

ในเวอร์ชันนี้ยัง **ไม่เชื่อมต่อ Supabase จริง** เพื่อความง่ายในการรันบนเครื่องทุกคน
แต่ได้เตรียมจุด Hook ไว้แล้วใน `app.js` เช่นฟังก์ชัน `createOrder()` รวมถึงตัวอย่าง schema ในไฟล์ `.sql`

เมื่อต้องการต่อยอด:
- สร้าง Project ใน Supabase
- นำ SQL ใน `supabase_schema_example.sql` ไปสร้างตาราง
- สร้าง API route หรือใช้ Supabase JS Client แล้วเรียกแทน Local Storage ภายใน `app.js`

ใช้ชุดไฟล์นี้เป็นจุดเริ่มต้นในการพัฒนาเว็บแอปซักรีดของคุณได้เลย 😊
