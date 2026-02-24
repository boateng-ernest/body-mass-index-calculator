const mass = document.querySelector('#mass')
const height = document.querySelector('#height')
const button = document.querySelector('button')
const result = document.querySelector('#result')

let bmi
button.addEventListener('click', () => {
bmi = mass.value / height.value ** 2
result.textContent = `Your BMI is ${bmi.toFixed(2)}`
 console.log(bmi)
})