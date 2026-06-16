let home=document.getElementById("Home-score")
let pointHome = document.getElementById("btn-1h")
let twoPointHome = document.getElementById("btn-2h")
let threePointHome = document.getElementById("btn-3h")
let away=document.getElementById("away-score")
let pointaway = document.getElementById("btn-1a")
let twoPointaway = document.getElementById("btn-2a")
let threePointaway = document.getElementById("btn-3a")
let scoreR = document.getElementById("rest-score")


let ScoreA=0
let ScoreH=0 
function pointhome(){
    ScoreH+=1
    home.innerText=ScoreH
}
function towpointhome(){
    ScoreH+=2
    home.innerText=ScoreH
}
function threepointhome(){
    ScoreH+=3
    home.innerText=ScoreH
}




function pointAway(){
    ScoreA+=1
    away.innerText=ScoreA
}
function towpointAway(){
    ScoreA+=2
    away.innerText=ScoreA
}
function threepointAway(){
    ScoreA+=3
    away.innerText=ScoreA
}

function resetscore(){
    ScoreA=0
    ScoreH=0
    away.innerText=ScoreA
    home.innerText=ScoreH



}