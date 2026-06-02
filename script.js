const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

// ปรับขนาดคานวาสให้เต็มจอ
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ดึงการตั้งค่าตามสไตล์ในรูปภาพผู้ใช้
const MATRIX_TEXT = "MY LOVE";
const LOVE_CHARS = ["❤️", "💖", "💝", "💕", "💘", "MY LOVE"];
const fontSize = 12;
const columns = Math.floor(canvas.width / fontSize);

// กำหนดจุดเริ่มต้นแนวตั้งของแต่ละแถว
const rainDrops = [];
for (let x = 0; x < columns; x++) {
    rainDrops[x] = Math.random() * -canvas.height; // ให้สุ่มตกลงมาจากข้างบนไม่พร้อมกัน
}

function drawMatrix() {
    // วาดพื้นหลังสีดำจางๆ เพื่อสร้างเอฟเฟกต์หางตัวอักษรฟุ้งๆ
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // กำหนดสีและฟอนต์ตัวอักษร (โทนชมพู/แดงตามแบบ)
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        // สุ่มเลือกว่าจะวาดคำว่า TE AMO หรือไอคอนหัวใจ
        const text = Math.random() > 0.85 
            ? LOVE_CHARS[Math.floor(Math.random() * LOVE_CHARS.length)] 
            : MATRIX_TEXT;

        // สลับสีชมพูเข้ม ชมพูอ่อน และแดง
        const colors = ['#ff1493', '#ff69b4', '#ff007f', '#ff4500'];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

        // วาดตัวอักษรลงบนแกน X และ Y
        const x = i * fontSize;
        const y = rainDrops[i];

        ctx.fillText(text, x, y);

        // ถ้าตกเลยหน้าจอ หรือสุ่มได้จังหวะ ให้รีเซ็ตกลับไปด้านบน
        if (y > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }

        // เพิ่มความเร็วในการเคลื่อนที่ลงข้างล่าง
        rainDrops[i] += 22;
    }
}

// รันฟังก์ชันวาดซ้ำๆ ทุกๆ 40 มิลลิวินาที
setInterval(drawMatrix, 40);

// ระบบคลิกที่กล่องตรงกลางเพื่อซ่อน/แสดงรูปภาพ (Toggle active) ตามโค้ดต้นฉบับในรูปภาพของคุณ
const centro = document.getElementById('centroCard');
const bearImage = document.getElementById('bearImage');

centro.addEventListener('click', () => {
    // สลับการแสดงผลรูปภาพแบบนุ่มนวล
    if(bearImage.style.opacity === "0") {
        bearImage.style.opacity = "1";
        bearImage.style.transform = "scale(1)";
    } else {
        bearImage.style.opacity = "0";
        bearImage.style.transform = "scale(0)";
    }
});