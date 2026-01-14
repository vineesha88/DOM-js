let hide=document.getElementById("hide");
let text=document.getElementById("text");
hide.addEventListener("click", function(){

if(text.style.display==="none"){
text.style.display="block";
hide.innerText="hide";
}
else{
    text.style.display="none";
    hide.innerText="show";
}
})

let inputbox=document.getElementById("inputbox");


let count=document.getElementById("count");
inputbox.addEventListener("input",function(){


count.innerText=inputbox.value.length;
})
let mode = document.getElementById("mode");
mode.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});