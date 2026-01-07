const successbtn=document.getElementById('success-btn');
const erororbtn=document.getElementById('error-btn'); //to access the errorbtn through id

const infotext=document.getElementById('info-text');





function handleclicksuccess(){

    if (infotext.classList.contains('error-text')) {
        infotext.classList.remove('error-text')
        
    }
    infotext.classList.add('success-text')
    infotext.textContent='Success!'


}

successbtn.textContent='Success'
successbtn.addEventListener('click',handleclicksuccess);



erororbtn.textContent='Error'


erororbtn.addEventListener('click',function handleclickerror(){
    console.log('button clicked')
    if (infotext.classList.contains('success-text')) {
        infotext.classList.remove('success-text')
        
    }
    
    infotext.classList.add('error-text')
    infotext.textContent='Error has been Occured'


});

