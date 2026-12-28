var output = [];
var count = 1; // keeps track of the numbers

function fizzBuzz(){
	if(count % 3 === 0){
		output.push("Fizz");
	} 
	
	if(count % 5 === 0){
		output.push("Buzz");
	}
	
	if(count % 3 === 0 && count % 5 === 0){
		output.push("FizzBuzz");
	}
	
	else {
		output.push(count);
	}
	//output.push(count);
	count++;
	console.log(output);
}