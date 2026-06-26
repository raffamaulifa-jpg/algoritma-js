function cekJenisBilangan(bilangan) {
    if (bilangan > 0) {
        return "Positif";
    } else if (bilangan < 0) {
        return "Negatif";
    } else {
        return "Nol";
    }
}

console.log(cekJenisBilangan(26));
console.log(cekJenisBilangan(-24));
console.log(cekJenisBilangan(0));
