
  //tu código va aqui
export function fizzbuzz(Limite = 100){
  for(let i =1; i<=Limite; i++) {
    if(i % 3 === 0 && i % 5 === 0) {
console.log("FizzBuzz");    
}else if(i % 3 === 0) {
console.log("Fizz");  
}else if (i % 5 === 0){ 
console.log("Buzz");

}else {
  console.log(i);
  }
}
}

fizzbuzz(100);
