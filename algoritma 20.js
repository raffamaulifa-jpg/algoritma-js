function isKabisat(tahun) {
    return (tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0);
}

function hitungJumlahHari(bulan, tahun) {

    const bulan31Hari = [1, 3, 5, 7, 8, 10, 12];
    const bulan30Hari = [4, 6, 9, 11];

    if (bulan31Hari.includes(bulan)) {
        return 31;
    } else if (bulan30Hari.includes(bulan)) {
        return 30;
    } else if (bulan === 2) {
      
        return isKabisat(tahun) ? 29 : 28;
    } else {
        return "Bulan tidak valid!";
    }
}

console.log("Bulan 8, Tahun 2026:", hitungJumlahHari(8, 2026) + " hari");
console.log("Bulan 2, Tahun 2000:", hitungJumlahHari(2, 2000) + " hari");
console.log("Bulan 2, Tahun 2023:", hitungJumlahHari(2, 2023) + " hari");
