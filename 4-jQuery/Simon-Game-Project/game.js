var buttonColors = ["red", "blue", "green", "yellow"];

var gamePattern = [];
var userClickedPattern = [];

var started = false;
var level = 0;

/* keypress has been deprecated */
/*
In the original code, keypress ignores non-character keys like Shift, Control, Alt, Escape, and arrow keys, so pressing "any key" can look broken depending on what you hit. Switching both listeners to .on("keydown", ...) and .on("click", ...) makes every key start the game reliably.
*/
$(document).on("keydown", function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    nextSequence();
    started = true;
  }
});

/* using .on("click",...), as .click() is deprecated */
$(".btn").on("click", function() {
  if (!started) return; // Prevents clicking pads before starting from triggering Game Over

  var userChosenColor = $(this).attr("id");
  userClickedPattern.push(userChosenColor);

  playSound(userChosenColor);
  animatePress(userChosenColor);

  checkAnswer(userClickedPattern.length - 1);
});

/* Additional note on the !started:
Adding if (!started) return; also fixes a subtle quirk in the original course code: clicking any colored button before pressing a key compares undefined against the button color and immediately flashes Game Over.
*/

function checkAnswer(currentLevel){
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]){
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function(){
        nextSequence();
      }, 1000);
    }
  } else {
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game Over. Press Any Key to Restart.");

    setTimeout(function(){
      $("body").removeClass("game-over");
    }, 200);
    startOver();
  }
} // end function checkAnswer

function nextSequence(){
  userClickedPattern = [];
  level++;
  $("#level-title").text("Level " + level);
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
  playSound(randomChosenColor);
} // end function nextSequence

function animatePress(currentColor){
  $("#" + currentColor).addClass("pressed");
  setTimeout(function(){
    $("#" + currentColor).removeClass("pressed");

  }, 100);

} // end function animatePress

/*
Modern browsers return a Promise from audio.play() and reject it if a sound file is missing or blocked by autoplay rules. Wrapping it with .catch() stops silent failures from cluttering the console and tells you the exact file path that failed.
*/
function playSound(name){
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play().catch(function(err) {
    console.warn("Could not play sounds/" + name + ".mp3:", err.message);
  });

} // end function playSound

function startOver(){
  level = 0;
  gamePattern = [];
  started = false;
}
