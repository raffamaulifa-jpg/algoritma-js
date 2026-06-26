function hitungGajiKaryawan(nama, golongan, jamKerja) {
    let upahPerJam = 0;
    const TARIF_LEMBUR = 3000;
    const BATAS_JAM_NORMAL = 18;

    switch (golongan.toUpperCase()) {
        case 'A':
            upahPerJam = 2000;
            break;
        case 'B':
            upahPerJam = 4000;
            break;
        case 'C':
            upahPerJam = 6000;
            break;
        case 'D':
            upahPerJam = 7500;
            break;
        default:
            return "Golongan tidak valid!";
    }

    let jamNormal = 0;
    let jamLembur = 0;

    if (jamKerja > BATAS_JAM_NORMAL) {
        jamNormal = BATAS_JAM_NORMAL;
        jamLembur = jamKerja - BATAS_JAM_NORMAL;
    } else {
        jamNormal = jamKerja;
        jamLembur = 0;
    }

    let gajiNormal = jamNormal * upahPerJam;
    let gajiLembur = jamLembur * TARIF_LEMBUR;
    let totalGaji = gajiNormal + gajiLembur;

    return {
        nama: nama,
        golongan: golongan,
        totalGaji: totalGaji
    };
}

let hasilSatu = hitungGajiKaryawan("Rafa", "D", 20);

console.log(`Karyawan: ${hasilSatu.nama}`);
console.log(`Golongan: ${hasilSatu.golongan}`);
console.log(`Total Gaji: Rp${hasilSatu.totalGaji},00`);
