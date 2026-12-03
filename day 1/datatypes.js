// PRIMITIVE DATA TYPES
// - string
// - number
// - boolean
// - null
// - undefined

// string : tipe data yang nilainya diapit dengan '...' / "..."/ `...`
let campusName = 'purwadhika BSD';
console.log(typeof campusName); // string   
let randomString = "12345";
console.log(typeof randomString); // string

// number : tipe data yang nilainya berupa angka
let score = 100;
let discount = 0.5;
console.log(typeof score); // number
console.log(typeof discount); // number

// boolean : tipe data yang nilainya true / false
let isStudent = true;
let isGraduated = false;
console.log(typeof isStudent); // boolean
console.log(typeof isGraduated); // boolean

// undefined & null : tipe data yang nilainya kosong
let startNumber = undefined;
// atau
let startNumber2;
console.log(typeof startNumber); // undefined
console.log(typeof startNumber2); // undefined

let endNumber = null;
console.log(typeof endNumber); // object



// string literals
let firstName = 'zaki';
let addres = 'bintaro';
let age = 23

// halo nama saya adalah firstName, saya tinggal di addres, dan umur saya age tahun
// cara 1 : menggunakan + untuk menggabungkan string
let introduction = 'halo nama saya adalah ' + firstName + ', saya tinggal di ' + addres + ', dan umur saya ' + age + ' tahun';
console.log(introduction);

// cara 2 : menggunakan template literals (backtick)
let introduction2 = `halo nama saya adalah ${firstName}, saya tinggal di ${addres}, dan umur saya ${age} tahun`;
console.log(introduction2);