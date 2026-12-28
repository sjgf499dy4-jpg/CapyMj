


const btnhome=document.getElementById("home");
const btnchat=document.getElementById("chat");
const btntime=document.getElementById("capyIA");
const btndefinic=document.getElementById("criarPost");
const btnperfil=document.getElementById("perfil");
const page=document.getElementById("baixo-menu");

const topMenu=document.getElementById("top-menu");
const mensagem=document.getElementById("painel");
const pagina=document.getElementById("pagina");
const tema=document.getElementById("tema");
const chatt=document.getElementById("tela");

const nomeAtual=localStorage.getItem("nome");

function temaEscuro(){
    if(tema.textContent==="🌚"){
tema.textContent="🌞";
    chatt.style.color="white";
    mensagem.style.color="white";
    pagina.style.backgroundColor="black";
page.style.backgroundColor="rgb(2, 2, 41)";
topMenu.style.backgroundColor="rgb(5, 5, 63)";
document.getElementById("nome").style.color="white";
document.getElementById("publicacao").style.color="white";
    }
    else{
        tema.textContent="🌚";
        chatt.style.color="black";
    mensagem.style.color="black";
    pagina.style.backgroundColor="white";
page.style.backgroundColor="pink";
topMenu.style.backgroundColor="pink";
document.getElementById("nome").style.color="black";
document.getElementById("publicacao").style.color="black";
    }
    
}


const url= "https://capychat-ea56d-default-rtdb.firebaseio.com/msg.json";



async function test(){
    const teste= document.getElementById("teste");
teste.textContent=nomeAtual || "Inicia sessão com Google";
if(nomeAtual){
  location.href="index.html";  
}
else
{
    location.href="login.html";
}

}

async function home(){
btnhome.style.boxShadow="0 4px 14px pink";

document.getElementById("coresMenu").style.display="none";

document.getElementById("q").style.display="none";

document.getElementById("AI").style.display="none";

pagina.style.backgroundImage="";

document.getElementById("out").style.display="none";

   btnchat.style.boxShadow="none";
   btnchat.style.border="none";

   btntime.style.border="none";
    btntime.style.boxShadow="none";

    btndefinic.style.border="none";
    btndefinic.style.boxShadow="none";

     btnperfil.style.boxShadow="none";
btnperfil.style.border="none";

chatt.style.display="none";
mensagem.style.display="none";
tema.style.display="none";
document.getElementById("telaPublic").style.display="block";

document.getElementById("publicar").style.display="none";

document.getElementById("publicacao").style.display="none";

document.getElementById("nome").style.display="none";

document.getElementById("contactar").style.display="none";
}

function chat(){
    if(!nomeAtual){
    location.href="login.html";
}
    btnchat.style.boxShadow="0 4px 14px pink";
    btnchat.style.border="solid 1px pink";

    btnhome.style.boxShadow="none";
btnhome.style.border="none";

document.getElementById("q").style.display="none";

document.getElementById("AI").style.display="none";

pagina.style.backgroundImage="";

document.getElementById("coresMenu").style.display="none";

btntime.style.border="none";
    btntime.style.boxShadow="none";

    btndefinic.style.border="none";
    btndefinic.style.boxShadow="none";

     btnperfil.style.boxShadow="none";
btnperfil.style.border="none";

tema.style.display="none";

chatt.style.display="block";

mensagem.style.display="flex";
document.getElementById("telaPublic").style.display="none";

document.getElementById("publicar").style.display="none";

document.getElementById("publicacao").style.display="none";

document.getElementById("nome").style.display="none";

document.getElementById("contactar").style.display="none";

const amigos=document.createElement("button");

const amigo=document.createElement("br");

tela.appendChild(amigo);

amigos.className="amigos";
if(!nomeAtual)
{
amigos.textContent="👤"+nomeAtual;

tela.appendChild(amigos);
}
else{
    amigos.textContent="👤 user without name";
tela.appendChild(amigos);
}

}

function Capy(){
    btntime.style.border="solid 1px pink";
    btntime.style.boxShadow="0 4px 14px pink";

document.getElementById("coresMenu").style.display="none";

document.getElementById("q").style.display="block";

document.getElementById("AI").style.display="block";

pagina.style.backgroundImage="url(CapyDesign.jpeg)";

document.getElementById("out").style.display="none";

     btnhome.style.boxShadow="none";
btnhome.style.border="none";

document.getElementById("out").style.display="block";

btnchat.style.boxShadow="none";
   btnchat.style.border="none";

   btndefinic.style.border="none";
    btndefinic.style.boxShadow="none";

     btnperfil.style.boxShadow="none";
btnperfil.style.border="none";

chatt.style.display="none";

tema.style.display="none";
mensagem.style.display="none";
document.getElementById("telaPublic").style.display="none";

document.getElementById("publicar").style.display="none";

document.getElementById("publicacao").style.display="none";

document.getElementById("nome").style.display="none";

document.getElementById("contactar").style.display="block";

}

function CriarPosts(){
    btndefinic.style.border="solid 1px pink";
    btndefinic.style.boxShadow="0 4px 14px pink";

    document.getElementById("publicar").style.display="block";

    document.getElementById("q").style.display="none";

document.getElementById("AI").style.display="none";

document.getElementById("publicacao").style.display="block";

document.getElementById("coresMenu").style.display="none";

pagina.style.backgroundImage="";



document.getElementById("out").style.display="none";

    btnhome.style.boxShadow="none";
btnhome.style.border="none";

btntime.style.border="none";
    btntime.style.boxShadow="none";

     btnchat.style.boxShadow="none";
   btnchat.style.border="none";

   btnperfil.style.boxShadow="none";
btnperfil.style.border="none";

chatt.style.display="none";

tema.style.display="none";
mensagem.style.display="none";
document.getElementById("telaPublic").style.display="none";

document.getElementById("publicar").style.display="none";

document.getElementById("publicacao").style.display="none";

document.getElementById("nome").style.display="none";

document.getElementById("contactar").style.display="none";

}

function perfil(){
btnperfil.style.boxShadow="0 4px 14px pink";
btnperfil.style.border="solid 1px pink";

 btndefinic.style.border="none";
    btndefinic.style.boxShadow="none";

    document.getElementById("q").style.display="none";

document.getElementById("AI").style.display="none";

    pagina.style.backgroundImage="";

document.getElementById("coresMenu").style.display="block";

document.getElementById("out").style.display="none";

    btnhome.style.boxShadow="none";
btnhome.style.border="none";

btntime.style.border="none";
    btntime.style.boxShadow="none";

     btnchat.style.boxShadow="none";
   btnchat.style.border="none";

   document.getElementById("nome").textContent=localStorage.getItem("nome") || "";

   chatt.style.display="none";

   tema.style.display="block";
   mensagem.style.display="none";
   document.getElementById("telaPublic").style.display="none";

   document.getElementById("publicar").style.display="none";

document.getElementById("publicacao").style.display="none";

document.getElementById("nome").style.display="block";

document.getElementById("contactar").style.display="none";

}

   async function enviar() {

   
 const msg= document.getElementById("msg").value; 
 
const nome=localStorage.getItem("nome") || "Anónimo";

await fetch(url,{
   method: "POST",
   body: JSON.stringify({de: nome, texto: msg})
});    
document.getElementById("msg").value=""; 
   } 
   
const tela=document.getElementById("tela");
const eu=localStorage.getItem("nome") || "Anónimo";

   setInterval(async ()=>{
 
const r=await fetch(url);
const d=await r.json();

tela.innerHTML="";
if(!d) return;

for(const m of Object.values(d)){
const div=document.createElement("div");
div.className= m.de === eu ? "msg eu" : "msg outro";
div.textContent= `${m.de}: ${m.texto}`;
tela.appendChild(div);
}
   },1000);