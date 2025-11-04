let arr = [1, 2, 3, 4, 5, 6, 2, 3];
for(let i=0; i<arr.length; i++) {
    if (arr[i] == 2) {
        arr.splice(i, 1);
    }
}
console.log(arr);

let num = 287152;
let count = 0;
while(num>0) {
    count++;
    num = Math.floor(num/10);
}
console.log(count);

let num2 = 287152;
let sum = 0;
while(num2!=0) {
    
    digit = num2 % 10;
    sum+=digit;
    num2 = Math.floor(num2/10);
}
console.log(sum);

let n = 5;
let fact = 1;
for(let i=1; i<=n; i++) {
    fact *= i;
}
console.log(`factorial of ${n} is ${fact}`);

let arr2 = [1, 2, 3, 4, 5, 6, 2, 3];
let max = 0;
for (let i=0; i<arr2.length; i++) {
    if (arr2[i] > max) {
        max = arr2[i];
    }
}
console.log(max);
