var tweet = prompt("Compose your tweet");
var tweet_count = tweet.length;
var tweet_under140 = tweet.slice(0,140);
alert(tweet_under140);
/* alert("You have written " + tweet_count + " characters, you have " + (140 - tweet_count) + "  characters remaining. "; */