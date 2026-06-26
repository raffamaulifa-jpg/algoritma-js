function hitungUpahMingguan(jamKerja) {
    const TARIF_NORMAL = 2000;
    const TARIF_LEMBUR = 3000;
    const BATAS_JAM_NORMAL = 48;

    let jamNormal = 0;
    let jamLembur = 0;

    if (jamKerja > BATAS_JAM_NORMAL) {
        jamNormal = BATAS_JAM_NORMAL;
        jamLembur = jamKerja - BATAS_JAM_NORMAL;
    } else {
        jamNormal = jamKerja;
        jamLembur = 0;
    }

    let upahNormal = jamNormal * TARIF_NORMAL;
    let upahLembur = jamLembur * TARIF_LEMBUR;
    let totalUpah = upahNormal + upahLembur;

    return totalUpah;
}

let jamKerjaKaryawan = 18;
let totalUpah = hitungUpahMingguan(jamKerjaKaryawan);

console.log(`Jumlah jam kerja: ${jamKerjaKaryawan} jam`);
console.log(`Total upah mingguan: Rp${totalUpah},00`);