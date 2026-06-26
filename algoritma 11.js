function cekTahunKabisatAkurat(tahun) {
    if ((tahun % 4 === 0 && tahun % 100 !== 0) || (tahun % 400 === 0)) {
        return "Tahun Kabisat";
    } else {
        return "Bukan Tahun Kabisat";
    }
}

console.log("Tahun 2004:", cekTahunKabisatAkurat(2004));
console.log("Tahun 2010:", cekTahunKabisatAkurat(2010));
console.log("Tahun 2026:", cekTahunKabisatAkurat(2026));
