// # Built-in Method
console.log("Built-in Method\n")
/*
1.  at()
    untuk menemukan apa yang didalam array pada index tertentu
*/
    const array1 = [5, 12, 8, 130, 44];
    console.log(`Isi dari index 4 :`, array1.at(4));
/*
2.  concat()
    untuk menggabungkan sebuah variable dengan variable lainnya 
*/
    const array2 = ["a", "b", "c"];
    const array3 = ["d", "e", "f"];
    console.log("Hasil concat : ", array2.concat(array3));
/*
3.  copyWithin()
    untuk menmodivikasi data dalam variable array dengan menetukan index yang akan menjadi target tujuan paste dalam parameter pertama, lalu parameter kedua berisikan mulai dari index keberapa yang akan di menjadi target copy hingga akhir data untuk diisikan pada parameter pertama
*/
    const array4 = ["a", "b", "c", "d", "e"];
    console.log("Hasil copyWithin : ", array4.copyWithin(0, 3, 4));
/*
4.  fill()
    untuk mengubah atau mengisi seluruh data di dalam array dengan satu nilai yang sama
*/
    const array5 = [1, 2, 3, 4];
    console.log("Hasil fill : ", array5.fill(0));
/*
5.  pop()
    untuk menghapus index terakhir dari array dan mengembalikan isi index yang dihapus
*/
    const array6 = ["Apel", "Jeruk", "Pisang"];
    console.log("Nilai yang dimunculkan : ", array6.pop());
    console.log("Hasil setelah di hapus : ", array6);
/*
6.  push()
    untuk menambah data baru pada index paling akhir dari sebuah array
*/
    const array7 = [1, 2];
    array7.push(3);
    console.log("Hasil setelah di push : ", array7);
/*
7.  shift()
    untuk menghapus index pertama dari array dan mengembalikan isi index yang dihapus
*/
    const array8 = ["A", "B", "C"];
    console.log("Nilai yang dimunculkan : ", array8.shift());
    console.log("Hasil setelah di shift : ", array8);
/*
8.  unshift()
    untuk menambah data baru pada urutan paling awal didalam array
*/
    const array9 = [2, 3];
    array9.unshift(1);
    console.log("Hasil setelah di unshift : ", array9);
/*
9.  join()
    untuk menggabungkan seluruh isi array menjadi satu teks string
*/
    const array10 = ["Hello", "World"];
    console.log("Hasil join : ", array10.join(" "));
/*
10. reverse()
    untuk membalikkan urutan data yang ada didalam array
*/
    const array11 = [1, 2, 3];
    console.log("Hasil reverse : ", array11.reverse());
/*
11. slice()
    untuk memotong dan mengambil sebagian data dari array tanpa merubah data aslinya
*/
    const array12 = ["Ant", "Bison", "Camel", "Duck"];
    console.log("Hasil slice : ", array12.slice(1, 3));
/*
12. splice()
    untuk menghapus, mengganti, atau menambah data langsung didalam array pada index tertentu
*/
    const array13 = ["Jan", "March", "April"];
    array13.splice(1, 0, "Feb");
    console.log("Hasil splice : ", array13);
/*
13. indexOf()
    untuk menemukan lokasi index pertama dari sebuah data yang kita cari
*/
    const array14 = ["X", "Y", "Z"];
    console.log("Hasil indexOf : ", array14.indexOf("Y"));
/*
14. includes()
    untuk mengecek apakah sebuah data ada didalam array dan mengembalikan nilai bolean
*/
    const array15 = [1, 2, 3];
    console.log("Hasil includes : ", array15.includes(2));
/*
15. flat()
    untuk meratakan data array yang ada didalam array menjadi satu
*/
    const array16 = [1, [2, 3]];
    console.log("Hasil flat : ", array16.flat());
/*
16. map()
    untuk memanipulasi seluruh data didalam array dan mengembalikannya menjadi array baru
*/
    const array17 = [1, 2, 3];
    function kaliDua(angka) {
        return angka * 2;
    }
    console.log("Hasil map : ", array17.map(kaliDua));
/*
17. filter()
    untuk mencari seluruh data didalam sebuah array yang memenuhi kondisi yang ditentukan dan mengembalikan seluruh data yang ditemukan dalam tipe data array
*/
    const words = ["spray", "elite", "exuberant", "destruction", "present"];
    function viewSome(input) {
        return input.length > 6;
    }
    console.log("Hasil filter : ", words.filter(viewSome));
/*
18. find()
    Untuk menemukan dan menampilkan data didalam aray yang memenuhi kondisi yang ditentukan dan akan berhenti jika telah menemukan data pertama kali sehingga jika ada banyak data yang memenuhi kondisi tersebut maka hanya akan mengambil yang pertama kali ditemukan artinya hanaya akan menampilkan satau data yang ditemukan
*/
    const array18 = [5, 12, 8, 130, 44];
    const found = (number) => number > 10;
    console.log("Hasil find : ", array18.find(found));
/*
19. every()
    untuk mengecek seluruh data yang berada dalam array apakah sesuai dengan kondisi dengan mengembalikan bolean
*/  
    function currentValue(newr) {
        return newr > 5;
    }
    console.log("Hasil every : ", array18.every(currentValue));
/*
20. some()
    untuk mengecek apakah setidaknya ada satu data didalam array yang memenuhi kondisi dengan mengembalikan bolean
*/
    function checkSome(num) {
        return num > 100;
    }
    console.log("Hasil some : ", array18.some(checkSome));


console.log("\nBuilt-in Function\n")
/*
Built-in Function
1.  parseInt()
    untuk mengubah tipe data string menjadi tipe data angka bulat
*/  
    const stringAngka = "150.50";
    console.log("Hasil parseInt : ", parseInt(stringAngka));
/*
2.  parseFloat()
    untuk mengubah tipe data string menjadi tipe data angka desimal
*/
    console.log("Hasil parseFloat : ", parseFloat(stringAngka));
/*
3.  isNaN()
    untuk mengecek apakah sebuah inputan bukan merupakan sebuah angka dan mengembalikan nilai bolean
*/
    console.log("Hasil isNaN : ", isNaN("Kucing"));
/*
4.  isFinite()
    untuk mengecek apakah sebuah angka memiliki batas akhir atau tidak dengan mengembalikan nilai bolean
*/
    console.log("Hasil isFinite : ", isFinite(10 / 2));
/*
5.  eval()
    untuk menjalankan sebuah teks string seolah-olah teks tersebut adalah kode program javascript
*/
    const hitungString = "10 * 5";
    console.log("Hasil eval : ", eval(hitungString));