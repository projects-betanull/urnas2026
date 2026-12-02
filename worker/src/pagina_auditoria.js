// Página /auditoria: Testes de Integridade das urnas em 2026, segundo os relatórios do TCU publicados pelo TSE.
import { AUDITORIA } from "./auditoria_dados.js";
import { botaoInfo as bi, caixaInfo as cx, LISTA_UFS } from "./paginas.js";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const n = v => Number(v || 0).toLocaleString("pt-BR");
const FONTE = "https://www.tse.jus.br/eleicoes/eleicoes-2026-content/testes-de-integridade-relatorios-referentes-aos-1o-e-2o-turnos";
const UFS = LISTA_UFS.filter(u => u !== "BR");
const STATUS = {
  sem: ["Sem divergência", "ok"],
  esc: ["Divergências esclarecidas", "es"],
  ata: ["Conforme, detalhes na ata", "at"],
  de: ["Desconformidade apontada", "de"],
};
const selo = s => `<span class="st ${STATUS[s][1]}">${STATUS[s][0]}</span>`;
const link = (t, uf) => `/auditoria${t ? `?turno=${t}${uf ? "&uf=" + uf : ""}` : ""}`;
const contar = (t, uf) => { const u = AUDITORIA[`${t}_${uf}`].u; return { ti: u.filter(r => r[0] === "TI").length, tib: u.filter(r => r[0] === "TIB").length }; };

const INFO_TESTE = `<p><b>O que é o Teste de Integridade.</b> No dia da eleição, urnas já preparadas para uma seção de verdade são sorteadas (ou indicadas por partidos e entidades) e levadas para um local público com câmeras. Lá, voluntários votam em cédulas de papel; cada cédula é digitada na urna e, ao mesmo tempo, num sistema de apoio (SAVP). Às 17h, o boletim emitido pela urna é comparado com o total do SAVP e com as próprias cédulas. Se os três batem, a urna contou exatamente o que foi digitado nela. Os eleitores daquelas seções votam em outra urna.</p>
<p><b>Com e sem biometria.</b> No teste sem biometria (TI), a urna é liberada sem leitura de digital. No teste com biometria (TIB), eleitores reais da seção são convidados a se identificar pela digital antes de votar, para testar a urna no modo mais próximo do real.</p>
<p><b>Quem fiscaliza.</b> Cada TRE monta uma comissão de auditoria (CAVE). Em 2026, o Tribunal de Contas da União (TCU) acompanhou o teste em todos os estados, nos dois turnos, e publicou um relatório por estado e turno com uma lista de verificação: CE (conforme), DE (desconformidade), NE (não executado) ou NA (não se aplica).</p>`;
const INFO_DIV = `<p><b>Divergência não quer dizer erro da urna.</b> Quando o boletim da urna não bate com o SAVP, a CAVE localiza o voto divergente pelo horário e confere a gravação em vídeo da digitação. Nos casos em que a causa foi apurada, ela foi humana: cédula digitada duas vezes, número digitado errado na urna ou no SAVP, voto que entrou num sistema e não no outro. Em poucos casos o relatório não fecha a explicação (por exemplo, duas seções do Amapá no 1º turno, sem gravação em vídeo, e uma seção do Pará no 2º turno, no teste com biometria); estão descritos no estado correspondente.</p>
<p><b>Desconformidade</b> é a marca DE que o TCU dá a um item da lista de verificação: um procedimento que não foi seguido como previsto (lacre rompido, lista publicada com atraso, divergência sem vídeo para conferir). Não significa, por si só, fraude ou falha da urna.</p>`;
const INFO_CONTA = `<p>O TSE informa que <b>648 urnas</b> passaram pelo teste em 2026 (597 sem biometria e 51 com biometria). As contagens desta página são das urnas listadas no quadro de cada relatório do TCU, lidas por nós dos PDFs, e não batem exatamente com esse número: alguns relatórios listam urnas substituídas ou de reserva, outros trazem o quadro incompleto ou só como imagem (Bahia, Ceará, Espírito Santo e Mato Grosso foram transcritos à mão). Não tentamos reconciliar as duas contagens.</p>
<p>Em caso de dúvida, vale o PDF de cada relatório, que está linkado em cada estado.</p>`;

const INFO_ENC = `<p><b>A regra.</b> A votação do teste termina às 17h de Brasília, mesmo que ainda haja cédulas por digitar (Resolução TSE 23.673/2021, art. 69). Depois disso, cada urna emite o boletim (BU) e o SAVP emite o relatório final, o que pode levar alguns minutos. Nos estados com outro fuso, os relatórios às vezes anotam a hora local (15h no Acre; 16h em AM, MT, MS, RO e RR).</p>
<p><b>No 2º turno</b>, o STF prorrogou a votação nas seções até as 19h. Na maior parte dos estados, a comissão de auditoria manteve o teste até as 17h, porque ele tem regra própria; na Paraíba, o teste foi até as 19h, e em alguns estados o fechamento ficou suspenso por um tempo.</p>
<p><b>Horário de cada urna.</b> Os relatórios do TCU não trazem o horário de fechamento de todas as urnas: anotam o horário geral e, em alguns estados, o de algumas urnas, quase sempre as com biometria. O horário exato de cada urna está no boletim de urna (BU) e no log da urna auditada, que ficam lacrados no TRE e, pela regra de 2026, não são fornecidos (veja “Os logs destas urnas serão divulgados?”). Os logs que este site usa em <a href="/urnas">Horários das urnas</a> são das urnas que receberam os votos reais da seção, não das urnas sorteadas para o teste.</p>`;

const INFO_LOGS = `<p><b>Não.</b> A Resolução TSE 23.673/2021, no art. 66-J, incluído em 2026 pela Resolução 23.758/2026, diz: “É vedado o fornecimento dos arquivos de imagem do Boletim de Urna (BU), do Registro Digital do Voto (RDV) e dos logs das urnas objeto do Teste de Integridade.”</p>
<p><b>O que acontece com o material.</b> As vias do boletim das urnas do teste são rubricadas e entregues ao juiz, sem afixação pública (art. 66-E). A ata vai ao TRE e ao TSE, e os demais documentos e materiais são lacrados e arquivados no TRE pelo prazo do Calendário Eleitoral (art. 72). O que se publica é o relatório da entidade auditora (art. 66), que em 2026 é o TCU: são os PDFs linkados em cada estado.</p>
<p><b>Partidos, fiscais e Lei de Acesso à Informação.</b> O direito de partidos e entidades fiscalizadoras de pedir logs, BU e RDV (arts. 45 a 49) vale para as urnas das seções, não para as do teste. Um pedido pela Lei de Acesso à Informação provavelmente esbarraria na mesma proibição. O caminho que resta é judicial: questionar o resultado da auditoria apresentando indícios, e a liberação dependeria do juiz.</p>
<p><b>Eleições anteriores.</b> Não encontramos registro de logs de urnas do teste publicados em eleições passadas.</p>
<p class="muted">Os logs usados em <a href="/urnas">Horários das urnas</a> são das urnas que receberam os votos reais: a urna sorteada sai da seção e é trocada por uma substituta (art. 62). Fonte: <a href="https://www.tse.jus.br/legislacao/compilada/res/2021/resolucao-no-23-673-14-de-dezembro-de-2021">Resolução TSE 23.673/2021, texto compilado</a>.</p>`;

function visaoGeral() {
  const tot = [1, 2].map(t => UFS.reduce((a, uf) => { const c = contar(t, uf); return { ti: a.ti + c.ti, tib: a.tib + c.tib }; }, { ti: 0, tib: 0 }));
  const porStatus = t => Object.keys(STATUS).map(s => [s, UFS.filter(uf => AUDITORIA[`${t}_${uf}`].s === s).length]).filter(x => x[1]);
  return `<h1>Auditoria das urnas: Testes de Integridade 2026${bi("i-teste", "O que é o Teste de Integridade")}</h1>
${cx("i-teste", INFO_TESTE)}
<p>Em cada estado e em cada turno, urnas sorteadas foram testadas com votos em papel, digitados na urna sob câmeras, e o resultado foi comparado com as cédulas. O Tribunal de Contas da União acompanhou e publicou um relatório por estado e turno. Aqui estão, para cada um, as urnas auditadas, o resultado, as divergências e o link do PDF.</p>
<p>Os logs das urnas auditadas serão divulgados?${bi("i-logs", "Os logs das urnas auditadas serão divulgados?")}</p>
${cx("i-logs", INFO_LOGS)}
<div class="card k">${[1, 2].map(t => `<div><b>${n(tot[t - 1].ti + tot[t - 1].tib)}</b>urnas listadas no ${t}º turno (${n(tot[t - 1].ti)} sem e ${n(tot[t - 1].tib)} com biometria)</div>`).join("")}<div><b>54</b>relatórios do TCU (27 estados, 2 turnos)${bi("i-conta", "Por que não são as 648 urnas do TSE?")}</div></div>
${cx("i-conta", INFO_CONTA)}
<h2>Resultado por estado${bi("i-div", "O que significa divergência e desconformidade")}</h2>
${cx("i-div", INFO_DIV)}
<p class="muted">${[1, 2].map(t => `${t}º turno: ${porStatus(t).map(([s, q]) => `${q} ${STATUS[s][0].toLowerCase()}`).join(", ")}.`).join(" ")}</p>
<div class="tw"><table><tr><th>Estado</th><th>1º turno</th><th class="r">Urnas</th><th>2º turno</th><th class="r">Urnas</th></tr>
${UFS.map(uf => `<tr><td><b>${uf}</b></td>${[1, 2].map(t => { const c = contar(t, uf); return `<td><a href="${link(t, uf)}">${selo(AUDITORIA[`${t}_${uf}`].s)}</a></td><td class="r">${n(c.ti + c.tib)}</td>`; }).join("")}</tr>`).join("")}
</table></div>
<p class="muted">Clique no resultado para ver a lista de urnas, o resumo do relatório e o PDF. Fonte: <a href="${FONTE}">TSE, Testes de Integridade: relatórios referentes ao 1º e 2º turnos</a>.</p>`;
}

function detalhe(t, uf) {
  const d = AUDITORIA[`${t}_${uf}`], c = contar(t, uf), outro = t === 1 ? 2 : 1;
  const forma = f => f ? esc(f[0].toUpperCase() + f.slice(1)) : "–";
  const linhas = d.u.map(r => `<tr><td>${r[0] === "TIB" ? "Com biometria" : "Sem biometria"}</td><td class="r">${esc(r[1])}</td><td>${esc(r[2])}</td><td class="r">${esc(r[3])}</td><td>${forma(r[4])}</td><td class="r">${r[5] == null ? "–" : n(r[5])}</td></tr>`).join("");
  return `<p class="muted"><a href="/auditoria">Auditoria das urnas</a> · ${uf} · ${t}º turno</p>
<h1>Teste de Integridade das urnas: ${uf}, ${t}º turno${bi("i-teste", "O que é o Teste de Integridade")}</h1>
${cx("i-teste", INFO_TESTE)}
<p class="muted">Turno: ${[1, 2].map(x => x === t ? `<b>${x}º</b>` : `<a href="${link(x, uf)}">${x}º</a>`).join(" · ")} · Estado: ${UFS.map(u => u === uf ? `<b>${u}</b>` : `<a href="${link(t, u)}">${u}</a>`).join(" ")}</p>
<div class="card"><p style="margin-top:0">${selo(d.s)}${bi("i-div", "O que significa divergência e desconformidade")}</p>
${cx("i-div", INFO_DIV)}
<p><b>Resultado.</b> ${esc(d.r)}</p>
<p><b>Encerramento da votação.</b>${bi("i-enc", "Sobre o horário de encerramento")} ${esc(d.e)}</p>
${cx("i-enc", INFO_ENC)}
${d.o ? `<p><b>Ocorrências.</b> ${esc(d.o)}</p>` : ""}
<p style="margin-bottom:0"><a href="${esc(d.pdf)}"><b>Relatório do TCU (PDF)</b></a> · <a href="${link(outro, uf)}">ver o ${outro}º turno</a></p></div>
<p>Os logs destas urnas serão divulgados?${bi("i-logs", "Os logs das urnas auditadas serão divulgados?")}</p>
${cx("i-logs", INFO_LOGS)}
<h2>Urnas auditadas${bi("i-lista", "Sobre esta lista")}</h2>
${cx("i-lista", `<p>Lista tirada do quadro de urnas auditadas do relatório do TCU. <b>Forma</b> diz se a seção foi sorteada ou indicada por partido ou entidade. <b>Eleitorado</b> é o número de eleitores da seção, quando o relatório informa. “–” indica dado ausente ou ilegível no PDF.</p>${INFO_CONTA}`)}
<p class="muted">${n(c.ti + c.tib)} urnas listadas: ${n(c.ti)} sem biometria e ${n(c.tib)} com biometria.</p>
${d.u.length ? `<div class="tw"><table><tr><th>Teste</th><th class="r">Zona</th><th>Município</th><th class="r">Seção</th><th>Forma</th><th class="r">Eleitorado</th></tr>${linhas}</table></div>` : `<div class="card">Não conseguimos ler o quadro de urnas deste relatório. Consulte o PDF.</div>`}
<p class="muted">Fonte: <a href="${FONTE}">TSE, Testes de Integridade: relatórios referentes ao 1º e 2º turnos</a>. Resumo feito por este site a partir do relatório; em caso de dúvida, vale o PDF.</p>`;
}

export async function paginaAuditoria(origem, q) {
  const t = q.get("turno") === "1" ? 1 : q.get("turno") === "2" ? 2 : null;
  const uf = (q.get("uf") || "").toUpperCase();
  const ok = t && UFS.includes(uf);
  const css = `<style>.st{display:inline-block;padding:2px 8px;border-radius:10px;font-size:13px;white-space:nowrap;border:1px solid var(--line)}.st.ok{background:#e3f4ec;color:#0b5a3f;border-color:#bfe3d0}.st.es{background:#eef1f5;color:#34404d}.st.at{background:#f2f2f2;color:#4a4a4a}.st.de{background:#fdf0dc;color:#7a4a00;border-color:#f0d3a3}@media (prefers-color-scheme:dark){.st.ok{background:#123a2b;color:#9fe3c4;border-color:#1d5a43}.st.es{background:#232a31;color:#c9d2db}.st.at{background:#26292c;color:#c7c7c7}.st.de{background:#3a2a10;color:#f3c983;border-color:#5b4320}}a .st{text-decoration:none}</style>`;
  const { paginaBase } = await import("./paginas.js");
  return paginaBase(ok
    ? { titulo: `Teste de Integridade das urnas em ${uf}, ${t}º turno de 2026: urnas auditadas e resultado`, descricao: `Urnas auditadas no Teste de Integridade de ${uf} no ${t}º turno das eleições 2026, resultado, divergências e o relatório do TCU.`, canonico: link(t, uf), corpo: css + detalhe(t, uf), origem }
    : { titulo: "Auditoria das urnas nas eleições 2026: Testes de Integridade por estado e turno", descricao: "Resultado dos Testes de Integridade das urnas em 2026 nos 27 estados e nos dois turnos, com as urnas auditadas, as divergências e os relatórios do TCU.", canonico: "/auditoria", corpo: css + visaoGeral(), origem });
}
