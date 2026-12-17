/* ===== ตั้งค่า API Key / Blynk (แก้ที่ไฟล์นี้ไฟล์เดียว) =====
   Template ID  : TMPL65P9Ydm-w   |   Template Name : Iot 1 */
const CONFIG = {
  BASE_URL: "https://sgp1.blynk.cloud/external/api",
  TOKEN_LOGIN:  "cBW9YwidIyLYRVxyp4i9eGR1uMJNLiTO",   // ใช้อ่าน User/Password (V4, V5)
  TOKEN_DEVICE: "cBW9YwidIyLYRVxyp4i9eGR1uMJNLiTO",  // ใช้ควบคุม LED และอ่านเซนเซอร์
  PIN: { USER: "V4", PASS: "V5", LED1: "V0", LED2: "V1", TEMP: "V2", HUM: "V3" },
  POLL_MS: 3000
};
