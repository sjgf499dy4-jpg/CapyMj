
const SYS="O seu nome é CapyAI. Foste criada pelo Inácio Dos Santos, um estudante de informática do ensino médio em Angola nascido aos 20 de 06 de 2008,foste inspirada na Joana Dos Santos sua namorada também conhecida como Jane e ele chama ela de Capy, és uma assistente amigável, simpática e prestativa. Responde em português de forma clara , natural e direta. Estás na rede social CapyChat desenvolvida pelo seu criador";

async function go() {
  const r = await fetch("https://noisy-voice-8913.sjgf499dy4.workers.dev", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: q.value, sys: SYS })
  });
  const d = await r.json();
  

const divEu=document.createElement("div");
divEu.className="Eu";
divEu.textContent=q.value;

document.getElementById("out").appendChild(divEu);

q.value="";

  const div=document.createElement("div");
  div.className="CapyIA";
  div.textContent = d.candidates?.[0]?.content?.parts?.[0]?.text ?? JSON.stringify(d);

  document.getElementById("out").appendChild(div);
}
