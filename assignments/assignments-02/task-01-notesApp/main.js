const inputform=document.querySelector('.inputform');

const divbtnptag=document.querySelector('.divbtnptag')
const ulitems=document.querySelector('.ulitems')


const addbtn=document.createElement('button');
addbtn.textContent='Add'
divbtnptag.appendChild(addbtn)



function handledlttask(e){
    const clickbtn=e.target;
    const li= clickbtn.parentElement.parentElement;
    li.remove() 
   

}





addbtn.addEventListener('click',()=>{

    
    console.log('btn clicked')
    
    if (!inputform.value.trim()){
        alert ('Enter the task')
        return;
    }

    const newtask=inputform.value
    const liitems=document.createElement('li')
    const ptag=document.createElement('p')
    const divfortexxtbtn=document.createElement('div')
    ptag.textContent=newtask
    dltbtn=document.createElement('button');
    dltbtn.textContent='Delete'
    dltbtn.addEventListener('click',handledlttask)
    
    divfortexxtbtn.appendChild(ptag)
    divfortexxtbtn.appendChild(dltbtn)
    liitems.appendChild(divfortexxtbtn)
    ulitems.appendChild(liitems)
   
    divbtnptag.appendChild(ulitems)
    console.log(divbtnptag)

    inputform.value=''

})