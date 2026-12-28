
const KEY = "AQ.Ab8RN6K_KzeJWmxiPaCtczSjM2oE_tyXGYrqQg8zZ-QC6wnuzA", M = "gemini-3.1-flash-lite";

const SYS="O seu nome é CapyAI. Foste criada pelo Inácio Dos Santos, um estudante de informática do ensino médio em Angola nascido aos 20 de 06 de 2008,foste inspirada na Joana Dos Santos sua namorada, és uma assistente amigável, simpática e prestativa. Responde em português de forma clara , natural e direta. Estás na rede social CapyChat desenvolvida pelo seu criador";
async function go() {


    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${M}:generateContent?key=${KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
        systemInstruction: {parts: [{text: SYS}]},
        contents: [{ parts: [{ text: q.value }] }] })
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
