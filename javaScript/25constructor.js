/*
Types of Scope Variable

1.Class Scope Variables
2.Function Scope Variable
3.Constructor Variables  - DOne
4.Module Scope - DOne 
5.Inner Function Variable
6.Class Static Variable
*/

console.log("Code Starts");
//Declaring Module Scope Variable to Passing into the Cosnstructor

const module_variable1 = "Variable1";
const module_variable2 = "Variable2";
const module_variable3 = "Variable3";


//Declaring Module Scope Variable to Print
const module_variable4 = "Module Scope Variable 1";
const module_variable5 = "Module Scope Variable 2";
const module_variable6 = "Module Scope Variable 3";




class Constructorclass {
    constructor() {
        //Declarig the Constructor ScopeVariable
        console.log("Constructor Starts")
        this.constructorVariable1 = module_variable1;
        this.constructorVariable2 = module_variable2;
        this.constructorVariable3 = module_variable3;
        console.log("Constructor Ends");
    }

    //Class Scoope Variable
     classScopeVariable = "Class Scope Variable";
     static staticclassScopeVariable = "Static Class Scope Varible"

    //Function Scope Variable
    classFunctionVariable() {
        const classFunctionVariable = "classFunctionVariable";
        return classFunctionVariable;
    }

}

//Declaring inner Function Variable
function functionVariable() {
    const innerFunctionVariable = "Function Scope Variable";
    return innerFunctionVariable;
    
}

//Creating a Constructor CLass Onject.

const object = new Constructorclass();



//print the Valriable Inside a COnstructor
console.log("\n"+"Printing the constructorScope Variables | this.variable : " +"\n" + object.constructorVariable1 + ", " + object.constructorVariable2 + " ," + object.constructorVariable3);
//Printing the Module Scope Variable
console.log("\n"+"Printing the Module Scope Variables | module_variable : "+"\n" + module_variable1 + ", " + module_variable2 + " ," + module_variable3);

//Printing the MOdule Scope Variable
console.log("\n"+"Printing Module Scope Variables Set 2 | module_variable : " +"\n" + module_variable4 + ", " + module_variable5 + " ," + module_variable6);

//Printing the Class FUnction Variable
console.log( "\n"+"Printing the Class Function Variabel : " +"\n" + object.classFunctionVariable() + "\n");

//Printing the Class Scope Variable
console.log("\n" + "Printing the CLass Scope Variable : " +"\n"+ object.classScopeVariable + "" +"");

//console.log("\n" + " " +  + "" +"");
//Printing CLass Static Variable
console.log("\n" + "Printing the Class Static Variable : " +"\n" + Constructorclass.staticclassScopeVariable + "" +"\n");

//Printing Function Scope Variable
console.log("\n" + "Printing the Function Scope Variable "+ functionVariable() + " " + " ");







for(let i =0; i==5;i++ ){

     


}
