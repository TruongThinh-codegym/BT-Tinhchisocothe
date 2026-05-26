// BMI = weight / (height ^ 2)
// Weight là cân nặng(kg), height là chiều cao(m)
function kiemtra () {
    let Weight = document.getElementById("Weight").value;
    let Height = document.getElementById("Height").value;
    let BMI = Weight / (Height * Height);
    let result = "";

if (BMI < 18.5) {
    result = "Underweight";
}
else if (BMI <= 25.0){
    result = "Normal";
}
else if (BMI <= 30.0){
    result = "Overweight";
}
else {
    result = "Obese";
}
document.getElementById("BMI").innerHTML =
    "Kết quả: " + result + "<br>BMI: " + BMI.toFixed(2);
}