let word = "Sai Abhyankar";

class Movie {
  constructor( logMessage,santh) {
  console.log(logMessage);
  this.title = santh;
  

  }

  variable = "variable";  
  function1(){
    let wordInsideAFunctions = "wordInsideAFunctions";
    return wordInsideAFunctions;
  }
}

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
