const Form =document.getElementById('form');
const Rollnumber=document.getElementById('rollnumber');



const username=document.getElementById('username');

const Age=document.getElementById('age');
const Email=document.getElementById('email');
const Phonenumber=document.getElementById('phonenumber');
const Dept=document.getElementById('dept');
const doorno=document.getElementById('doorno');
const street=document.getElementById('street');
const village=document.getElementById('village');
const mandel=document.getElementById('mandel');
const district=document.getElementById('district');
const State=document.getElementById('State');
const country=document.getElementById('country');
const pincode=document.getElementById('pincode');



const Submitbtn=document.getElementById('submitbtn');
const searchnumber=document.getElementById('search')
const searchbtn=document.getElementById('searchbtn');
// console.log(searchnumber)

const resultbox=document.getElementById('resultbox');
const UsersInfo=[]


Submitbtn.addEventListener('click',function(){


    const userdetails={
        Rollnumber:Rollnumber.value,
        user:username.value,
        Age:Age.value,
        Email:Email.value,
        Phonenumber:Phonenumber.value,
        Dept:Dept.value,
        doorno:doorno.value,
        street:street.value,
        village:village.value,
        mandel:mandel.value,
        district:district.value,
        State:State.value,
        country:country.value,
        pincode:pincode.value,
        //    Submitbtn:Submitbtn.value

    }
    console.log(userdetails)

    UsersInfo.push(userdetails)
    console.log( 'USerInfo',UsersInfo)

    Rollnumber.value=''
    username.value=''
    Age.value=''
    Email.value=''
    Phonenumber.value=''
    Dept.value=''
    doorno.value=''
    street,value=''
    village.value=''
    mandel.value=''
    district.value=''
    State.value=''
    country.value=''
    pincode.value=''

})


searchbtn.addEventListener('click',()=>{
    

    function getstudentdetails(searchnumber){
        if (UsersInfo.length>0){

                for (let index=0;index<UsersInfo.length; index++){
                    if (UsersInfo[index].Rollnumber==searchnumber){ // '123'==123
                    
                        return UsersInfo[index];
                }
                
            }
           
             if (UsersInfo[index].Rollnumber!=searchnumber) {
                
                 console.log('not matched')
             } 

        }
        else{
            return (null);
        }
        
            
    }
    
    const user =getstudentdetails(searchnumber.value);
    if (user){
        resultbox.innerHTML=`Rollnumber:${user.Rollnumber} <br>
        Name:${user.user} <br>
        Age:${user.Age} <br>
        Email:${user.Email} <br>
        Phonenumber:${user.Phonenumber} <br>
        Dept:${user.Dept} <br> 
        doorno:${user.doorno}<br>
        street:${user.street}<br>
        village:${user.village}<br>
        mandel:${user.mandel}<br>
        district:${user.district}<br>
        State:${user.State}<br>
        country:${user.country}<br>
        pincode:${user.pincode}`
        
        
    }
    
    else{

        resultbox.innerHTML="not Found"
    }
    
    console.log('fulldetails',user);
    
    

 
    
    
    
})










