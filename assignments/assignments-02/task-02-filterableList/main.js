const inputsearch=document.querySelector('.inputsearch');
const ulitems=document.querySelectorAll('li');
const ptag=document.querySelector('p')



inputsearch.addEventListener('input', function(event){
    const currentValue = event.target.value.toLowerCase(); //
    // currentValue.lowercase()

   
    console.log("Input value changed to: " + currentValue,);
    // Empty input → hide everything
     if (currentValue===''){
            for (let index=0; index<ulitems.length;index++){
                ulitems[index].classList.remove('show')
               


            }
            return;
        

                

         }
    
    let found=false   // This flag tracks whether at least ONE list item matches the search
    for (let index=0;index<ulitems.length;index++){

        
        

        if (ulitems[index].textContent.toLowerCase().includes(currentValue)){
            
            ulitems[index].classList.add('show')
             found=true  // At least one item matched the search,
        // so "No Results Found" should NOT be shown
            
           
        }
        else{
            ulitems[index].classList.remove('show');
            
        }
    
    }
    if (found){
        ptag.classList.remove('showed')

    }
    else{
        ptag.classList.add('showed')
            

    }

})