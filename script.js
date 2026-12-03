/* ==========================================================================
   NORTE AI — INTERATIVIDADE & ANIMAÇÕES
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderAndScroll();
  initMobileMenu();
  initArchitectureSwitch();
  initCapabilitiesFilter();
  initConsolePreview();
  initCountersAndReveal();
  initDiagnosticForm();
});

/* 1. Barra de progresso e estado do header */
function initHeaderAndScroll() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");

  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", y > 28);
    }
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* 2. Menu mobile */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
}

/* 3. Comparador Seção 01: Operação Fragmentada vs Arquitetura NORTE */
function initArchitectureSwitch() {
  const stage = document.getElementById("archStage");
  const buttons = document.querySelectorAll("[data-arch-mode]");
  if (!stage || !buttons.length) return;

  const badge = document.getElementById("archCoreBadge");
  const title = document.getElementById("archCoreTitle");
  const desc = document.getElementById("archCoreDesc");
  const m1 = document.getElementById("archMetric1");
  const m2 = document.getElementById("archMetric2");
  const m3 = document.getElementById("archMetric3");

  const states = {
    fragmented: {
      badge: "SEM INTEGRAÇÃO CENTRAL",
      title: "Silos de Dados & Retrabalho Manual",
      desc: "Informações circulam por e-mail e planilhas desconectadas. Indicadores chegam com atraso e dependem de consolidação humana.",
      m1: "Parcial / Divergente",
      m2: "Reativa (D+15 / D+30)",
      m3: "Manual e repetitiva",
    },
    integrated: {
      badge: "ARQUITETURA NORTE AI",
      title: "Data Hub, Automação & BI em Tempo Real",
      desc: "Sistemas conectados via API, agentes executando rotinas operacionais e painel gerencial único para decisão rápida e rastreável.",
      m1: "Única e auditável",
      m2: "Preditiva (Tempo real)",
      m3: "Orquestrada por IA",
    },
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.archMode;
      const cfg = states[mode];
      if (!cfg) return;

      stage.dataset.mode = mode;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      badge.textContent = cfg.badge;
      title.textContent = cfg.title;
      desc.textContent = cfg.desc;
      m1.textContent = cfg.m1;
      m2.textContent = cfg.m2;
      m3.textContent = cfg.m3;
    });
  });
}

/* 4. Filtro por área nas 6 capacidades (Seção 02) */
function initCapabilitiesFilter() {
  const tabs = document.querySelectorAll("[data-dept]");
  const cards = document.querySelectorAll("[data-cap]");
  if (!tabs.length || !cards.length) return;

  const copyByDept = {
    geral: {
      "01": ["AUTOMAÇÃO", "Agentes inteligentes e automações executam triagem de solicitações, lançamentos, conferências e rotinas repetitivas com rastreabilidade completa."],
      "02": ["INTEGRAÇÃO", "Conectamos ERP, CRM, gateways financeiros, planilhas legadas e APIs externas em uma camada única de dados confiável."],
      "03": ["ENGENHARIA", "Quando softwares de prateleira engessam o processo, criamos sistemas internos, portais e ferramentas sob medida para a regra do seu negócio."],
      "04": ["BUSINESS INTELLIGENCE", "Painéis executivos atualizados automaticamente substituem dezenas de planilhas, evidenciando margens, custos, prazos e gargalos."],
      "05": ["ANÁLISE AVANÇADA", "Modelos analíticos detectam desvios de custo, sazonalidades, risco de ruptura ou oportunidades ocultas no histórico da empresa."],
      "06": ["ESTRATÉGIA", "Simulações de cenário e leitura executiva assistida por IA dão segurança à liderança para alocar recursos e escalar com controle."],
    },
    operacoes: {
      "01": ["OPERAÇÕES", "Distribuição automática de ordens de serviço, conferência documental por IA e alertas imediatos de atraso em fila."],
      "02": ["OPERAÇÕES", "Sincronização em tempo real entre chão de operação, estoque, logística e sistema de faturamento."],
      "03": ["OPERAÇÕES", "Aplicações internas de checklist, apontamento de produção e controle de SLA feitas sob medida para a equipe de campo."],
      "04": ["OPERAÇÕES", "Visão diária de capacidade ociosa, tempo médio de atendimento, retrabalho e produtividade por unidade."],
      "05": ["OPERAÇÕES", "Identificação automática de etapas onde pedidos travam ou geram custo extra recorrente."],
      "06": ["OPERAÇÕES", "Planejamento de escala de equipe e demanda operacional baseado em histórico real e sazonalidade."],
    },
    financeiro: {
      "01": ["FINANCEIRO", "Leitura automática de notas fiscais, conciliação bancária, cobrança estruturada e classificação de despesas."],
      "02": ["FINANCEIRO", "Integração direta entre bancos, adquirentes, ERP contábil e centros de custo sem exportação de CSV."],
      "03": ["FINANCEIRO", "Portais de aprovação de compras e alçadas financeiras alinhados exatamente às políticas da diretoria."],
      "04": ["FINANCEIRO", "DRE gerencial automatizada, fluxo de caixa diário e margem real por produto, contrato ou cliente."],
      "05": ["FINANCEIRO", "Detecção precoce de desvios orçamentários, inadimplência recorrente e erosão de margem."],
      "06": ["FINANCEIRO", "Simulações de caixa e sensibilidade de custos para orientar investimentos e metas de rentabilidade."],
    },
    comercial: {
      "01": ["COMERCIAL", "Qualificação inicial de leads, atualização automática do CRM após reuniões e follow-ups inteligentes."],
      "02": ["COMERCIAL", "Unificação de marketing, CRM, propostas e faturamento para enxergar o retorno real de cada canal."],
      "03": ["COMERCIAL", "Geradores sob medida de propostas técnicas e calculadoras de precificação integradas à margem da empresa."],
      "04": ["COMERCIAL", "Funil executivo com taxa de conversão por etapa, ciclo de venda, ticket médio e previsão de receita."],
      "05": ["COMERCIAL", "Identificação de clientes com maior potencial de recompra, expansão ou risco silencioso de churn."],
      "06": ["COMERCIAL", "Direcionamento de metas, território e mix de oferta com base em rentabilidade líquida — não apenas volume."],
    },
    diretoria: {
      "01": ["DIRETORIA", "Resumos executivos automáticos entregues diariamente com os eventos críticos que exigem atenção da liderança."],
      "02": ["DIRETORIA", "Fonte única da verdade conectando todas as unidades de negócio sem depender de consolidação manual da equipe."],
      "03": ["DIRETORIA", "Cockpits proprietários desenhados especificamente para a governança e os rituais de decisão da empresa."],
      "04": ["DIRETORIA", "Acompanhamento unificado de receita, margem, caixa, operação e metas estratégicas em uma única tela."],
      "05": ["DIRETORIA", "Leitura clara de onde a empresa gera valor e onde ineficiências estruturais consomem resultado."],
      "06": ["DIRETORIA", "Consultas estratégicas em linguagem natural sobre a própria base corporativa com governança e precisão."],
    },
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const dept = tab.dataset.dept;
      const dataset = copyByDept[dept];
      if (!dataset) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      cards.forEach((card) => {
        const id = card.dataset.cap;
        const [tag, text] = dataset[id];
        card.querySelector("[data-cap-tag]").textContent = tag;
        card.querySelector("[data-cap-desc]").textContent = text;
      });
    });
  });
}

/* 5. Preview Interativo do Console NORTE BI & Ops (Seção 03) */
function initConsolePreview() {
  const tabs = document.querySelectorAll("[data-view]");
  if (!tabs.length) return;

  const kpiVal1 = document.getElementById("kpiVal1");
  const kpiSub1 = document.getElementById("kpiSub1");
  const kpiVal2 = document.getElementById("kpiVal2");
  const kpiSub2 = document.getElementById("kpiSub2");
  const kpiVal3 = document.getElementById("kpiVal3");
  const kpiSub3 = document.getElementById("kpiSub3");
  const chartTitle = document.getElementById("chartTitle");
  const chartLine = document.getElementById("chartLine");
  const chartArea = document.getElementById("chartArea");
  const chartDots = document.getElementById("chartDots");
  const streamTitle = document.getElementById("streamTitle");
  const streamList = document.getElementById("streamList");

  const views = {
    exec: {
      kpis: [
        ["24,8%", "+3,2 p.p. após eliminação de retrabalho"],
        ["07 sistemas", "ERP, CRM, Bancos e Operação em base única"],
        ["186 h", "Rotinas executadas por fluxos automatizados"],
      ],
      chartTitle: "Evolução de Eficiência & Visibilidade Gerencial",
      pts: [
        [20, 135], [110, 124], [200, 112], [290, 88], [380, 62], [470, 42], [520, 28],
      ],
      streamTitle: "Fluxo Conectado em Execução",
      stream: [
        ["ATIVO", "Conciliação Financeira Automatizada", "ERP sincronizado com extratos bancários em D+0"],
        ["ATIVO", "Painel de Margem por Centro de Custo", "Atualização horária sem intervenção em planilhas"],
        ["ATIVO", "Alerta Preditivo de Gargalo Operacional", "Notificação automática para liderança acima do limite"],
      ],
    },
    auto: {
      kpis: [
        ["94,6%", "Precisão em triagem e classificação por IA"],
        ["1.420", "Fluxos executados automaticamente na semana"],
        ["< 12 seg", "Tempo médio entre gatilho e atualização no ERP"],
      ],
      chartTitle: "Volume de Processos Orquestrados sem Intervenção Manual",
      pts: [
        [20, 142], [110, 132], [200, 102], [290, 78], [380, 56], [470, 36], [520, 22],
      ],
      streamTitle: "Agentes & Integrações Ativas",
      stream: [
        ["AGENTE IA", "Leitura & Lançamento de Documentos Fiscais", "Extração estruturada e validação contra pedido de compra"],
        ["WEBHOOK", "Sincronização CRM → Contrato → Faturamento", "Zero redigitação entre equipe comercial e financeiro"],
        ["MONITOR", "Auditoria Contínua de Divergências", "Sinalização instantânea de exceções para aprovação humana"],
      ],
    },
    strat: {
      kpis: [
        ["3 cenários", "Projeções dinâmicas de caixa e capacidade"],
        ["98,2%", "Cobertura de dados auditáveis na diretoria"],
        ["D+0", "Tempo de resposta para análises executivas"],
      ],
      chartTitle: "Projeção de Capacidade Operacional vs. Demanda Prevista",
      pts: [
        [20, 128], [110, 116], [200, 98], [290, 82], [380, 68], [470, 48], [520, 34],
      ],
      streamTitle: "Radar de Inteligência Estratégica",
      stream: [
        ["ANÁLISE", "Elasticidade de Margem por Linha de Serviço", "Identificação de contratos com maior retorno líquido"],
        ["PREVISÃO", "Antecipação de Pico de Demanda Operacional", "Dimensionamento prévio de equipe com 30 dias de margem"],
        ["COPILOTO", "Consulta Executiva sobre Base Corporativa", "Respostas auditáveis sobre vendas, custos e inadimplência"],
      ],
    },
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.view;
      const data = views[key];
      if (!data) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });

      kpiVal1.textContent = data.kpis[0][0];
      kpiSub1.textContent = data.kpis[0][1];
      kpiVal2.textContent = data.kpis[1][0];
      kpiSub2.textContent = data.kpis[1][1];
      kpiVal3.textContent = data.kpis[2][0];
      kpiSub3.textContent = data.kpis[2][1];
      chartTitle.textContent = data.chartTitle;
      streamTitle.textContent = data.streamTitle;

      const linePath = data.pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
      const areaPath = `${linePath} L 520 155 L 20 155 Z`;
      chartLine.setAttribute("d", linePath);
      chartArea.setAttribute("d", areaPath);
      chartDots.innerHTML = data.pts
        .map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4"/>`)
        .join("");

      streamList.innerHTML = data.stream
        .map(
          ([badge, heading, sub]) => `
          <li>
            <span class="stream-status">${badge}</span>
            <div>
              <strong>${heading}</strong>
              <span>${sub}</span>
            </div>
          </li>`
        )
        .join("");
    });
  });
}

/* 6. Reveal no scroll & contadores da Seção 04 (Bone) */
function initCountersAndReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-count-target]");

  if (!("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const revealObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => revealObs.observe(el));

  const countObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.countTarget);
        const prefix = el.dataset.countPrefix || "";
        const suffix = el.dataset.countSuffix || "";
        const decimals = parseInt(el.dataset.countDecimal || "0", 10);
        const duration = 900;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          const formatted = decimals > 0
            ? current.toFixed(decimals).replace(".", ",")
            : Math.round(current).toString();
          el.textContent = `${prefix}${formatted}${suffix}`;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  counters.forEach((el) => countObs.observe(el));
}

/* 7. Formulário de Diagnóstico Estratégico (Seção 07) */
function initDiagnosticForm() {
  const challengeGroup = document.getElementById("challengeChips");
  const frontGroup = document.getElementById("frontChips");
  const form = document.getElementById("diagnosticForm");
  const errorEl = document.getElementById("formError");
  const confirmation = document.getElementById("formConfirmation");
  const confHeading = document.getElementById("confHeading");
  const confRec = document.getElementById("confRecommendation");
  const confSummary = document.getElementById("confSummary");
  const copyBtn = document.getElementById("copyBriefBtn");
  const resetBtn = document.getElementById("resetBriefBtn");
  const copyFeedback = document.getElementById("copyFeedback");

  if (!form || !challengeGroup || !frontGroup) return;

  // Seleção única no desafio principal
  challengeGroup.querySelectorAll(".select-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      challengeGroup.querySelectorAll(".select-chip").forEach((c) => c.classList.remove("is-selected"));
      chip.classList.add("is-selected");
    });
  });

  // Seleção múltipla nas frentes de atuação (garantindo ao menos 1 selecionada)
  frontGroup.querySelectorAll(".select-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const selectedCount = frontGroup.querySelectorAll(".select-chip.is-selected").length;
      if (chip.classList.contains("is-selected") && selectedCount === 1) return;
      chip.classList.toggle("is-selected");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.hidden = true;

    const name = document.getElementById("leadName").value.trim();
    const role = document.getElementById("leadRole").value.trim() || "Não informado";
    const company = document.getElementById("leadCompany").value.trim();
    const contact = document.getElementById("leadContact").value.trim();
    const notes = document.getElementById("leadNotes").value.trim() || "Sem observações adicionais.";

    if (!name || !company || !contact) {
      errorEl.textContent = "Por favor, preencha nome completo, empresa e um canal de contato (e-mail ou WhatsApp).";
      errorEl.hidden = false;
      return;
    }

    const challenge = challengeGroup.querySelector(".select-chip.is-selected")?.dataset.value || "";
    const fronts = Array.from(frontGroup.querySelectorAll(".select-chip.is-selected")).map(
      (c) => c.dataset.value
    );

    const recommendationMap = {
      "Informações fragmentadas entre sistemas":
        "Arquitetura inicial recomendada: Mapeamento de fontes + camada de integração via API e Data Hub central para unificar ERP, CRM e controles.",
      "Processos manuais e repetitivos":
        "Arquitetura inicial recomendada: Mapeamento de gargalos operacionais + implantação de automações e agentes inteligentes integrados ao fluxo atual.",
      "Falta de indicadores executivos em tempo real":
        "Arquitetura inicial recomendada: Estruturação de Inteligência Gerencial (BI) com consolidação automática de KPIs financeiros e operacionais.",
      "Necessidade de sistema interno sob medida":
        "Arquitetura inicial recomendada: Desenho técnico de aplicação proprietária aderente às regras da operação e integrada às bases existentes.",
    };

    confHeading.textContent = `Briefing estruturado para ${company}.`;
    confRec.textContent = recommendationMap[challenge] || "";
    confSummary.textContent = [
      "SOLICITAÇÃO DE DIAGNÓSTICO — NORTE AI",
      `Responsável: ${name} (${role})`,
      `Empresa: ${company}`,
      `Contato: ${contact}`,
      `Principal gargalo: ${challenge}`,
      `Frentes de interesse: ${fronts.join(" · ")}`,
      `Contexto: ${notes}`,
    ].join("\n");

    form.hidden = true;
    confirmation.hidden = false;
    copyFeedback.textContent = "";
  });

  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(confSummary.textContent);
      copyFeedback.textContent = "Resumo copiado para a área de transferência.";
    } catch {
      copyFeedback.textContent = "Selecione e copie o texto acima manualmente.";
    }
  });

  resetBtn?.addEventListener("click", () => {
    confirmation.hidden = true;
    form.hidden = false;
    copyFeedback.textContent = "";
  });
}

