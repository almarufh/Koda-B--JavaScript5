/*
# Built-in Method

1.  at()
    untuk menemukan apa yang didalam array pada index tertentu
*/
    const array = [5, 12, 8, 130, 44];
    console.log(`Isi dari index 4 :`, array.at(4));
/*
2.  concet()
    untuk menggabungkan sebuah variable dengan variable lainnya 
*/
    const array1 = ["a", "b", "c"];
    const array2 = ["d", "e", "f"];
    console.log("Hasil Concet : ", array1.concat(array2))
/*
5.  copyWhithin()
    untukc menmodivikasi data dalam variable array dengan menetukan index yang akan menjadi target tujuan paste dalam parameter pertama, lalu parameter kedua berisikan mulai dari index keberapa yang akan di menjadi target copy hingga akhir data untuk diisikan pada parameter pertama, dan jika tidak ingin mengcopy seluruh data setelah parameter kedua maka bisa ditentukan dengan memberikan batasan hingga index keberapa yang ingin dicopy pada parameter ke tiga
*/
    const array3 = ["a", "b", "c", "d", "e"];
    console.log("Hasil copyWhithin : ", array3.copyWithin(0, 3, 4));
    console.log("Hasil copyWhithin : ", array3.copyWithin(1, 3));
/*


Built-in Function
1.  every()
    untuk mengecek seluruh data yang berada dalam array apakah sesuai dengan kondisi dengan mengembalikan bolean
*/  
    function currentValue (newr) {
        return newr > 5 
    }
    console.log("Hasil Every : ", array.every(currentValue))
/*
2.  filter()
    untuk mencari seluruh data didalam sebuah array yang memenuhi kondisi yang ditentukan dan mengembalikan seluruh data yang ditemukan dalam tipe data array
*/
    const words = ["spray", "elite", "exuberant", "destruction", "present"];
    function viewSome (input) {
        return input.length > 6;
    }

    console.log("Hail Every : ", words.filter(viewSome))
/*
3.  find()
    Untuk menemukan dan menampilkan data didalam aray yang memenuhi kondisi yang ditentukan dan akan berhenti jika telah menemukan data pertama kali sehingga jika ada banyak data yang memenuhi kondisi tersebut maka hanya akan mengambil yang pertama kali ditemukan artinya hanaya akan menampilkan satau data yang ditemukan
*/
    const found = (number) => number > 10;
    console.log("Hasil Find : ", array.find(found))
/*
4.  findIndex()
    untuk menemukan lokasi sebuah data yang memenuhi kondisi didalam array berada didalam index keberapa dan hanya akan mengembalikan 1 data yang pertama kali ditemukan
*/
    console.log("Hasil findIndex : ", array.findIndex(found))
/*
5.  findLast()
    Untuk mengembalikan hasil pencarian dari sebuah array dengan satau hasil yaitu yang paling terakhir ditemukan
*/
    console.log("Hasil findLast : ", array.findLast(found))









