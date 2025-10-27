


function dynamic(){
    document.getElementById('change').innerHTML = "This is External JS";
}

function calculateBMI(){
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const results = document.getElementById('results');

    const bmi = weight / (height * height);

    let category = "";

    if(bmi < 18.5)
        category = "Underweight";
    else if(bmi < 24.9)
        category = "Healthy Weight";
    else if(bmi < 29.9)
        category = "Overweight";
    else
        category = "Obese";

    results.textContent = `Your BMI is ${bmi.toFixed(2)}. You are ${category}`;
}