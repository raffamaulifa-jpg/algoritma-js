function cekTahunKabisat(tahun) {
    if (tahun % 4 === 0) {
        return "Tahun Kabisat";
    } else {
        return "Bukan Tahun Kabisat";
    }
}

console.log("Tahun 2004:", cekTahunKabisat(2004));
console.log("Tahun 2010:", cekTahunKabisat(2010));
console.log("Tahun 2026:", cekTahunKabisat(2026)); // Output: Bukan Tahun Kabisat
