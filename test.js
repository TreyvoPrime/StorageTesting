import { cards } from "./Data/cards.js";
import { cases } from "./Data/cases.js";

const testbutton = document.getElementById("test");

function printer(id) {
    const caseData = cases.find(c => c.id === id);
    let random_number = Math.floor(Math.random() * caseData.drops.length);
    const drop = caseData.drops[random_number]; 

    const card = cards.find(c => c.id === drop.cardId);

    return card;
}

testbutton.addEventListener("click", () => {
    const result = printer("rtp2_case");
    console.log("You pulled:", result);
});