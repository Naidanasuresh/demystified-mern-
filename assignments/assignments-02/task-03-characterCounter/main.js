const inputtext=document.querySelector('.inputtext')
const ptag=document.querySelector('p')
let counter=document.querySelector('.counter')


inputtext.addEventListener('input',function(e){
    // const currentinput=
    
    if (e.target.value.length>10){
        e.target.value=e.target.value.slice(0, 10);
        

    
    }
        const count = e.target.value.length;

        // Always update counter
        counter.textContent = `${count}/10`;
       

   
      if (count === 10) {
        ptag.classList.add('show');
        counter.style.color = 'red';
    } else {
        ptag.classList.remove('show');
        counter.style.color = 'black';
    }
    
    
     
    

})