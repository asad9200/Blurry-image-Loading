// const loadText= document.querySelector('.loading-text');
// const bg=document.querySelector('.bg');

// let load=0;

// let int= setInterval(blurring,30);


// function blurring(){
//     load++;
//     if(load>99){
//         clearInterval(int);
//     }
//     loadText.innerText=`${load}%`;
//     loadText.style.opacity= scale(load, 0, 100, 1, 0);
//     bg.style.filter=`blur(${scale(load, 0,100,30,0)}px)`;}


//     const scale = (num, in_min, in_max, out_min, out_max) => {
//         return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
//     };


const text= document.querySelector('.loading-text');
const bg=document.querySelector('.bg');

let value=0;

let interval=setInterval(madarchot, 30)

function madarchot(){
    value++;

    if(value>99){
        clearInterval(interval);

    }
    text.innerText=`${value}%`
    text.style.opacity= 1- value/100;
    bg.style.filter=`blur(${30 - value * 0.3}px)`;

}





