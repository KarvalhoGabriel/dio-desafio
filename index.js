let nomeDoHeroi = "Gabriel Karvalho";
let xpDoHeroi = 5800;
let rankDoHeroi = xpDoHeroi

if (xpDoHeroi >= 1000 && xpDoHeroi < 2000) {
    rankDoHeroi = "Ferro";
} else if (xpDoHeroi >= 2001 && xpDoHeroi <= 5000) {
    rankDoHeroi = "Bronze";
} else if (xpDoHeroi >= 5001 && xpDoHeroi <= 7000) {
    rankDoHeroi = "Prata";
} else if (xpDoHeroi >= 7001 && xpDoHeroi <= 8000) {
    rankDoHeroi = "Ouro";
} else if (xpDoHeroi >= 8001 && xpDoHeroi <= 9000) {
    rankDoHeroi = "Platina";
} else if (xpDoHeroi >= 9001 && xpDoHeroi <= 10000) {
    rankDoHeroi = "Ascendente";
} else if (xpDoHeroi >= 10001) {
    rankDoHeroi = "Radiante";
}
console.log("O herói " + nomeDoHeroi + " tem " + xpDoHeroi + " pontos de XP e é do rank " + rankDoHeroi);
