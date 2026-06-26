function dapatkanNamaBulan(nomorBulan) {
    switch (nomorBulan) {
        case 1: return "Januari";
        case 2: return "Februari";
        case 3: return "Maret";
        case 4: return "April";
        case 5: return "Mei";
        case 6: return "Juni";
        case 7: return "Juli";
        case 8: return "Agustus";
        case 9: return "September";
        case 10: return "Oktober";
        case 11: return "November";
        case 12: return "Desember";
        default: return "Nomor bulan tidak valid!";
    }
}

function dapatkanNamaBulanArray(nomorBulan) {
    const daftarBulan = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    // Cek apakah nomor berada di rentang 1-12
    if (nomorBulan >= 1 && nomorBulan <= 12) {
        return daftarBulan[nomorBulan - 1];
    } else {
        return "Nomor bulan tidak valid!";
    }
}

// Uji coba kode sesuai contoh di soal:
console.log("Bulan 3 adalah:", dapatkanNamaBulanArray(3));   // Output: Agustus
console.log("Bulan 13 adalah:", dapatkanNamaBulanArray(13)); // Output: Desember
console.log("Bulan 5 adalah:", dapatkanNamaBulanArray(5)); // Output: Nomor bulan tidak valid!
