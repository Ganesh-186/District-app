/*
How to To Create an Object
How to add an Object
How to Delete an Object
How toIterating in An Object
How to Retrieve a Single Object


*/

//1 Creating a Object and Printing the Object
console.log("Creating an Object-car");
let car = {

    name : "Suzki",
    brand : 'tata',
    engine : 'petrol',
    price : 14,
    "String Key" : 'String Value',
    13 : 'value',

};
console.log("_______________________________________________________")
console.log("Printing the Whole Car Object")
console.log(car)
console.log("_______________________________________________________")
//Retrieving the Values
console.log("Retrieving the Values")
console.log("car.price :" + car.price );
console.log("car['engine'] :" +car["engine"]);
console.log("car['String Key'] :"+car["String Key"] + "\n")
console.log("_______________________________________________________")

//Printing the Whole Object before Adding 
console.log("Printing the Whole Object before Adding ")
console.log(car)


//Adding the property
console.log("Adding  the Property")
car.color = "blue";
car['key1'] = "value1";
const key = "price2";
car[key] = 20;

car["newProperty"] = 'newPropertY';
console.log("_________________________________________________________________")

//Printing the Car Object After Adding
console.log("Printing the Whole Car Object")
console.log(car)
console.log("_____________________________________________________________")

//Printing the Car Object Before Deleting
console.log("Printing the Car Object Before Deleting")
console.log(car)
console.log("___________________________________________________________")

///Deleteing the Existing Property
console.log("Deleting the Existing Properties")
delete car.engine;
console.log("______________________________________________________")

//Printing the Car Object After Deleting
console.log("Printing the Whole Car Object")
console.log(car)
console.log("_____________________________________________________________")


//Iterating over the loop and Printing the Key 
console.log("Iterating Over The Objects using for-in and Printing the'KEY'");
for(const key in car){
    console.log(key)
}
console.log("_________________________________________________________________")


//Iterating over the loop and Printing the Object
console.log("Iterating Over The Objects using for-in and Printing the'Object'");
for(const key in car){
    
   console.log(key + " : " +car[key]);
}
console.log("_________________________________________________________________________")



//Iterating over the loop Using Object.entries and Printin the Both
console.log("Iterating over the object using Object.entries");
for(const [key, value] of Object.entries(car)){
    console.log(key + " : "+ value);
}
console.log("______________________________________________________________________")




