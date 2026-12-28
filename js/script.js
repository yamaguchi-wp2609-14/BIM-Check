// 身長#height
// 体重#weight
// スイッチ #bmi-btn
// BMI値#result-bmi
const bmiBtn = document.querySelector('#bmi-btn');
const resultBmi = document.querySelector('#result-bmi');
 
let bmihako = '';
 
bmiBtn.addEventListener('click', function () {
    let height = document.querySelector('#height').value;
    let weight = document.querySelector('#weight').value;
    height = height / 100;
    bmihako = weight / (height * height);
 
    resultBmi.textContent = bmihako.toFixed(1);
 
});
//　未記入で実行した場合のエラー

//　数字以外を入力した場合のエラー

//　
