window.onload = function(){
    const form = document.createElement("form");

    const label = document.createElement("label");
    label.textContent = "Sélectionnez une note :";
    
    
    const select = document.createElement("select");
    select.id = "note-select";
    
    const resultParagraph = document.createElement("p");
    resultParagraph.id = "result";
    resultParagraph.textContent = "La note américaine correspondante s\'affichera ici.";
    
    form.appendChild(resultParagraph);
    form.appendChild(label);
    form.appendChild(select);
    document.body.appendChild(form);
    
    const notes = [
        { classique: 'do', americaine: 'C' },
        { classique: 'ré', americaine: 'D' },
        { classique: 'mi', americaine: 'E' },
        { classique: 'fa', americaine: 'F' },
        { classique: 'sol', americaine: 'G' },
        { classique: 'la', americaine: 'A' },
        { classique: 'si', americaine: 'B' },
        { classique: 'do', americaine: 'C' }
    ];
    
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = '-- Choisissez une note --';
    select.appendChild(defaultOption);
    
   
    notes.forEach(note => {
        const option = document.createElement('option');
        option.value = note.americaine;
        option.textContent = note.classique;
        select.appendChild(option);
    });
    
    select.addEventListener("change", function() {
        
        const noteAmericaine = select.value;
        const choix = select.options[select.selectedIndex].textContent;
        
        if (noteAmericaine === ""){
            resultParagraph.textContent = "La note américaine correspondante s\'affichera ici.";
        } else {
            resultParagraph.textContent = `La notation américaine pour la note \"${choix}\" est \"${noteAmericaine}\"`;
        }
    });
};