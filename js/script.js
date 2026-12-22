console.log("Testing");
let buttons =document.querySelectorAll("button");
let output=document.querySelector(".outPut");
let history=new Array();
let arrLen=0;
for(let bttn of buttons)
{
	bttn.addEventListener("click",(e)=>
	{
		history[arrLen]=bttn.textContent;
		output.textContent=output.textContent+" "+bttn.textContent;
		output.setAttribute("class","outPut");
		arrLen++;
	});

}
