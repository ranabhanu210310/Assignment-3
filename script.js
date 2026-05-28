
//  for box color change


// on my own

// const boxred=document.getElementById('box-1');
// const boxblue=document.getElementById('box-2');
// const boxgreen=document.getElementById('box-3');
// const boxyellow=document.getElementById('box-4');

// boxred.addEventListener('click',()=>{
// boxred.style.backgroundColor='red'
// })
// boxblue.addEventListener('click',()=>{
// boxblue.style.backgroundColor='blue'
// })
// boxgreen.addEventListener('click',()=>{
//  boxgreen.style.backgroundColor='green'
// })
// boxyellow.addEventListener('click',()=>{
// boxyellow.style.backgroundColor='yellow'
// })
 


// from gemini

const allBox=document.querySelectorAll('.boxes')
for(let i=0;i<allBox.length;i++){
allBox[i].addEventListener('click',(event)=>{
const boxName=event.target.innerText.toLowerCase();
event.target.style.backgroundColor=boxName;
})
}




// for greet function 

const greet=document.querySelector('#butn');
const SearchBar=document.querySelector('#Input1');
const heading=document.querySelector('#heading');


butn.addEventListener('click',()=>{
    const typeWords=SearchBar.value
    heading.innerHTML="Hello!! " +typeWords
})
























