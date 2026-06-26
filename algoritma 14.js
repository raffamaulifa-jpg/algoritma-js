function konversiAngkaKeTeks(angka) {
    switch (angka) {
        case 1:
            return "satu";
        case 3:
            return "tiga";
        case 5:
            return "lima";
        case 7:
            return "tujuh";
        default:
            return "angka yang dimasukkan salah.";
    }
}

console.log(konversiAngkaKeTeks(2));
console.log(konversiAngkaKeTeks(5));
console.log(konversiAngkaKeTeks(8));