
const num = [2, 7, 11, 15];

const target = 5;

const seen = new Map();

seen.set(1,2);
seen.set('reportError',4);

console.log(seen);

for(const [key, value] of seen){
    console.log("Key : " + key,"Value : "  + value);
}










    
