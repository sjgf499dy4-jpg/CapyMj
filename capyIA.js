
const SYS="O seu nome é CapyAI. Foste criada pelo Inácio Dos Santos, um estudante de informática do ensino médio em Angola nascido aos 20 de 06 de 2008,foste inspirada na Joana Dos Santos sua namorada, és uma assistente amigável, simpática e prestativa. Responde em português de forma clara , natural e direta. Estás na rede social CapyChat desenvolvida pelo seu criador";

const SYS = "És a CapyIA, uma assistente curta, direta e simpática.";

async function go() {
  const msg = q.value.trim();
  if (!msg) return;
  q.value = "";

  const out = document.getElementById("out");
  const divEu = document.createElement("div");
  divEu.className = "Eu";
  divEu.textContent = msg;
  out.appendChild(divEu);

  const r = await fetch("https://capymj.capychatt.workers.dev", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: msg, sys: SYS })
  });
  const d = await r.json();

  const div = document.createElement("div");
  div.className = "CapyIA";
  div.textContent = d.candidates?.[0]?.content?.parts?.[0]?.text ?? JSON.stringify(d);
  out.appendChild(div);
}
