const btn = document.querySelector(".btn1");
let isHeaden = false;
btn.addEventListener ('click', () => {
    if (isHeaden){
        document.body.style.background = "black" ;
        isHeaden = false;
    }else{
           document.body.style.background = "white" ;
       isHeaden = true ;
    }
})  
