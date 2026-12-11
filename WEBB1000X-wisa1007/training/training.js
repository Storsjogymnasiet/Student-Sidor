const challange = [
    "todays challange: 40 pushups",
    "todays challange: 4000 steps",
    "todays challange: compliment 10 strangers",
    "todays challange: no soda only healthy drinks",
];

const btn_login = document.getElementById("btn-login");
const challange_text = document.getElementById("challange-text");
const user_input = document.getElementById("user-input");

challange_text.addEventListener("click",  function(){
    let randomindex = Math.floor(Math.random() * challange.length)
    challange_text.innerText = challange[
        randomindex
    ]; 
});

btn_login.addEventListener("click", function(){
    btn_login.classListadd("clicked");
    setTimeout(function());
           btn_login.classList.remove("clicked");
        
    },100);





