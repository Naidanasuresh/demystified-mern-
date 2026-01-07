const input=document.getElementById('input')
const searchbtn=document.getElementById('searchbtn')
const info=document.querySelector('#info')
const results=document.querySelector('#result')



searchbtn.addEventListener('click', async function(){
    const inputread=input.value.trim().toLowerCase();
    results.innerHTML=''
    info.textContent='Searching...'
   

    if (!inputread){
        alert("Enter Some Text")
        return;
    }

 
    try{
           const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(inputread)}`);
            const gettingdata=await response.json()
            console.log(gettingdata)
            
            if (!response.ok){

                throw new Error ('Pokemon not found')  
            }
            info.textContent=''
            results.innerHTML=`
            <article class="pokemon-card">
                <h3>${(gettingdata.name)}</h3>
                <div class="pokemon-specs">
                <p>Height: ${gettingdata.height}</p>
                <p>Wieght: ${gettingdata.weight}</p>
                
                </div>
                
                
            </article>`


       }

    
    catch(error){
        console.log(error.message)

    }




})