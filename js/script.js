console.log("Testing");
let buttons =document.querySelectorAll("button");
for(let bttn of buttons)
{
	bttn.addEventListener("click",(e)=>{return console.log(bttn.textContent)});
}
