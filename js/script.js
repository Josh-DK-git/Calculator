console.log("Testing");
let buttons =document.querySelectorAll("button");
let output=document.querySelector(".outPut");
let history=new Array();
let arrLen=0;
let doubleClicked=false;
let stored=new String();
for(let bttn of buttons)
{
	
	bttn.addEventListener("click",(e)=>
	{
		
			if(!Number.isNaN(Number(bttn.textContent)))
			{
				doubleClicked=false;
			}
			if(doubleClicked!=true)
			{
				if(!Number.isNaN(Number(bttn.textContent)))
				{
					history[arrLen]=bttn.textContent;
					console.log(history[arrLen]);
					arrLen++;
				}
				else
				{
					doubleClicked=true;
					history[arrLen]=bttn.textContent;
				}
				output.textContent+=`${bttn.textContent}`;
				output.setAttribute("class","outPut");
			}
	});
}
