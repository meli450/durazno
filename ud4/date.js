// const a= new Date("2026-12-04T10")
// const b= new Date("2026-12-04T10")

// console.log(a.getTimezoneOffset() === b.getTime()) // true
// console.log(a.getTime() === getComputedStyle.)

const date = new Date()
console.log(date, "date")
// fecha actual
console.log(date.getTime(), "date.getTime()")
// timestamp en ms
console.log(Date.now(), "Date.now()")
// timestamp actual
console.log(date.toISOString(), "date.toISOString()") // ISO 8601 en UTC


// 1796385050814
// coge Date.now() y dime el tiempo en dias, horas, minutos, segundo
let timestampSec= 1796385050814;
// a milisegundos (ms)
let tiempo= new Date(timestampSec *1000);

// let fecha {
//     dias = tiempo.getDay(),
//     horas = tiempo.get,
//     minutos = tiempo.get,
//     segundos = tiempo.get

// }