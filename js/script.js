console.log("Testing");
let buttons =document.querySelectorAll("button");
let output=document.querySelector(".outPut");
let history=new Array();
let arrLen=0;
for(let bttn of buttons)
{
	bttn.addEventListener("click",(e)=>
	{
		if(Number.isNaN(bttn.textContent))
		{
			history[arrLen]=bttn.textContent;
			console.log(history[arrLen]);
			arrLen++;
		}
		output.textContent+=`${bttn.textContent}`;
		output.setAttribute("class","outPut");
	});
}
