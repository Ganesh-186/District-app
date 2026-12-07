let car = {
    name : 'toyata'
}

console.log('nameq' in car)

//Iterating the Key Using For - In Loop
for(key in car){
    console.log(car[key]);
}

console.log('________________________________________________')
console.log("Example For Variable")
let a = 5;
let b = a;

console.log(a,b);
b =10
console.log(a,b);
console.log('____________________END_____________________________')



console.log('________________________________________________')
console.log("Example For Variable")
let aobj = {
    name : 'santhosh',
    age: 16
};
let bobj = aobj;

console.log(aobj,bobj);
bobj = {
    name : 'Kishore',
    age: 65
}
console.log(aobj,bobj);
console.log('____________________END_____________________________')


console.log('________________________________________________')
console.log("Example For Variable")
let aobjectwiththis = {
    name : 'santhosh',
    age: 16
};
let bobjectwiththis = aobjectwiththis;

console.log(aobjectwiththis,bobjectwiththis);
bobjectwiththis.age = 34;
console.log(aobjectwiththis,bobjectwiththis);
console.log('____________________END_____________________________')

