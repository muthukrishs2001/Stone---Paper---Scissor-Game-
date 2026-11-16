// https://github.com/muthukrishs2001/Stone---Paper---Scissor-Game-.git

let game = ['✊', '✌️', '🖐️'];

let you = document.getElementById("you");
let comp = document.getElementById("comp");

function game_console(userchoice) {

    let random = Math.floor(Math.random() * game.length);

    console.log(game[random]);

    let computer = game[random];

    let winMessege = document.getElementById("who_win");

    if ((userchoice === "stone" && computer === "✊") || (userchoice === "paper" && computer === "🖐️") || (userchoice === "scissor" && computer === "✌️")) {
        if(userchoice === "stone") {
            you.innerText = "✊";
        } else if(userchoice === "paper") {
            you.innerText = "🖐️";
        } else if(userchoice === "scissor") {
            you.innerText = "✌️";
        };
        comp.innerText = computer;
        winMessege.innerText = "Draw";
        winMessege.style = "font-size:30px; background-color:gray; padding:10px;border-radius:10px;";
    } else {
        switch (userchoice) {
            case "stone":
                if (computer === "✌️") {
                    you.innerText = "✊";
                    comp.innerText = computer;
                    winMessege.innerText = "You Win";
                    winMessege.style = "font-size:30px; background-color:green; color: white; padding:10px;border-radius:10px;";
                } else {
                    if (computer === "🖐️") {
                        you.innerText = "✊";
                        comp.innerText = "🖐️";
                        winMessege.innerText = "Computer Win";
                        winMessege.style = "font-size:30px; background-color:red; color: white; padding:10px;border-radius:10px;";
                    }
                }
                break;
            case "scissor":
                if (computer === "🖐️") {
                    you.innerText = "✌️";
                    comp.innerText = computer;
                    winMessege.innerText = "You Win";
                    winMessege.style = "font-size:30px; background-color:green; color: white; padding:10px;border-radius:10px;";
                } else {
                    if (computer === "✊") {
                        you.innerText = "✌️";
                        comp.innerText = "✊";
                        winMessege.innerText = "Computer Win";
                        winMessege.style = "font-size:30px; background-color:red; color: white; padding:10px;border-radius:10px;";
                    }
                }
                break;
            case "paper":
                if (computer === "✊") {
                    you.innerText = "🖐️";
                    comp.innerText = computer;
                    winMessege.innerText = "You Win";
                    winMessege.style = "font-size:30px; background-color:green; color: white; padding:10px;border-radius:10px;";
                } else {
                    if (computer === "✌️") {
                        you.innerText = "🖐️";
                        comp.innerText = "✌️";
                        winMessege.innerText = "Computer Win";
                        winMessege.style = "font-size:30px; background-color:red; color: white; padding:10px;border-radius:10px;";
                    }
                }
                break;
            default:
                winMessege.innerText = "?";
                winMessege.style = "font-size:30px; background-color:white; padding:10px;border-radius:10px;";
        }
    }

}