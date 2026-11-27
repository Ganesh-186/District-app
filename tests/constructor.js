// Declared a const Variable 
 santh = "Sai Abhyankar";
 let leto = "Anirudh";
 

//This is a Movie Class
class Movie {
  //This is a Constructor Class
  constructor( logMessage,santho) {
  console.log(logMessage);
  this.title = santh;
  }
  //I declared a Variable in a CLass
  variable = "variable";  
  //Function in a Class
  function1(){
    //Created a Let variable in duncgion1
    let wordInsideAFunctions = "wordInsideAFunctions";
    return wordInsideAFunctions;
  }
}

//Create a Method1 outside a Class
function method1(){
  console.log("This is Inside the Method Block");
  new Movie("Inside method1");
}


console.log("***************************");
method1();
console.log("***************************");

const movie = new Movie("Movie Object","movie");
// const movie2 = new Movie("Avengers");
const movie2 = new Movie("Movie2 Object","movie");
const movie3 = new Movie("Movie3 Object");



const const1 = movie.title;
const const2 = movie.function1();
const const3 = movie.variable;

const const4 = movie2.title;
const const5 = movie2.function1();
const const6 = movie2.variable;
console.log("***********************************");
console.log(const1);
console.log(const2);
console.log(const3);
console.log(const4);
console.log(const5);
console.log(const6);
console.log("***********************************");
