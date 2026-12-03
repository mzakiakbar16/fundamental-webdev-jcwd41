// Variabel : untuk menyimpan data/informasi
// syntax : var NAMAVARIABEL
var programName = 'JCWD';
console.log(programName);

// Rules pembuatan variabel
// 1. Nama Variabel tidak boleh ambigu
var name = 'bung karno'; // terlalu ambigu untuk nama apa
var nickName = 'bung karno'; // ini jelas nama panggilan

// 2. nama variabel bisa ditulis dengan format camelCase, PascalCase, snake_case
var studentName; // camelCase
var StudentName; // PascalCase
var student_name; // snake_case

// student score module01
var studentNameModule01 = 100; // camelCase
var StudentNameModule01 = 90; // PascalCase
var student_name_module01 = 80; // snake_case
console.log(studentNameModule01);
console.log(StudentNameModule01);

// 3. nama variabel tidak boleh diawali dengan angka atau special character (keculi _ dan $)
// var 5tudent;  error
// var @student; error
// var !student;  error
var _student; // boleh
var $tudent; //boleh

//    perbedaan                         var     x       let     x       const
// 1. Nama Variabel Boleh duplikat ?    yes             no                 no
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);
// yang masuk akan 200, karena 'var' boleh duplikat maka yang di ambil pasti yang terakhir dibuat
const programName = 'JCWD';
const programName = 'JCDM'; // error, karena const tidak boleh duplikat
console.log(programName);

// 2. isi variabel bisa diubah ?         yes             yes                 no
const examModule01Score = 100;
examModule01Score = 200; // error, karena const tidak bisa diubah
console.log(examModule01Score);

// 3. punya aturan scope                no              yes                 yes
var footballName = 'timnas';
{
    var footballName = 'malaysia';
    console.log(footballName); // malaysia
}
// let dan const punya aturan scope, jadi tidak bisa diakses di luar block, sedangkan var bisa diakses di luar block
// jadi hasilnya akan malaysia yg keluar karena var tidak punya aturan scope, sedangkan let dan const punya aturan scope

const footballName = 'timnas';
{
    const footballName = 'malaysia';
    console.log(footballName); // malaysia
}
console.log(footballName); // timnasm
// yang keluar adalah timnas karena const punya aturan scope, jadi tidak bisa diakses di luar block, sedangkan var tidak punya aturan scope