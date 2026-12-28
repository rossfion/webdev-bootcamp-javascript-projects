prompt("What is your name");
prompt("What is their name");

// could personalize this by adding 'your name' and 'their name' to variables

var loveScore = Math.random() * 100;
// console.log(loveScore);
loveScore = Math.floor(loveScore) + 1; // we get a number from 1 to 100. Have to add +1 to include 100

if(loveScore > 70){
	alert("Your love score is "+ loveScore + "%" + "You love each other like Kanye loves Kanye!");
}  
if(loveScore > 30 && loveScore <= 70){
	alert("Your love score is "+ loveScore + "%");
}

if(loveScore <= 30) {
	alert("Your love score is "+ loveScore + "%" + " You go together like oil and water!");
}
