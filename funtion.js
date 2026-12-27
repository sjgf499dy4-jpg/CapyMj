const publicacao=document.getElementById("publicacao");
const publicar=document.getElementById("publicar");
const telaPublicar=document.getElementById("telaPublic");
 let i=0;

const base= "https://capychat-ea56d-default-rtdb.firebaseio.com/posts.json";

  
async function publica(){
   
    i=i+1;

await fetch(base,{
    method: "POST",
    body: JSON.stringify({de: nomeAtual, texto: publicacao.value})
})


publicacao.value="";
}

setInterval(async()=>{
const resultado=await fetch(base);
const dadosPublicacao=await resultado.json();
telaPublicar.innerHTML="";


for(const m of Object.values(dadosPublicacao)){
const posts=document.createElement("div");

posts.textContent= `${m.de} : ${m.texto}`;
telaPublicar.appendChild(posts);


}



},1000);