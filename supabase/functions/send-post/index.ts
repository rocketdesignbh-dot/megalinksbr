// Mega Links BR · Edge Function "send-post" v72 — falha de infraestrutura nao anda o cursor (08/12)
// v72: na queda do WhatsApp de 01/12 a 08/12 (wa-engine sem sessao), cada rodada
//      falhava e, depois de 3 falhas (P125/v24), o cursor andava sem postar —
//      6 grupos com Loop desligado chegaram ao fim da lista e ficaram mudos.
//      Agora, quando a falha e de infraestrutura (sem instancia conectada,
//      sessao caida, conexao vinculada desconectada), o cursor fica parado
//      sempre. Falha que pode ser do produto continua com a regra da v24.
// Mega Links BR · Edge Function "send-post" v71 — Mercado Livre so com link oficial meli.la (08/12)
// v71: termos do Programa de Afiliados do ML, clausula 1.8: "nao podera utilizar
//      qualquer servico de corte 'shorteners', edicao ou modificacao dos Links
//      Especiais". MEDIDO em 08/12: os 1.109 links de ML ja gerados pela
//      plataforma passaram pelo /r/ proprio; 703 eram URL longa com matt_*
//      colado a mao. Agora: produto de ML so sai com o meli.la gerado pelo
//      proprio ML, e "cru" (nunca no /r/). Sem cookie/Etiqueta, cookie vencido
//      ou item recusado, o produto de ML e PULADO no rodizio (o proximo da
//      fila sai) — nunca mais link montado a mao. Cupom de ML idem: meli.la ou
//      nao sai. Depois da 1a falha de meli.la na rodada, os demais itens de ML
//      do mesmo grupo sao pulados sem nova chamada (cookie vencido falha igual).
// Mega Links BR · Edge Function "send-post" v70 — cupons ate 6/dia + rodizio de lojas (28/11)
// Mega Links BR · Edge Function "send-post" v34 — link nativo do ML no disparo (25/09)
// v34: produto do Mercado Livre sai com o link nativo meli.la (endpoint do
//      painel de Afiliados, cookie profiles.ml_session_cookie + Etiqueta ML do
//      dono do grupo), uma chamada por post, e vai "cru" pro grupo como o link
//      nativo da Shopee. Decisao do Erico em 25/09 (revoga a de 14/09, "so
//      Shopee no automatico"), depois que a vitrine do Clone Post (resolve-link
//      v6) passou a trazer produto de ML. Sem cookie/etiqueta, ou se o ML
//      recusar (cookie vencido, item inelegivel 111), cai no fluxo de sempre:
//      matt_* + encurtador proprio. Cupom de ML nao mudou.
// Mega Links BR · Edge Function "send-post" v33 — Cupons tambem Amazon e ML (25/09)
// v33: linkAfiliadoCupom() por loja — Shopee (Open API), Amazon (tag + encurtador
//      proprio) e Mercado Livre (matt_* + encurtador proprio). Titulo do post
//      com o nome da loja. Sem credencial da loja o cupom nao sai.
// Mega Links BR · Edge Function "send-post" v32 — Cupons automaticos (25/09)
// v32: cupom capturado pelo clone-ingest (coupon_captures, status 'approved',
//      capturado hoje) ocupa a rodada do grupo nos horarios de cupom
//      (SLOTS_CUPOM, 1 a 3 por dia, escolhido em Cupons). Imagem fixa do
//      marketplace (coupon_settings.image_url), link nativo da Shopee via
//      generateShortLink com sub-ids [rotulo, "cupom"]. Nao anda cursor, nao
//      apaga produto, nao conta como produto para os extras. Sem link nativo
//      nao envia. Grupos sem cupom aprovado hoje: nada muda.
// Mega Links BR · Edge Function "send-post" v31 — Sub-ID da Shopee (17/09)
// v31: o link nativo da Shopee do Post Automatico passa a sair carimbado com o
//      sub_id quando o usuario tem rotulo cadastrado (Config Afiliados ->
//      Shopee -> Sub-ID). Slot 1 = rotulo, slot 2 = "postauto". Sem rotulo,
//      nada muda: continua o `productOfferV2.offerLink` de sempre.
// Mega Links BR · Edge Function "send-post" v30 — link nativo Shopee tambem no Post Automatico (P143-b)
// v30 (P143-b): link nativo da Shopee (API oficial de afiliados, mesma que o
//      `product-search` v34/"Postar Agora" usa) também no disparo automático.
//      Diferente do ML (endpoint não documentado + cookie de sessão pessoal —
//      automatizar isso multiplicaria o risco de flag na conta do Érico), a
//      Shopee usa a Open API oficial com App Key/App Secret, então é seguro
//      repetir a cada disparo. `linkFinalDoProduto` (agora async) tenta o
//      link nativo primeiro; `ehLinkNativoShopee` reconhece o resultado
//      (s.shopee.com.br/XXXX, sem /an_redir) para NÃO reembrulhar no
//      encurtador próprio.
// v29: Achado do Erico em 07/09 -- 10 dos 11 grupos "Achadinhos" (mesmo usuario,
//      delete_after_post=true, intervalo de 15min) foram medidos no banco com
//      ZERO produtos e parados ha 2-3 dias, dependendo so de captura automatica
//      do Clone Post pra repor. Duas mudancas, as duas restritas ao bloco de
//      "Excluir automaticamente apos postar":
//      (a) RESERVA MINIMA -- pedido explicito do Erico ("manter sempre um
//          ultimo produto fixo"). So apaga quando `total > 1` (total = produtos
//          elegiveis desta rodada, ja calculado mais acima); com total===1 o
//          produto e mantido e repostado no rodizio normal ate um produto NOVO
//          entrar no grupo -- so ai a exclusao volta a valer, na proxima rodada
//          em que total voltar a ser > 1. Grupo com "Excluir apos postar" ligado
//          nunca mais fica com 0 produtos por causa deste mecanismo.
//      (b) P123 (achado e registrado na REVISAO 119, nunca consertado) -- com a
//          exclusao ligada, apagar o produto desloca uma posicao TODO MUNDO que
//          vinha depois dele na lista (products.position), mas o `nextCursor`
//          calculado ANTES da exclusao (cursor+1, ou (cursor+1)%total no Loop)
//          nao sabia disso -- resultado: o produto que assumiu o lugar do
//          apagado era pulado inteiro a cada disparo. Conserto: o bloco de
//          exclusao roda ANTES do update de `cursor_index` (nao depois, como
//          nas v22-v28) e, quando a exclusao de fato aconteceu e nextCursor
//          apontava pra FRENTE do indice apagado (isto e, nao deu a volta pelo
//          Loop), cursorFinal recua 1. Quando deu a volta (Loop, cursor no
//          ultimo indice, nextCursor virou 0), nao ha nada pra recuar -- o item
//          apagado era o ultimo da lista, nada depois dele pra deslizar.
// v28: EXTRAS -- "Recados do Grupo" e "Cupom em Destaque" (niche_group_extras,
//      tela Editar Grupo -> Recados do Grupo). Intercalados no rodizio normal,
//      escolhidos ANTES da selecao de produto: se algum extra ativo do grupo
//      bate o gatilho (a_cada_posts: posts_desde_ultimo>=valor_posts; ou
//      horario_fixo: bateu o horario e ainda nao saiu hoje), a rodada envia o
//      TEXTO do extra pelos mesmos canais (WA grupos/canais, Telegram) em vez
//      de escolher um produto -- sem tocar cursor_index, sem gerar link. So um
//      extra por rodada (o primeiro que bater, na ordem da tela). Contabilidade
//      so ao confirmar envio (groupSent>0): extra disparado zera o proprio
//      contador; produto normal disparado anda +1 o contador de todo extra
//      "a_cada_posts" ativo do grupo. CODADO E DEPLOYADO NESTA REVISAO, AINDA
//      NAO MEDIDO EM PRODUCAO COM UM GRUPO REAL -- falta ligar um extra de
//      teste, rodar uma virada de cron e conferir a mensagem chegando e o
//      contador andando (ver docs/ESTADO_ATUAL.md, Pendencias abertas).
// v27: ROTEAMENTO POR DESTINO (fatia 2, REVISAO 129, 03/09). Grupo WA vinculado
//      a uma conexao especifica (whatsapp_groups.instance_id, tela Editar Grupo
//      -> Distribuicao) agora dispara por ELA em vez de sempre pela conexao
//      PRINCIPAL. instance_id nulo (todo grupo vinculado antes desta revisao)
//      segue exatamente o caminho de antes -- phoneClean da principal.
// v26: PREVIA PROPRIA NUNCA saia para o Post Automatico. A `redirect` v16 (P60)
//      foi desenhada pra servir tags OG proprias em vez do 302 pelado -- so que
//      SO o "Link Rapido" manual do frontend gravava `og_title/og_description/
//      og_image` no `short_links`. O `send-post` (e o `group-blast`) sempre
//      inseriram so `{code, long_url, destination, user_id}`. Medido em 03/09:
//      1610 links no banco, 44 (2,7%) com og_title; nas ultimas 24h, 222 de 224
//      links novos nasceram sem previa -- a maioria vem do rodizio automatico.
//      Achado a partir de um `facebookexternalhit` batendo 302 pelado num link
//      SHEIN de 28/08 que nunca teve og_title.
//      Conserto: `encurtarLink` ganha um `og` opcional (title/description/image
//      montados do PRODUTO, que ja esta em maos no disparo) e grava no insert.
//      **E completa quem ja existia:** no caminho de REUSO (mesma `long_url` +
//      `user_id`, que e o caminho mais comum -- produto que ja tem link so
//      reaproveita o code), se o registro encontrado nao tem `og_title`, um
//      UPDATE preenche antes de devolver -- assim o link do SHEIN de 28/08 e
//      todo o resto do historico ganham previa na PROXIMA vez que saem, sem
//      migracao em lote. Sem imagem/preco -> og.title ainda existe (sempre tem
//      titulo de produto), og.image fica vazio e a `redirect` ja trata isso
//      (tag og:image so aparece quando ha valor).
//      Camada aplicada por CIMA da v25 (multi-conexao WhatsApp, is_primary) --
//      nenhuma linha do v25 foi tocada.
// v25: MULTI-CONEXAO WhatsApp. A busca da instancia era
//      `.eq("status","connected").maybeSingle()` SEM limite: com DUAS
//      instancias conectadas o PostgREST devolve 406/PGRST116 ("Cannot coerce
//      the result to a single JSON object" — medido em 03/09 contra o
//      PostgREST deste projeto), `instance` vinha null e o grupo inteiro
//      falhava com "nenhuma instancia conectada" na cara de quem tinha duas.
//      Era a trava que impedia o teto `plan_features.wa_connections` (Elite 3,
//      Premium 10) de valer na pratica. Agora dispara a conexao PRINCIPAL
//      (`whatsapp_instances.is_primary`, uma por usuario garantida por indice
//      unico parcial), com `created_at` como desempate. O roteamento POR
//      DESTINO (qual numero para qual grupo) e a fatia 2.
// v24: P125 -- rodada que NAO enviou nada parava de tentar por um intervalo
//      inteiro. Medido em 02/09 (REVISAO 121): o wa-engine devolveu 404 de
//      sessao por alguns segundos as 14:50 UTC, o post falhou, e como o
//      `last_post_at` era carimbado igual, o gate de intervalo segurou o grupo
//      ate 15:05 -- 15 minutos de silencio por um blip de segundos. A sessao
//      ja estava de pe as 14:53 (outro grupo postou por ela).
//      Duas coisas mudam, so no caso `groupSent === 0 && groupFailed > 0`:
//        (a) o cursor NAO avanca -- o produto que nao saiu e o proximo a tentar,
//            em vez de ser pulado (ate a v23 uma falha consumia o produto);
//        (b) o `last_post_at` e carimbado PARA TRAS, de modo que o proximo
//            disparo caia em RETRY_GAP_MIN minutos em vez de um intervalo cheio.
//      ⚠️ Com TRAVA DE 3 TENTATIVAS, e ela e o ponto do desenho: sem trava, um
//      grupo permanentemente quebrado (sessao nao pareada, grupo sem group_jid,
//      credencial faltando) passaria a tentar a cada RETRY_GAP_MIN PARA SEMPRE,
//      enchendo `scheduled_posts` de linhas `failed` e martelando o wa-engine.
//      Entao contamos as falhas consecutivas do grupo (consulta feita SO quando
//      a rodada falhou) e, da 3a em diante, a rodada volta a se comportar como
//      na v23: cursor avanca e o intervalo cheio vale. Blip curto = recuperacao
//      rapida; defeito de configuracao = mesmo ritmo de antes.
//      Nao mexe em nada do envio, da selecao de produto nem do delete_after_post.
// v23: TRES mudancas pedidas pelo Erico em 02/09, todas sobre ORDEM e RITMO do
//      rodizio automatico. Nenhuma toca o envio em si.
//
//      (a) "Post em Loop" mudou de SIGNIFICADO. Ate a v22 ele mandava na ORDEM
//          (marcado = sorteio aleatorio a cada disparo) e o rodizio nunca
//          parava nos dois casos. Agora a ordem e SEMPRE a de cadastro
//          (products.position, o cursor_index de sempre) e o checkbox manda em
//          PARAR OU RECOMECAR ao chegar no fim da lista:
//            marcado   -> volta ao 1o produto e recomeca (rodizio infinito,
//                         que e exatamente o que a plataforma inteira faz hoje)
//            desmarcado-> PARA de postar ate entrar produto novo
//          O Math.random() da selecao SUMIU -- e junto com ele o resorteio da
//          v21 (nunca repetir o post imediatamente anterior), que existia so
//          para consertar o sorteio. Ordem sequencial nao repete por
//          construcao, entao a consulta extra a scheduled_posts saiu.
//          ⚠️ MIGRACAO OBRIGATORIA ANTES DO DEPLOY: `loop_enabled` estava false
//          em 22 de 24 grupos (resetado em 26/08 pela v20) e com o significado
//          novo false quer dizer "para no fim da lista". Subir esta versao sem
//          gravar loop_enabled=true faria a base inteira emudecer depois de uma
//          passada. Ver ESTADO_ATUAL, REVISAO 119.
//
//      (b) "Nao repetir produto" (niche_groups.no_repeat_daily, coluna nova,
//          default false). Ligado, produto que ja saiu HOJE neste grupo e
//          pulado ate a virada do dia em Brasilia -- o mesmo todayBR que o teto
//          diario ja usa. Desligado (padrao), nada muda. So consulta o banco
//          quando a flag esta ligada.
//
//      (c) Fim de semana no modo NORMAL (niche_groups.weekend_enabled, coluna
//          nova, default TRUE). O modo inteligente ja tinha isso desde a v19
//          (smart_weekend); o modo de intervalo fixo postava sabado e domingo
//          sem opcao. Default true de proposito: nascer false pararia o fim de
//          semana de todo mundo sem ninguem pedir.
// v22: "Excluir automaticamente após postar" (niche_groups.delete_after_post,
//      checkbox novo ao lado de Post Automático/Post em Loop). Pedido do
//      Érico: em grupo com muitos produtos, deixar o produto sumir do rodízio
//      assim que sair no disparo, abrindo espaço (dentro do limite do plano)
//      para cadastrar produtos novos sem ter que apagar manualmente os
//      antigos. So dispara quando o post de fato SAIU (groupSent>0) -- post
//      que falhou em todo canal preserva o produto. `product_id` em
//      `scheduled_posts`/`clone_posts` e `on delete set null` (conferido no
//      banco antes de codar): apagar o produto NÃO apaga o histórico da
//      postagem que acabou de sair, só zera a referência. Sem confirmação
//      no cliente além do texto do checkbox -- é toggle de configuração do
//      grupo, não uma ação de apagar avulsa; quem liga já leu "não tem
//      desfazer".
// v21: LOOP SEM REPETIR O ÚLTIMO POST. Reportado pelo Érico: participantes de
//      grupo de WhatsApp reclamando de post repetido. Medido em produção (grupo
//      "Achadinhos Geral", loop_enabled=true, 22 produtos ativos, 4 dias): 10 de
//      113 disparos (8,8%) postaram o MESMO produto que o disparo imediatamente
//      anterior -- Math.random() por disparo, sem memória do que saiu por último,
//      então nada impedia sortear duas vezes seguidas o mesmo índice. Grupos em
//      ordem sequencial (loop_enabled=false) no mesmo período: 0 repetições em
//      125 disparos, porque o cursor sempre avança -- confirma que o defeito é
//      exclusivo do modo Loop. Conserto: no modo Loop, se o sorteio bater com o
//      product_id do último "sent" do grupo, resorteia dentro dos (total-1)
//      restantes -- nunca reenvia o post anterior em seguida. Só consulta
//      scheduled_posts quando loop_enabled=true e o grupo tem mais de 1 produto
//      elegível; não muda nada para quem usa ordem sequencial (comportamento
//      intacto, cursor_index como sempre).
// v20: "Post em Loop". O checkbox existia na tela desde sempre mas nunca foi
//      salvo nem lido em lugar nenhum -- clicar nele nao fazia nada. Agora:
//      desmarcado (padrao) posta na ORDEM em que os produtos foram cadastrados
//      (cursor_index, comportamento historico); marcado, sorteia um produto a
//      cada disparo em vez de seguir a ordem. Isso NAO tem relacao com o
//      rodizio nunca parar -- o Post Automatico sempre reinicia a lista ao
//      chegar no fim (cursor % total), com ou sem Loop ligado; Loop e so
//      sobre ORDEM, nao sobre parar/continuar. loop_enabled ja existia no
//      banco com default true e todo mundo em true -- resetado pra false em
//      26/08 antes de ligar esta leitura, senao a plataforma inteira passava
//      a postar em ordem aleatoria da noite pro dia sem ninguem ter pedido.
// v19: HORARIOS INTELIGENTES. O grupo pode trocar "intervalo fixo dentro de uma
//      janela de horas" por tres janelas de maior audiencia (07:00-09:00,
//      12:00-13:30, 19:00-21:00) com os produtos divididos entre elas. Elite
//      pra cima. Quando ligado, start_hour, end_hour e interval_minutes ficam
//      inertes. Default false em todo mundo: subir esta versao nao muda o
//      comportamento de ninguem ate alguem ligar o toggle.
// v18: o teto diario de disparo automatico passa a vir de plan_features
//      (auto_posts_daily) em vez de ficar cravado como "starter = 1". As tres
//      fontes discordavam: a tabela dizia que o Starter NAO tinha automacao, o
//      PLAN_FALLBACK dizia que tinha, e aqui havia um if pelo nome do plano.
//      Se a leitura da tabela falhar, cai no que sempre valeu (starter = 1/dia)
//      -- nunca em "sem limite".
// v17: Mercado Livre liberado no plano Starter.
// v16: timeout do wa-engine subiu de 10s para 20s nas chamadas /send-group e
//      /send. Motivo medido: em 29/07 as duas rodadas do cron das 11:32 UTC
//      falharam com "The signal has been aborted" -- o AbortController de 10s
//      cortou a espera enquanto o Baileys ainda baixava a imagem do produto.
//      O post provavelmente chegou ao grupo; o painel e que marcou failed.
//      Telegram continua em 10s (nao baixa midia pela VPS).
//      20s e nao 30s de proposito: a funcao percorre todos os grupos em
//      sequencia na mesma invocacao e o cron roda a cada minuto -- timeout
//      alto demais em um canal lento segura a fila inteira.
// v15: validade da oferta.
//      - valid_until   -> depois dessa data o produto sai do rodizio;
//      - never_expires -> isenta o produto da validade acima. NAO isenta de
//                         expired: se o marketplace diz que o produto acabou,
//                         ele sai de qualquer forma. O usuario pode abrir mao
//                         de uma politica nossa, nunca da realidade.
// v14: passa a respeitar dois campos que ja existiam no banco e na interface,
//      mas que nenhum codigo lia:
//      - expired      -> produto marcado como fora do ar pelo product-refresh
//                        nunca mais e disparado (antes ia pro grupo com link morto);
//      - scheduled_at -> o agendamento escolhido no formulario passa a valer:
//                        o produto so entra no rodizio a partir da data marcada.
//      A resposta agora informa quantos produtos foram pulados por cada motivo.
// v13: guarda contra re-afiliar/re-encurtar short links proprios (com ou sem www).
// v12: ENCURTAMENTO NO DISPARO. O link postado passa a ser sempre encurtado
//      (megalinksbr.com.br/r/CODE) usando o user_id do DONO do grupo — o mesmo
//      padrão do "Postar Agora". Antes o Post Automático regenerava o link de
//      afiliado mas postava a URL longa, ignorando o encurtamento configurado.
// v11: AUTO-FLAG de sessão morta.
// v10: registra o erro real do canal em scheduled_posts.error.
// v9:  corrige o payload enviado para a telegram-send (chat_id / text / image_url).
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_ROLE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const CRON_SECRET  = Deno.env.get("CRON_SECRET") ?? "";
const ENGINE_URL   = Deno.env.get("WA_ENGINE_URL") ?? "";
const ENGINE_TOKEN = Deno.env.get("WA_ENGINE_TOKEN") ?? "";

const SHORT_DOMAIN = "https://megalinksbr.com.br";

// v16: o wa-engine baixa a imagem do produto antes de enviar pelo Baileys.
// Imagem grande ou CDN lenta estoura 10s com facilidade.
const ENGINE_TIMEOUT_MS = 20000;

// v24 (P125): quando a rodada falha em TODOS os canais, o proximo disparo deste
// grupo e antecipado para daqui a RETRY_GAP_MIN minutos em vez de esperar o
// intervalo configurado. RETRY_STRIKES limita quantas rodadas seguidas ganham
// essa pressa: a partir dela o grupo volta ao intervalo normal, para que
// defeito permanente nao vire marretada de 3 em 3 minutos.
const RETRY_GAP_MIN = 3;
const RETRY_STRIKES = 3;

const LOJAS_QUE_EXIGEM_CREDENCIAL = new Set([
  "shopee", "amazon", "mercado_livre", "aliexpress",
  "magalu", "awin", "shein", "natura", "terabyte",
]);

const PLAN_MARKETPLACES: Record<string, string[] | null> = {
  // ML liberado no Starter em 30/07/2026: o acesso a loja virou aquisicao e o
  // diferencial pago passou a ser o monitoramento de estoque (product-refresh).
  starter: ["shopee", "mercado_livre", "manual", "outra"],
  pro:     ["shopee", "mercado_livre", "amazon", "manual", "outra"],
  elite:   null,
  premium: null,
  infinity: null,
};

const CTAS = [
  "⚡ Corre! Esse preço dura minutos.",
  "🛒 Toque no link antes que esgote!",
  "💸 Cupom ativo SÓ HOJE — aproveita!",
  "🔥 Oferta relâmpago! Não perca essa.",
  "😱 Achei esse preço e vim compartilhar!",
  "🎯 Melhor preço que encontrei hoje.",
  "✅ Testei e aprovei — vale muito a pena!",
  "🚀 Limitado! Corra antes que acabe.",
];
function sortearCta(): string {
  return CTAS[Math.floor(Math.random() * CTAS.length)];
}

function ehSessaoMorta(status: number, corpo: string): boolean {
  if (status !== 404) return false;
  const c = corpo.toLowerCase();
  return c.includes("sess") && (
    c.includes("não encontrada") || c.includes("nao encontrada") ||
    c.includes("not found")      || c.includes("não pareada") ||
    c.includes("nao pareada")    || c.includes("not paired")
  );
}

async function lerCorpo(r: Response): Promise<string> {
  try { return (await r.text()).replace(/\s+/g, " ").trim(); } catch { return ""; }
}

function descreverExcecao(canal: string, e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e);
  return `${canal}: ${msg.replace(/\s+/g, " ").trim().slice(0, 160)}`;
}

function gerarLinkAfiliado(url: string, store: string | null, cred: Record<string, string> | null): string {
  if (!url) return url;
  if (!cred || !store) return url;
  const val = (k: string) => String(cred[k] || "").trim();

  if (store === "shopee") {
    const afId = val("ID de Afiliado");
    if (!afId) return url;
    const clean = url.split("#")[0];
    return `https://s.shopee.com.br/an_redir?origin_link=${encodeURIComponent(clean)}&affiliate_id=${encodeURIComponent(afId)}`;
  }

  const anyId = Object.values(cred).find((v) => v && String(v).trim()) || "";
  if (!anyId) return url;

  try {
    if (store === "mercado_livre") {
      const clean = url.split("#")[0].split("%23")[0];
      const mattTool = val("matt_tool ID");
      const etiqueta = val("Etiqueta ML");
      if (!mattTool && !etiqueta) return clean;
      const u = new URL(clean);
      if (mattTool) u.searchParams.set("matt_tool", mattTool);
      if (etiqueta) u.searchParams.set("matt_word", etiqueta);
      u.searchParams.set("matt_medium", "affiliates");
      return u.toString();
    }
    if (store === "amazon") {
      const tag = val("ID de Associado");
      if (!tag) return url;
      const u = new URL(url);
      u.searchParams.set("tag", tag);
      return u.toString();
    }
    const u = new URL(url);
    u.searchParams.set("ref", String(anyId));
    return u.toString();
  } catch {
    return url + (url.includes("?") ? "&" : "?") + "ref=" + encodeURIComponent(String(anyId));
  }
}

// Reconhece nossos próprios short links (com ou sem www) — eles nunca devem ser
// re-afiliados nem re-encurtados. Produtos antigos ficaram com /r/ salvo em
// original_url por causa do bug de ordem (encurtava antes de afiliar).
function ehLinkCurtoProprio(url: string): boolean {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") === "megalinksbr.com.br" && u.pathname.startsWith("/r/");
  } catch { return false; }
}

// v27 (P143-b): link nativo da Shopee (API oficial de afiliados, mesma que o
// `product-search` v34/"Postar Agora" usa) também no disparo automático.
// Diferente do ML (endpoint não documentado + cookie de sessão pessoal —
// automatizar isso multiplicaria o risco de flag na conta do Érico), a
// Shopee usa a Open API oficial com App Key/App Secret, então é seguro repetir
// a cada disparo. Reconhece o link nativo (s.shopee.com.br/XXXX, sem
// /an_redir) para NÃO reembrulhar no encurtador próprio.
async function sha256Hex(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
// REVISAO 163 — Sub-ID da Shopee no link nativo do disparo. MEDIDO em 17/09 na
// Open API: cada slot vai como um item do array `subIds`, sem hifen (o hifen e
// o separador dos 5 campos) e sem string vazia; o destino resolvido volta com
// utm_content=<slot1>-<slot2>--- e o mmp_pid do afiliado certo. Slot 1 = rotulo
// cadastrado em Config Afiliados -> Shopee -> Sub-ID; slot 2 = "postauto".
// Sem rotulo a mutation nao e chamada e o caminho fica o offerLink de sempre.
function limparSubId(v: unknown): string {
  return String(v ?? "").replace(/[^a-zA-Z0-9_]/g, "").slice(0, 20);
}
function subIdsShopee(rotulo: unknown): string[] {
  const r = limparSubId(rotulo);
  return r ? [r, "postauto"] : [];
}
async function shopeeShortLinkComSubId(originUrl: string, appId: string, appSecret: string, subIds: string[]): Promise<string | null> {
  if (!subIds.length || !appId || !appSecret) return null;
  try {
    const lista = subIds.map((s) => JSON.stringify(s)).join(",");
    const query = `mutation{generateShortLink(input:{originUrl:${JSON.stringify(originUrl)},subIds:[${lista}]}){shortLink}}`;
    const ts = Math.floor(Date.now() / 1000);
    const payload = JSON.stringify({ query });
    const sig = await sha256Hex(`${appId}${ts}${payload}${appSecret}`);
    const r = await fetch("https://open-api.affiliate.shopee.com.br/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `SHA256 Credential=${appId},Timestamp=${ts},Signature=${sig}` },
      body: payload,
    });
    if (!r.ok) { console.warn(`[shopee][sub-id] HTTP ${r.status}`); return null; }
    const d = await r.json();
    if (Array.isArray(d?.errors) && d.errors.length) { console.warn(`[shopee][sub-id] API recusou: ${d.errors[0]?.message}`); return null; }
    const link = d?.data?.generateShortLink?.shortLink;
    return typeof link === "string" && link ? link : null;
  } catch (e) {
    console.warn("[shopee][sub-id] falhou:", e instanceof Error ? e.message : String(e));
    return null;
  }
}
async function gerarLinkNativoShopee(url: string, appId: string, appSecret: string, rotuloSubId = ""): Promise<string | null> {
  if (!appId || !appSecret) return null;
  const m = url.split("#")[0].match(/\/product\/(\d+)\/(\d+)/);
  if (!m) return null;
  const shopId = m[1], itemId = m[2];
  try {
    const query = `{ productOfferV2(itemId: ${itemId}, shopId: ${shopId}) { nodes { offerLink } } }`;
    const ts = Math.floor(Date.now() / 1000);
    const payload = JSON.stringify({ query });
    const sig = await sha256Hex(`${appId}${ts}${payload}${appSecret}`);
    const r = await fetch("https://open-api.affiliate.shopee.com.br/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `SHA256 Credential=${appId},Timestamp=${ts},Signature=${sig}` },
      body: payload,
    });
    if (!r.ok) { console.warn(`[shopee-nativo] HTTP ${r.status}`); return null; }
    const d = await r.json();
    if (Array.isArray(d?.errors) && d.errors.length) { console.warn(`[shopee-nativo] API recusou: ${d.errors[0]?.message}`); return null; }
    const offerLink = d?.data?.productOfferV2?.nodes?.[0]?.offerLink || null;
    const subIds = subIdsShopee(rotuloSubId);
    if (subIds.length) {
      const comSubId = await shopeeShortLinkComSubId(`https://shopee.com.br/product/${shopId}/${itemId}`, appId, appSecret, subIds);
      if (comSubId) return comSubId;
    }
    return offerLink;
  } catch (e) {
    console.warn("[shopee-nativo] falhou:", e instanceof Error ? e.message : String(e));
    return null;
  }
}
function ehLinkNativoShopee(url: string): boolean {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, "") === "s.shopee.com.br" && !u.pathname.startsWith("/an_redir");
  } catch { return false; }
}

// v34: link nativo do Mercado Livre (meli.la) — mesmo endpoint e mesmos
// cabecalhos da product-search (gerarLinkNativoMLDetalhado, REVISAO 144/159),
// copiado, nao importado (padrao do projeto). Nunca lanca: null = fallback.
const ML_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
async function fetchComTempo(url: string, opts: RequestInit, ms: number): Promise<Response> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctl.signal }); } finally { clearTimeout(t); }
}
async function csrfTokenML(url: string, cookieHeader: string): Promise<string> {
  const m = cookieHeader.match(/(?:^|;\s*)_csrf=([^;]+)/);
  if (m) { try { return decodeURIComponent(m[1]); } catch { return m[1]; } }
  try {
    const r = await fetchComTempo(url, { headers: { cookie: cookieHeader, "user-agent": ML_UA } }, 10000);
    if (r.ok) {
      const html = await r.text();
      const mm = html.match(/"csrfToken"\s*:\s*"([^"]+)"/) || html.match(/csrf[-_]?token["']?\s*[:=]\s*["']([^"']+)["']/i);
      if (mm) return mm[1];
    }
  } catch { /* segue sem token */ }
  return "";
}
// URL do produto sem os matt_* (de terceiro ou nossos) e sem #; o resto da
// query (ex.: pdp_filters=item_id:MLB...) fica, e o que escolhe o anuncio.
function urlLimpaML(url: string): string {
  try {
    const u = new URL(url.split("#")[0].split("%23")[0]);
    for (const k of [...u.searchParams.keys()]) if (/^matt_/i.test(k)) u.searchParams.delete(k);
    return u.toString();
  } catch { return url; }
}
async function gerarLinkNativoML(url: string, cookieHeader: string, tag: string): Promise<string | null> {
  if (!cookieHeader || !tag || !url) return null;
  try {
    const alvo = urlLimpaML(url);
    const csrf = await csrfTokenML(alvo, cookieHeader);
    const r = await fetchComTempo("https://www.mercadolivre.com.br/affiliate-program/api/v2/stripe/user/links", {
      method: "POST",
      headers: {
        "accept": "application/json, text/plain, */*",
        "content-type": "application/json",
        "x-csrf-token": csrf,
        "cookie": cookieHeader,
        "referer": alvo,
        "origin": "https://produto.mercadolivre.com.br",
        "user-agent": ML_UA,
      },
      body: JSON.stringify({ url: alvo, tag }),
    }, 12000);
    if (!r.ok) {
      const corpo = await r.text().catch(() => "");
      console.warn(`[ML][link-nativo] HTTP ${r.status}: ${corpo.slice(0, 200)}`);
      return null;
    }
    const d = await r.json();
    const link = typeof d?.short_url === "string" ? d.short_url : "";
    return ehLinkNativoML(link) ? link : null;
  } catch (e) {
    console.warn(`[ML][link-nativo] falhou: ${e instanceof Error ? e.message : String(e)}`);
    return null;
  }
}
function ehLinkNativoML(url: string): boolean {
  try { return new URL(url).hostname === "meli.la"; } catch { return false; }
}
// Link oficial da loja: sai "cru", sem o encurtador proprio.
function ehLinkNativoLoja(url: string): boolean {
  return ehLinkNativoShopee(url) || ehLinkNativoML(url);
}

// ── Encurtamento (mesmo padrão do Postar Agora) ────────────────────────────────
function gerarCode(len = 7): string {
  const chars = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < len; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return s;
}

// v26: previa propria (og_title/og_description/og_image) montada a partir do
// PRODUTO que esta sendo disparado. Sem preco/imagem o title ainda existe
// (sempre ha titulo de produto); description/image ficam vazios e a `redirect`
// ja trata isso (tag so aparece quando ha valor).
const LOJA_LABEL: Record<string, string> = { shopee:"Shopee", mercado_livre:"Mercado Livre", amazon:"Amazon", aliexpress:"AliExpress", magalu:"Magalu", shein:"Shein", awin:"AWIN", natura:"Natura", terabyte:"TerabyteShop" };
function montarOg(p: any): { title: string; description: string; image: string } {
  const brl = (v: number) => Number(v).toFixed(2).replace(".", ",");
  const partes: string[] = [];
  if (p.price) partes.push(`R$ ${brl(p.price)}`);
  if (p.price_original && Number(p.price_original) > Number(p.price || 0)) partes.push(`(de R$ ${brl(p.price_original)})`);
  const loja = p.source ? (LOJA_LABEL[p.source] ?? "") : "";
  if (loja) partes.push(loja);
  return {
    title: String(p.title || "").slice(0, 200),
    description: partes.join(" · ").slice(0, 200),
    image: String(p.image_url || ""),
  };
}

// Encurta no MOMENTO do disparo usando o user_id do DONO do grupo (o usuário logado
// que cadastrou o produto) — assim o clique é atribuído a ele em link_clicks.
// Reaproveita o code já existente para a mesma URL: o cron roda a cada poucos minutos
// e não pode criar uma linha nova de short_links a cada disparo do mesmo produto.
// v26: recebe `og` opcional. No insert, grava og_title/og_description/og_image.
// No reuso (code ja existe pra essa long_url+user_id), se o registro encontrado
// AINDA nao tem og_title, um UPDATE completa antes de devolver -- assim link
// antigo ganha previa na proxima vez que sai, sem precisar de migracao em lote.
async function encurtarLink(sb: any, userId: string, url: string, og?: { title: string; description: string; image: string }): Promise<string> {
  if (!url) return url;
  if (ehLinkCurtoProprio(url)) return url;
  try {
    const { data: existing } = await sb.from("short_links")
      .select("code, og_title").eq("long_url", url).eq("user_id", userId).limit(1).maybeSingle();
    if (existing?.code) {
      if (og?.title && !String(existing.og_title ?? "").trim()) {
        sb.from("short_links").update({ og_title: og.title, og_description: og.description || null, og_image: og.image || null }).eq("code", existing.code).then(() => {});
      }
      return `${SHORT_DOMAIN}/r/${existing.code}`;
    }

    let code = gerarCode();
    for (let i = 0; i < 5; i++) {
      const { data: clash } = await sb.from("short_links").select("code").eq("code", code).maybeSingle();
      if (!clash) break;
      code = gerarCode();
    }
    const { error } = await sb.from("short_links")
      .insert({ code, long_url: url, destination: url, user_id: userId, og_title: og?.title || null, og_description: og?.description || null, og_image: og?.image || null });
    if (error) { console.warn("[short-link] insert falhou:", error.message); return url; }
    return `${SHORT_DOMAIN}/r/${code}`;
  } catch (e) {
    console.warn("[short-link] erro:", e instanceof Error ? e.message : String(e));
    return url;
  }
}

async function carregarCredenciais(sb: any, userId: string): Promise<Record<string, Record<string, string>>> {
  const map: Record<string, Record<string, string>> = {};
  try {
    const { data } = await sb.from("affiliate_credentials").select("store, credentials").eq("user_id", userId);
    for (const row of data ?? []) {
      if (row.store && row.credentials) map[row.store] = row.credentials;
    }
  } catch { /* cai no link original */ }
  return map;
}

async function linkFinalDoProduto(product: any, credsMap: Record<string, Record<string, string>>, mlCookie = ""): Promise<string> {
  const original = product.original_url || product.affiliate_url || "";
  if (!original) return product.affiliate_url || "";
  // Já é um short link nosso (produto salvo pelo fluxo antigo): posta como está.
  if (ehLinkCurtoProprio(original)) return original;
  if (!product.source || product.source === "manual") return product.affiliate_url || original;
  const cred = credsMap[product.source] || null;
  if (product.source === "shopee" && cred) {
    const appId = String(cred["App Key"] || cred["ID de Afiliado"] || "").trim();
    const appSecret = String(cred["App Secret"] || "").trim();
    if (appId && appSecret) {
      const nativo = await gerarLinkNativoShopee(original, appId, appSecret, String(cred["Sub-ID"] || ""));
      if (nativo) return nativo;
    }
  }
  // v34: Mercado Livre com cookie de sessao + Etiqueta ML -> meli.la nativo.
  if (product.source === "mercado_livre" && cred && mlCookie) {
    const tag = String(cred["Etiqueta ML"] || "").trim();
    const nativo = await gerarLinkNativoML(original, mlCookie, tag);
    if (nativo) { console.log(`[ML][link-nativo] produto=${product.id} -> ${nativo}`); return nativo; }
  }
  return gerarLinkAfiliado(original, product.source, cred) || product.affiliate_url || original;
}

function montarTexto(p: {
  title: string; price: number | null; price_original: number | null;
  price_suffix: string | null; price_installment: string | null;
  coupon_code: string | null; cta_text: string | null; cta_random: boolean | null;
  affiliate_url: string; source: string | null; description: string | null;
}): string {
  const brl = (v: number) => v.toFixed(2).replace(".", ",");
  const cta = p.cta_random ? sortearCta() : (p.cta_text || sortearCta());
  let extra1 = "", extra2 = "", extra3 = "", header = "", emojiDe = "", emojiPor = "";
  if (p.description) { try { const d = JSON.parse(p.description); extra1=d.extra1||""; extra2=d.extra2||""; extra3=d.extra3||""; header=d.header||""; emojiDe=d.emojiDe||""; emojiPor=d.emojiPor||""; } catch {/**/} }
  const headStr = header || "🔥 OFERTA RELÂMPAGO 🔥";
  const porStr = p.price ? `R$ ${brl(Number(p.price))}` : "";
  const sufStr = p.price_suffix ? ` ${p.price_suffix}` : "";
  const deStr  = p.price_original ? `${emojiDe ? emojiDe + " " : ""}~De R$ ${brl(Number(p.price_original))}~ ${emojiPor ? emojiPor + " " : ""}por ` : (emojiPor ? emojiPor + " " : "");
  const lojaLabel: Record<string,string> = { shopee:"Shopee", mercado_livre:"Mercado Livre", amazon:"Amazon", aliexpress:"AliExpress", magalu:"Magalu", shein:"Shein", awin:"AWIN", natura:"Natura", terabyte:"TerabyteShop" };
  const loja = p.source ? (lojaLabel[p.source] ?? "") : "";
  const linhas: string[] = [];
  linhas.push(headStr); linhas.push(p.title);
  if (porStr) linhas.push(`${deStr}${porStr}${sufStr}`);
  if (p.price_installment) linhas.push(`💳 ${p.price_installment}`);
  if (extra1) linhas.push(`📦 ${extra1}`);
  if (extra2) linhas.push(`🚚 ${extra2}`);
  if (p.coupon_code) linhas.push(`🏷️ Utilize o cupom: ${p.coupon_code}`);
  linhas.push(""); linhas.push(cta);
  if (loja) linhas.push(`🛒 ${loja}`);
  linhas.push(`Compre Aqui 👉 ${p.affiliate_url}`);
  let texto = linhas.join("\n");
  if (extra3) texto += `\n\n🔗 ${extra3}`;
  return texto;
}

// v32: horarios de cupom, em minutos desde a meia-noite de Brasilia, por
// quantidade escolhida em Cupons (coupon_settings.per_day).
const SLOTS_CUPOM: Record<number, number[]> = {
  1: [10 * 60],
  2: [10 * 60, 18 * 60],
  3: [10 * 60, 14 * 60, 19 * 60],
  4: [10 * 60, 13 * 60, 16 * 60, 19 * 60],
  5: [10 * 60, 12 * 60, 14 * 60, 17 * 60, 20 * 60],
  6: [10 * 60, 12 * 60, 14 * 60, 16 * 60, 18 * 60, 20 * 60],
};
const MAX_CUPOM_DIA = 6;

// v33: link de afiliado do cupom por loja. SEM credencial da loja devolve null
// e o cupom NAO sai — cupom com link sem comissao e propaganda de graca.
//  * shopee: link nativo da Open API (generateShortLink), sub-ids [rotulo, "cupom"]
//    — medido 24/09 em pagina de campanha.
//  * amazon: `tag` = ID de Associado na propria URL da promocao (mesma regra do
//    gerarLinkAfiliado), depois o encurtador proprio.
//  * mercado_livre: matt_tool/matt_word/matt_medium na URL (mesma regra do
//    gerarLinkAfiliado), depois o encurtador proprio.
//  Amazon e ML: atribuicao em pagina de promocao NAO medida (25/09).
async function linkAfiliadoCupom(sb: any, userId: string, store: string, url: string, credsMap: Record<string, Record<string, string>>): Promise<string | null> {
  const cred = credsMap[store] || null;
  if (!cred) return null;
  if (store === "shopee") {
    const appId = String(cred["App Key"] || cred["ID de Afiliado"] || "").trim();
    const appSecret = String(cred["App Secret"] || "").trim();
    const rot = limparSubId(cred["Sub-ID"]);
    return await shopeeShortLinkComSubId(url, appId, appSecret, rot ? [rot, "cupom"] : ["cupom"]);
  }
  if (store === "mercado_livre") {
    // v71: so o link oficial (meli.la), "cru". Clausula 1.8 dos termos do ML
    // proibe encurtador e link editado — matt_* colado + /r/ era as duas coisas.
    const tag = String(cred["Etiqueta ML"] || "").trim();
    if (!tag) return null;
    const { data: prof } = await sb.from("profiles").select("ml_session_cookie").eq("id", userId).maybeSingle();
    const cookie = String(prof?.ml_session_cookie || "").trim();
    if (!cookie) return null;
    return await gerarLinkNativoML(url, cookie, tag);
  }
  if (store === "amazon") {
    if (!String(cred["ID de Associado"] || "").trim()) return null;
  } else {
    return null;
  }
  const afiliado = gerarLinkAfiliado(url, store, cred);
  if (!afiliado || afiliado === url) return null;
  const titulo = store === "amazon" ? "Promoção Amazon" : "Ofertas Mercado Livre";
  return await encurtarLink(sb, userId, afiliado, { title: titulo, description: LOJA_LABEL[store] || "", image: "" });
}

function montarTextoCupom(c: { campaign_label: string | null; coupon_code: string | null; store?: string }, link: string): string {
  const nome = ({ shopee: "SHOPEE", amazon: "AMAZON", mercado_livre: "MERCADO LIVRE" } as Record<string, string>)[c.store || "shopee"] || "";
  const linhas: string[] = [`🎟️ CUPONS ${nome} LIBERADOS 🎟️`.replace("  ", " ")];
  if (c.campaign_label) linhas.push(`📣 ${c.campaign_label}`);
  if (c.coupon_code) linhas.push(`🏷️ Use o cupom: ${c.coupon_code}`);
  linhas.push("⏳ Resgate antes que acabe!");
  linhas.push("");
  linhas.push(`Pegue aqui 👉 ${link}`);
  return linhas.join("\n");
}

async function fetchWithTimeout(url: string, opts: RequestInit, ms = 10000): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}

// ═══════════════════════════════════════════════════════════════════
// HORARIOS INTELIGENTES
// ═══════════════════════════════════════════════════════════════════
// Tres janelas fixas, em minutos desde a meia-noite de Brasilia. Nao sao
// configuraveis de proposito: o valor do recurso e justamente o usuario nao
// precisar adivinhar horario. Quando ligado, start_hour, end_hour e
// interval_minutes ficam inertes — as colunas continuam existindo porque
// desligar o modo tem que devolver o grupo ao comportamento antigo.
// `peso` so desempata sobra de divisao: 19-21 e a melhor janela medida, entao
// quando duas janelas disputam o mesmo post que sobrou, ela leva. Sem isso um
// grupo com 1 produto postava 07:05, porque manha e noite tem a mesma duracao
// e o empate caia na primeira da lista.
const JANELAS: Array<{ ini: number; fim: number; nome: string; peso: number }> = [
  { ini:  7 * 60, fim:  9 * 60,      nome: "manha",  peso: 1 },
  { ini: 12 * 60, fim: 13 * 60 + 30, nome: "almoco", peso: 0 },
  { ini: 19 * 60, fim: 21 * 60,      nome: "noite",  peso: 2 },
];

// Piso de 10 min entre dois posts, aplicado aos 330 min de janela. E ele que
// define o teto diario: 12 + 9 + 12 = 33. Sem piso, um grupo Elite com 150
// produtos distribuiria os 150 nos mesmos 330 minutos — um post a cada 2,2
// min, que e flood e provavelmente ban do numero. `auto_posts_daily` nao
// protege disso: e null pra Pro, Elite e Premium.
const SMART_PISO_MIN = 10;
const SMART_MAX_DIA = JANELAS.reduce((t, j) => t + Math.floor((j.fim - j.ini) / SMART_PISO_MIN), 0);

function janelaDe(min: number) {
  return JANELAS.find((j) => min >= j.ini && min < j.fim) ?? null;
}

// Reparte N posts entre as janelas proporcionalmente a duracao de cada uma.
// O resto da divisao vai pras janelas de maior fracao: sem isso N=10 viraria
// 3+2+3=8 e dois posts sumiriam sem ninguem notar.
function cotasPorJanela(N: number): number[] {
  const durs = JANELAS.map((j) => j.fim - j.ini);
  const total = durs.reduce((a, b) => a + b, 0);
  const bruto = durs.map((d) => (N * d) / total);
  const cotas = bruto.map((b) => Math.floor(b));
  let resto = N - cotas.reduce((a, b) => a + b, 0);
  const ordem = bruto
    .map((b, i) => ({ i, frac: b - Math.floor(b) }))
    .sort((a, b) => (b.frac - a.frac) || (JANELAS[b.i].peso - JANELAS[a.i].peso));
  for (let k = 0; resto > 0 && k < ordem.length; k++, resto--) cotas[ordem[k].i]++;
  return cotas;
}

// Quantos posts JA DEVERIAM ter saido ate `min`. Comparar isso com o que de
// fato saiu hoje e o que torna o modo auto-corretivo: se o cron perdeu uma
// batida ou o container reiniciou, a diferenca aparece sozinha e o proximo
// disparo recupera, em vez de o dia terminar com buraco.
//
// Cada post fica no MEIO do seu slot, nunca cravado na virada da janela: as
// 07:00 em ponto o grupo ainda nao levou nada, o primeiro sai as 07:05.
function esperadosAte(N: number, min: number): number {
  if (N <= 0) return 0;
  const cotas = cotasPorJanela(N);
  let esperados = 0;
  JANELAS.forEach((j, w) => {
    const n = cotas[w];
    if (!n) return;
    const passo = (j.fim - j.ini) / n;
    for (let i = 0; i < n; i++) if (j.ini + (i + 0.5) * passo <= min) esperados++;
  });
  return esperados;
}

Deno.serve(async (req: Request) => {
  const secret = req.headers.get("x-cron-secret") ?? "";
  const auth   = req.headers.get("authorization") ?? "";
  const ok = (CRON_SECRET && secret === CRON_SECRET) || auth === `Bearer ${SERVICE_ROLE}`;
  if (!ok) return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401 });

  const sb  = createClient(SUPABASE_URL, SERVICE_ROLE);
  const now = new Date();
  const brHour = ((now.getUTCHours() - 3) % 24 + 24) % 24;
  const todayBR = new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
  // Mesmo deslocamento do todayBR. Minuto (e nao so hora) porque a janela do
  // almoco termina 13:30, e dia da semana pro corte de fim de semana.
  const brNow = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  const brMinutos = brNow.getUTCHours() * 60 + brNow.getUTCMinutes();
  const brDow = brNow.getUTCDay(); // 0 = domingo, 6 = sabado

  const { data: groups, error: gErr } = await sb
    .from("niche_groups")
    .select("id, user_id, name, interval_minutes, start_hour, end_hour, cursor_index, last_post_at, smart_schedule, smart_weekend, loop_enabled, delete_after_post, weekend_enabled, no_repeat_daily")
    .eq("post_auto_enabled", true);
  if (gErr) return new Response(JSON.stringify({ error: gErr.message }), { status: 500 });
  if (!groups?.length) return new Response(JSON.stringify({ processed: 0, msg: "no active groups" }));

  const userIds = [...new Set(groups.map((g: { user_id: string }) => g.user_id))];
  const { data: profiles } = await sb.from("profiles").select("id, plan, is_vip").in("id", userIds);
  const planMap: Record<string, string> = {};
  for (const p of profiles ?? []) planMap[p.id] = p.is_vip ? "elite" : (p.plan || "starter");

  // Teto de disparos automaticos por grupo por dia. null = sem teto.
  // O padrao abaixo e o comportamento historico: se a tabela nao responder, o
  // Starter continua limitado em vez de passar a disparar sem limite.
  const tetoDiario: Record<string, number | null> = { starter: 1 };
  // Horarios Inteligentes e Elite pra cima. Plano sem o recurso cai no modo
  // antigo em vez de parar de postar: quem faz downgrade nao pode ficar mudo.
  const planSmart: Record<string, boolean> = {};
  try {
    const { data: planos } = await sb.from("plan_features").select("plan, auto_posts_daily, smart_schedule");
    for (const pf of planos ?? []) {
      tetoDiario[pf.plan] = pf.auto_posts_daily ?? null;
      planSmart[pf.plan] = !!pf.smart_schedule;
    }
  } catch { /* mantem o padrao acima */ }

  let totalSent = 0, totalFailed = 0, totalSkipped = 0, totalBlocked = 0;
  let totalExpirados = 0, totalAgendados = 0, totalVencidos = 0;
  let totalRepetidos = 0; // v23: pulos por "Nao repetir produto"
  let totalRetentativas = 0; // v24: rodadas que falharam e ganharam retry rapido
  const instanciasDerrubadas: string[] = [];

  for (const group of groups) {
    const userPlan = planMap[group.user_id] || "starter";
    const planAllowed = PLAN_MARKETPLACES[userPlan] ?? null;

    const teto = tetoDiario[userPlan] ?? null;
    if (teto !== null && teto > 0) {
      const { count: sentToday } = await sb.from("scheduled_posts")
        .select("id", { count: "exact", head: true })
        .eq("group_id", group.id).eq("is_manual", false).eq("status", "sent")
        .gte("sent_at", todayBR + "T00:00:00Z");
      if ((sentToday ?? 0) >= teto) { totalSkipped++; continue; }
    }

    const smart = !!group.smart_schedule && (planSmart[userPlan] ?? false);

    if (smart) {
      // Fim de semana desmarcado: nao roda sabado nem domingo. Nao ha
      // fallback pro modo antigo aqui — "nao aplicar no fim de semana"
      // significa nao postar, e nao postar de outro jeito.
      if ((brDow === 0 || brDow === 6) && !group.smart_weekend) { totalSkipped++; continue; }
      // Fora das tres janelas nao ha o que decidir. O quanto postar depende do
      // numero de produtos, que so e conhecido depois do filtro la embaixo.
      if (!janelaDe(brMinutos)) { totalSkipped++; continue; }
    } else {
      // v23: fim de semana no modo normal. `weekend_enabled` nasce TRUE, entao
      // este gate so recusa para quem desmarcou de proposito -- ninguem para de
      // postar no sabado por causa do deploy. Mesma semantica do smart_weekend:
      // "nao aplicar no fim de semana" significa NAO POSTAR, nao postar de
      // outro jeito.
      if ((brDow === 0 || brDow === 6) && group.weekend_enabled === false) { totalSkipped++; continue; }

      const startH = group.start_hour ?? 0, endH = group.end_hour ?? 23;
      const inWindow = startH <= endH ? brHour >= startH && brHour <= endH : brHour >= startH || brHour <= endH;
      if (!inWindow) { totalSkipped++; continue; }

      const intervalMs = (group.interval_minutes ?? 10) * 60 * 1000;
      const lastPost = group.last_post_at ? new Date(group.last_post_at).getTime() : 0;
      if (Date.now() - lastPost < intervalMs) { totalSkipped++; continue; }
    }

    const credsMap = await carregarCredenciais(sb, group.user_id);
    const lojasComCredencial = new Set(Object.keys(credsMap).filter((store) => {
      const c = credsMap[store];
      return c && Object.values(c).some((v) => v && String(v).trim());
    }));

    const { data: allProducts } = await sb.from("products")
      .select("id, title, source, affiliate_url, original_url, image_url, price, price_original, price_suffix, price_installment, coupon_code, cta_text, cta_random, description, expired, scheduled_at, valid_until, never_expires")
      .eq("niche_group_id", group.id).order("position");
    if (!allProducts?.length) { totalSkipped++; continue; }

    const agoraMs = now.getTime();
    let puladosExpirados = 0, puladosAgendados = 0, puladosVencidos = 0;

    const products = allProducts.filter((p: any) => {
      const src = p.source ?? "manual";
      if (planAllowed !== null && !planAllowed.includes(src)) return false;
      // v14: produto que o product-refresh marcou como fora do ar nunca e disparado.
      // Antes este campo era gravado e nunca lido -- o link morto ia pro grupo igual.
      if (p.expired === true) { puladosExpirados++; return false; }
      // v14: agendamento do formulario ("📅 Agendamento"). Antes tambem era gravado
      // e nunca lido, entao o produto entrava no rodizio na hora, ignorando a data.
      if (p.scheduled_at) {
        const quando = new Date(p.scheduled_at).getTime();
        if (Number.isFinite(quando) && quando > agoraMs) { puladosAgendados++; return false; }
      }
      // v15: validade da oferta. never_expires isenta o produto desta regra --
      // e so desta: o expired acima ja passou e nao tem isencao, porque e fato
      // do marketplace, nao politica nossa.
      if (p.never_expires !== true && p.valid_until) {
        const ate = new Date(p.valid_until).getTime();
        if (Number.isFinite(ate) && ate < agoraMs) { puladosVencidos++; return false; }
      }
      return true;
    });

    totalExpirados += puladosExpirados;
    totalAgendados += puladosAgendados;
    totalVencidos += puladosVencidos;

    if (!products.length) {
      totalSkipped++;
      // Registra o motivo real em vez de falhar em silencio.
      if (puladosExpirados || puladosAgendados || puladosVencidos) {
        const motivo = [
          puladosExpirados ? `${puladosExpirados} fora do ar` : "",
          puladosAgendados ? `${puladosAgendados} aguardando agendamento` : "",
          puladosVencidos ? `${puladosVencidos} com validade vencida` : "",
        ].filter(Boolean).join(", ");
        await sb.from("scheduled_posts").insert({
          user_id: group.user_id, group_id: group.id, product_id: allProducts[0].id,
          status: "skipped", scheduled_for: now.toISOString(), sent_at: null, is_manual: false,
          error: `Nenhum produto disponivel agora: ${motivo}.`,
        });
      }
      continue;
    }

    // ── Horarios Inteligentes: o ritmo sai da conta, nao do relogio ──
    // Aqui `products` ja passou por expirado, agendado e validade, entao o N
    // reflete o que de fato pode ir ao ar hoje. Produto que nao couber hoje
    // entra amanha pelo cursor, que continua de onde parou.
    if (smart) {
      const tetoPlano = teto !== null && teto > 0 ? teto : SMART_MAX_DIA;
      const N = Math.min(products.length, SMART_MAX_DIA, tetoPlano);
      const esperados = esperadosAte(N, brMinutos);
      const { count: enviadosHoje } = await sb.from("scheduled_posts")
        .select("id", { count: "exact", head: true })
        .eq("group_id", group.id).eq("is_manual", false).eq("status", "sent")
        .gte("sent_at", todayBR + "T00:00:00Z");
      if ((enviadosHoje ?? 0) >= esperados) { totalSkipped++; continue; }
    }

    const total = products.length;

    // ── EXTRAS (Recados do Grupo / Cupom em Destaque) ──────────────────────
    // Intercalados no rodizio normal, sem consumir posicao de produto. Duas
    // formas de disparo (niche_group_extras.modo_gatilho), lidas na tela
    // Editar Grupo -> Recados do Grupo:
    //   a_cada_posts  -> dispara quando posts_desde_ultimo >= valor_posts
    //                    (contador andado so quando um PRODUTO normal sai, ver
    //                    mais abaixo)
    //   horario_fixo  -> dispara uma vez ao bater o horario (America/Sao_Paulo),
    //                    guardado por last_sent_date pra nao repetir no mesmo
    //                    dia. So e avaliado nas rodadas em que o grupo ja
    //                    passou pelos gates de horario/intervalo acima -- um
    //                    horario fixo fora da janela de postagem do grupo
    //                    (start_hour/end_hour ou Horarios Inteligentes) nunca
    //                    vai disparar; e isso e esperado, nao um bug.
    // Sem produtos cadastrados o grupo nem chega aqui (gate da linha ~581),
    // entao extras dependem do Post Automatico estar rodando -- e por design:
    // o pedido era intercalar ENTRE postagens normais, nao um agendador a parte.
    const { data: extrasAtivos } = await sb.from("niche_group_extras")
      .select("id, tipo, conteudo, modo_gatilho, valor_posts, horario, posts_desde_ultimo, last_sent_date")
      .eq("niche_group_id", group.id).eq("ativo", true).order("ordem");

    let extraEscolhido: { id: string; tipo: string; conteudo: string } | null = null;
    for (const ex of extrasAtivos ?? []) {
      if (ex.modo_gatilho === "a_cada_posts") {
        if ((ex.posts_desde_ultimo ?? 0) >= (ex.valor_posts ?? 1)) { extraEscolhido = ex; break; }
      } else if (ex.modo_gatilho === "horario_fixo" && ex.horario) {
        if (ex.last_sent_date === todayBR) continue; // ja saiu hoje, so 1x/dia
        const [hh, mm] = String(ex.horario).split(":").map((n: string) => parseInt(n, 10));
        const alvoMin = (hh || 0) * 60 + (mm || 0);
        if (brMinutos >= alvoMin) { extraEscolhido = ex; break; }
      }
    }

    // ── v32: CUPONS AUTOMATICOS (coupon_captures / coupon_settings) ────────
    // Cupom capturado HOJE para este grupo, aprovado (automatico ou pelo dono),
    // sai nos horarios fixos de cupom: 1x -> 10h; 2x -> 10h e 18h; 3x -> 10h,
    // 14h e 19h (Brasilia). A cada rodada: quantos horarios ja passaram hoje vs
    // quantos cupons ja sairam hoje neste grupo. Se esta devendo e ha cupom
    // aprovado, a rodada leva o cupom em vez do produto -- como o extra, sem
    // tocar cursor e sem apagar produto. Extra tem prioridade sobre cupom.
    // Link: SEMPRE o link nativo da Open API da Shopee (generateShortLink),
    // gerado agora com as credenciais atuais. Sem ele o cupom NAO sai (fica
    // aprovado e tenta de novo na proxima rodada) -- sem link de afiliado o post
    // so faria propaganda de graca.
    let cupomEscolhido: { id: string; texto: string; imagem: string } | null = null;
    if (!extraEscolhido) {
      try {
        const { data: cuponsHoje } = await sb.from("coupon_captures")
          .select("id, store, campaign_url, campaign_label, coupon_code, status, created_at")
          .eq("niche_group_id", group.id).eq("capture_day", todayBR)
          .in("status", ["approved", "sent"])
          .order("created_at", { ascending: false });
        // v70 (28/11, pedido do Erico): ate 6 cupons/dia e RODIZIO DE LOJAS.
        // Horarios = maior per_day entre as lojas ativas do dono (com imagem).
        // Candidato = loja com MENOS cupons enviados hoje neste grupo (empate:
        // o capturado mais recente), respeitando o per_day de cada loja.
        const lista = cuponsHoje ?? [];
        if (lista.some((c: any) => c.status === "approved")) {
          const { data: cfgs } = await sb.from("coupon_settings")
            .select("store, active, image_url, per_day")
            .eq("user_id", group.user_id);
          const cfgPorLoja: Record<string, any> = {};
          for (const c of cfgs ?? []) if (c?.active && c?.image_url) cfgPorLoja[c.store] = c;
          const perDia = (c: any) => Math.min(MAX_CUPOM_DIA, Math.max(1, Number(c?.per_day ?? 1)));
          const lojasAtivas = Object.values(cfgPorLoja);
          const maxDia = lojasAtivas.length ? Math.max(...lojasAtivas.map(perDia)) : 0;
          const slots = SLOTS_CUPOM[maxDia] ?? [];
          const enviadosHoje = lista.filter((c: any) => c.status === "sent").length;
          const devidos = slots.filter((m) => brMinutos >= m).length;
          if (enviadosHoje < devidos) {
            const enviadosPorLoja: Record<string, number> = {};
            for (const c of lista) if (c.status === "sent") enviadosPorLoja[c.store] = (enviadosPorLoja[c.store] ?? 0) + 1;
            const candidatos = lista
              .filter((c: any) => c.status === "approved" && cfgPorLoja[c.store]
                && (enviadosPorLoja[c.store] ?? 0) < perDia(cfgPorLoja[c.store]))
              .sort((x: any, y: any) => (enviadosPorLoja[x.store] ?? 0) - (enviadosPorLoja[y.store] ?? 0));
            for (const aprovado of candidatos) {
              const link = await linkAfiliadoCupom(sb, group.user_id, aprovado.store, aprovado.campaign_url, credsMap);
              if (link) {
                cupomEscolhido = { id: aprovado.id, texto: montarTextoCupom(aprovado, link), imagem: cfgPorLoja[aprovado.store].image_url };
                break;
              }
              await sb.from("coupon_captures").update({ error: `nao consegui gerar o seu link de afiliado da ${LOJA_LABEL[aprovado.store] || aprovado.store} (confira os dados em Config Afiliados) — tento de novo na proxima rodada` }).eq("id", aprovado.id);
              console.warn(`[CUPOM] grupo=${group.id} cupom=${aprovado.id} sem link de afiliado — tentando a proxima loja`);
            }
          }
        }
      } catch (e) {
        console.warn(`[CUPOM] grupo=${group.id} falhou a selecao: ${e instanceof Error ? e.message : String(e)}`);
      }
    }

    // ── v23: SELECAO DO PRODUTO ────────────────────────────────────────
    // A ordem e SEMPRE a de cadastro (products.position, ja aplicado no
    // .order("position") la em cima) percorrida pelo cursor_index. O que o
    // "Post em Loop" decide agora nao e a ordem, e o que acontece ao chegar no
    // FIM da lista:
    //   loop_enabled = true  -> volta ao inicio (% total) e recomeca pra sempre
    //   loop_enabled = false -> PARA de postar ate entrar produto novo
    // O sorteio da v20 e o resorteio da v21 sairam junto: sem Math.random() nao
    // ha como repetir o post anterior, entao a consulta a scheduled_posts que a
    // v21 fazia a cada disparo de grupo em Loop deixou de existir.
    const loop = !!group.loop_enabled;
    const inicio = group.cursor_index ?? 0;

    // "Nao repetir produto" (no_repeat_daily): produto que ja saiu HOJE neste
    // grupo fica de fora ate a virada do dia em Brasilia. Mesmo todayBR que o teto
    // diario ja usa. So consulta o banco quando a flag esta ligada.
    const postadosHoje = new Set<string>();
    if (group.no_repeat_daily) {
      const { data: jaSairamHoje } = await sb.from("scheduled_posts")
        .select("product_id")
        .eq("group_id", group.id).eq("is_manual", false).eq("status", "sent")
        .gte("sent_at", todayBR + "T00:00:00Z");
      for (const r of jaSairamHoje ?? []) if (r?.product_id) postadosHoje.add(r.product_id);
    }

    let cursor = 0;
    let product: any = null;
    let nextCursor = inicio;
    let msg = "";
    let bloqueadoPorCredencial = false, puladoPorRepeticao = 0;
    // v71: estado do link oficial do ML neste grupo (null = ainda nao conferido).
    let mlOficialPossivel: boolean | null = null, mlCookieGrupo = "", mlTagGrupo = "";
    let mlSemLinkOficial = 0, linkMlOficial = "";

    if (extraEscolhido) {
      // Extra nao consome produto nem anda o cursor -- so ocupa a vaga desta
      // rodada nos mesmos canais (WA grupos/canais, Telegram) do post normal.
      product = { id: null, image_url: null };
      msg = extraEscolhido.conteudo;
      nextCursor = inicio;
    } else if (cupomEscolhido) {
      // Cupom tambem nao consome produto nem anda o cursor.
      product = { id: null, image_url: cupomEscolhido.imagem };
      msg = cupomEscolhido.texto;
      nextCursor = inicio;
    } else {
      // Loop ligado varre a lista inteira a partir do cursor, dando a volta.
      // Loop desligado varre so o que falta do cursor ate o fim -- sem dar a
      // volta, que e o "parar no fim". Com o cursor ja alem do fim a varredura e
      // vazia e o grupo simplesmente nao posta.
      const varredura = loop ? total : Math.max(0, total - inicio);
      for (let i = 0; i < varredura; i++) {
        const idx = loop ? (inicio + i) % total : inicio + i;
        const candidato = products[idx];
        const src = candidato.source ?? "";
        if (LOJAS_QUE_EXIGEM_CREDENCIAL.has(src) && !lojasComCredencial.has(src)) {
          console.warn(`[BLOQUEADO] grupo=${group.id} source=${src}`);
          bloqueadoPorCredencial = true; totalBlocked++; continue;
        }
        if (postadosHoje.has(candidato.id)) { puladoPorRepeticao++; totalRepetidos++; continue; }
        // v71: Mercado Livre so entra com o meli.la oficial ja gerado. Gera
        // AQUI, na escolha, para poder pular para o proximo produto quando nao
        // sai — ficar parado no item de ML travaria o grupo inteiro.
        if (src === "mercado_livre") {
          if (mlOficialPossivel === null) {
            const { data: prof } = await sb.from("profiles").select("ml_session_cookie").eq("id", group.user_id).maybeSingle();
            mlCookieGrupo = String(prof?.ml_session_cookie || "").trim();
            mlTagGrupo = String(credsMap["mercado_livre"]?.["Etiqueta ML"] || "").trim();
            mlOficialPossivel = !!(mlCookieGrupo && mlTagGrupo);
          }
          const original = String(candidato.original_url || candidato.affiliate_url || "");
          const nativo = mlOficialPossivel && original ? await gerarLinkNativoML(original, mlCookieGrupo, mlTagGrupo) : null;
          if (!nativo) {
            // Cookie vencido falha igual para todos os itens: nao insiste.
            mlOficialPossivel = false;
            mlSemLinkOficial++; totalBlocked++;
            console.warn(`[ML][sem-link-oficial] grupo=${group.id} produto=${candidato.id} — pulado (sem cookie/Etiqueta ML, cookie vencido ou item recusado pelo ML)`);
            continue;
          }
          linkMlOficial = nativo;
        }
        cursor = idx; product = candidato; break;
      }

      if (!product) {
        totalSkipped++;
        // Credencial faltando continua sendo FALHA visivel: o usuario tem o que
        // consertar. Lista que acabou (loop desligado) ou dia ja cumprido (nao
        // repetir) nao sao falha de ninguem -- ficam quietos, como o gate de
        // horario ja fica.
        if (mlSemLinkOficial > 0 && !bloqueadoPorCredencial) {
          await sb.from("scheduled_posts").insert({ user_id:group.user_id, group_id:group.id, product_id:products[0].id, status:"failed", scheduled_for:now.toISOString(), sent_at:null, is_manual:false, error:"Mercado Livre: não consegui gerar o link oficial (meli.la). Atualize o cookie e a Etiqueta ML em Config Afiliados — o ML não paga comissão de link encurtado ou montado à mão." });
        } else if (bloqueadoPorCredencial) {
          await sb.from("scheduled_posts").insert({ user_id:group.user_id, group_id:group.id, product_id:products[0].id, status:"failed", scheduled_for:now.toISOString(), sent_at:null, is_manual:false, error:"Nenhum produto pôde ser postado: configure suas credenciais." });
        } else if (puladoPorRepeticao > 0) {
          console.log(`[NAO-REPETIR] grupo=${group.id} todos os ${puladoPorRepeticao} produtos elegiveis ja sairam hoje`);
        } else {
          console.log(`[FIM-DA-LISTA] grupo=${group.id} cursor=${inicio} total=${total} — Post em Loop desligado, aguardando produto novo`);
        }
        continue;
      }

      // Sem Loop o cursor NAO da a volta: ele para em total, e e isso que segura
      // o rodizio ate entrar produto novo. Com Loop, % total recomeca do 1o.
      nextCursor = loop ? (cursor + 1) % total : cursor + 1;
      // 1º regenera a afiliação com as credenciais ATUAIS (tenta o link nativo da
      // Shopee primeiro), 2º encurta com o user_id do dono — exceto quando já é o
      // link nativo, que sai "cru", sem passar pelo encurtador próprio.
      // v71: ML chega aqui so com o meli.la oficial ja gerado na escolha, e sai
      // "cru". Nunca passa pelo linkFinalDoProduto (matt_*) nem pelo /r/.
      if (product.source === "mercado_livre") {
        product.affiliate_url = linkMlOficial;
      } else {
        const linkFinal = await linkFinalDoProduto(product, credsMap);
        product.affiliate_url = ehLinkNativoLoja(linkFinal) ? linkFinal : await encurtarLink(sb, group.user_id, linkFinal, montarOg(product));
      }
      msg = montarTexto(product);
    }
    let groupSent = 0, groupFailed = 0;
    const falhas: string[] = [];
    // v72: falha que nao e do produto (sem conexao, sessao caida, conexao
    // vinculada desconectada). Nesse caso o cursor nunca avanca — ver P125 abaixo.
    let falhaDeInfra = false;

    if (ENGINE_URL) {
      // MULTI-CONEXÃO (03/09). Até aqui isto era `.maybeSingle()` sem limite:
      // com DUAS instâncias conectadas o PostgREST não devolve a primeira, ele
      // devolve ERRO (PGRST116) — `instance` vinha null e o disparo do usuário
      // parava inteiro, com "nenhuma instância conectada" na cara de quem tinha
      // duas. Era a trava real que impedia o plano de valer.
      // Quem dispara é a conexão PRINCIPAL (`is_primary`, uma por usuário por
      // índice único parcial); `created_at` desempata quando nenhuma está
      // marcada.
      const { data: instance } = await sb.from("whatsapp_instances")
        .select("id, phone")
        .eq("user_id", group.user_id)
        .eq("status", "connected")
        .order("is_primary", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(1)
        .maybeSingle();
      if (!instance) {
        falhas.push("WhatsApp: nenhuma instância conectada — repareie o aparelho");
        groupFailed++;
        falhaDeInfra = true;
      } else {
        const phoneClean = instance.phone.replace(/\D/g, "");
        let sessaoMorta = false;

        const derrubarInstancia = async (detalhe: string) => {
          sessaoMorta = true;
          falhaDeInfra = true;
          await sb.from("whatsapp_instances")
            .update({ status: "disconnected", idle_since: now.toISOString(), disconnect_requested_at: now.toISOString() })
            .eq("id", instance.id);
          instanciasDerrubadas.push(instance.phone);
          falhas.push(`WhatsApp ${instance.phone}: sessão caiu no wa-engine — marcada como desconectada. Repareie o QR Code. (${detalhe.slice(0,120)})`);
        };

        // ROTEAMENTO POR DESTINO (fatia 2, REVISAO 129, 03/09): grupo vinculado a
        // uma conexao especifica (whatsapp_groups.instance_id, tela Editar Grupo
        // -> Distribuicao) dispara por ELA, nao pela principal. instance_id nulo
        // (todo grupo vinculado antes desta revisao) segue exatamente o caminho
        // de antes -- phoneClean da principal, mesmo `sessaoMorta` compartilhado.
        const { data: waGroups } = await sb.from("whatsapp_groups").select("group_jid, name, instance_id").eq("niche_group_id", group.id);
        const idsOutraConexaoGrupos = [...new Set((waGroups ?? []).map(g => g.instance_id).filter((id): id is string => !!id && id !== instance.id))];
        const outrasInstanciasGrupos = idsOutraConexaoGrupos.length
          ? new Map(((await sb.from("whatsapp_instances").select("id, phone, status").in("id", idsOutraConexaoGrupos)).data ?? []).map(i => [i.id, i]))
          : new Map<string, { id: string; phone: string; status: string }>();
        const jaDerrubadaNestaVolta = new Set<string>(); // evita marcar a mesma conexao secundaria 2x nesta rodada de grupos
        for (const wg of waGroups ?? []) {
          if (!wg.group_jid) { falhas.push(`WA grupo "${wg.name ?? "?"}": sem group_jid`); groupFailed++; continue; }
          const rotulo = `WA grupo "${wg.name ?? wg.group_jid}"`;
          const outraConexao = wg.instance_id && wg.instance_id !== instance.id ? outrasInstanciasGrupos.get(wg.instance_id) : null;
          if (outraConexao) {
            if (outraConexao.status !== "connected") {
              falhas.push(`${rotulo}: a conexão vinculada (${outraConexao.phone}) está desconectada`);
              groupFailed++;
              falhaDeInfra = true;
              continue;
            }
            const telOutra = outraConexao.phone.replace(/\D/g, "");
            try {
              const r = await fetchWithTimeout(`${ENGINE_URL}/send-group`, { method:"POST", headers:{"content-type":"application/json",authorization:`Bearer ${ENGINE_TOKEN}`}, body:JSON.stringify({ sessionPhone:telOutra, groupId:wg.group_jid, text:msg, imageUrl:product.image_url||undefined, userId:group.user_id }) }, ENGINE_TIMEOUT_MS);
              if (!r.ok) {
                const corpo = await lerCorpo(r);
                groupFailed++;
                if (ehSessaoMorta(r.status, corpo) && !jaDerrubadaNestaVolta.has(outraConexao.id)) {
                  jaDerrubadaNestaVolta.add(outraConexao.id);
                  await sb.from("whatsapp_instances").update({ status: "disconnected", idle_since: now.toISOString(), disconnect_requested_at: now.toISOString() }).eq("id", outraConexao.id);
                  instanciasDerrubadas.push(outraConexao.phone);
                  falhas.push(`WhatsApp ${outraConexao.phone}: sessão caiu no wa-engine — marcada como desconectada. Repareie o QR Code. (${corpo.slice(0,120)})`);
                } else { const d = `${rotulo}: HTTP ${r.status} — ${corpo.slice(0,160)}`; console.error(`[WA-GRUPO] ${d}`); falhas.push(d); }
                continue;
              }
              groupSent++;
            } catch(e) { const d = descreverExcecao(rotulo, e); console.error(`[WA-GRUPO] ${d}`); falhas.push(d); groupFailed++; }
            continue;
          }
          if (sessaoMorta) { groupFailed++; continue; }
          try {
            const r = await fetchWithTimeout(`${ENGINE_URL}/send-group`, { method:"POST", headers:{"content-type":"application/json",authorization:`Bearer ${ENGINE_TOKEN}`}, body:JSON.stringify({ sessionPhone:phoneClean, groupId:wg.group_jid, text:msg, imageUrl:product.image_url||undefined, userId:group.user_id }) }, ENGINE_TIMEOUT_MS);
            if (!r.ok) {
              const corpo = await lerCorpo(r);
              groupFailed++;
              if (ehSessaoMorta(r.status, corpo)) { await derrubarInstancia(corpo); }
              else { const d = `${rotulo}: HTTP ${r.status} — ${corpo.slice(0,160)}`; console.error(`[WA-GRUPO] ${d}`); falhas.push(d); }
              continue;
            }
            groupSent++;
          } catch(e) { const d = descreverExcecao(rotulo, e); console.error(`[WA-GRUPO] ${d}`); falhas.push(d); groupFailed++; }
        }

        const { data: waChannels } = await sb.from("whatsapp_channels").select("channel_whatsapp_id, channel_link").eq("niche_group_id", group.id);
        for (const ch of waChannels ?? []) {
          const channelId = ch.channel_whatsapp_id || ch.channel_link;
          if (!channelId) continue;
          if (sessaoMorta) { groupFailed++; continue; }
          const rotulo = `WA canal "${channelId}"`;
          try {
            const r = await fetchWithTimeout(`${ENGINE_URL}/send`, { method:"POST", headers:{"content-type":"application/json",authorization:`Bearer ${ENGINE_TOKEN}`}, body:JSON.stringify({ sessionPhone:phoneClean, channelId, text:msg, imageUrl:product.image_url||undefined, userId:group.user_id }) }, ENGINE_TIMEOUT_MS);
            if (!r.ok) {
              const corpo = await lerCorpo(r);
              groupFailed++;
              if (ehSessaoMorta(r.status, corpo)) { await derrubarInstancia(corpo); }
              else { const d = `${rotulo}: HTTP ${r.status} — ${corpo.slice(0,160)}`; console.error(`[WA-CANAL] ${d}`); falhas.push(d); }
              continue;
            }
            groupSent++;
          } catch(e) { const d = descreverExcecao(rotulo, e); console.error(`[WA-CANAL] ${d}`); falhas.push(d); groupFailed++; }
        }
      }
    }

    const { data: tgChannels } = await sb.from("telegram_channels").select("chat_id, username").eq("niche_group_id", group.id);
    for (const tg of tgChannels ?? []) {
      const chatId = tg.chat_id || tg.username; if (!chatId) continue;
      const rotulo = `Telegram "${chatId}"`;
      try {
        const payload: Record<string,unknown> = { action:"send", chat_id: chatId, text: msg };
        if (product.image_url) payload.image_url = product.image_url;
        const r = await fetchWithTimeout(`${SUPABASE_URL}/functions/v1/telegram-send`, { method:"POST", headers:{"content-type":"application/json",authorization:`Bearer ${SERVICE_ROLE}`}, body:JSON.stringify(payload) });
        if (!r.ok) { const corpo = await lerCorpo(r); const d = `${rotulo}: HTTP ${r.status} — ${corpo.slice(0,160)}`; console.error(`[TG] ${d}`); falhas.push(d); groupFailed++; continue; }
        const d = await r.json();
        if (!d.ok && !d.success) { const t = `${rotulo}: ${String(d.error ?? "telegram error").slice(0,160)}`; console.error(`[TG] ${t}`); falhas.push(t); groupFailed++; continue; }
        groupSent++;
      } catch(e) { const d = descreverExcecao(rotulo, e); console.error(`[TG] ${d}`); falhas.push(d); groupFailed++; }
    }

    const erroDetalhado = groupFailed > 0
      ? `${groupFailed} canais falharam — ${falhas.join(" | ")}`.slice(0, 1000)
      : null;

    await sb.from("scheduled_posts").insert({ user_id:group.user_id, group_id:group.id, product_id:product.id, status:groupSent>0?"sent":"failed", scheduled_for:now.toISOString(), sent_at:groupSent>0?now.toISOString():null, is_manual:false, error:erroDetalhado });

    // ── EXTRAS: contabilidade so quando de fato saiu em algum canal ──────────
    if (groupSent > 0 && cupomEscolhido) {
      await sb.from("coupon_captures")
        .update({ status: "sent", sent_at: now.toISOString(), error: null })
        .eq("id", cupomEscolhido.id);
    }
    if (groupSent > 0 && !cupomEscolhido) {
      if (extraEscolhido) {
        // O extra que acabou de sair zera o proprio contador e marca a data
        // (horario_fixo usa a data pra nao repetir no mesmo dia; a_cada_posts
        // ignora last_sent_date, mas gravar nao atrapalha).
        await sb.from("niche_group_extras")
          .update({ posts_desde_ultimo: 0, last_sent_at: now.toISOString(), last_sent_date: todayBR })
          .eq("id", extraEscolhido.id);
      } else {
        // Produto normal saiu: anda o contador de todo extra "a cada X posts"
        // ativo deste grupo -- e o gatilho dele.
        try {
          const { data: extrasContagem } = await sb.from("niche_group_extras")
            .select("id, posts_desde_ultimo")
            .eq("niche_group_id", group.id).eq("ativo", true).eq("modo_gatilho", "a_cada_posts");
          for (const ex of extrasContagem ?? []) {
            await sb.from("niche_group_extras").update({ posts_desde_ultimo: (ex.posts_desde_ultimo ?? 0) + 1 }).eq("id", ex.id);
          }
        } catch (e) { console.warn(`[EXTRAS] falha ao andar contador grupo=${group.id}: ${e instanceof Error ? e.message : String(e)}`); }
      }
    }

    // ── v24 (P125): rodada que nao enviou nada nao consome o intervalo ───────
    // A linha `failed` acima ja esta gravada, entao ela entra na contagem de
    // falhas consecutivas -- por isso o corte e `< RETRY_STRIKES` e nao `<=`.
    // A consulta so acontece quando a rodada falhou, que e o caso raro.
    const falhouTudo = groupSent === 0 && groupFailed > 0;
    let cursorFinal = nextCursor;
    let carimbo = now.toISOString();
    if (falhouTudo) {
      let consecutivas = 1;
      try {
        const { data: ultimas } = await sb.from("scheduled_posts")
          .select("status").eq("group_id", group.id).eq("is_manual", false)
          .order("created_at", { ascending: false }).limit(RETRY_STRIKES + 1);
        consecutivas = 0;
        for (const r of ultimas ?? []) { if (r?.status === "failed") consecutivas++; else break; }
      } catch (e) {
        // Sem a contagem nao da pra decidir com seguranca: cai no comportamento
        // da v23 (intervalo cheio), que e o conservador.
        console.warn(`[P125] nao consegui contar falhas do grupo=${group.id}: ${e instanceof Error ? e.message : String(e)}`);
        consecutivas = RETRY_STRIKES;
      }
      if (consecutivas < RETRY_STRIKES) {
        // Produto que nao saiu continua sendo o proximo da fila.
        cursorFinal = group.cursor_index ?? 0;
        // Carimbo para tras: o gate `Date.now() - lastPost < intervalMs` volta a
        // liberar em RETRY_GAP_MIN minutos. Nunca para a FRENTE -- se o
        // intervalo for menor que RETRY_GAP_MIN, o recuo e zero e o
        // comportamento e o de sempre.
        const intervalMs = (group.interval_minutes ?? 10) * 60 * 1000;
        const recuo = Math.max(0, intervalMs - RETRY_GAP_MIN * 60 * 1000);
        carimbo = new Date(now.getTime() - recuo).toISOString();
        totalRetentativas++;
        console.log(`[P125] grupo=${group.id} falhou (${consecutivas}/${RETRY_STRIKES}) — cursor mantido em ${cursorFinal}, nova tentativa em ~${RETRY_GAP_MIN} min`);
      } else {
        console.log(`[P125] grupo=${group.id} ja falhou ${consecutivas}x seguidas — voltando ao intervalo normal`);
      }
      // v72: falha de infraestrutura nunca consome produto, nem depois das 3
      // tentativas. MEDIDO em 08/12: na queda do WhatsApp (01/12 a 08/12) o
      // cursor andou a cada rodada falhada e 6 grupos com Loop desligado
      // chegaram ao fim da lista sem postar nada.
      if (falhaDeInfra) cursorFinal = group.cursor_index ?? 0;
    }
    // v22/v29: "Excluir automaticamente após postar" (niche_groups.delete_after_post).
    // So apaga em post que de fato saiu (groupSent>0) -- falha em todos os canais
    // nao consome o produto. product_id em scheduled_posts e clone_posts e
    // "on delete set null", entao o historico (inclusive a linha que acabou de
    // ser inserida acima) sobrevive com product_id nulo; so o produto some do
    // rodizio. Roda ANTES do update de cursor_index (v29) porque o valor final
    // do cursor depende de a exclusao ter acontecido ou nao -- ver P123 acima.
    if (group.delete_after_post && groupSent > 0 && !extraEscolhido && !cupomEscolhido) {
      if (total > 1) {
        const { error: eDel } = await sb.from("products").delete().eq("id", product.id);
        if (eDel) {
          console.warn(`[EXCLUIR-APOS-POSTAR] grupo=${group.id} produto=${product.id} falhou: ${eDel.message}`);
        } else if (cursorFinal > cursor) {
          // P123: sem isso, o produto que deslizou pra cobrir o buraco do
          // apagado e pulado inteiro no proximo disparo.
          cursorFinal = Math.max(0, cursorFinal - 1);
        }
      } else {
        // v29: reserva minima -- e o ultimo produto do grupo, fica guardado
        // (e continua sendo repostado no rodizio normal) ate um produto novo
        // entrar. So volta a ser apagavel quando total>1 de novo.
        console.log(`[EXCLUIR-APOS-POSTAR] grupo=${group.id} mantido — reserva minima (ultimo produto do grupo)`);
      }
    }
    await sb.from("niche_groups").update({ cursor_index:cursorFinal, last_post_at:carimbo }).eq("id", group.id);
    totalSent += groupSent; totalFailed += groupFailed;
  }

  return new Response(JSON.stringify({ groups:groups.length, sent:totalSent, failed:totalFailed, skipped:totalSkipped, blocked:totalBlocked, pulados_expirados:totalExpirados, pulados_agendados:totalAgendados, pulados_vencidos:totalVencidos, pulados_repetidos:totalRepetidos, retry_rapido:totalRetentativas, instancias_derrubadas:instanciasDerrubadas }), { headers:{"content-type":"application/json"} });
});
