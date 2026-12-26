const s = [1, 2, 3, 4, 5];

let tong = 0;
for (let i = 0; i < s.length; i++) {
  tong += s[i];
}

let tongChan = 0;
let tongLe = 0;
let i = 0;

while (i < s.length) {
  if (s[i] % 2 === 0) {
    tongChan += s[i];
  } else {
    tongLe += s[i];
  }
  i++;
}

console.log("Tổng:", tong);
console.log("Tổng chẵn:", tongChan);
console.log("Tổng lẻ:", tongLe);