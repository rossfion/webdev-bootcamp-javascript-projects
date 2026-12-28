//BMI Calculator

//The first parameter should be the weight and the second should be the height.

function bmiCalculator(weight, height){
    var bmi = weight/Math.pow(height, 2);
    return Math.round(bmi);
}
