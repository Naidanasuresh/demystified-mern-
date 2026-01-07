// console.log("Teaching Form Input Elements...")
// console.log(document);
const fullnameInput=document.getElementById("Fullname");
const emailInput=document.getElementById("Email");
const passwordInput=document.getElementById('password');


const gendermaleInput=document.getElementById('male');
const genderfemaleInput=document.getElementById('female');


const batchselectorinput=document.getElementById('BatchSelector')


const submitbtn=document.getElementById("submitbtn");


submitbtn.addEventListener('click', function(){
    // const Fullnamevalue=fullnameInput.value
    const Emailvalue=emailInput.value;
    const Passwordvalue=passwordInput.value;
    
    let gender=''
    if (gendermaleInput.checked===true){

        gender="Male"

   }
   else if(genderfemaleInput.checked===true){
        gender="female"

   }
   else{
    gender=""
   }

   let batch=batchselectorinput.value

    const Submitdetails={
        FullName:fullnameInput.value,
        email:Emailvalue,
        password:Passwordvalue,
        gender:gender,
        batch:batch
       
        
       
    }
    console.log(Submitdetails)

})