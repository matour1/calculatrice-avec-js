const info = document.querySelector(".info");
const allBtns = document.querySelectorAll('input[type="button"]');

function val(resultat){
    form.fenetre.value = form.fenetre.value + resultat;
}

function calcule(){
    if(form.fenetre.value == ""){
        info.innerText = `Veuillez ecrire un chifffre`
        info.style.color = "red";
        allBtns.forEach(btn =>{
            btn.addEventListener('click', function(){
                info.innerText = ""
            })
        })
    }else{
        form.fenetre.value = eval(form.fenetre.value)
    }
}

function suppr(){
    form.fenetre.value = "";

}