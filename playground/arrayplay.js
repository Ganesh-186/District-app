//Declaring the arr.
let arr = [1,2,3,4,5,7];

//Adding
console.log("Adding");
let arr2 = ['Santhosh', 12, 12.434, true];
console.log(arr2);
arr2.push(2);
arr2.unshift(0);
console.log(arr2);
console.log("_______________________________________________");


//Removing
console.log("Removing");
let arr3 = ['Santhosh', 12, 12.434,3,8, true];
console.log(arr3);
arr3.shift();
console.log(arr3);
arr3.pop()
console.log(arr3);
arr3.splice(2,0,6);
console.log(arr3);

console.log("_______________________________________________");

//Retrieving
console.log("Retrieving")
console.log(arr[1]);
console.log("____________________________________________________");

//Iterating every Array
for(const val of arr){
    console.log(val);
}

console.log('________________________________________________');







/* //Adding an Element
console.log(arr);
arr.push(4);

//Removing the Last Element
console.log(arr);
arr.pop();

//Splice
console.log("Splice");
console.log(arr);
arr.splice(3,1);
console.log(arr);


//Retrieving the Element
console.log(arr);
console.log(arr[1]);
console.log(arr['1']);

for(const int of arr){
    process.stdout.write(String(int) + " ");
}

 */