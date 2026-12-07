// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).
// console.log("Connected!")



const player = {
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true,
    tenTickets: 10
};



// console.log(player);
// console.log(player.name);

// console.log(document.title);
// console.log(typeof document);

// const tickets = document.getElementById("tickets");
// console.log(tickets);
// console.log(typeof tickets);
// console.log(tickets.textContent);
// console.log(tickets.tagName);

// console.dir(tickets);


const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
// const topPrize = document.querySelector(".prize");
// const quesSeven = document.querySelector("p");
// console.log(quesSeven.textContent);


// const typo = document.getElementById("ticket");
// console.log(typo);


//            Challange

// function gameTitle(){
//     console.log(`=== Kiosk Report ===`);
// }

const topPrize = document.querySelector(".prize");

// gameTitle();
// console.log(`Page: ${document.title}`);
// console.log(`Player: ${player.name}`);
// console.log(`Tickets: ${player.tickets}`);
// console.log(`Status: ${player.isPlaying}`);
// console.log(`Top Prize: ${topPrize.textContent}`);

// const coupon = document.querySelector("#coupon");
// if (coupon === null) {
//     console.error("Missing #coupon. Check the HTML.");
// } else {
//     console.log(`Coupon: ${coupon.textContent}`);
// }






//               DAY 2


// console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade";

// console.log(typeof tickets.textContent);
// console.log(tickets.textContent + 10);
// console.log(Number(tickets.textContent)+10);
tickets.textContent = Number(tickets.textContent) + 30




// statusBadge.textContent = "<strong>VIP</strong>";
// statusBadge.innerHTML = "<strong>VIP</strong>";
// console.log(statusBadge.textContent);
// console.log(statusBadge.innerHTML);


// tickets.textContent("150");
// document.getElementById("ticket").textContent = "5";
// const tickets = 
// document.getElementById("tickets");

//                     Challange 


tickets.textContent = Number(tickets.textContent) + 50;

if (tickets.textContent >= 200){
    statusBadge.innerHTML = "<strong>Prize Unlocked!</strong>";
} else {
    statusBadge.innerHTML = "<strong>Keep Playing!</strong>";
}

const prizeBadge = document.querySelector(".top-prize");

prizeBadge.innerHTML = "<s>Giant Panda Plush</s> | SOLD OUT";

console.log(`Tickets now: ${tickets.textContent}`);




//              DAY 3 


// pageTitle.style.color = "#00ff88";
// pageTitle.style.backgroundColor = "#000000";

// tickets.classList.add("highlight");
// console.log(tickets.classList.contains("highlight"));
// tickets.classList.remove("highlight");
// console.log(tickets.classList.contains("highlight"));

const theme = "light";
if (theme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}


const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList = document.getElementById("prize-list")

const newPrize = document.createElement("li");
const newPrizeTwo = document.createElement("li");
const newPrizeThree = document.createElement("li");

console.log(newPrize);

newPrize.textContent = `Mystery Box `;
newPrizeTwo.textContent = `Rubber Duck`;
newPrizeThree.textContent = `Shoes`;

newPrize.classList.add("prize");
newPrizeTwo.classList.add("prize");
newPrizeThree.classList.add("prize");

prizeList.append(newPrize);
prizeList.append(newPrizeTwo);
prizeList.append(newPrizeThree);


tickets.setAttribute("title", "Tickets you can spend");
console.log(tickets.getAttribute("id"));

newPrizeTwo.setAttribute("title", "500")
newPrize.classList.add(`highlight`);
newPrizeThree.setAttribute("title", "150");

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));

const bonusBanner = document.querySelector(`#bonus-banner`);
bonusBanner.textContent= "Double Prize Night";


//        DAY 4

function sayHi() {
    console.log("Clicked!");
}
pageTitle.addEventListener("click", sayHi);

theme-badge.removeAttribute("disabled");
theme-badge.setAttribute("title", "Switch light and dark");

function switchTheme() {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")){
        badge.textContent = "Theme: Light"
    } else {
        badge.textContent = "Theme: Dark"
    }
}
theme-badge.addEventListener("click", switchTheme);

function glowOn(){
    tickets.classList.add("highlight");
}
function glowOff(){
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover" , glowOn);
tickets.addEventListener("mouseout" , glowOff); 

function bannerHide() {
    banner.setAttribute("hidden", "");
}
banner.addEventListener("dblclick" , bannerHide);



//         CHALLANGE


const right = document.querySelector(".player-card")
const addTen = document.createElement("p");
console.log(addTen);
addTen.textContent = `+10 tickets`;
addTen.classList.add("theme-button");
right.append(addTen);

function plusTen(){
    console.log("Function plusTen Was clicked");
    tickets.textContent = Number(tickets.textContent) +10;
        if (Number(tickets.textContent) >= 250){
        statusBadge.textContent = "Jackpot!"
        }else if(Number(tickets.textContent) >= 200){
            statusBadge.textContent = "Prize Unlocked!";
        } else {
            statusBadge.textContent = "Keep Playing";
        }
}

addTen.addEventListener("click", plusTen );




//            Week 2 Day 1
const requestForm = document.getElementById("request-form");
const nameInput = document.getElementById("request-name");
const prizeInput = document.getElementById("request-prize");
const requestList = document.getElementById("request-list");

console.log(nameInput.value);

function sendRequest(event){
    event.preventDefault();
    const requested = document.createElement("li")
    requested.textContent =`${nameInput.value} want the ${prizeInput.value}`;
    requestList.append(requested);
    nameInput.value="";
}
requestForm.addEventListener("submit", sendRequest);

