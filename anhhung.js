// --- BÀI TẬP 1: Thông tin cá nhân & Lời tuyên thệ ---
var ten = "Huỳnh Thị Huỳnh Như";
var mssv = "88241020367";

var loiTuyenThe = "Tôi tên là " + ten + " – MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS";
document.getElementById("loi-tuyen-the").innerHTML = "<p><strong>" + loiTuyenThe + "</strong></p>";

// --- BÀI TẬP 2: Biến cơ bản & Nâng cấp sau bài học ---
var level = 1;
var xp = 0;
var skillPoints = 5;

level = level + 1; // Lên cấp 2
xp = 150 * (level - 1) + 200; // 350
skillPoints = skillPoints + xp / 10; // 40

console.log(ten + " sẽ là Anh Hùng Javascript");
console.log("Cấp độ hiện tại của bạn là " + level);

// --- BÀI TẬP 3: Tính các chỉ số strength, agility, intel ---
var strength = 0.6 * skillPoints + 0.1 * xp;
var agility = 0.2 * skillPoints + 0.2 * xp;
var intel = 0.2 * skillPoints + 10 * level; // 1000% của level = 10 * level

console.log("Chỉ số strength của bạn là " + strength);
console.log("Chỉ số agility của bạn là " + agility);
console.log("Chỉ số intel của bạn là " + intel);

// --- BÀI TẬP 4: Xác nhận tên & Chọn phân cấp ---
var nhapLaiTen = prompt("Vui lòng nhập lại tên của bạn:");
if (nhapLaiTen === ten) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt! intel +5!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?! intel -5!");
    intel -= 5;
}

var chonPhanCap = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
var phancap = "Chưa chọn";

if (chonPhanCap === "a") {
    phancap = "Chiến Binh";
    strength += 15;
    agility -= 10;
    intel -= 5;
} else if (chonPhanCap === "b") {
    phancap = "Sát Thủ";
    strength -= 15;
    agility += 10;
    intel += 5;
} else if (chonPhanCap === "c") {
    phancap = "Thợ Săn";
    strength -= 15;
    intel += 15;
} else {
    console.log("Không cập nhật và điều chỉnh gì cả.");
}

console.log("Phân cấp hiện tại:", phancap);
console.log("Chỉ số sau phân cấp -> STR:", strength, "| AGI:", agility, "| INT:", intel);
// ==========================================
// BƯỚC 4: ĐẤU TRƯỜNG DIỆT RỒNG (BÀI TẬP 5, 7, 8)
// ==========================================

// --- BÀI TẬP 8: Khai báo đối tượng Anh Hùng & Rồng Già ---
level = 5; // Slide 28: Đảm bảo bạn ở cấp độ 5 trước khi vào trận
var AnhHung = {
    name: ten,
    phanLop: phancap,
    level: level,
    health: level + 100, // 105 máu
    strength: strength,
    agility: agility,
    intel: intel,
    di: function() { console.log(this.name + " đang tiến vào hang rồng..."); },
    chay: function() { console.log(this.name + " đang tăng tốc né đòn!"); }
};

var RongGia = {
    name: "Rồng Già",
    phanLop: "Rồng",
    age: 6969,
    health: 600,
    strength: 100,
    agility: 15,
    intel: 80,
    phunLua: function() { console.log("Rồng Già khạc lửa!"); }
};

AnhHung.di();

// --- BÀI TẬP 7: Các hàm hỗ trợ chiến đấu ---
// 1. Hàm tính khả năng né đòn (% ngẫu nhiên < agility thì né thành công)
function kiemTraNeDon(chiSoAgi) {
    var xacSuat = Math.random() * 100;
    return xacSuat < chiSoAgi;
}

// 2. Hàm tính lượng máu còn lại sau khi nhận sát thương
function tinhMauConLai(mauHienTai, satThuong) {
    var mauConLai = mauHienTai - satThuong;
    return mauConLai < 0 ? 0 : mauConLai;
}

// --- BÀI TẬP 5: Vòng lặp trận chiến giữa Anh Hùng và Rồng ---
var gameContinue = true;
var luotDanh = 1;

while (gameContinue) {
    console.log("--- Lượt " + luotDanh + " ---");

    // 1. Anh Hùng tấn công trước
    if (kiemTraNeDon(RongGia.agility)) {
        console.log("XÍ HỤT! Rồng Già đã né được đòn tấn công của bạn!");
    } else {
        var satThuongHero = AnhHung.strength;
        // Kiểm tra chí mạng (theo gợi ý slide 30: % ngẫu nhiên > intel hoặc < intel; ở đây dùng < intel để chỉ số intel càng cao càng dễ chí mạng)
        if (Math.random() * 100 < AnhHung.intel) {
            satThuongHero += AnhHung.strength * 2; // Gây thêm 200% sát thương
            console.log("CHÍ MẠNG! Bạn gây " + satThuongHero + " sát thương cho Rồng!");
        } else {
            console.log("TRÁM LONG! Bạn gây " + satThuongHero + " sát thương cho Rồng!");
        }
        RongGia.health = tinhMauConLai(RongGia.health, satThuongHero);
        console.log("Máu Rồng Già còn lại: " + RongGia.health);
    }

    // Kiểm tra Rồng hết máu chưa
    if (RongGia.health <= 0) {
        console.log("BATTLE WON! Chúc mừng bạn đã đạt danh hiệu 'Dũng sĩ diệt Rồng'!");
        gameContinue = false;
        break;
    }

    // 2. Rồng tấn công sau
    if (kiemTraNeDon(AnhHung.agility)) {
        console.log("XÍ HỤT! Bạn đã nhanh nhẹn né được đòn của Rồng!");
    } else {
        var satThuongRong = RongGia.strength;
        if (Math.random() * 100 < RongGia.intel) {
            satThuongRong += RongGia.strength * 2;
            console.log("RỒNG CHÍ MẠNG! Rồng gây " + satThuongRong + " sát thương cho bạn!");
        } else {
            console.log("HỎA CẦU! Rồng gây " + satThuongRong + " sát thương cho bạn!");
        }
        AnhHung.health = tinhMauConLai(AnhHung.health, satThuongRong);
        console.log("Máu của bạn còn lại: " + AnhHung.health);
    }

    // Kiểm tra Anh Hùng hết máu chưa
    if (AnhHung.health <= 0) {
        console.log("THẤT BẠI! Bạn đã gục ngã trước Rồng Già...");
        gameContinue = false;
    }
 
    luotDanh++;
}
