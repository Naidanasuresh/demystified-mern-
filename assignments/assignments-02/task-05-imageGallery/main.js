const img_galary=document.querySelector('.img_galary')
console.log(img_galary)
const galary_img=document.querySelectorAll('.galley_img')
console.log(galary_img)

const model=document.querySelector('.model')
const modelcontent=document.querySelector('.model-content')
const model_img=document.querySelector('.model_img')
const closebtn=document.querySelector('.close-btn')

for (let index=0; index<galary_img.length;index++){
        console.log(galary_img)
        galary_img[index].addEventListener('click',function(){
            const imgsrc=galary_img[index].getAttribute("src")
            model_img.setAttribute('src', imgsrc)
            model.classList.add('active')
        })
        
    }

    

closebtn.addEventListener('click', function(){
    model.classList.remove('active')
})


model.addEventListener('click', function () {
    model.classList.remove('active');
});




modelcontent.addEventListener('click', function (e) {
    e.stopPropagation();
}); 
