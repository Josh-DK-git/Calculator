console.log("Testing");
let clicked=false;
let asked=false;
let inputName=false;
let cssSheet=document.styleSheets[0];
let score=[false,false,false,false,false];
let iB=0;
let added=false;
let correctAns;
let answerSwitch=false;
let ansCount=5;
let nextLevel="+";
let numberPress=0;
let numberCollect=new Array();
let numberArray=new Array();
let numC=0;
let nc=0;
let equation=new Array();
let outputSwi=false;
let operatorSwi=0;
let mainArray=new Array();
let next=0;
let equalsPressed=false;
let ansArray=new Array();
let ansC=0;
let swapOut=false;
let resetBttn=false;
let resetAll=false;
function fader() //you pass in the .item for the rule you want to fade, (fadeIn or fadeOut or fadeInOut) and inline or class eg fader(robot,,fadeIn,inline)
{
	// fader("pClass","fadeInOut","class",40,"Sorry, you selected the wrong answer. Try again")
	let sheet=document.styleSheets[0];
	let item=arguments[0];
	let option=arguments[1];
	let style=arguments[2];
	let speed=arguments[3];
	let text=false;
	if(arguments[4])
	{
		text=arguments[4];
		//console.log(item+" "+option+" "+style+" "+speed+" "+text);
	}
	function fadeOut(rule,options)
	{
		let opacity=1;
		let interval=setInterval(()=>{
			opacity-=0.1;
			if(opacity<=0)
			{
				opacity=0;
				rule.style.opacity=`${opacity}`;
				clearInterval(interval);
				if(options==true)
				{
					if(text==false)
					fadeIn(rule);
					else
					{
						let change=document.querySelector(`.${item}`);
						change.textContent=`${text}`;
						fadeIn(rule);
					}
				}
			}
			else
			{
				rule.style.opacity=`${opacity}`;
			}
		},speed);
	}
	function fadeIn(rule)
	{
		let opacity=0;
		let interval=setInterval(()=>{
			opacity+=0.1;
			if(opacity>=1)
			{
				opacity=1;
				rule.style.opacity=`${opacity}`;
				clearInterval(interval);
			}
			else
			{
				rule.style.opacity=`${opacity}`;
			}
		},speed)
	}
	//console.log(style);
	switch(style)
	{
		case "class":
		{
			//console.log(style);
			//console.log(item);
			//console.log(option+"  OOOOOOOOOOOOOOOOOOOOOOOOOOO");
			for(let rule of sheet.cssRules)
			{
				//console.log(rule.selectorText);
				if(rule.selectorText==`.${item}`)
				{
					//console.log("SELECTED THE CLASS");
					//console.log("OPTION IS "+option);
					switch(option)
					{
						case "fadeOut":
						{
							fadeOut(rule,false);
						}break;
						case "fadeIn":
						{
							fadeIn(rule);
						}break;
						case "fade":
						{
							//console.log("YAAAAAAAAAAAAAAAAAAAAH");
							fadeOut(rule,true);
						}break;
					}
				}
			}
		}break;
		case "inline":
		{
			let rule;
			let change=true;
			try
			{
				let thing=document.querySelectorAll(`.${item}`);
				let last=thing.length-1;
				rule=thing[last];
				change=false
			}
			catch(err)
			{console.log(err);}
			if(change==true)
			{
				rule=document.querySelector(`.${item}`)
			}
			console.log(rule);
			switch(option)
			{
				case "fadeOut":
				{
					fadeOut(rule,false);
				}break;
				case "fadeIn":
				{
					fadeIn(rule);
				}break;
				case "fade":
				{
					fadeOut(rule,true);
				}break;
			}
		}
	}
}
function ruleEditor() //opacity, rule , 1
{
	let choice=arguments[0];
	for(let item of cssSheet.cssRules)
	{
		if(item.selectorText==`.${arguments[1]}`)
		{
			item.style.choice=`${arguments[2]}`
		}
	}
}
function bttnGlow()
{
	let buttonDiv=document.querySelector(".buttonDiv");
	let button=buttonDiv.querySelector("button");
	let conversation=document.querySelector(".conversation");
	let doubleClick=false;
	button.addEventListener("click",()=>
	{
		if(asked==false && doubleClick==false)
		{
			doubleClick=true;
			fader("buttonDiv","fadeOut","class",10);
			let talk=document.createElement("p");
			let talkDiv=document.createElement("div");
			let unicorn=document.querySelector(".unicorn");
			talk.textContent="Hello  Robot, I want to start learning";
			talkDiv.setAttribute("class","child");
			talkDiv.appendChild(talk);
			clearInterval(arguments[0]);
			setTimeout(()=>
			{
				setTimeout(()=>{changeRobot(unicorn,10,0.1,"../img/thinking.png",false,"")},100);
				conversation.appendChild(talkDiv);
				fader("child","fadeIn","inline",40);
			},100);
			setTimeout(()=>{robotTalk()},3000)
			let sheet=document.styleSheets[0];
			//moveDownReplace(200,sheet,"buttonDiv",1,1,"unicornInfo",true);
		}
		else if(asked==true && inputName==false)
		{
			////moveDownReplace("unicorn","unicornDiv",200);
			moveDownReplace("conversation","unicornInfo",10);
			let unicorn=document.querySelector(".unicorn");
			setTimeout(()=>{changeRobot(unicorn,20,0.1,"../img/display.png",false,"")},300);
			fader("buttonDiv","fadeOut","class",20);
			//fader("buttonDiv","fadeIn","class",20);
			ruleEditor("display","buttonDiv","none");
			let secondDiv=document.createElement("div");
			secondDiv.setAttribute("class","userStuff");
			let div=document.createElement("div");
			div.setAttribute("class","userInput");
			let unicornInfo=document.querySelector(".unicornInfo");
			let input=document.createElement("input");
			input.id="childName";
			let p=document.createElement("p");
			p.id="pID1";
			p.textContent="Please type  your name below";
			setTimeout(()=>
			{
				secondDiv.appendChild(p);
				secondDiv.appendChild(input);
				div.appendChild(secondDiv);
				ruleEditor("margin","buttonDiv","auto");
				fader("userInput","fadeIn","class",40);
				let rect=input.getBoundingClientRect();
				let buttonDiv=document.querySelector(".buttonDiv");
				let button=buttonDiv.querySelector("button");
				button.style.width="60%";
				for(let item of cssSheet.cssRules)
				{
					if(item.selectorText==".unicornInfo")
					{
						//item.style.alignItems="center";
					}
					if(item.selectorText==".buttonDiv")
					{
						item.style.display="flex";
						item.style.justifyContent="center";
						item.style.width="50%";
						item.style.marginTop="20px";
					}
				}
				button.textContent="Send to Robot"
				fader("buttonDiv","fadeIn","class",40);
				inputName=true;
			},500);
			unicornInfo.prepend(div);
			asked=false;
		}
		if(inputName==true)
		{
			let nameOrgin=document.getElementById("childName");
			let name=nameOrgin.value
			let nameCopy=name;
			name=name.toLowerCase();
			let nameArr=name.split("");
			let digits="1234567890";
			let letters="abcdefghijklmnopqurstvwxyz"
			digits.split("");
			letters.split("")
			let lowerVar;
			let unicorn=document.querySelector(".unicorn");
			let p=document.getElementById("pID1");
			let image="../img/asking.png";
			if(!name)
			{
				p.textContent="OOPS you forgot to add your name";
				nameOrgin.placeholder="Write your name here"
				clearInterval(arguments[6]);
				if(clicked==false)
				{
					changeRobot(unicorn,10,0.1,image,false,"");
					clicked=true;
					for(let item of cssSheet.cssRules)
					{
						if(item.selectorText==".unicorn")
						{
							//item.style.width="300px";
							//item.style.height="300px";
						}
					}
				}
			}
			else if(nameArr.filter((val)=>{return !letters.includes(val)}).length>0)
			{
				p.textContent="OOPS you made a mistake";
				clearInterval(arguments[6]);
				if(clicked==false)
				{
					changeRobot(unicorn,10,0.1,image,false,"");
				}
			}
			else
			{
				image="./img/robotDown.jpg";
				p.textContent=`Hello ${nameCopy}`;
				let a=0;
				let o=1;
				clearInterval(arguments[6]);
				moveDownReplace("modal","",10);
				//changeRobot(unicorn,10,0.1,image,false,"");
				//changeRobot(robot,10,0.1,image,false,"");
				//let tempDiv=document.querySelector(".temp");
				//let p=document.createElement("p");
				//p.textContent=`${nameCopy} I have made a bunch of exercizes for you. Select the correct answer for each to move onto a more challeging exercize. Reach a score of 15 and you win`;
				//intro.appendChild(p);
				//p.setAttribute("class","instructions")
				//createVars();
				let h1=document.querySelector("h1");
				h1.textContent=`Hello ${nameCopy}`;
				let p2=document.getElementById("pID2");
				p2.textContent="Select the correct one below, use the calculator to help you."
			}
		}
	});
}
createVars();
let h1=document.querySelector("h1");
h1.textContent=`Hello Joshua`;
let p2=document.getElementById("pID2");
p2.textContent="I have a bunch of math problems I need you to solve. Get three correct and move on to a more challeging problem. Select the correct one below, use the calculator to help you."
function robotTalk()
{
	let nameSelect=arguments[0]
	let conversation=document.querySelector(".conversation");
	let robotDiv=document.createElement("div");
	robotDiv.setAttribute("class","Robot");
	let robotTalk=document.createElement("p");
	robotTalk.textContent="Okay missy, I am going to need your name first";
	robotDiv.appendChild(robotTalk);
	conversation.appendChild(robotDiv);
	let unicorn=document.querySelector(".unicorn");
	changeRobot(unicorn,10,0.1,"../img/asking.png",false,"");
	let buttonDiv=document.querySelector(".buttonDiv");
	let button=buttonDiv.querySelector("button");
	fader("Robot","fadeIn","inline",40)
	setTimeout(()=>
	{
		fader("buttonDiv","fadeIn","class",10);
		button.textContent="Type your name for Robot";
		asked=true;
	},1000);
}
function changeRobot() //see how to write this function ()=>{} like this with a variable name later
{
	let opacity=1;
	let imageDiv=arguments[0];
	let time=arguments[1];
	let amount=arguments[2];
	let options=arguments[4];
	let sheets;
	let image=imageDiv;
	console.log(image);
	if(options==true)
	{
		//image=imageDiv.querySelector("img");
		image=document.querySelector(`.${imageDiv}`);
		sheets=arguments[5];
	}
	let interval=setInterval(()=>
	{
	//	console.log("Interval1");
		if(opacity<=0)
		{
			clearInterval(interval)
			if(options==false)
			{
				image.src=arguments[3];
				increaseOpacity(image,time,amount,options);
			}
			else
			{
				console.log("MADE IT HERE");
				increaseOpacity(imageDiv,time,amount,options,sheets);
				image.remove();
			}
		}
		else
		{
			opacity=Math.max(0,opacity-amount);
			console.log(opacity);
			if(options==false)
			{
				image.style.opacity=`${opacity}`;
			}
			else
			{
				for(let items of sheets.cssRules)
				{
					if(items.selectorText==`.${arguments[0]}`)
					{
						items.style.opacity=`${opacity}`;
					}
				}
			}
			//console.log(opacity);
		}
	},time);
}
function increaseOpacity()
{
	let opacity1=0;
	let opacity2=0;
	let image=arguments[0];
	let time=arguments[1];
	let amount=arguments[2];
	//arguments[4] -- sheets
	switch(arguments[3])
	{
		case false:
		{
			let interval1=setInterval(()=>
			{
				console.log("Interval1 working");
				if(opacity1>=1)
				{
					clearInterval(interval1);
					image.style.opacity1=1;
				}
				else
				{
					opacity1+=amount;
					image.style.opacity=`${opacity1}`;
				}
			},time);
		}break;
		case true:
		{
			let interval2=setInterval(()=>
			{
				console.log("Interval2 working");
				if(opacity2>=1)
				{
					clearInterval(interval2);
					//image.style.opacity2=1;
					//console.log(image);
				}
				else
				{
					for(let item of arguments[4].cssRules)
					{
						if(item.selectorText==`.${image}`)
						{
							console.log(item.selectorText);
							opacity2+=amount;
							item.style.opacity=`${opacity2}`;
							//item.style.flexDirection="row";
						}
					}
				}
			},time);
		}break;
	}
}
function moveDownReplace() //moveDownReplace("unicorn","unicornDiv",200);
{
	let rule=arguments[0];
	let speed=arguments[2];
	let ruleBefore=arguments[1];
	console.log(rule);
	let childDiv=document.querySelector(`.${rule}`);
	//let parentDiv=document.querySelector(`.${ruleBefore}`);
	fader(`${rule}`,'fadeOut',`class`,speed);
	let position=childDiv.getBoundingClientRect();
	let y=0;
	let interval=setInterval(()=>
	{
		y+=5;
		if(y<=100)
		{
			for(let item of cssSheet.cssRules)
			{
				if(item.selectorText==`.${rule}`)
				{
					console.log("FUNCTION IF STATEMENT")
					item.style.postion="absolute";
					item.style.width=`${rule.offsetWidth}px`;
					item.style.top=`${position.top}px`;
					item.style.left='${position.left}px';
					item.style.transform=`translateY(${y}px)`;
				}
			}
		}
		else
		{
			let removeRule=document.querySelector(`.${rule}`);
			removeRule.remove();
			for(let item of cssSheet.cssRules)
			{
				//console.log(item.selectorText);
				if(item.selectorText==`.${rule}`)
				{
					console.log(item.selectorText);
					item.style.postion="relative";
					item.style.top="";
					item.style.left="";
					item.style.transform="translateY(0px)";
					item.style.width="40%";
				}
			}
			clearInterval(interval);
		}
	},speed);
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
	let numInc1=new Array();
	let numInc2=new Array();
	let ansInc=new Array();
	let numCor1=0;
	let numCor2=0;
	let ansCor=0;
	let options;
	if(!arguments[0])
		options=false;
	else
	{
		options=arguments[0];
		//fader("radios","fadeOut","class",50);
	}
	numCor1=Math.floor(Math.random()*10);
	numCor2=Math.floor(Math.random()*10);
	let swap;
	switch(nextLevel)
	{
		case "+":
		{
			ansCor=numCor1+numCor2;
		}break;
		case "-":
		{
			if(numCor1>numCor2)
			{
				ansCor=numCor1-numCor2;
			}
			else
			{
				swap=numCor1;
				numCor2=numCor1;
				numCor1=swap;
				ansCor=numCor1-numCor2;
			}
		}break;
		case "x":
		{
			ansCor=numCor1*numCor2;
		}break;
		case "/":
		{
			for(let b=0;;b++)
			{
				numCor1=Math.floor(Math.random()*10);
				numCor2=Math.floor(Math.random()*10);
				if(numCor1%numCor2==0)
				{
					ansCor=numCor1/numCor2;
					break;
				}

			}
		}break;
		case "%":
		{
			for(let b=0;;b++)
			{
				numCor1=Math.floor(Math.random()*10);
				numCor2=Math.floor(Math.random()*10);
				if(numCor1%numCor2==0)
				{
					ansCor=numCor1%numCor2;
					break;
				}
			}
		}break;
	}
	for(let i=0;i<3;i++)
	{
		numInc1[i]=Math.floor(Math.random()*10);
		numInc2[i]=Math.floor(Math.random()*10);
		ansInc[i]=Math.floor(Math.random()*15);
		for(let a=0;;a++)
		{
			if(ansCor==ansInc[i] || numInc1[i]+numInc2[i]==ansInc[i] || numInc1[i]-numInc2[i]==ansInc[i] || numInc1[i]*numInc2[i]==ansInc[i] || numInc1[i]/numInc2[2]==ansInc[i] || numInc1[i]%numInc2[i]==ansInc[i])
			{
				numInc1[i]=Math.floor(Math.random()*10);
				numInc2[i]=Math.floor(Math.random()*10);
				ansInc[i]=Math.floor(Math.random()*15);;
			}
			else
			{
				break;
			}
		}
	} //I wonder if I should return something here vvvv
	createInputs(numInc1,numInc2,ansInc,numCor1,numCor2,ansCor,options);
}
function createInputs()
{
	//let ans=arguments[1];
	//let id=arguments[0];
	//let times=arguments[11];
	let intro=document.querySelector(".IDK");
	let temp=document.createElement("div");
	temp.setAttribute("class","radios");
	let input=new Array();
	let label=new Array();
	let divs=new Array();
	let button;
	if(added==false)
	{
		button=document.createElement("button");
		button.textContent="Send Answer";
		button.setAttribute("class","enter");
	}
	correctAns=Math.floor(Math.random()*3);	
	let numInc1=arguments[0];
	let numInc2=arguments[1];
	let ansInc=arguments[2];
	let numCor1=arguments[3];
	let numCor2=arguments[4];
	let ansCor=arguments[5];
	let options=arguments[6];

	//console.log(options+" OPTIONS");
	for(let i=0;i<3;i++)
	{
		//let intro=document.querySelector(".intro");
		if(options==false)
		{
			let div=document.createElement("div");
			div.setAttribute("class","math");
			input[i]=document.createElement("input");
			input[i].type="radio";
			input[i].id=`option${i}`;
			input[i].name="choices";
			input[i].setAttribute("class","radioBttn");
			label[i]=document.createElement("label");
			label[i].htmlFor=`option${i}`;
			label[i].id=`label${i}`
			console.log(label[i].id+" LABEL");
			divs[i]=document.createElement("div");
			divs[i].setAttribute("class","radios");
			if(correctAns==i)
			{
				//console.log("POSITION WORKING")
				label[i].textContent=`${numCor1} + ${numCor2} = ${ansCor}`;
				div.appendChild(input[i]);
				div.appendChild(label[i]);
				temp.appendChild(div);
			}
			else
			{
				label[i].textContent=`${numInc1[i]} + ${numInc2[i]} = ${ansInc[i]}`;
				div.appendChild(input[i]);
				div.appendChild(label[i]);
				temp.appendChild(div);
			}
		}
		else
		{
			
			let l1=document.getElementById("label0");
			let l2=document.getElementById("label1");
			let l3=document.getElementById("label2");
			let arr=[l1,l2,l3];
			if(correctAns==i)
			{
				arr[i].textContent=`${numCor1} ${nextLevel}  ${numCor2} = ${ansCor}`;
			}
			else
			{
				arr[i].textContent=`${numInc1[i]} ${nextLevel} ${numInc2[i]} = ${ansInc[i]}`;
			}
		}
	}
	
	if(options==true)
	{
		fader("radios","fadeIn","class",10);
		let radios=document.querySelectorAll(".radioBttn");
		for(let item of radios) //600
		{
			//console.log(item.checked+"  RADIOS");
			//item.style.backgroundColor="";
			item.checked=false;
		}
	}
	let sheet=document.styleSheets[0];
	for(let rule of sheet.cssRules)
	{
		if(rule.selectorText==".temp")
		{
			//rule.style.height="100%";
		}
	}

	//alert("ADDED");
	if(added==false)
	{
		intro.appendChild(temp);
		let IDK=document.querySelector(".IDK");
		IDK.appendChild(button);
		addButton(button);
	}
	else
	{
		intro.prepend(temp);
	}
}
function addButton()
{
	added=true;
	let button=arguments[0];
	button.addEventListener("click",()=>
	{
		let pid2=document.querySelector(".pClass");
		let radioButtons=document.querySelectorAll(".radioBttn");
		let i=0;
		for(let item of radioButtons)
		{
			item.addEventListener("change",(e)=>{e.target.style.accentColor="";});
			if(item.checked==true)
			{
				break;
			}
			else
			{
				i++;
			}
		}
		if(i==correctAns) // PONIT A moveDownReplace("unicorn","unicornDiv",200);
		{
			let text="Correct, Well done";
			fader("radios","fadeOut","class",10);
			setTimeout(()=>{createVars(true)},200);
			fader("pClass","fade","class",20,text);

			ansCount--;
			if(ansCount==0)
			{
				ansCount=5;
				text="Well done on getting all of them right, you have moved onto the next level. Get 5 correct";
				fader("pClass","fade","class",20,text);
				score[iB]=true;
				iB++;
			}
			else
			{
				setTimeout(()=>
				{
					text=`Get ${ansCount} more correct to move on to the next level`;
					fader("pClass","fade","class",20,text);
				},1500);
			}
			if(score[0]==true)
			{
				nextLevel="-";
			}
			if(score[1]==true)
			{
				nextLevel="x";
			}
			if(score[2]==true)
			{
				nextLevel="/";
			}
			if(score[3]==true)
			{
				nextLevel="%";
			}
		}
		else
		{
			//COMEBACK
			//console.log("INCORRECT");
			let text;
			switch(answerSwitch)
			{
				case false:
				{	
					text="Sorry, you have select the wrong answer. Please try again";
					answerSwitch=true;
					break;
				}
				case true:
				{
					text="Sorry, the answer you have selected is still wrong. Please try again";
					answerSwitch=false;
					break;
				}
			}
			fader("pClass","fade","class",20,text);
			for(let item of radioButtons)
			{
				if(item.checked)
				{
					//console.log("CHANGING INCORRECT VALUE");

					item.style.accentColor="red";
				}
			}
		}
	})
}
function leftMenu()
{
	let robot=arguments[3];
	let intro=document.querySelector(".intro");
	let robotDiv=document.querySelector(".robotDiv");
	let h1=arguments[4];
	let image="./img/robotDown2.jpg";
	let sheet=arguments[7];
	let clicked=false
	arguments[0].addEventListener("click",(e)=>
	{

	});
}

function rainbow()
{
	//console.log("Testing");
	let sheet=arguments[0];
	let rA=224;
	let gA=108;
	let bA=131;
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
		if(percent<=30 && switch1==true)
		{
			if(percent>=30)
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
		let backgroundSet=`radial-gradient(circle,rgb(${rA},${gA},${bA}) ${percent}%,rgba(0,0,0,0) 70%)`;
		//console.log(background);
		for(let cls of sheet.cssRules)
		{
			if(cls.selectorText==".body")
			{
				cls.style.background=backgroundSet;
				//console.log(cls.style.background);
			}
		}
	}
	setInterval(set,50);
}
function imageLoop()
{
	let img=arguments[0];
	let time=arguments[1];
	let robot=arguments[2];
	let source=arguments[3];
	//console.log(source[0]);
	let switch1=false
	let interval=setInterval(()=>
	{
		switch(switch1)
		{
			case false:
			{
				robot.src=source[0];
				switch1=true;
			}
			break;
			case true:
			{
				robot.src=source[1];
				switch1=false;
			}
			break;
		}
	},time);
	return interval;
}
function calculatorButtons()
{
	let numbers=document.querySelector(".numbers");
	let mainOut=document.querySelector(".mainOut");
	let secondOut=document.querySelector(".secondOut");
	let history=document.querySelector(".history");


	let left=document.getElementById("left");
	let right=document.getElementById("right");
	let up=document.getElementById("up");
	let down=document.getElementById("down");

	left.addEventListener("click",()=>
	{
		mainOut.textContent=mainArray;
		console.log(mainArray);
		console.log(next+" next");
	});
	right.addEventListener("click",()=>
	{
	
	});
	up.addEventListener("click",()=>
	{
	
	});
	down.addEventListener("click",()=>
	{
	
	});
	secondOut.textContent="";
	numbers.addEventListener("click",(e)=>
	{
		let text=mainOut.textContent;
		console.log(secondOut.textContent.length);
		if(numberPress<15)
		{
			switch(e.target.id)
			{
				case "9":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("9");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`9`;
					else
					numberCollect[nc]=`${numberCollect[nc]}9`;
					console.log(numberCollect[nc]);
				}break;
				case "8":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("8");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`8`;
					else
					numberCollect[nc]=`${numberCollect[nc]}8`;
				}break;
				case "7":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("7");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`7`;
					else
					numberCollect[nc]=`${numberCollect[nc]}7`;
				}break;
				case "6":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("6");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`6`;
					else
					numberCollect[nc]=`${numberCollect[nc]}6`;
				}break;
				case "5":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("5");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`5`;
					else
					numberCollect[nc]=`${numberCollect[nc]}5`;
				}break;
				case "4":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("4");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`4`;
					else
					numberCollect[nc]=`${numberCollect[nc]}4`;
				}break;
				case "3":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("3");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`3`;
					else
					numberCollect[nc]=`${numberCollect[nc]}3`;
				}break;
				case "2":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("2");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`2`;
					else
					numberCollect[nc]=`${numberCollect[nc]}2`;
				}break;
				case "1":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("1");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=`1`;
					else
					numberCollect[nc]=`${numberCollect[nc]}1`;
				}break;
				case "0":
				{
					//swapOut=false;
					if(equalsPressed==true && swapOut==true)
					{
						mainOut.textContent="";
						equalsPressed=false;
						text="";
						if(swapOut==true)
						{
							swapOut=false;
						}
						else
						{
							//secondOut.textContent="";
						}
					}
					if(equalsPressed==true && swapOut==false)
					{
						secondOut.textContent="";
						text="";
						equalsPressed=false;
					}
					outputSwi=true;
					numberPress++;
					text=text.concat("0");
					mainOut.textContent=text;
					if(!numberCollect[nc])
					numberCollect[nc]=0;
					else
					numberCollect[nc]=`${numberCollect[nc]}0`;
				}break;
				case ".":
				{
					if(outputSwi==true && operatorSwi<1)
					{
						operatorSwi++;
						outputSwi=false;
						numberPress++;
						text=text.concat(".");
						mainOut.textContent=text;
						numberCollect[nc]=`${numberCollect[nc]}.`
						console.log(numberCollect[nc]);
					}
				}
			}
		}
		//console.log(e.target.id+" IIIIIIIIIIIIIIIIIIIDDDDDDDDDDDDDDD");	
		switch(e.target.id)
			{
				case "plus":
				{
					//console.log(text.textContent+"         IIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIII")
					//console.log(numberCollect);
					operatorSwi=0;
					console.log(swapOut+" SWAPOUT Value");
					if(equalsPressed==true)
					{
						swapOut=true;
						//equalsPressed=false
					}
					else
					{
						swapOut=false;
					}
					if(mainOut.textContent=="")
					{
					}
					else if(swapOut==false)
					{
						nc++;
						numberCollect[nc]="+";
						nc++;
						numberArray[numC]=mainOut.textContent;
						console.log(numberArray[numC]+" YYYYYYYYYYYYYYYY");
						if(numC==0)
						{
							secondOut.textContent=numberArray[numC].concat(" +");
							//console.log("SECOND "+secondOut.textContent.length);
						}
						else
						{
							secondOut.textContent=secondOut.textContent+" "+numberArray[numC]+" +";
							//console.log("SECOND "+secondOut.textContent.length);
						}
						mainOut.textContent="";
						numC++;
						numberPress=0;
					}
					else if(swapOut==true)
					{
						numC=0;
						numberCollect[nc]=ansArray[ansC-1];
						nc++;
						numberCollect[nc]="+";
						nc++;
						let val=ansArray[ansC-1];
						console.log(val);
						secondOut.textContent=val.toString().concat(" +");
						numC++;
						numberPress=0;
					}
				}break;
				case "minus":
				{
					if(equalsPressed==true)
					{
						swapOut=true;
						//equalsPressed=false
					}
					else
					{
						swapOut=false;
					}
					if(mainOut.textContent=="")
					{
					}
					else if(swapOut==false)
					{
					
						//if(numberPress!=0)
						nc++;
						numberCollect[nc]="-";
						nc++;
						numberArray[numC]=mainOut.textContent;
						console.log(numberArray[numC]+" YYYYYYYYYYYYYYYY");
						if(numC==0)
						{
							secondOut.textContent=numberArray[numC].concat(" -");
							//console.log("SECOND "+secondOut.textContent.length);
						}
						else
						{
							secondOut.textContent=secondOut.textContent+" "+numberArray[numC]+" -";
							//console.log("SECOND "+secondOut.textContent.length);
						}
						mainOut.textContent="";
						numC++;
						numberPress=0;
					}
					else if(swapOut==true)
					{
						console.log("SWAAAAAPOUT");
						numC=0;
						numberCollect[nc]=ansArray[ansC-1];
						nc++;
						numberCollect[nc]="-";
						nc++;
						let val=ansArray[ansC-1];
						console.log(val+"  MINUSVAL");
						secondOut.textContent=val.toString().concat(" -");
						numC++;
						numberPress=0;
					}
				}break;
				case "times":
				{
					if(equalsPressed==true)
					{
						swapOut=true;
						//equalsPressed=false
					}
					else
					{
						swapOut=false;
					}
					if(mainOut.textContent=="")
					{
					}
					else if(swapOut==false)
					{
						//if(numberPress!=0)
						nc++;
						numberCollect[nc]="x";
						nc++;
						numberArray[numC]=mainOut.textContent;
						console.log(numberArray[numC]+" YYYYYYYYYYYYYYYY");
						if(numC==0)
						{
							secondOut.textContent=numberArray[numC].concat(" x");
							//console.log("SECOND "+secondOut.textContent.length);
						}
						else
						{
							secondOut.textContent=secondOut.textContent+" "+numberArray[numC]+" x";
							//console.log("SECOND "+secondOut.textContent.length);
						}
						mainOut.textContent="";
						numC++;
						numberPress=0;
					}
					else if(swapOut==true)
					{
						console.log("SWAAAAAPOUT");
						numC=0;
						numberCollect[nc]=ansArray[ansC-1];
						nc++;
						numberCollect[nc]="x";
						nc++;
						let val=ansArray[ansC-1];
						console.log(val+"  MINUSVAL");
						secondOut.textContent=val.toString().concat(" x");
						numC++;
						numberPress=0;
					}
				}break;
				case "divide":
				{
					if(equalsPressed==true)
					{
						swapOut=true;
						//equalsPressed=false
					}
					else
					{
						swapOut=false;
					}
					if(mainOut.textContent=="")
					{
					}
					else if(swapOut==false)
					{
						nc++;
						numberCollect[nc]="/";
						nc++;
						numberArray[numC]=mainOut.textContent;
						console.log(numberArray[numC]+" YYYYYYYYYYYYYYYY");
						if(numC==0)
						{
							secondOut.textContent=numberArray[numC].concat(" /");
							//console.log("SECOND "+secondOut.textContent.length);
						}
						else
						{
							secondOut.textContent=secondOut.textContent+" "+numberArray[numC]+" /";
							//console.log("SECOND "+secondOut.textContent.length);
						}
						mainOut.textContent="";
						numC++;
						numberPress=0;
					}
					else if(swapOut==true)
					{
						numC=0;
						numberCollect[nc]=ansArray[ansC-1];
						nc++;
						numberCollect[nc]="/";
						nc++;
						let val=ansArray[ansC-1];
						console.log(val);
						secondOut.textContent=val.toString().concat(" /");
						numC++;
						numberPress=0;
					}
				}break;
				case "remainder":
				{
					if(equalsPressed==true)
					{
						swapOut=true;
						//equalsPressed=false
					}
					else
					{
						swapOut=false;
					}
					if(mainOut.textContent=="")
					{
					}
					else if(swapOut==false)
					{
						nc++;
						numberCollect[nc]="%";
						nc++;
						numberArray[numC]=mainOut.textContent;
						console.log(numberArray[numC]+" YYYYYYYYYYYYYYYY");
						if(numC==0)
						{
							secondOut.textContent=numberArray[numC].concat(" %");
							//console.log("SECOND "+secondOut.textContent.length);
						}
						else
						{
							secondOut.textContent=secondOut.textContent+" "+numberArray[numC]+" %";
							//console.log("SECOND "+secondOut.textContent.length);
						}
						mainOut.textContent="";
						numC++;
						numberPress=0;
					}
					else if(swapOut==true)
					{
						numC=0;
						numberCollect[nc]=ansArray[ansC-1];
						nc++;
						numberCollect[nc]="%";
						nc++;
						let val=ansArray[ansC-1];
						console.log(val);
						secondOut.textContent=val.toString().concat(" %");
						numC++;
						numberPress=0;
					}
				}break;
				case "=":
				{
					//if(equalsPressed==true && swapOut==true)
					//equalsPressed=true;
					let numbs="1234567890";
					numbs.split("");
					let ops=1;
					let numberCopy=numberCollect.filter((val)=>{return val!=undefined});
					if(numberCollect[nc]!="/" && numberCollect[nc]!="x" && numberCollect!="%" && numberCollect!="-" && numberCollect!="+")
					{
						//1+2+3x4-1x2=
						//swapOut=true;
						equalsPressed=true;
						//The operators will be in cells 1 3 5 7 9 so forth the array will alway be even
						let a=0;
						let b=0;
						let c=0;
						let sum=new Array();
						let sum2=[0,false];
						let sum3=[0,false];
						let sum4=0;
						let sum5=0;
						let firstNumber=0;
						let lastNumber=0;
						let collected=false;
						let copy=numberCollect;
						let loopEnter=false;
						console.log(numberCollect);
						if(numberCollect[0]==undefined)
						{
							numberCollect[0]=false;
						}
						let last=numberCollect.length-1;
						for(let i=1;i<=numberCollect.length-1;i+=2)
						{
							a++;
							if(numberCollect[i]=="+" || numberCollect[i]=="-")
							{
								a=0;
								b++;
								if(numberCollect[i]=="-")
								{
									ops=-1;
								}
								if(numberCollect[i]=="+")
								{
									ops=1;
								}
								if(numberCollect[i]=="+" || numberCollect[i]=="-")
								{
									console.log(sum4+" test1");
									if(sum4==0)
									{
										if(numberCollect[i]=="-" && numberCollect[0]!=false)
										{
											console.log(sum4+" test2");
											if(numberCollect[i+2]=="-" || numberCollect[i+2]=="+")
											{
												if(numberCollect[i-2]!="x" && numberCollect[i-2]!="/" && numberCollect[i-2]!="%")
												{
													sum4=(Number(numberCollect[i-1]))-Number(numberCollect[i+1]);
													console.log("HIDING HERE");
												}
												else if(numberCollect[i-2]=="x" || numberCollect[i-2]=="/" || numberCollect[i-2]=="%")
												{
													sum4=-1*(Number(numberCollect[i+1]));
													consol.log("IM SO TIRED OF THIS CALCULATOR");
												}
											}
											else
											{
												if(numberCollect[i-2]!="x" && numberCollect[i-2]!="/" && numberCollect[i-2]!="%")
												{
													sum4=Number(numberCollect[i-1])-Number(numberCollect[i+1]);
													console.log("HIDING OVER HERE");
												}
												else if(numberCollect[i-2]=="x"  || numberCollect[i-2]=="/" || numberCollect[i-2]=="%")
												{
													if(numberCollect[i+2]!="x" && numberCollect[i+2]!="/" && numberCollect[i+2]!="%")
													{
														sum4=-1*(Number(numberCollect[i+1]));
														console.log(numberCollect[i+2]);
														console.log("HOPEFULLY THIS WILL BE THE END");
													}
												}
											}
										}
										else if(numberCollect[i]=="+" && numberCollect[0]!=false)
										{
											if(numberCollect[i+2]=="-" || numberCollect[i+2]=="+")
											{
												if(numberCollect[i-2]!="x" && numberCollect[i-2]!="/" && numberCollect[i-2]!="%")
												{
													sum4=Number(numberCollect[i-1])+Number(numberCollect[i+1]);
													console.log("OVER HERE");
												}
												else if(numberCollect[i-2]=="x" || numberCollect[i-2]=="/" || numberCollect[i-2]=="%")
												{
													sum4=(Number(numberCollect[i+1]));
												}
											}
											else
											{
												if(numberCollect[i-2]!="x" && numberCollect[i-2]!="/" && numberCollect[i-2]!="%")
												{
													sum4=Number(numberCollect[i-1])+Number(numberCollect[i+1]);
													console.log("OR OVER HERE");
												}
												else if(numberCollect[i-2]=="x" || numberCollect[i-2]=="/" || numberCollect[i-2]=="%")
												{
													if(numberCollect[i+2]!="x" && numberCollect[i+2]!="/" && numberCollect[i+2]!="%")
													{
														sum4=(Number(numberCollect[i+1]));
													}
												}
											}
											console.log(sum4+" test3");
										}
										else if(numberCollect[0]==false)
										{
											console.log(sum4+" test4");
											if(numberCollect[i+2]=="-" || numberCollect[i+2]=="+")
											{
												if(numberCollect[i]=="-")
												{
													sum4=-1*(Number(numberCollect[i-1]))-Number(numberCollect[i+1]);
												}
												if(numberCollect[i]=="+")
												{
													sum4=-1*(Number(numberCollect[i-1]))+Number(numberCollect[i+1]);
												}
											}
										}
									}
									else
									{
										console.log(sum4+" test5");
										if(numberCollect[i]=="-")
										{
											console.log(sum4+" test6");
											if(numberCollect[i+2]=="-" || numberCollect[i+2]=="+")
											{
												sum4=sum4-Number(numberCollect[i+1]);
											}
											if(numberCollect[i+2]==undefined)
											{
												sum4=sum4-Number(numberCollect[i+1]);
											}
										}
										if(numberCollect[i]=="+")
										{
											console.log(sum4+" test7");
											if(numberCollect[i+2]=="-" || numberCollect[i+2]=="+")
											{
												sum4=sum4+Number(numberCollect[i+1]);
											}
											if(numberCollect[i+2]==undefined)
											{
												sum4=sum4+Number(numberCollect[i+1]);
											}
										}
									}
								}

							}
							else if(a==1)
							{
								switch(numberCollect[i])
								{
									case "x":
									{
										sum[b]=ops*(numberCollect[i-1]*numberCollect[i+1]);
									}break;
									case "/":
									{
										sum[b]=ops*(numberCollect[i-1]/numberCollect[i+1]);
									}break;
									case "%":
									{
										sum[b]=ops*(numberCollect[i-1]%numberCollect[i+1]);
									}break;
								}
							}
							else if(a>0)
							{
								switch(numberCollect[i])
								{
									case "x":
									{
										sum[b]=sum[b]*numberCollect[i+1];
									}break;
									case "/":
									{
										sum[b]=sum[b]/numberCollect[i+1];
									}break;
									case "%":
									{
										sum[b]=sum[b]%numberCollect[i+1];
									}break;
								}
							}
						}
						//console.log(numberCollect.length+" JJJJJJJJJJJJJJJ");
							//console.log(numberCollect);
						
						secondOut.textContent=secondOut.textContent+" "+mainOut.textContent;
						let cleanedSums=new Array(); 
						let reduced=0;
						try
						{
							cleanedSums=sum.filter((val)=>{return val!=undefined || val!=null})
							reduced=cleanedSums.reduce((a,b)=>{return a+b});
						}
						catch(err)
						{
						}
						//console.log(sum2[0]+"  This is the minus");
						//console.log(sum3[0]+" This is the plus");
						//console.log(sum4+" SUM4");
						//console.log(sum3[0]+" SUM3");
						//console.log(sum2[0]+" SUM2");
						//console.log(reduced+" ggggggg");
						console.log("SUM4 - "+sum4);
						console.log("SUM5 + "+sum5);
						let final=reduced+Number(sum4)
						mainOut.textContent=final.toString();
						secondOut.textContent=`${secondOut.textContent} = ${final}`;
						mainArray[next]=numberCollect;
						ansArray[ansC]=final;
						console.log("MAINARRAY "+mainArray[next]);
						let negs=[-1,-2,-3,-4,-5,-6,-7,-8,-9,-10];
						for(let i=0;i<mainArray[next].length;i++)
						{
							if(mainArray[next][i]<0)
							{
								mainArray[next][i]=(-1*(mainArray[next][i])).toString();
							}
						}
						ansC++;
						next++;
						// point1
						console.log(mainArray+" mainArray");
						console.log(ansArray+" ansArray");
					}
					if(numC>0)
					{
					}
					//mainOut.textContent="";
					nc=0;
					for(let i=0;i<numberCollect.length;i++)
					{
						numberCollect[i]="";
					} //The great reset
				}break;
				case "Reset":
				{
					if(resetBttn==false && mainOut.textContent!="")
					{
						resetBttn=true;
						mainOut.textContent="";
					}
					else if(mainOut.textContent=="" && resetBttn==true)
					{
						secondOut.textContent="";
						resetBttn=false;
						numC=0;
						nc=0;
						numberArray=new Array();
						numberCollect=new Array();
						resetAll=true;	//numberArray[numC] nummberCollect[nc]
					}
					if(resetAll==true)
					{
						//mainArray[next]=numberCollect;
						//ansArray[ansC]=final;
						mainArray=new Array();
						ansArray=new Array();
						ansC=0;
						next=0;
						resetAll=false;
					}
				}break;
				case "M+":
				{
				
				}break;
				case "M-":
				{
				
				}break;
			}
	});
}
function loader()
{
	let h1=document.querySelector("h1");
	let img=document.querySelector(".unicorn");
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
	fader("unicorn","fadeIn","class",50);
	setTimeout(()=>{fader("Robot","fadeIn","inline",50)},1500);
	setTimeout(()=>{fader("buttonDiv","fadeIn","class",50)},3000);
	rainbow(sheet);
	let interval=imageLoop(img,500,img,["./img/RobotA.png","./img/RobotB.png"])
	bttnGlow(interval);
	leftMenu(enter,numbers,alphabet,img,h1,sheet,interval);
	calculatorButtons();

	//moveDownReplace(200,sheet,"robotDiv",1,1,"section1","./img/robotDown.jpg");
}
loader();
