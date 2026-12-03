// step 1 deklarasi input
const phoneNumber = 6281317581808;

// step 2 konversi ke string
const phoneNumberToString = phoneNumber.toString();

// step 3 ambil digit phone number yang ingin di tampilkan
const showPhoneNumber = phoneNumberToString.slice(0, phoneNumberToString.length-3)

console.log(showPhoneNumber + '***');