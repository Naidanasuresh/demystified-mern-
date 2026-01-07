console.log("function Hoisting and function Scope")

let dd="whsg"

function ClassicFunc(num,bool,str){
    console.log(arguments)
    console.log("Inside Classic Function")
    console.log(num,bool,str);
    let username="suresh Naidana Classic"
    console.log(username)
    console.log(typeof arguments)
}

ClassicFunc(1, true, "helloWorld=")
let names="sai"
console.log(names)
// function invocation call=> arguments


arrowfunction(1,true,"hello")
//Arrow Functions
const arrowfunction=(num,bool, str)=>{
    console.log("inside Arrow Function")
    console.log(num,bool,str)
    let username='Suresh Naidana Arrow'
    console.log(username)
    console.log(num,bool,str)


}



// function Expression 
// F=ma
// y=x2+3X+5

const clasicFuntionExpression= function(){  // this is anonimus function because  we don't any name to function
    console.log("This is the classic function expression ")
}

clasicFuntionExpression();



function clsfun(){
    console.log(arguments)
}

clsfun(1,true,'str')




arrfun=()=>(console.log(3+5))

arrfun()

const person = {
    names: "Suresh",
    sandeepdasari:"sundeep dasari",
    greet() {
      console.log("Hello " + person["sandeep dasari"]);
    }
  };
  
  person.greet(); // Hello Suresh
  

const objj=
    {
        names:"suresh",
        Age:"23",
        
        names(){
            console.log(this.Age)
        }
        
    }

objj.names()


console.log("Function Hoisting and Function Scope");

function classicfunction(num,bool,strr){
    console.log("this is inside the Classic Function")
    console.log(this)
}

classicfunction(1,true, "hd")

console.log("GEC",this);// window

const obj={
    username:"Suresh Naidana",
    getName:function(){
        console.log("Inside the obj")
        console.log(this)
    }
}
