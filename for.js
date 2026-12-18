//! while
//let a = 1;
//while(a <= 10) {
//  console.log(a);
//    a++;
//}
// ! for
//for(let i = 1; i <= 10; i++) {
//    console.log(i);
//}
//! do while
//let c = 0;
//do {
//    c++;
//   console.log("do while ishladi");
//} while(c < 5);

//let password = 1551;
//let userPassword = null;
//do {
 //   userPassword = prompt("Parolni kiriting:");
//} while (password != userPassword);
//
//console.log("Naqt pul olasizmi?");

let password = 1234
let userPassword = null;
do{
    userPassword = prompt("parolni kirit:");
} while (password != userPassword);
let balans = 100000;
let summa = prompt(`Nechi pul yechmoqchisiz?`);

while ((summa) || summa <= 0 || summa > balans) {
  summa = (prompt(`Summa noto'g'ri yoki balansdan (${balans} so'm) katta. Boshqa summa kiriting:`));
}

balans -= summa;
while ((summa) || summa <= 0 || summa > balans ) 
(`{summa} so'm yechildi! Qolgan balans: ${balans} so'm.`);