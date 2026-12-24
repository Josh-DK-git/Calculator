console.log("Testing");
function changeRobot() //Changes the robot Image
{
	let image=arguments[0];
	image.src=arguments[1];
	return image;
}
function lowerOpacity() //see how to write this function ()=>{} like this with a variable name later
{
	let opacity=1;
	let image=arguments[0];
	let time=arguments[1];
	let amount=arguments[2];
	let interval=setInterval(()=>
	{
		console.log("Interval1");
		if(opacity<=0)
		{
			clearInterval(interval);
			increaseOpacity(image,time,amount);
		}
		else
		{
			opacity-=amount;
			image.style.opacity=`${opacity}`;
		}
	},time);
}
function increaseOpacity()
{
	let opacity=0;
	let image=arguments[0];
	let time=arguments[1];
	let amount=arguments[2];
	let interval=setInterval(()=>
	{
		console.log("Interval2");
		if(opacity>=1)
		{
			clearInterval(interval);
			image.style.opacity=1;
		}
		else
		{
			opacity+=amount;
			image.style.opacity=`${opacity}`;
		}
	},time);
}
function leftMenu()
{
	let robot=arguments[3];
	let intro=document.querySelector(".intro");
	let robotDiv=document.querySelector(".robotDiv");
	let waveGif=arguments[4];
	let h1=arguments[5];
	let faded=arguments[6];
	let image="./img/robotDown2.jpg";
	let sheet=arguments[7];
	arguments[0].addEventListener("click",(e)=>
	{
		let nameOrgin=document.getElementById("input");
		let name=nameOrgin.value
		let nameCopy=name;
		name=name.toLowerCase();
		let nameArr=name.split("");
		let digits=arguments[1];
		let letters=arguments[2];
		let lowerVar;
		function set(image)
		{
			robot.src=image;
			clearInterval(waveGif);
			robot.style.height="300px";
			robot.style.width="300px";
		}
		let opacity=1;
		function lower()
		{
			opacity-=0.1;
			robotDiv.style.opacity=opacity;
			console.log(opacity);
			if(opacity<=0)
			{
				set(image);
				clearInterval(lowerVar);
				increase();
			}
		}
		//let raiseVar=setInterval(500,increase);
		function increase()
		{
			let raiseVar=setInterval(below,10);
			function below()
			{
				opacity+=0.1;
				robotDiv.style.opacity=opacity;
				if(opacity==1)
				{
					clearInterval(raiseVar);
				}
			}
		}

		if(!name)
		{
			if(faded==false)
			{
				lowerVar=setInterval(lower,10);
				faded=true;
			}
			h1.textContent="OOPS you forgot to add your name";
			h1.style.textDecoration="none";
			nameOrgin.placeholder="Write your name here"
			//Incorrect function here
		}
		else if(nameArr.filter((val)=>{return !letters.includes(val)}).length>0)
		{
			if(faded==false)
			{
				lowerVar=setInterval(lower,10);
				faded=true;
			}
			h1.textContent="OOPS you made a mistake";
			h1.style.textDecoration="none";
			//Incorrect function here
		}
		else
		{
			//correct function here
			image="./img/robotDown.jpg";
			if(faded2==false)
			{
				lowerVar=setInterval(lower,10);
				faded2=true;
				h1.textContent=`Hello ${nameCopy}`;
				let a=0;
				let o=1;
				let tempDiv=document.querySelector(".temp");
				function deleteMove()
				{
					a+=3;
					o-=0.1;
					//for(let items of sheet.cssRules)
					//{
					//	if(items.selectorText==".temp")
					//	{
					//		items.style.transform=`translateY(${a}px)`;
					//		items.style.width="100%";
					//	}
					//}
					tempDiv.style.transform=`translateY(${a}px)`;
					tempDiv.style.width="100%";
					tempDiv.style.opacity=`${o}`;
					if(o<=0)
					{
						clearInterval(del);
						tempDiv.remove();
						let p=document.createElement("p");
						p.textContent=`${nameCopy} I have created ten math problems. One of them is correct. I want you to check them all using the calculator on the right. When you find the correct one scroll to the bottom and send it to me. I will check it and tell you if its correct.`;
						intro.appendChild(p);
						p.setAttribute("class","instructions")
						function createInputs()
						{
							let ans=arguments[1];
							let id=arguments[0];
							let temp=document.createElement("div");
							temp.setAttribute("class","math");
							let input=document.createElement("input");
							input.type="radio";
							input.id=`option${id}`;
							input.name="choices";
							input.setAttribute("class","radioBttn");
							let label=document.createElement("label");
							label.htmlFor=`option${id}`;
							let divs=document.createElement("div");
							divs.setAttribute("class","radios");
							//console.log(arguments[3]+" "+arguments[4]);
							if(arguments[3]==arguments[4])
							{
								label.textContent=`${arguments[8]} + ${arguments[7]} = ${arguments[1]}`;
								input.value=arguments[1];
								//console.log("Equaled");
								//enteredPos=true;
								//divs.appendChild(input);
								//divs.appendChild(label);
							//	temp.appendChild(divs);
							//	intro.appendChild(temp)
							}
							else
							{
								label.textContent=`${arguments[9]} + ${arguments[10]} = ${arguments[2]}`;
								input.value=arguments[2];
							//	console.log("Didnt equal");
							//	divs.appendChild(input);
						//		divs.appendChild(label);
						//		temp.appendChild(divs);
						//		intro.appendChild(temp);
							}
							//label.textContent="Testing";
							divs.appendChild(input);
							divs.appendChild(label);
							temp.appendChild(divs);
							if(arguments[3]==9)
							{
								let btn=document.createElement("button");
								btn.textContent="Send Answer"
								if(times==false)
								{
									
									times=true;
									btn.addEventListener("click",()=>
									{
										
										console.log("Testing");
										let radioBttn=document.querySelectorAll(".radioBttn");
										for(let choice of radioBttn)
										{
											//console.log(choice.checked);
											if(choice.checked==true && choice.value==arguments[1])
											{
												console.log("Correct");
												break;
											}
											else
											{
												console.log("Incorrect");
											}
										}
									});
								}
								temp.append(btn);
							}
							intro.appendChild(temp);
						}
						function createVars()
						{
							let genPos=false;
							let ans;
							let pos;
							let inc;
							let inc1;
							let enteredPos=false;
							let counter=0;
							let storedArr=new Array();
							let num1;
							let num2;
							let times=false;
							for(let i=0;i<10;i++)
							{
							
								let numA=Math.floor(Math.random()*10);
								let numB=Math.floor(Math.random()*10);

								inc=Math.floor(Math.random()*15);
								let id=(i+1).toString();

								if(genPos==false)
								{
									num1=Math.floor(Math.random()*10);
									num2=Math.floor(Math.random()*10);
									pos=Math.floor(Math.random()*10);
									ans=num1+num2;
									genPos=true;
									storedArr[i]=ans;
									//console.log(pos);
									//console.log(ans);
								}
								//inc=Math.floor(Math.random()*20);
								for(let a=0;;a++)
								{
									if(storedArr.includes(inc) || inc==ans || inc==numA+numB)
									{
										numA=Math.floor(Math.random()*10);
										numB=Math.floor(Math.random()*10);
										inc=Math.floor(Math.random()*15);;
									}
									else
									{
										storedArr[i]=inc;
										break;
									}
							///////////////////////////////////////////////////////////////////		
								}
								createInputs(id,ans,inc,i,pos,genPos,enteredPos,num1,num2,numA,numB);
							}
						}createVars();
					}
				}
				let del=setInterval(deleteMove,10);
				//tempDiv.style.transform="translateY(20px)";
				//tempDiv.style.width="100%";
			}
		}
	});
}
function calculatorButtons()
{
	for(let bttn of calcbuttons)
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
}
function rainbow()
{
	//console.log("Testing");
	let sheet=arguments[0];
	let rA=130;
	let gA=49;
	let bA=65;
	let rB=166;
	let gB=70;
	let bB=185;
	let percent=0;
	let switch1=true;
	function set()
	{

		//rA=(rA+5)%256
		//gA=(gA+5)%256;
		//bA=(bA+5)%256;

		//rB=(rB+5)%256;
		//gB=(gB+5)%256;
		//bB=(bB+5)%256
		if(percent<=20 && switch1==true)
		{
			if(percent>=20)
			{
				switch1=false;
			}
			else
			{
				percent+=0.5;
			}
		}
		if(percent>=0 && switch1==false)
		{
			switch1=false;
			if(percent<=0)
			{
				switch1=true;
			}
			else
			{
				percent-=0.5;
			}
		}
		//console.log(percent);
		let backgroundSet=`radial-gradient(circle,rgb(${rA},${gA},${bA}) ${percent}%,white 80%)`;
		//console.log(background);
		for(let cls of sheet.cssRules)
		{
			if(cls.selectorText=="body")
			{
				cls.style.background=backgroundSet;
				//console.log(cls.style.background);
			}
		}
	}
	setInterval(set,50);
}
let robot=false;
function imageLoop()
{
	let img=document.querySelector(".robot");
	switch(robot)
	{
		case false:
		{
			img.src="./img/robotA.jpg";
			robot=true;
		}
		break;
		case true:
		{
			img.src="./img/robotB.jpg"
			robot=false;
		}
		break;
	}
}		

function loader()
{
	let faded=[false,false];
	let h1=document.querySelector("h1");
	let img=document.querySelector(".robot");
	let input=document.getElementById("input");
	let calcButtons =document.querySelectorAll(".calcbuttons");
	let output=document.querySelector(".outPut");
	let history=new Array();
	let arrLen=0;
	let doubleClicked=false;
	let stored=new String();
	let calcBackground=document.querySelectorAll(".calcBackground");
	let sheet=document.styleSheets[0];
	let enter=document.querySelector(".enter");
	let numbers=["1","2","3","4","5","6","7","8","9","0"];
	let alphabet="abcdefghijklmnopqrstuvwxyz";
	alphabet.split("");
	let imageGif=setInterval(imageLoop,500);
	rainbow(sheet);
	let image=arguments[0];
	let time=arguments[1];
	let amount=arguments[2];
	lowerOpacity(img,500,0.1);
	//leftMenu(enter,numbers,alphabet,img,imageGif,h1,faded,sheet);
}
loader();
