/* 
This contains 
1. Declaring the Array
2. Adding an element
3. Removing an Ellement
4. Retreving thr Element
5. And Iterating in an Array.

 */

//Declaring
let arr = [1,2,3,4,5,7];

//Adding an Element
console.log(arr);
arr.push(4);

//Removing the Last Element
console.log(arr);
arr.pop();
console.log(arr);
console.log('______________________________________________')

//Splice
console.log("Splice");
console.log(arr);
arr.splice(3,1);
console.log(arr);
console.log('______________________________________________')


//Retrieving the Element
console.log(arr);
console.log(arr[1]);
console.log(arr['1']);
console.log('______________________________________________')


//Iterating
console.log('Iterating in an Array');
for(const int of arr){
    process.stdout.write(String(int) + " ");
}
console.log('______________________________________________')
