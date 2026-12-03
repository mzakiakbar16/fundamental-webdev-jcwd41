// method : code siap pakai, berfungsi untuk manipulasi data/informasi

// string method
// slice
// .slice(startIndex, endIndex) : untuk mengambil sebagian data string dari startIndex sampai endIndex (endIndex tidak termasuk)
const description = 'lorem ipsum dolor amet';
console.log(description.slice(0, 5)); // slice index ke-0 sampai ke-4 --> lorem
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke-5 --> em
console.log(description.slice(8, 4)); // slice index ke-8 sampai ke-3 --> hasilnya kosong karena startIndex lebih besar dari endIndex
console.log(description.slice(0, 1000)); // slice index ke-0 sampai ke-999 --> hasilnya akan mengambil semua data string karena endIndex lebih besar dari panjang string

// substring    
// .substring(startIndex, endIndex) : untuk mengambil sebagian data string dari startIndex sampai endIndex (endIndex tidak termasuk)
const title = 'belajar pmerograman';
console.log(title.substring(0,5)); // substring index ke-0 sampai ke-4 --> belaj
console.log(title.substring(5,0)); // substring index ke-5 sampai ke-0 --> belaj, karena startIndex lebih besar dari endIndex maka akan di swap
console.log(title.substring(1000,0)); // substring index ke-1000 sampai ke-0 --> belajar pmerograman, karena startIndex lebih besar dari panjang string maka akan di swap

// replace
// .replace(findText, newText) : untuk mengganti data string findText dengan newText
const desc = 'belajar pemrograman javascript';
console.log(desc.replace('javascript', 'typescript')); // belajar pemrograman typescript
// atau
const desc2 = 'belajar pemrograman javascript dan javascript';
console.log(desc2.replace('javascript', 'typescript')); // belajar pemrograman typescript dan javascript, hanya mengganti yang pertama kali ditemukan saja

// toUpperCase & toLowerCase
// .toUpperCase() : untuk mengubah semua huruf menjadi huruf besar
// .toLowerCase() : untuk mengubah semua huruf menjadi huruf kecil
const name = 'zaki';
console.log(name.toUpperCase()); // ZAKI
console.log(name.toLowerCase()); // zaki

// indexOf & LastIndexOf
// .indexOf(findText) : untuk mencari index dari data string findText, jika tidak ditemukan maka akan mengembalikan nilai -1
// .lastIndexOf(findText) : untuk mencari index terakhir dari data string findText, jika tidak ditemukan maka akan mengembalikan nilai -1
const location = 'purwadhika digital school';
console.log(location.indexOf('a')); // 4, karena index pertama dari 'a' adalah 4
console.log(location.lastIndexOf('a')); // 16, karena index terakhir dari 'a' adalah 16

// search
// .search(findText) : untuk mencari index dari data string findText, jika tidak ditemukan maka akan mengembalikan nilai -1
const Description = 'Belajar Web Development';
console.log(Description.search('Web')); // 8, karena index pertama dari 'Web' adalah 8