let arr=[10,20,4,45,99,1];
let largest=arr[0]; // 0 is the index for 10
for (let i =1;i< arr.length;i++){
    if (arr[i] >largest){
        largest=arr[i];
    }
}
console.log(largest)
