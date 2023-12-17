const sectionButton = document.querySelector(".glyphTitle");

/* sectionButton.addEventListener ("click", () => {
    if (sectionButton.style.display == 'none';) {
        sectionButton.style.display == 'inline';
    } else {
        sectionButton.style.display == 'none';
    }
}); */




/* const toggle (elt) => {
    const sectionButton = document.getElementById(elt);

    if (sectionButton.style.display == 'none';) {
        sectionButton.style.display == 'inline';
    } else {
        sectionButton.style.display == 'none';
    }
}; */




$(document).ready(function(){
    //Inverse l'état de visibilité de h2 lors d'un clic sur #     
    $("#C-glyph").click(function(){
        $("C-glyphTitle").toggle();
    });
});