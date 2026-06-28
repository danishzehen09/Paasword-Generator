let inputslider=document.getElementById("inputslider");
let slidervalue=document.getElementById("slidervalue");
let passbox=document.getElementById("passbox")
let lowercase=document.getElementById("lowercase")
let uppercase=document.getElementById("uppercase")
let symbols=document.getElementById("symbols")
let numbers=document.getElementById("numbers")
let button=document.getElementById("button")
let icon = document.getElementById("icon")

// showing input slider value
slidervalue.textContent = inputslider.value
inputslider.addEventListener("input" , ()=>{
  slidervalue.textContent = inputslider.value;  
});

button.addEventListener("click" , ()=>{
  passbox.value= generatepassword();
})
let upperchar="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let lowerchar="abcdefghijklmnopqrstuvwxyz"
let allnumber="0123456789"
let allsymbol="~!@#$%^&*"

function generatepassword(){
  let password=""
  let allchars=""
  allchars += lowercase.checked ? lowerchar : "";
  allchars += uppercase.checked ? upperchar : "";
  allchars += numbers.checked ? allnumber : "";
  allchars += symbols.checked  ? allsymbol : "";

  // if(allchars == "" || allchars.length == 0){
  //   return password
  // }
  
  for(let i= 1; i<=inputslider.value ; i++){
    password +=allchars.charAt(Math.floor(Math.random()*allchars.length +1))
  
  }
  return password;
}

icon.addEventListener("click", ()=>{
  if(passbox.value != "" || passbox.value.length>=1){
    navigator.clipboard.writeText(passbox.value)
    icon.innerText="-- "
    icon.title= "password copied"
    setInterval(() => {
      icon.innerText="content_copy "
    }, 3000);
  }
})
