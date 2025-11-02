let user_input = document.getElementById('user-input');
let result = document.getElementById('results-div');
const check_btn = document.getElementById('check-btn');
const clear_btn = document.getElementById('clear-btn');


function telephoneCheck() {
  console.log('i have not passed here')
  const regex = /^0\d{3}(\s?)\d{3}(\s?)\d{4}$/
  console.log("i passed here")
  let bol = regex.test(user_input.value);
  if(bol === true){
    result.innerHTML = ` Valid Nigerian  number: ${user_input.value}`  
  }
  else{
    result.innerHTML = `Invalid Nigerian number: ${user_input.value}` 
  }
}

function clearInput(){  
   user_input.value = ""
   result.innerHTML = ""
}

check_btn.addEventListener("click", telephoneCheck);
clear_btn.addEventListener("click", clearInput);


