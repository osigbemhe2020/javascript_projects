let textInput = document.getElementById("text-input");
let btn = document.getElementById("check-btn");
let result = document.getElementById("result");

function check(str){
 if(str === ""){
    window.alert("Please input a value");
 }
 else{
  const letter = str.toLowerCase()
  let array = [];
    for(let x in letter){
    array.push(letter[x]);
    }
    let reverse = array.reverse();

    let final = reverse.toString();
    const cleaned =final.replace(/[^a-zA-Z0-9]/g, "");
    console.log(cleaned);
  let start = letter.replace(/[^a-zA-Z0-9]/g, "");
  if(start==cleaned){
    result.innerHTML = str + " is a palindrome";
  }
  else{
    result.innerHTML = str + " is not a palindrome";
  }
 }
}

btn.addEventListener("click", () => check(textInput.value));