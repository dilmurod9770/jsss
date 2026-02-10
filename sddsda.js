var ism = prompt("Ismingizni kiriting").trim();
console.log("salom" + " " + `${ism}`);
if (ism == "") {
  alert("ismingizni kiriting!");
  var ism = prompt("Ismingizni kiriting").trim();
  console.log("ismingizni kiritmagansiz");
} else if (ism.length <= 3) {
  alert("ism juda kam");

  var ism = prompt("Ismingizni kiriting").trim();
}
var unv = prompt("nima uchun institutga kirasz");

console.log(unv.replaceAll("universitet", "alicode"));
