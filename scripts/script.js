function afficherScore(score,tailleTableau){
    let zoneScore = document.querySelector(".zoneScore span");
    zoneScore.textContent = score + "/" + tailleTableau;
    
}
function afficherPropositions(listePropositions){
    let zonePropositions = document.querySelector(".zonePropositions");
    zonePropositions.textContent = listePropositions;
}
function lancerJeu(){
    let score =0;
    let i=0;
    let listePropositions = listeMots;
    let valider = document.getElementById("btnValiderMot");
    let motSaisie = document.getElementById("inputEcriture");
    let listradio = document.querySelectorAll('.optionSource input');
    afficherPropositions(listePropositions[i]);
    valider.addEventListener("click",()=>{
           console.log(motSaisie.value);
        
           if(motSaisie.value === listePropositions[i]){
              score++;
            }
           i++;
           afficherScore(score,i)
           motSaisie.value = ''
         
           if(listePropositions[i]=== undefined){
              afficherPropositions("Le jeu est fini");
              valider.disabled = true;
            }
           else{
             afficherPropositions(listePropositions[i]);
           }
    });
    
    for(let index=0;index<listradio.length;index++){
        listradio[index].addEventListener("change",(event)=>{
        console.log(event.target.value);
        if(event.target.value === "mots"){
              listePropositions = listeMots;
        }
        else{
              listePropositions = listePhrases;
        }
      afficherPropositions(listePropositions[i]);
           
})}
}




