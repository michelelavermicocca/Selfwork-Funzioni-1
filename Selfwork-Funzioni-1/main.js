function numero_random(){
    return Math.floor(Math.random() * (6 + 1 - 1) + 1);
}

function game(){
    let continua_game = true;

    while (continua_game) {
        let tiri_player;
    
        while (true) {
            let quanti_tiri = prompt("Quanti tiri per giocatore?");

            if (quanti_tiri === null){
                return;
            }

            let numero_tiri = Number(quanti_tiri.trim());

            if (quanti_tiri.trim() !== "" & Number.isInteger(numero_tiri) && numero_tiri > 0) {
                tiri_player = numero_tiri;
                break;
            }

            console.log("Errore!"); 
        }


        let punteggio_player_1 = 0;
        let punteggio_player_2 = 0;

        for (let i = 1; i <= tiri_player; i++){
            punteggio_player_1 += numero_random();
            punteggio_player_2 += numero_random();
        }

        console.log("Punteggio Giocatore 1 (" + tiri_player + " tiri): " + punteggio_player_1);
        console.log("Punteggio Giocatore 2 (" + tiri_player + " tiri): " + punteggio_player_2);

        if (punteggio_player_1 > punteggio_player_2) {
            console.log("Ha vinto il Giocatore 1!");
        } else if (punteggio_player_2 > punteggio_player_1) {
            console.log("Ha vinto il Giocatore 2!");
        } else {
            console.log("E' un pareggio!");
        }
    }

}

game();
