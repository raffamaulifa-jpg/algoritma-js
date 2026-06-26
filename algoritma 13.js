function tentukanIndeksNilai(nilaiUjian) {
    if (nilaiUjian >= 95) {
        return "A";
    } else if (nilaiUjian >= 90) {
        return "B";
    } else if (nilaiUjian >= 80) {
        return "C";
    } else if (nilaiUjian >= 70) {
        return "D";
    } else {
        return "E";
    }
}

console.log("Nilai 85 indeksnya:", tentukanIndeksNilai(85));
console.log("Nilai 75 indeksnya:", tentukanIndeksNilai(75));
console.log("Nilai 65 indeksnya:", tentukanIndeksNilai(65));