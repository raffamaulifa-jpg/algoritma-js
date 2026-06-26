function incrementSatuDetik(hh, mm, ss) {
    ss++;

    if (ss === 60) {
        ss = 0;
        mm++;

        if (mm === 60) {
            mm = 0;
            hh++;
 
            if (hh === 24) {
                hh = 0;
            }
        }
    }

    const formatDuaDigit = (angka) => String(angka).padStart(2, '0');

    return `${formatDuaDigit(hh)}:${formatDuaDigit(mm)}:${formatDuaDigit(ss)}`;
}

console.log("12:27:30 + 1s =", incrementSatuDetik(12, 27, 30));
console.log("15:36:59 + 1s =", incrementSatuDetik(15, 36, 59));
console.log("10:59:59 + 1s =", incrementSatuDetik(10, 59, 59));
console.log("23:59:59 + 1s =", incrementSatuDetik(23, 59, 59));
