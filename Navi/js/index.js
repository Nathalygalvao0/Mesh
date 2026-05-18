//Lista de artistas com nome e imagem local
const artistas = [
{ nome: "lana del rey", imagem:"img/lana_del_rey.jpg"},
{ nome: "kiss", imagem:"img/kiss.jpg"},
{ nome: "chase atlantic", imagem:"img/chase_atlantic.jpg"},
{ nome: "nirvana", imagem:"img/nirvana.jpg"},
{ nome: "the neighbourhood", imagem:"the_neighbourhood.jpg"},
{ nome: "the weeknd", imagem:"img/the_weeknd.jpg"},

];
//começa todos os votos zerados
const votos = new Array (artistas.length).fill(0);

//Guarda local que está sendo exibido 
let indicel, indice2;

//Seleciona os elementos da página 
const cartao1 = document.getElementById("cartao1")
const cartao2 = document.getElementById("cartao2")
const resultado = document.getElementById("resultado")
const barras = document.getElementById("barras")
const avisoProx = document.getElementById("proximo-aviso")

//Sorteia um novo par de artista diferente
function sortearPar() {
 indicel = Math.floor( Math.random() * artistas.length);
 do{
    indice2 = Math.floor( Math.random() * artistas.length);
 } while (indice2 === indice1 ); 


 //Atualiza cartao 1
 cartao1.querySelector("img").src = artistas[indice1].imagem;
 cartao1.querySelector("p")
}
