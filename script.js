/**
 * PAJO TECNOLOGIA — EZPOINT WEB & RWTECH
 * Script Oficial de Treinamentos, Sincronização Dinâmica com o YouTube e Interatividade
 */

const PLAYLIST_ID = "PLVRRzSJdt2auVSiXtSTKkhodyjZAJZnKY";
const PLAYLIST_URL = `https://www.youtube.com/playlist?list=${PLAYLIST_ID}`;

// BASE OFICIAL DE VÍDEOS DA SÉRIE "EZPOINT WEB: DIRETO AO PONTO" (RWTECH)
const DEFAULT_VIDEOS = [
  {
    id: "CBVuQZ39h5Q",
    youtubeId: "CBVuQZ39h5Q",
    title: "EzPoint Web: Direto ao ponto - Preferências da Plataforma",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 15",
    author: "RwTech Oficial",
    published: "2025-08-19",
    directUrl: `https://www.youtube.com/watch?v=CBVuQZ39h5Q&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/CBVuQZ39h5Q/hqdefault.jpg",
    description: "Configurações essenciais de preferências do sistema EzPoint Web para adequar a plataforma às regras e rotinas da sua empresa.",
    keyPoints: [
      "Ajuste de preferências globais e operacionais do sistema.",
      "Definição de regras de tolerância, notificações e permissões.",
      "Personalização do comportamento da plataforma de ponto."
    ]
  },
  {
    id: "hwWQr4vnmOs",
    youtubeId: "hwWQr4vnmOs",
    title: "EzPoint Web: Direto ao ponto - Utilitários na Plataforma EzpointWeb",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 14",
    author: "RwTech Oficial",
    published: "2025-08-12",
    directUrl: `https://www.youtube.com/watch?v=hwWQr4vnmOs&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/hwWQr4vnmOs/hqdefault.jpg",
    description: "Aprenda a utilizar os recursos e utilitários da plataforma para otimizar rotinas administrativas e manutenção preventiva de dados.",
    keyPoints: [
      "Ferramentas práticas e atalhos úteis do painel EzPoint Web.",
      "Manutenção e verificação de integridade de dados de ponto.",
      "Agilização de processos cotidianos e rotinas do RH."
    ]
  },
  {
    id: "UnQdHV7eg6E",
    youtubeId: "UnQdHV7eg6E",
    title: "EzPoint Web: Direto ao ponto - Funções Secundárias do Cadastro no Sistema",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 13",
    author: "RwTech Oficial",
    published: "2025-07-29",
    directUrl: `https://www.youtube.com/watch?v=UnQdHV7eg6E&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/UnQdHV7eg6E/hqdefault.jpg",
    description: "Detalhes avançados no cadastro de colaboradores: cargos, centros de custo, dados complementares e parâmetros específicos.",
    keyPoints: [
      "Estruturação hierárquica, cargos e centros de custos.",
      "Campos complementares e documentação individual.",
      "Vinculação de funcionários a regras e tabelas de horários."
    ]
  },
  {
    id: "AeflJ-m5av4",
    youtubeId: "AeflJ-m5av4",
    title: "EzPoint Web: Direto ao ponto - Webserver do Relógio Blue",
    category: "relogios_hardware",
    categoryName: "Relógios & Hardware",
    duration: "Aula 12",
    author: "RwTech Oficial",
    published: "2025-07-22",
    directUrl: `https://www.youtube.com/watch?v=AeflJ-m5av4&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/AeflJ-m5av4/hqdefault.jpg",
    description: "Acesso e configuração do webserver interno do relógio de ponto Blue da RwTech para comunicação direta e em nuvem com o EzPoint Web.",
    keyPoints: [
      "Acesso à interface web interna do equipamento Blue da RwTech.",
      "Configuração de rede TCP/IP e comunicação em nuvem sem pendrive.",
      "Diagnóstico de status, coleta em tempo real e sincronização."
    ]
  },
  {
    id: "1z9gH5z4ZIM",
    youtubeId: "1z9gH5z4ZIM",
    title: "EzPoint Web: Direto ao ponto - Funções Secundárias da Plataforma",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 11",
    author: "RwTech Oficial",
    published: "2025-07-15",
    directUrl: `https://www.youtube.com/watch?v=1z9gH5z4ZIM&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/1z9gH5z4ZIM/hqdefault.jpg",
    description: "Exploração de ferramentas auxiliares, configurações de segurança e recursos que facilitam o dia a dia do operador de ponto.",
    keyPoints: [
      "Recursos extras do painel EzPoint Web para produtividade.",
      "Otimização de filtros, visualização e exportações rápidas.",
      "Controles adicionais de segurança da informação."
    ]
  },
  {
    id: "5BtErS0HWVE",
    youtubeId: "5BtErS0HWVE",
    title: "EzPoint Web: Direto ao ponto - Maneiras de Liberar o Funcionário Bater Ponto",
    category: "mobile_bater_ponto",
    categoryName: "Ponto Mobile & Liberações",
    duration: "Aula 10",
    author: "RwTech Oficial",
    published: "2025-07-08",
    directUrl: `https://www.youtube.com/watch?v=5BtErS0HWVE&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/5BtErS0HWVE/hqdefault.jpg",
    description: "Conheça todas as formas e modelos de liberação para marcação de ponto: aplicativo móvel, biometria facial, senha ou relógio físico.",
    keyPoints: [
      "Liberação por aplicativo individual ou corporativo em tablet/celular.",
      "Controle por cerca geográfica (GPS) e biometria facial com liveness.",
      "Definição flexível de regras por perfil, departamento ou filial."
    ]
  },
  {
    id: "H5eqwtvPaXU",
    youtubeId: "H5eqwtvPaXU",
    title: "EzPoint Web: Direto ao ponto - Funcionalidades do Aplicativo Mobile",
    category: "mobile_bater_ponto",
    categoryName: "Ponto Mobile & Liberações",
    duration: "Aula 09",
    author: "RwTech Oficial",
    published: "2025-07-01",
    directUrl: `https://www.youtube.com/watch?v=H5eqwtvPaXU&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/H5eqwtvPaXU/hqdefault.jpg",
    description: "Tour completo pelas funcionalidades do aplicativo de ponto mobile: registro, consulta de extrato, solicitação de ajustes e atestados.",
    keyPoints: [
      "Interface moderna e intuitiva para os colaboradores.",
      "Comprovante digital emitido instantaneamente após a marcação.",
      "Envio de justificativas de atrasos e atestados com foto pelo app."
    ]
  },
  {
    id: "LvjRaqgXuHg",
    youtubeId: "LvjRaqgXuHg",
    title: "EzPoint Web: Direto ao ponto - Processo de Fechamento no EzPointWeb",
    category: "fechamento_relatorios",
    categoryName: "Fechamento & Relatórios",
    duration: "Aula 08",
    author: "RwTech Oficial",
    published: "2025-06-24",
    directUrl: `https://www.youtube.com/watch?v=LvjRaqgXuHg&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/LvjRaqgXuHg/hqdefault.jpg",
    description: "Passo a passo seguro para o fechamento mensal da folha de ponto: conferência, cálculo de banco de horas, tratamentos e bloqueio de período.",
    keyPoints: [
      "Tratamento final de marcações faltantes ou ímpares.",
      "Apuração consolidada de horas normais, extras, faltas e DSR.",
      "Trava de segurança do período e exportação direta para a folha."
    ]
  },
  {
    id: "6NVZ7FXI4Ag",
    youtubeId: "6NVZ7FXI4Ag",
    title: "EzPoint Web: Direto ao ponto - Configurações Gerais de Preferências",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 07",
    author: "RwTech Oficial",
    published: "2025-06-17",
    directUrl: `https://www.youtube.com/watch?v=6NVZ7FXI4Ag&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/6NVZ7FXI4Ag/hqdefault.jpg",
    description: "Guia detalhado de parametrização das preferências da empresa no sistema para total conformidade com a CLT e acordos sindicais.",
    keyPoints: [
      "Definição de tolerâncias da CLT (10 minutos diários).",
      "Configuração de jornadas padrões e percentuais de adicionais.",
      "Prazos limites para solicitações de ajuste pelos funcionários."
    ]
  },
  {
    id: "D95CKGKNDaU",
    youtubeId: "D95CKGKNDaU",
    title: "EzPoint Web: Direto ao ponto - Gestão de Horários e Regras",
    category: "regras_horarios",
    categoryName: "Horários & Banco de Horas",
    duration: "Aula 06",
    author: "RwTech Oficial",
    published: "2025-06-10",
    directUrl: `https://www.youtube.com/watch?v=D95CKGKNDaU&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/D95CKGKNDaU/hqdefault.jpg",
    description: "Como criar e aplicar tabelas de horários fixos, flexíveis, escalas 12x36, 6x1 e associar regras sindicais aos colaboradores.",
    keyPoints: [
      "Criação de grades de horários fixos, flexíveis e escalas de revezamento.",
      "Parametrização automática de intervalos intra e interjornada.",
      "Atribuição de horários em lote por departamento ou função."
    ]
  },
  {
    id: "k-sHyC_-7vA",
    youtubeId: "k-sHyC_-7vA",
    title: "EzPoint Web: Direto ao ponto - Banco de Horas e Horas Extras",
    category: "regras_horarios",
    categoryName: "Horários & Banco de Horas",
    duration: "Aula 05",
    author: "RwTech Oficial",
    published: "2025-06-03",
    directUrl: `https://www.youtube.com/watch?v=k-sHyC_-7vA&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/k-sHyC_-7vA/hqdefault.jpg",
    description: "Configuração de porcentagens de horas extras (50%, 100%), regras de compensação de banco de horas e limites máximos diários.",
    keyPoints: [
      "Cálculo automático de banco de horas positivo e negativo.",
      "Configuração de tabelas de horas extras para dias úteis, folgas e feriados.",
      "Geração de extratos de compensação claros para os colaboradores."
    ]
  },
  {
    id: "BJbW_1SgEck",
    youtubeId: "BJbW_1SgEck",
    title: "EzPoint Web: Direto ao ponto - Relatórios Mais Usados no EzPoint Web",
    category: "fechamento_relatorios",
    categoryName: "Fechamento & Relatórios",
    duration: "Aula 04",
    author: "RwTech Oficial",
    published: "2025-05-27",
    directUrl: `https://www.youtube.com/watch?v=BJbW_1SgEck&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/BJbW_1SgEck/hqdefault.jpg",
    description: "Aprenda a gerar os principais relatórios: espelho de ponto, resumo de ocorrências, absenteísmo, banco de horas e arquivos fiscais AFD/AEJ.",
    keyPoints: [
      "Emissão do espelho de ponto individual ou consolidado por empresa.",
      "Relatórios de ocorrências, atrasos, faltas e absenteísmo.",
      "Exportação em PDF, planilhas Excel e arquivos fiscais da Portaria 671."
    ]
  },
  {
    id: "0kABlbuNR6I",
    youtubeId: "0kABlbuNR6I",
    title: "EzPoint Web: Direto ao ponto - Criação de Usuários Administradores",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 03",
    author: "RwTech Oficial",
    published: "2025-05-20",
    directUrl: `https://www.youtube.com/watch?v=0kABlbuNR6I&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/0kABlbuNR6I/hqdefault.jpg",
    description: "Como cadastrar novos gestores, supervisores e operadores no sistema definindo permissões específicas por setor ou filial.",
    keyPoints: [
      "Criação de perfis de acesso com permissões granulares.",
      "Acesso restrito para gestores visualizarem apenas sua equipe.",
      "Trilha de auditoria com histórico de todas as alterações feitas."
    ]
  },
  {
    id: "YwjnHrvAQIo",
    youtubeId: "YwjnHrvAQIo",
    title: "EzPoint Web: Direto ao ponto - Parametrização: Configure Seu Sistema de Ponto",
    category: "configuracao",
    categoryName: "Configurações & Parâmetros",
    duration: "Aula 02",
    author: "RwTech Oficial",
    published: "2025-05-13",
    directUrl: `https://www.youtube.com/watch?v=YwjnHrvAQIo&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/YwjnHrvAQIo/hqdefault.jpg",
    description: "Primeiros passos fundamentais na implantação do EzPoint Web: dados da empresa, estrutura organizacional e regras fundamentais.",
    keyPoints: [
      "Cadastro dos dados cadastrais da empresa e filiais (CNPJ).",
      "Definição da estrutura de departamentos e centros de custo.",
      "Boas práticas para início imediato e sem erros operacionais."
    ]
  },
  {
    id: "JYYoAlbLQkg",
    youtubeId: "JYYoAlbLQkg",
    title: "EzPoint Web: Direto ao ponto - Cálculos Noturnos do Espelho de Ponto",
    category: "regras_horarios",
    categoryName: "Horários & Banco de Horas",
    duration: "Aula 01",
    author: "RwTech Oficial",
    published: "2025-05-06",
    directUrl: `https://www.youtube.com/watch?v=JYYoAlbLQkg&list=${PLAYLIST_ID}`,
    thumbnail: "https://img.youtube.com/vi/JYYoAlbLQkg/hqdefault.jpg",
    description: "Como o sistema calcula automaticamente a hora noturna reduzida (52m30s), adicional noturno e prorrogação da jornada noturna.",
    keyPoints: [
      "Cálculo automático da hora noturna reduzida de 52min30s.",
      "Adicional noturno urbano e prorrogação após as 05h da manhã.",
      "Demonstração visual do cálculo direto no espelho de ponto."
    ]
  }
];

// LISTA ATUAL DE VÍDEOS EM MEMÓRIA (CARREGADA DO CACHE OU PADRÃO)
let currentVideos = loadCachedVideos();

function loadCachedVideos() {
  try {
    const cached = localStorage.getItem("pajo_rwtech_playlist_cache_v2");
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Erro ao carregar cache de vídeos:", e);
  }
  return [...DEFAULT_VIDEOS];
}

function saveCachedVideos(videos) {
  try {
    localStorage.setItem("pajo_rwtech_playlist_cache_v2", JSON.stringify(videos));
    localStorage.setItem("pajo_playlist_last_sync", new Date().toISOString());
  } catch (e) {
    console.warn("Erro ao salvar cache de vídeos:", e);
  }
}

// INICIALIZAÇÃO DA PÁGINA
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) window.lucide.createIcons();

  const yearEl = document.getElementById("yearVal");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initTheme();
  initVideoHub();
  initMobileDrawer();

  // Sincronização automática em segundo plano com o feed da Playlist do YouTube
  setTimeout(() => {
    syncYouTubePlaylist(false);
  }, 1200);
});

/* THEME */
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("pajo_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("pajo_theme", next);
      if (window.lucide) window.lucide.createIcons();
    });
  }
}

/* HELPER PARA CATEGORIZAR AUTOMATICAMENTE VÍDEOS NOVOS */
function autoCategorizeVideo(title, desc) {
  const text = `${title} ${desc}`.toLowerCase();

  if (text.includes("relógio") || text.includes("relogio") || text.includes("blue") || text.includes("hardware") || text.includes("webserver") || text.includes("rep")) {
    return { category: "relogios_hardware", categoryName: "Relógios & Hardware" };
  }
  if (text.includes("aplicativo") || text.includes("app") || text.includes("mobile") || text.includes("bater o ponto") || text.includes("facial") || text.includes("bater ponto")) {
    return { category: "mobile_bater_ponto", categoryName: "Ponto Mobile & Liberações" };
  }
  if (text.includes("fechamento") || text.includes("relatório") || text.includes("relatorio") || text.includes("espelho") || text.includes("folha")) {
    return { category: "fechamento_relatorios", categoryName: "Fechamento & Relatórios" };
  }
  if (text.includes("banco de horas") || text.includes("hora extra") || text.includes("noturno") || text.includes("escala") || text.includes("horário") || text.includes("horario")) {
    return { category: "regras_horarios", categoryName: "Horários & Banco de Horas" };
  }
  return { category: "configuracao", categoryName: "Configurações & Parâmetros" };
}

/* SINCRONIZAÇÃO EM TEMPO REAL COM A PLAYLIST DO YOUTUBE */
async function syncYouTubePlaylist(isManual = false) {
  const syncBtn = document.getElementById("syncPlaylistBtn");
  const syncStatus = document.getElementById("syncStatusText");
  const syncIcon = document.getElementById("syncIcon");

  if (syncIcon) syncIcon.classList.add("spinning");
  if (syncStatus) syncStatus.textContent = "Sincronizando com o YouTube...";

  const feedRssUrl = `https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST_ID}`;
  let fetchedItems = [];

  // Método 1: API rss2json (CORS safe, rápido e estruturado)
  try {
    const rss2jsonUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedRssUrl)}`;
    const res = await fetch(rss2jsonUrl, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data.status === "ok" && Array.isArray(data.items) && data.items.length > 0) {
        fetchedItems = data.items.map(item => {
          // Extrair ID do YouTube do link (ex: https://www.youtube.com/watch?v=CBVuQZ39h5Q)
          let vidId = "";
          if (item.link) {
            const match = item.link.match(/[?&]v=([^&#]+)/);
            if (match) vidId = match[1];
          }
          if (!vidId && item.guid) {
            const parts = item.guid.split(":");
            vidId = parts[parts.length - 1];
          }
          return {
            id: vidId,
            youtubeId: vidId,
            title: item.title || "Treinamento EzPoint Web",
            desc: item.description || "",
            published: item.pubDate || new Date().toISOString()
          };
        }).filter(v => v.youtubeId && v.youtubeId.length > 3);
      }
    }
  } catch (err) {
    console.warn("Método 1 rss2json falhou, tentando fallback...", err);
  }

  // Método 2: Fallback AllOrigins XML Parser (Caso rss2json falhe ou retorne incompleto)
  if (fetchedItems.length === 0) {
    try {
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(feedRssUrl)}`;
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.contents) {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data.contents, "text/xml");
          const entries = xmlDoc.querySelectorAll("entry");
          entries.forEach(entry => {
            const vidIdNode = entry.querySelector("videoId") || entry.getElementsByTagName("yt:videoId")[0];
            const titleNode = entry.querySelector("title");
            const descNode = entry.getElementsByTagName("media:description")[0];
            const pubNode = entry.querySelector("published");

            const vidId = vidIdNode ? vidIdNode.textContent.trim() : "";
            if (vidId) {
              fetchedItems.push({
                id: vidId,
                youtubeId: vidId,
                title: titleNode ? titleNode.textContent.trim() : "Treinamento EzPoint Web",
                desc: descNode ? descNode.textContent.trim() : "",
                published: pubNode ? pubNode.textContent.trim() : new Date().toISOString()
              });
            }
          });
        }
      }
    } catch (err2) {
      console.warn("Método 2 XML parser falhou:", err2);
    }
  }

  // Processar itens encontrados e atualizar o estado da aplicação
  let newVideosAdded = 0;
  if (fetchedItems.length > 0) {
    const existingIds = new Set(currentVideos.map(v => v.youtubeId));

    fetchedItems.forEach(item => {
      if (!existingIds.has(item.youtubeId)) {
        const catInfo = autoCategorizeVideo(item.title, item.desc);
        const newVideoObj = {
          id: item.youtubeId,
          youtubeId: item.youtubeId,
          title: item.title,
          category: catInfo.category,
          categoryName: catInfo.categoryName,
          duration: "Vídeo Novo",
          author: "RwTech Oficial",
          published: item.published,
          directUrl: `https://www.youtube.com/watch?v=${item.youtubeId}&list=${PLAYLIST_ID}`,
          thumbnail: `https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`,
          description: item.desc ? item.desc.slice(0, 180) + "..." : "Novo treinamento oficial da série EzPoint Web: Direto ao ponto disponibilizado pela RwTech no YouTube.",
          keyPoints: [
            "Conteúdo atualizado publicado no canal oficial da RwTech.",
            "Visualização em alta definição com passo a passo prático.",
            "Acesso aos recursos oficiais do software EzPoint Web."
          ]
        };

        // Adicionar novo vídeo no topo
        currentVideos.unshift(newVideoObj);
        existingIds.add(item.youtubeId);
        newVideosAdded++;
      }
    });

    saveCachedVideos(currentVideos);
  }

  if (syncIcon) syncIcon.classList.remove("spinning");

  const now = new Date();
  const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  if (syncStatus) {
    if (newVideosAdded > 0) {
      syncStatus.innerHTML = `<span class="sync-dot live"></span> Sincronizado: <strong>+${newVideosAdded} novos vídeos</strong> adicionados (${timeStr})`;
    } else {
      syncStatus.innerHTML = `<span class="sync-dot live"></span> Sincronizado com o YouTube (${timeStr}) &bull; <strong>${currentVideos.length} aulas</strong>`;
    }
  }

  // Re-renderizar vídeos na interface
  if (window.renderVideosGrid) {
    window.renderVideosGrid();
  }

  if (isManual) {
    showToastNotification(newVideosAdded > 0 
      ? `Playlist atualizada! ${newVideosAdded} novos vídeos carregados.` 
      : `Playlist sincronizada! Todos os ${currentVideos.length} vídeos estão atualizados.`);
  }
}

/* NOTIFICAÇÃO TOAST */
function showToastNotification(msg) {
  let toast = document.getElementById("toastNotify");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotify";
    toast.className = "pajo-toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle-2"></i> <span>${msg}</span>`;
  if (window.lucide) window.lucide.createIcons();
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

/* VIDEO HUB */
function initVideoHub() {
  const container = document.getElementById("videosContainer");
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearch");
  const tabs = document.querySelectorAll(".cat-tab");
  const countEl = document.getElementById("videoCountDisplay");
  const syncBtn = document.getElementById("syncPlaylistBtn");
  const openPlaylistModalBtn = document.getElementById("openPlaylistModalBtn");

  let activeCat = "all";
  let query = "";

  function render() {
    if (!container) return;

    const filtered = currentVideos.filter(v => {
      const matchCat = activeCat === "all" || v.category === activeCat;
      const matchQuery = query === "" ||
        v.title.toLowerCase().includes(query.toLowerCase()) ||
        v.description.toLowerCase().includes(query.toLowerCase()) ||
        v.categoryName.toLowerCase().includes(query.toLowerCase());

      return matchCat && matchQuery;
    });

    if (countEl) {
      countEl.innerHTML = `Exibindo <strong>${filtered.length}</strong> de ${currentVideos.length} aulas da playlist oficial RWTECH`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="v-empty">
          <i data-lucide="search-x" class="empty-icon"></i>
          <p>Nenhuma aula encontrada para <strong>"${query}"</strong>.</p>
          <button class="btn btn-primary btn-sm" style="margin-top: 0.75rem;" onclick="resetSearch()">
            <i data-lucide="refresh-cw"></i> Ver Todas as Aulas
          </button>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    container.innerHTML = filtered.map(v => {
      return `
        <div class="video-card-item">
          <div class="v-thumb-box" onclick="openVideoPlayer('${v.id}')">
            <img src="${v.thumbnail}" alt="${v.title}" class="v-thumb-img" loading="lazy" onerror="this.src='https://img.youtube.com/vi/${v.youtubeId}/hqdefault.jpg'">
            <div class="v-play-mask">
              <div class="v-play-icon">
                <i data-lucide="play"></i>
              </div>
            </div>
            <span class="v-dur">${v.duration}</span>
          </div>
          <div class="v-info">
            <span class="v-cat-tag">${v.categoryName}</span>
            <h3 class="v-title" onclick="openVideoPlayer('${v.id}')" title="${v.title}">${v.title}</h3>
            <p class="v-desc">${v.description}</p>
            <div class="v-foot">
              <span class="v-author"><i data-lucide="youtube"></i> ${v.author}</span>
              <button class="btn-play-card" onclick="openVideoPlayer('${v.id}')">
                <i data-lucide="play-circle"></i> Assistir Aula
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();
  }

  // Exportar para recarregar após sincronização
  window.renderVideosGrid = render;

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeCat = tab.getAttribute("data-cat");
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      query = e.target.value.trim();
      if (clearBtn) {
        if (query.length > 0) clearBtn.classList.add("show");
        else clearBtn.classList.remove("show");
      }
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      query = "";
      clearBtn.classList.remove("show");
      render();
      searchInput.focus();
    });
  }

  if (syncBtn) {
    syncBtn.addEventListener("click", () => {
      syncYouTubePlaylist(true);
    });
  }

  if (openPlaylistModalBtn) {
    openPlaylistModalBtn.addEventListener("click", () => {
      openFullPlaylistPlayer();
    });
  }

  window.resetSearch = function() {
    activeCat = "all";
    query = "";
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.classList.remove("show");
    tabs.forEach(t => {
      if (t.getAttribute("data-cat") === "all") t.classList.add("active");
      else t.classList.remove("active");
    });
    render();
  };

  render();
  initModal();
}

/* VIDEO MODAL PLAYER */
function initModal() {
  const modal = document.getElementById("videoModal");
  const closeBtn = document.getElementById("modalClose");
  const iframe = document.getElementById("videoPlayerFrame");

  window.openVideoPlayer = function(id) {
    const video = currentVideos.find(v => v.id === id || v.youtubeId === id);
    if (!video || !modal) return;

    document.getElementById("modalTag").textContent = video.categoryName;
    document.getElementById("modalTitle").textContent = video.title;
    document.getElementById("modalDesc").textContent = video.description;

    const bullets = document.getElementById("modalBullets");
    if (bullets && video.keyPoints) {
      bullets.innerHTML = `
        <strong>Tópicos abordados nesta aula:</strong>
        ${video.keyPoints.map(p => `<div>&bull; ${p}</div>`).join("")}
      `;
    }

    const ytLink = document.getElementById("modalYtLink");
    if (ytLink) {
      ytLink.href = video.directUrl || `https://www.youtube.com/watch?v=${video.youtubeId}&list=${PLAYLIST_ID}`;
    }

    // Carregar player com vídeo específico mantendo o contexto da playlist
    if (iframe) {
      iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&list=${PLAYLIST_ID}`;
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    if (window.lucide) window.lucide.createIcons();
  };

  window.openFullPlaylistPlayer = function() {
    if (!modal) return;

    document.getElementById("modalTag").textContent = "Playlist Completa RWTECH";
    document.getElementById("modalTitle").textContent = "Série EzPoint Web: Direto ao ponto (Playlist Oficial)";
    document.getElementById("modalDesc").textContent = "Assista a todas as aulas de capacitação em sequência no player oficial do YouTube com navegação por índice.";

    const bullets = document.getElementById("modalBullets");
    if (bullets) {
      bullets.innerHTML = `
        <strong>Conteúdos integrados nesta playlist:</strong>
        <div>&bull; Gestão de jornadas, escalas e tabelas de horários.</div>
        <div>&bull; Parametrização, preferências e criação de administradores.</div>
        <div>&bull; Aplicativo mobile com reconhecimento facial e cercas GPS.</div>
        <div>&bull; Fechamento de folha de ponto, banco de horas e relatórios.</div>
      `;
    }

    const ytLink = document.getElementById("modalYtLink");
    if (ytLink) {
      ytLink.href = PLAYLIST_URL;
    }

    if (iframe) {
      iframe.src = `https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&autoplay=1&rel=0`;
    }

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
    if (window.lucide) window.lucide.createIcons();
  };

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    if (iframe) iframe.src = "";
    document.body.style.overflow = "auto";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

/* MOBILE DRAWER */
function initMobileDrawer() {
  const toggle = document.getElementById("mobileToggle");
  const nav = document.getElementById("navLinks");
  const items = document.querySelectorAll(".nav-item");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    items.forEach(item => {
      item.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }
}

/* CONTACT FORM (ENVIO DIRETO PARA PAULOJSILVA@LIVE.COM) */
window.handleFormSubmit = async function(e) {
  e.preventDefault();

  const name = document.getElementById("formName").value.trim();
  const company = document.getElementById("formCompany").value.trim();
  const email = document.getElementById("formEmail") ? document.getElementById("formEmail").value.trim() : "";
  const phone = document.getElementById("formPhone").value.trim();
  const subject = document.getElementById("formSubject").value;
  const message = document.getElementById("formMessage") ? document.getElementById("formMessage").value.trim() : "";

  const submitBtn = document.getElementById("submitBtn");
  const submitBtnText = document.getElementById("submitBtnText");
  const statusBox = document.getElementById("formStatus");

  if (submitBtn) submitBtn.disabled = true;
  if (submitBtnText) submitBtnText.textContent = "Enviando mensagem...";
  if (statusBox) {
    statusBox.style.display = "none";
    statusBox.className = "form-status-box";
  }

  const payload = {
    _subject: `Novo Contato Site PAJO: ${name} - ${company}`,
    _template: "table",
    _captcha: "false",
    Nome: name,
    Empresa: company,
    Email: email,
    Telefone: phone,
    Interesse: subject,
    Mensagem: message || "Nenhuma mensagem adicional informada.",
    DataEnvio: new Date().toLocaleString("pt-BR")
  };

  try {
    const response = await fetch("https://formsubmit.co/ajax/paulojsilva@live.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      if (statusBox) {
        statusBox.className = "form-status-box success";
        statusBox.innerHTML = `
          <i data-lucide="check-circle-2"></i>
          <div>
            <strong>Mensagem enviada com sucesso!</strong>
            <p>Recebemos suas informações e entraremos em contato em breve através do e-mail <strong>${email}</strong> ou telefone.</p>
          </div>
        `;
        statusBox.style.display = "flex";
      }
      document.getElementById("leadForm").reset();
      showToastNotification("Mensagem enviada com sucesso para paulojsilva@live.com!");
    } else {
      throw new Error("Erro no servidor de envio");
    }
  } catch (err) {
    console.warn("Erro ao enviar por AJAX, oferecendo fallback:", err);
    if (statusBox) {
      statusBox.className = "form-status-box error";
      const mailtoLink = `mailto:paulojsilva@live.com?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(
        `Nome: ${name}\nEmpresa: ${company}\nEmail: ${email}\nTelefone: ${phone}\nInteresse: ${subject}\nMensagem: ${message}`
      )}`;
      statusBox.innerHTML = `
        <i data-lucide="alert-circle"></i>
        <div>
          <strong>Aviso no envio automático:</strong>
          <p>Você também pode enviar diretamente clicando no botão abaixo:</p>
          <a href="${mailtoLink}" class="btn btn-sm btn-outline" style="margin-top: 0.5rem; display: inline-flex;">
            <i data-lucide="mail"></i> Abrir no seu aplicativo de E-mail
          </a>
        </div>
      `;
      statusBox.style.display = "flex";
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
    if (submitBtnText) submitBtnText.textContent = "Enviar Mensagem para a PAJO";
    if (window.lucide) window.lucide.createIcons();
  }
};


/* CALCULADORA DE SIMULAÇÃO COMERCIAL (PROPOSTA PAJO TECNOLOGIA) */
const PRICING_CONFIG = {
  extraComodatoMonthly: 150.00,
  devicePurchasePrice: 1450.00,
  whatsappNumber: "5587996540551"
};

const PRICING_TIERS = [
  { max: 10, quickEmp: 10, label: "Até 10 funcionários", mobile: 110.00, multifacial: 260.00, patrimonio: 90.00, adhesion: 299.00 },
  { max: 20, quickEmp: 20, label: "11 a 20 funcionários", mobile: 135.00, multifacial: 285.00, patrimonio: 115.00, adhesion: 299.00 },
  { max: 30, quickEmp: 30, label: "21 a 30 funcionários", mobile: 165.00, multifacial: 315.00, patrimonio: 145.00, adhesion: 299.00 },
  { max: 50, quickEmp: 50, label: "De 31 a 50 funcionários", mobile: 220.00, multifacial: 370.00, patrimonio: 200.00, adhesion: 299.00 },
  { max: 80, quickEmp: 80, label: "De 51 a 80 funcionários", mobile: 280.00, multifacial: 430.00, patrimonio: 260.00, adhesion: 299.00 },
  { max: 100, quickEmp: 100, label: "De 81 a 100 funcionários", mobile: 330.00, multifacial: 480.00, patrimonio: 310.00, adhesion: 299.00 }
];

const PLAN_MODES = {
  mobile: {
    name: "Plano Mobile",
    shortDesc: "App Celular / Tablet (Selfie + GPS)",
    technology: "App Celular / Tablet (Selfie + GPS)",
    fidelity: "Sem fidelidade",
    fidelityShort: "Sem fidelidade",
    warranty: "Suporte remoto e WhatsApp",
    contactInterest: "Software EZPoint Web + App Mobile"
  },
  multifacial: {
    name: "Plano Multi-Facial",
    shortDesc: "Comodato • 1º aparelho incluído",
    technology: "Terminais Faciais (Comodato)",
    fidelity: "24 meses (exclusivo do comodato)",
    fidelityShort: "Fidelidade: 24 meses (comodato)",
    warranty: "Garantia total + Troca expressa",
    contactInterest: "Relógio de Ponto Físico RWTECH + Software"
  },
  patrimonio: {
    name: "Plano Patrimônio",
    shortDesc: "Aparelho próprio • só software",
    technology: "Terminais Faciais (Aparelho próprio)",
    fidelity: "Sem fidelidade",
    fidelityShort: "Sem fidelidade",
    warranty: "Garantia de 12 meses de fábrica no terminal",
    contactInterest: "Relógio de Ponto Físico RWTECH + Software"
  }
};

function formatBRL(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getTierForEmployees(employees) {
  if (employees > 100) {
    return {
      max: Infinity,
      quickEmp: 120,
      label: "Acima de 100 funcionários",
      isCustomQuote: true
    };
  }
  return PRICING_TIERS.find(t => employees <= t.max) || PRICING_TIERS[0];
}

let lastSimulationSummary = "";

window.calcPricing = function() {
  const empInput = document.getElementById("calcEmployees");
  const modeSelect = document.getElementById("calcMode");
  const devInput = document.getElementById("calcDevices");
  if (!empInput || !modeSelect || !devInput) return;

  const employees = Math.max(1, parseInt(empInput.value, 10) || 1);
  const mode = PLAN_MODES[modeSelect.value] ? modeSelect.value : "multifacial";
  const modeInfo = PLAN_MODES[mode];
  const tier = getTierForEmployees(employees);

  // Ajustar estado e limites do campo de aparelhos conforme a modalidade
  const devGroup = document.getElementById("calcDevicesGroup");
  const devLabel = document.getElementById("calcDevicesLabel");
  const devTag = document.getElementById("calcDevicesTag");
  const devNote = document.getElementById("calcDevicesNote");
  const devMinusBtn = document.getElementById("devMinusBtn");
  const devPlusBtn = document.getElementById("devPlusBtn");

  let devices = parseInt(devInput.value, 10);
  if (isNaN(devices) || devices < 0) devices = 0;

  if (mode === "mobile") {
    if (devGroup) devGroup.classList.add("is-disabled");
    devInput.disabled = true;
    if (devMinusBtn) devMinusBtn.disabled = true;
    if (devPlusBtn) devPlusBtn.disabled = true;
    if (devLabel) devLabel.innerHTML = `<i data-lucide="smartphone"></i> Aparelhos Faciais`;
    if (devTag) devTag.textContent = "Não utiliza";
    if (devNote) devNote.textContent = "No Plano Mobile, os colaboradores registram o ponto pelo aplicativo no celular ou tablet (Selfie + GPS), sem aparelho físico.";
  } else {
    if (devGroup) devGroup.classList.remove("is-disabled");
    devInput.disabled = false;
    if (devPlusBtn) devPlusBtn.disabled = false;

    if (mode === "multifacial") {
      if (devices < 1) {
        devices = 1;
        devInput.value = "1";
      }
      devInput.min = "1";
      if (devMinusBtn) devMinusBtn.disabled = devices <= 1;
      const extras = Math.max(0, devices - 1);
      if (devLabel) devLabel.innerHTML = `<i data-lucide="scan"></i> Total de Aparelhos Faciais`;
      if (devTag) devTag.textContent = extras === 0 ? "1º incluído" : `1º incluído + ${extras} extra${extras > 1 ? "s" : ""}`;
      if (devNote) devNote.textContent = "O 1º terminal facial já está incluído na mensalidade. Cada aparelho extra em comodato soma R$ 150,00/mês.";
    } else {
      devInput.min = "0";
      if (devMinusBtn) devMinusBtn.disabled = devices <= 0;
      if (devLabel) devLabel.innerHTML = `<i data-lucide="cpu"></i> Aparelhos Adquiridos (Compra)`;
      if (devTag) devTag.textContent = devices === 0 ? "Terminal já existente" : `${devices} aparelho${devices > 1 ? "s" : ""} à vista`;
      if (devNote) devNote.textContent = "No Plano Patrimônio, a mensalidade cobre apenas o software. Cada terminal facial adquirido custa R$ 1.450,00/un. (informe 0 se já possuir).";
    }
  }

  // Atualizar cartões de modalidade com preço vivo para a faixa atual
  const cardMobile = document.getElementById("cardPriceMobile");
  const cardMulti = document.getElementById("cardPriceMulti");
  const cardPat = document.getElementById("cardPricePat");
  const cardAdhesionText = tier.isCustomQuote ? "A combinar" : formatBRL(tier.adhesion);
  if (tier.isCustomQuote) {
    if (cardMobile) cardMobile.innerHTML = `Sob consulta`;
    if (cardMulti) cardMulti.innerHTML = `Sob consulta`;
    if (cardPat) cardPat.innerHTML = `Sob consulta`;
  } else {
    if (cardMobile) cardMobile.innerHTML = `${formatBRL(tier.mobile)}<span>/mês</span>`;
    if (cardMulti) cardMulti.innerHTML = `${formatBRL(tier.multifacial)}<span>/mês</span>`;
    if (cardPat) cardPat.innerHTML = `${formatBRL(tier.patrimonio)}<span>/mês</span>`;
  }
  document.querySelectorAll(".card-adhesion-val").forEach(el => {
    el.textContent = cardAdhesionText;
  });

  // Sincronizar cartão ativo e pills
  document.querySelectorAll(".plan-select-card").forEach(card => {
    const isActive = card.getAttribute("data-mode") === mode;
    card.classList.toggle("active", isActive);
    card.setAttribute("aria-checked", isActive ? "true" : "false");
  });

  document.querySelectorAll("#tierQuickPills .q-pill").forEach(pill => {
    const val = parseInt(pill.getAttribute("data-emp"), 10);
    pill.classList.toggle("active", val === tier.quickEmp);
  });

  document.querySelectorAll(".proposal-table tbody tr[data-tier-emp]").forEach(row => {
    const val = parseInt(row.getAttribute("data-tier-emp"), 10);
    row.classList.toggle("active-tier", val === tier.quickEmp);
  });

  // Badges de faixa e fidelidade
  const tierBadge = document.getElementById("calcTierBadge");
  if (tierBadge) tierBadge.textContent = tier.label;

  const fidelityBadge = document.getElementById("calcFidelityBadge");
  if (fidelityBadge) {
    fidelityBadge.textContent = modeInfo.fidelityShort;
  }

  // Calcular valores e montar resultado
  const body = document.getElementById("calcResultBody");

  if (tier.isCustomQuote) {
    const extraDevices = mode === "multifacial" ? Math.max(0, devices - 1) : 0;
    const devicePurchaseTotal = mode === "patrimonio" ? devices * PRICING_CONFIG.devicePurchasePrice : 0;

    if (body) {
      body.innerHTML = `
        <div class="calc-res-header">
          <div>
            <span class="calc-res-eyebrow">Simulação Personalizada</span>
            <h3 class="calc-res-title">${modeInfo.name}</h3>
          </div>
          <span class="calc-tier-badge">${employees} funcionários</span>
        </div>

        <div class="calc-consulta-box">
          <h4>Acima de 100 funcionários: Plano Sob Consulta</h4>
          <p>Para empresas com mais de 100 colaboradores, a PAJO Tecnologia prepara uma condição personalizada de software e implantação mantendo a transparência dos demais itens da proposta.</p>
        </div>

        <div class="calc-breakdown-list">
          <div class="calc-breakdown-item">
            <span>Mensalidade do sistema</span>
            <strong>Sob consulta</strong>
          </div>
          ${mode === "multifacial" ? `
          <div class="calc-breakdown-item">
            <span>Aparelhos faciais (comodato)</span>
            <strong>${devices} aparelho${devices > 1 ? "s" : ""}${extraDevices > 0 ? ` (+ ${formatBRL(extraDevices * PRICING_CONFIG.extraComodatoMonthly)}/mês extras)` : " (1º incluído na faixa)"}</strong>
          </div>` : ""}
          ${mode === "patrimonio" ? `
          <div class="calc-breakdown-item">
            <span>Compra de aparelhos (${devices} un.)</span>
            <strong>${formatBRL(devicePurchaseTotal)}</strong>
          </div>` : ""}
          <div class="calc-breakdown-item">
            <span>Implantação / Adesão única</span>
            <strong>A combinar</strong>
          </div>
        </div>

        <div class="calc-conditions-box">
          <div><i data-lucide="check-circle-2"></i> <span><strong>Tecnologia:</strong> ${modeInfo.technology}</span></div>
          <div><i data-lucide="shield-check"></i> <span><strong>Fidelidade:</strong> ${modeInfo.fidelity}</span></div>
          <div><i data-lucide="award"></i> <span><strong>Garantia e suporte:</strong> ${modeInfo.warranty}</span></div>
        </div>
      `;
    }

    lastSimulationSummary = `Olá! Fiz uma simulação no site da PAJO Tecnologia:\n` +
      `• Modalidade: ${modeInfo.name}\n` +
      `• Funcionários: ${employees} (Acima de 100 — Sob consulta)\n` +
      (mode !== "mobile" ? `• Aparelhos faciais: ${devices}\n` : "") +
      `• Fidelidade: ${modeInfo.fidelity}\n` +
      `• Implantação / Adesão única: A combinar\n` +
      `Gostaria de receber uma proposta comercial personalizada.`;
  } else {
    const adhesion = tier.adhesion;
    const baseMonthly = tier[mode];
    const extraDevices = mode === "multifacial" ? Math.max(0, devices - 1) : 0;
    const extraMonthly = extraDevices * PRICING_CONFIG.extraComodatoMonthly;
    const monthly = baseMonthly + extraMonthly;
    const perEmployee = monthly / employees;

    const devicePurchaseTotal = mode === "patrimonio" ? devices * PRICING_CONFIG.devicePurchasePrice : 0;
    const initialInvestment = adhesion + devicePurchaseTotal;

    let monthlySubText = `Faixa: ${tier.label}`;
    if (mode === "multifacial" && extraDevices > 0) {
      monthlySubText = `${formatBRL(baseMonthly)} + ${extraDevices} extra${extraDevices > 1 ? "s" : ""} (${formatBRL(extraMonthly)})`;
    } else if (mode === "multifacial") {
      monthlySubText = "Inclui 1º terminal facial";
    } else if (mode === "patrimonio") {
      monthlySubText = "Somente licença do software";
    }

    const perEmployeeSubText = `Para ${employees} ${employees === 1 ? "funcionário" : "funcionários"}`;

    if (body) {
      body.innerHTML = `
        <div class="calc-res-header">
          <div>
            <span class="calc-res-eyebrow">Resumo da Proposta</span>
            <h3 class="calc-res-title">${modeInfo.name}</h3>
          </div>
          <span class="calc-tier-badge">${tier.label}</span>
        </div>

        <div class="calc-res-kpis">
          <div class="calc-kpi primary">
            <span class="calc-kpi-label">Mensalidade</span>
            <div class="calc-kpi-val">${formatBRL(monthly)}</div>
            <span class="calc-kpi-sub">${monthlySubText}</span>
          </div>
          <div class="calc-kpi">
            <span class="calc-kpi-label">Valor por funcionário</span>
            <div class="calc-kpi-val">${formatBRL(perEmployee)}<span>/mês</span></div>
            <span class="calc-kpi-sub">${perEmployeeSubText}</span>
          </div>
        </div>

        <div class="calc-breakdown-list">
          <div class="calc-breakdown-item">
            <span>Mensalidade base (${tier.label})</span>
            <strong>${formatBRL(baseMonthly)}/mês</strong>
          </div>
          ${mode === "multifacial" ? `
          <div class="calc-breakdown-item">
            <span>Terminais faciais (${devices} un. em comodato)</span>
            <strong>${extraDevices > 0 ? `+ ${formatBRL(extraMonthly)}/mês` : "1º incluído"}</strong>
          </div>` : ""}
          ${mode === "patrimonio" ? `
          <div class="calc-breakdown-item">
            <span>Compra de aparelhos (${devices} × ${formatBRL(PRICING_CONFIG.devicePurchasePrice)})</span>
            <strong>${formatBRL(devicePurchaseTotal)}</strong>
          </div>` : ""}
          <div class="calc-breakdown-item">
            <span>Implantação / Adesão única (configuração + treinamento)</span>
            <strong>${formatBRL(adhesion)}</strong>
          </div>
          ${mode === "patrimonio" && devices > 0 ? `
          <div class="calc-breakdown-item">
            <span>Investimento inicial único (adesão + aparelhos)</span>
            <strong>${formatBRL(initialInvestment)}</strong>
          </div>` : ""}
        </div>

        <div class="calc-conditions-box">
          <div><i data-lucide="check-circle-2"></i> <span><strong>Tecnologia:</strong> ${modeInfo.technology}</span></div>
          <div><i data-lucide="shield-check"></i> <span><strong>Fidelidade:</strong> ${modeInfo.fidelity}</span></div>
          <div><i data-lucide="award"></i> <span><strong>Garantia e suporte:</strong> ${modeInfo.warranty}</span></div>
        </div>
      `;
    }

    lastSimulationSummary = `Olá! Fiz uma simulação na calculadora da PAJO Tecnologia:\n` +
      `• Modalidade: ${modeInfo.name}\n` +
      `• Funcionários: ${employees} (${tier.label})\n` +
      (mode === "multifacial" ? `• Aparelhos faciais: ${devices} (1º incluído${extraDevices > 0 ? ` + ${extraDevices} extra(s)` : ""})\n` : "") +
      (mode === "patrimonio" ? `• Aparelhos adquiridos: ${devices} (${formatBRL(devicePurchaseTotal)})\n` : "") +
      `• Mensalidade: ${formatBRL(monthly)}/mês (${formatBRL(perEmployee)} por funcionário)\n` +
      `• Fidelidade: ${modeInfo.fidelity}\n` +
      `• Implantação / Adesão única: ${formatBRL(adhesion)}` +
      (mode === "patrimonio" && devices > 0 ? `\n• Investimento inicial total (adesão + aparelhos): ${formatBRL(initialInvestment)}` : "");
  }

  // Atualizar link de WhatsApp com o resumo
  const waBtn = document.getElementById("calcWhatsappBtn");
  if (waBtn) {
    waBtn.href = `https://wa.me/${PRICING_CONFIG.whatsappNumber}?text=${encodeURIComponent(lastSimulationSummary)}`;
  }

  if (window.lucide) window.lucide.createIcons();
};

function initCalculator() {
  if (window.__pajoCalculatorInitialized) return;

  const empInput = document.getElementById("calcEmployees");
  const modeSelect = document.getElementById("calcMode");
  const devInput = document.getElementById("calcDevices");
  if (!empInput || !modeSelect || !devInput) return;

  window.__pajoCalculatorInitialized = true;

  // Seleção pelos cartões de modalidade
  document.querySelectorAll(".plan-select-card").forEach(card => {
    card.addEventListener("click", () => {
      const nextMode = card.getAttribute("data-mode");
      if (nextMode && PLAN_MODES[nextMode]) {
        modeSelect.value = nextMode;
        window.calcPricing();
      }
    });
  });

  // Atualiza o resumo ao lado em qualquer mudança feita nos controles da esquerda.
  // Não há seleção de meses nem total do período: só mensalidade, valor por
  // funcionário, adesão única e, quando houver, aparelhos.
  ["input", "change"].forEach(eventName => {
    modeSelect.addEventListener(eventName, window.calcPricing);
    empInput.addEventListener(eventName, window.calcPricing);
    devInput.addEventListener(eventName, window.calcPricing);
  });

  // Normalizar valores ao sair do campo
  empInput.addEventListener("blur", () => {
    const val = parseInt(empInput.value, 10);
    if (isNaN(val) || val < 1) empInput.value = "1";
    window.calcPricing();
  });
  devInput.addEventListener("blur", () => {
    const minVal = modeSelect.value === "multifacial" ? 1 : 0;
    const val = parseInt(devInput.value, 10);
    if (isNaN(val) || val < minVal) devInput.value = String(minVal);
    window.calcPricing();
  });

  // Steppers
  const empMinus = document.getElementById("empMinusBtn");
  const empPlus = document.getElementById("empPlusBtn");
  if (empMinus) {
    empMinus.addEventListener("click", () => {
      const cur = parseInt(empInput.value, 10) || 1;
      empInput.value = String(Math.max(1, cur - 1));
      window.calcPricing();
    });
  }
  if (empPlus) {
    empPlus.addEventListener("click", () => {
      const cur = parseInt(empInput.value, 10) || 0;
      empInput.value = String(cur + 1);
      window.calcPricing();
    });
  }

  const devMinus = document.getElementById("devMinusBtn");
  const devPlus = document.getElementById("devPlusBtn");
  if (devMinus) {
    devMinus.addEventListener("click", () => {
      const minVal = modeSelect.value === "multifacial" ? 1 : 0;
      const cur = parseInt(devInput.value, 10) || minVal;
      devInput.value = String(Math.max(minVal, cur - 1));
      window.calcPricing();
    });
  }
  if (devPlus) {
    devPlus.addEventListener("click", () => {
      const cur = parseInt(devInput.value, 10) || 0;
      devInput.value = String(cur + 1);
      window.calcPricing();
    });
  }

  // Pills de faixa
  document.querySelectorAll("#tierQuickPills .q-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      empInput.value = pill.getAttribute("data-emp") || "10";
      window.calcPricing();
    });
  });

  // Tabela expansível da proposta
  const toggleTableBtn = document.getElementById("toggleProposalTableBtn");
  const detailsBox = document.getElementById("proposalDetailsBox");
  if (toggleTableBtn && detailsBox) {
    toggleTableBtn.addEventListener("click", () => {
      const isExpanded = toggleTableBtn.getAttribute("aria-expanded") === "true";
      toggleTableBtn.setAttribute("aria-expanded", String(!isExpanded));
      detailsBox.hidden = isExpanded;
    });
  }

  document.querySelectorAll(".proposal-table tbody tr[data-tier-emp]").forEach(row => {
    row.addEventListener("click", () => {
      empInput.value = row.getAttribute("data-tier-emp") || "10";
      window.calcPricing();
    });
  });

  // Preencher formulário de contato com a simulação
  const fillContactBtn = document.getElementById("calcFillContactBtn");
  if (fillContactBtn) {
    fillContactBtn.addEventListener("click", () => {
      const mode = PLAN_MODES[modeSelect.value] ? modeSelect.value : "multifacial";
      const subjectEl = document.getElementById("formSubject");
      const msgEl = document.getElementById("formMessage");
      const contactSection = document.getElementById("contato");
      const nameEl = document.getElementById("formName");

      if (subjectEl) subjectEl.value = PLAN_MODES[mode].contactInterest;
      if (msgEl) msgEl.value = lastSimulationSummary;
      if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
      if (nameEl) setTimeout(() => nameEl.focus(), 450);
      showToastNotification("Simulação preenchida no formulário de contato!");
    });
  }

  window.calcPricing();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCalculator);
} else {
  initCalculator();
}

/* ==========================================================================
   GERADOR DE ESCALAS DE TRABALHO (INDEPENDENTE)
   ========================================================================== */
const WEEK_DAYS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

const SCALE_DEFAULTS = {
  "5x2": { preset: "5", openDaysMask: [true, true, true, true, true, false, false], start: "08:00", breakStart: "12:00", breakEnd: "13:00", end: "17:48" },
  "6x1": { preset: "6", openDaysMask: [true, true, true, true, true, true, false], start: "08:00", breakStart: "12:00", breakEnd: "13:00", end: "16:20" },
  "12x36": { preset: "7", openDaysMask: [true, true, true, true, true, true, true], start: "07:00", breakStart: "12:00", breakEnd: "13:00", end: "19:00" },
  "turnos": { preset: "6", openDaysMask: [true, true, true, true, true, true, false], start: "07:00", breakStart: "11:00", breakEnd: "12:00", end: "15:20" }
};

const SCALE_LABELS = {
  "5x2": "5x2 (5 dias × 2 folgas)",
  "6x1": "6x1 (6 dias × 1 folga)",
  "12x36": "12x36 (12h × 36h)",
  "turnos": "Turnos / Revezamento"
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseTimeToMinutes(timeStr) {
  const parts = String(timeStr || "08:00").split(":");
  const h = parseInt(parts[0], 10) || 0;
  const m = parseInt(parts[1], 10) || 0;
  return h * 60 + m;
}

function formatMinutesToClock(totalMin) {
  const wrapped = ((totalMin % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatDurationHm(totalMin) {
  const mins = Math.max(0, Math.round(totalMin));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}h${String(m).padStart(2, "0")}`;
}

/** Calcula minutos de sobreposição com a janela noturna urbana (22h00 às 05h00). */
function calculateNightMinutes(startMin, grossMinutes) {
  const endMin = startMin + grossMinutes;
  const windows = [
    [0, 300],
    [1320, 1740],
    [2760, 3180]
  ];
  return windows.reduce((sum, [wStart, wEnd]) => {
    return sum + Math.max(0, Math.min(endMin, wEnd) - Math.max(startMin, wStart));
  }, 0);
}

function buildShiftWindow(startMin, grossMinutes, breakOffset, breakDuration) {
  const endMin = startMin + grossMinutes;
  const startStr = formatMinutesToClock(startMin);
  const endStr = formatMinutesToClock(endMin);
  if (breakDuration > 0 && breakOffset > 0 && breakOffset + breakDuration < grossMinutes) {
    const bStartStr = formatMinutesToClock(startMin + breakOffset);
    const bEndStr = formatMinutesToClock(startMin + breakOffset + breakDuration);
    const line1 = `${startStr}–${bStartStr}`;
    const line2 = `${bEndStr}–${endStr}`;
    return {
      startStr,
      endStr,
      breakRange: `${bStartStr}–${bEndStr}`,
      lines: [line1, line2],
      label: `${line1} / ${line2}`,
      isNight: calculateNightMinutes(startMin, grossMinutes) > 0
    };
  }
  const single = `${startStr}–${endStr}`;
  return {
    startStr,
    endStr,
    breakRange: "Sem intervalo",
    lines: [single],
    label: single,
    isNight: calculateNightMinutes(startMin, grossMinutes) > 0
  };
}

function computeShiftSpec(startStr, breakStartStr, breakEndStr, endStr, fallbackBreakMin) {
  const startMin = parseTimeToMinutes(startStr || "08:00");
  let endMin = parseTimeToMinutes(endStr || "16:20");
  if (endMin <= startMin) endMin += 1440;
  const grossMinutes = endMin - startMin;

  let breakMin = 0;
  let breakOffset = 0;
  let breakOutOfRange = false;

  if (breakStartStr && breakEndStr && breakStartStr !== breakEndStr) {
    const bStartAbs = parseTimeToMinutes(breakStartStr);
    let bEndAbs = parseTimeToMinutes(breakEndStr);
    if (bEndAbs <= bStartAbs) bEndAbs += 1440;
    const rawBreakMin = bEndAbs - bStartAbs;
    const offset = (bStartAbs - startMin + 1440) % 1440;
    if (offset > 0 && offset + rawBreakMin < grossMinutes) {
      breakOffset = offset;
      breakMin = rawBreakMin;
    } else {
      breakOutOfRange = true;
    }
  } else if (typeof fallbackBreakMin === "number" && fallbackBreakMin > 0 && !breakStartStr && !breakEndStr) {
    breakMin = Math.min(fallbackBreakMin, Math.max(0, grossMinutes - 30));
    breakOffset = Math.floor((grossMinutes - breakMin) / 2);
  }

  const netMinutes = Math.max(0, grossMinutes - breakMin);
  const shiftWindow = buildShiftWindow(startMin, grossMinutes, breakOffset, breakMin);

  return {
    startStr: startStr || "08:00",
    breakStartStr: breakStartStr || "",
    breakEndStr: breakEndStr || "",
    endStr: endStr || "16:20",
    startMin,
    grossMinutes,
    breakMin,
    breakOffset,
    breakOutOfRange,
    netMinutes,
    shiftWindow
  };
}

/**
 * Gera a escala semanal equilibrada respeitando dias fechados do setor,
 * folgas específicas e horários individuais por colaborador.
 */
function buildSchedulePlan(cfg) {
  const defaultSpec = computeShiftSpec(cfg.start, cfg.breakStart, cfg.breakEnd, cfg.end, cfg.breakMin);
  const { startMin, grossMinutes, breakMin, breakOffset, breakOutOfRange, netMinutes } = defaultSpec;

  const openMask = Array.isArray(cfg.openDaysMask) && cfg.openDaysMask.length === 7
    ? cfg.openDaysMask.slice()
    : WEEK_DAYS.map((_, idx) => idx < (cfg.openDays || 6));
  const openDayIndices = WEEK_DAYS.map((_, idx) => idx).filter(idx => openMask[idx]);
  if (openDayIndices.length === 0) {
    openMask[0] = true;
    openDayIndices.push(0);
  }
  const openDaySet = new Set(openDayIndices);
  const openCount = openDayIndices.length;

  const numShifts = cfg.scaleType === "turnos"
    ? cfg.shiftCount
    : (cfg.scaleType === "12x36" && cfg.is24h ? 2 : 1);

  const shifts = [defaultSpec.shiftWindow];
  if (cfg.scaleType === "12x36" && cfg.is24h) {
    shifts.push(buildShiftWindow(startMin + grossMinutes, grossMinutes, breakOffset, breakMin));
  } else if (cfg.scaleType === "turnos") {
    for (let s = 1; s < numShifts; s++) {
      shifts.push(buildShiftWindow(startMin + s * grossMinutes, grossMinutes, breakOffset, breakMin));
    }
  }

  // Equipe mínima ideal e carga semanal padrão
  let neededEmployees = cfg.minSimultaneous;
  let weeklyNetMinutes = 0;
  let workDaysPerEmp = openCount;
  let offsInsideOpen = 0;

  if (cfg.scaleType === "5x2") {
    workDaysPerEmp = Math.min(5, openCount);
    offsInsideOpen = Math.max(0, openCount - workDaysPerEmp);
    neededEmployees = openCount <= 5
      ? cfg.minSimultaneous
      : Math.ceil((cfg.minSimultaneous * openCount) / workDaysPerEmp);
    weeklyNetMinutes = netMinutes * workDaysPerEmp;
  } else if (cfg.scaleType === "6x1") {
    workDaysPerEmp = Math.min(6, openCount);
    offsInsideOpen = Math.max(0, openCount - workDaysPerEmp);
    neededEmployees = Math.ceil((cfg.minSimultaneous * openCount) / workDaysPerEmp);
    weeklyNetMinutes = netMinutes * workDaysPerEmp;
  } else if (cfg.scaleType === "12x36") {
    neededEmployees = cfg.minSimultaneous * (cfg.is24h ? 4 : 2);
    weeklyNetMinutes = netMinutes * 3.5;
  } else {
    workDaysPerEmp = Math.min(6, openCount);
    offsInsideOpen = Math.max(0, openCount - workDaysPerEmp);
    neededEmployees = Math.ceil((cfg.minSimultaneous * numShifts * openCount) / workDaysPerEmp);
    weeklyNetMinutes = netMinutes * workDaysPerEmp;
  }

  const manualOffDays = cfg.manualOffDays || {};
  const manual12x36Overrides = cfg.manual12x36Overrides || {};
  const manualNames = cfg.manualNames || {};
  const manualRowSchedules = cfg.manualRowSchedules || {};

  const rows = [];
  const dayCounts = [0, 0, 0, 0, 0, 0, 0];
  let hasConsecutive12x36 = false;
  let manualPinCount = 0;
  let customScheduleCount = 0;

  function resolveRowSpec(rowKey, baseShift) {
    const custom = manualRowSchedules[rowKey];
    if (custom) {
      customScheduleCount++;
      return { isCustom: true, spec: computeShiftSpec(custom.start, custom.breakStart, custom.breakEnd, custom.end) };
    }
    return {
      isCustom: false,
      spec: {
        startStr: baseShift.startStr,
        breakStartStr: breakMin > 0 ? formatMinutesToClock(parseTimeToMinutes(baseShift.startStr) + breakOffset) : "",
        breakEndStr: breakMin > 0 ? formatMinutesToClock(parseTimeToMinutes(baseShift.startStr) + breakOffset + breakMin) : "",
        endStr: baseShift.endStr,
        grossMinutes,
        breakMin,
        breakOutOfRange,
        netMinutes,
        shiftWindow: baseShift
      }
    };
  }

  function addRow(rowKey, defaultName, role, count, daysCells, shiftIndex, rowInfo) {
    const displayName = manualNames[rowKey] ? manualNames[rowKey] : defaultName;
    const workedDays = daysCells.filter(c => !c.isOff).length;
    const rowNet = rowInfo.spec.netMinutes;
    const rowWeeklyMinutes = workedDays * rowNet;
    rows.push({
      rowKey,
      name: displayName,
      editableName: count === 1,
      role,
      count,
      shiftIndex,
      workedDays,
      rowWeeklyMinutes,
      rowWeeklyLabel: formatDurationHm(rowWeeklyMinutes),
      isCustomSchedule: rowInfo.isCustom,
      scheduleSpec: rowInfo.spec,
      shiftSummary: `${rowInfo.spec.shiftWindow.startStr}–${rowInfo.spec.shiftWindow.endStr}`,
      daysCells
    });
    daysCells.forEach((cell, idx) => {
      if (!cell.isOff) dayCounts[idx] += count;
    });
  }

  if (cfg.scaleType === "12x36") {
    const teams = cfg.is24h
      ? [
          { key: "t12_a", label: "Turma A (Dia • Ímpar)", shift: shifts[0], odd: true },
          { key: "t12_b", label: "Turma B (Dia • Par)", shift: shifts[0], odd: false },
          { key: "t12_c", label: "Turma C (Noite • Ímpar)", shift: shifts[1], odd: true },
          { key: "t12_d", label: "Turma D (Noite • Par)", shift: shifts[1], odd: false }
        ]
      : [
          { key: "t12_a", label: "Turma A (Dias Ímpares)", shift: shifts[0], odd: true },
          { key: "t12_b", label: "Turma B (Dias Pares)", shift: shifts[0], odd: false }
        ];

    const baseCount = Math.floor(cfg.employees / teams.length);
    let rem = cfg.employees % teams.length;

    teams.forEach((team, tIdx) => {
      const qty = baseCount + (rem > 0 ? 1 : 0);
      if (rem > 0) rem--;
      const overrides = manual12x36Overrides[team.key] || {};
      const rowInfo = resolveRowSpec(team.key, team.shift);
      const activeShift = rowInfo.spec.shiftWindow;

      const cells = WEEK_DAYS.map((_, dIdx) => {
        if (!openDaySet.has(dIdx)) {
          return { text: "FECHADO", isOff: true, isClosed: true, isPinned: false, isNight: false };
        }
        const defaultWorks = team.odd ? (dIdx % 2 === 0) : (dIdx % 2 === 1);
        const hasOverride = Object.prototype.hasOwnProperty.call(overrides, dIdx);
        const works = hasOverride ? Boolean(overrides[dIdx]) : defaultWorks;
        if (hasOverride) manualPinCount++;
        return works
          ? { text: activeShift.label, lines: activeShift.lines, isOff: false, isClosed: false, isPinned: hasOverride, isNight: activeShift.isNight }
          : { text: hasOverride ? "FOLGA (fixa)" : "FOLGA", lines: [hasOverride ? "FOLGA (fixa)" : "FOLGA"], isOff: true, isClosed: false, isPinned: hasOverride, isNight: false };
      });

      for (let d = 0; d < 6; d++) {
        if (!cells[d].isOff && !cells[d + 1].isOff) {
          hasConsecutive12x36 = true;
        }
      }

      if (qty > 0) {
        addRow(team.key, team.label, `${qty} colab.`, qty, cells, tIdx % shifts.length, rowInfo);
      }
    });
  } else {
    // Montar lista base de unidades (individuais até 30, agrupadas acima de 30)
    const unitList = [];
    if (cfg.employees <= 30) {
      for (let i = 0; i < cfg.employees; i++) {
        const shiftIdx = i % shifts.length;
        const shift = shifts[shiftIdx];
        const tag = shifts.length > 1 ? `Turno ${shiftIdx + 1}` : cfg.scaleType;
        unitList.push({
          rowKey: `emp_${i}`,
          defaultName: `Colaborador ${String(i + 1).padStart(2, "0")}`,
          role: tag,
          count: 1,
          shiftIndex: shiftIdx,
          shift
        });
      }
    } else {
      shifts.forEach((shift, sIdx) => {
        const shiftTotal = Math.floor(cfg.employees / shifts.length) + (sIdx < (cfg.employees % shifts.length) ? 1 : 0);
        if (shiftTotal === 0) return;
        const groups = offsInsideOpen > 0 ? Math.min(shiftTotal, openCount) : 1;
        const gBase = Math.floor(shiftTotal / groups);
        let gRem = shiftTotal % groups;
        for (let g = 0; g < groups; g++) {
          const qty = gBase + (gRem > 0 ? 1 : 0);
          if (gRem > 0) gRem--;
          const defaultName = groups === 1
            ? (shifts.length > 1 ? `Equipe Turno ${sIdx + 1}` : "Equipe Única")
            : (shifts.length > 1 ? `Turno ${sIdx + 1} • Grupo ${g + 1}` : `Grupo ${g + 1}`);
          unitList.push({
            rowKey: `grp_${sIdx}_${g}`,
            defaultName,
            role: `${qty} colab.`,
            count: qty,
            shiftIndex: sIdx,
            shift
          });
        }
      });
    }

    const offLoad = [0, 0, 0, 0, 0, 0, 0];
    const tiePreference = [6, 5, 4, 3, 2, 1, 0];
    const assignedOffSets = new Map();

    unitList.forEach(unit => {
      const pinned = (manualOffDays[unit.rowKey] || []).filter(d => openDaySet.has(d));
      if (pinned.length === 0) return;

      const offSet = new Set(pinned);
      manualPinCount += pinned.length;

      while (offSet.size < offsInsideOpen) {
        const candidates = openDayIndices.filter(d => !offSet.has(d));
        if (candidates.length === 0) break;
        candidates.sort((a, b) => (offLoad[a] - offLoad[b]) || (tiePreference.indexOf(a) - tiePreference.indexOf(b)));
        offSet.add(candidates[0]);
      }

      offSet.forEach(d => {
        offLoad[d] += unit.count;
      });
      assignedOffSets.set(unit.rowKey, { offSet, pinnedSet: new Set(pinned) });
    });

    unitList.forEach(unit => {
      if (assignedOffSets.has(unit.rowKey)) return;
      const offSet = new Set();

      for (let k = 0; k < offsInsideOpen; k++) {
        const candidates = openDayIndices.filter(d => !offSet.has(d));
        if (candidates.length === 0) break;
        candidates.sort((a, b) => (offLoad[a] - offLoad[b]) || (tiePreference.indexOf(a) - tiePreference.indexOf(b)));
        const chosen = candidates[0];
        offSet.add(chosen);
        offLoad[chosen] += unit.count;
      }

      assignedOffSets.set(unit.rowKey, { offSet, pinnedSet: new Set() });
    });

    unitList.forEach(unit => {
      const info = assignedOffSets.get(unit.rowKey);
      const rowInfo = resolveRowSpec(unit.rowKey, unit.shift);
      const activeShift = rowInfo.spec.shiftWindow;

      const cells = WEEK_DAYS.map((_, dIdx) => {
        if (!openDaySet.has(dIdx)) {
          return { text: "FECHADO", isOff: true, isClosed: true, isPinned: false, isNight: false };
        }
        if (info.offSet.has(dIdx)) {
          const isPinned = info.pinnedSet.has(dIdx);
          return {
            text: isPinned ? "FOLGA (fixa)" : "FOLGA",
            isOff: true,
            isClosed: false,
            isPinned,
            isNight: false
          };
        }
        return {
          text: activeShift.label,
          lines: activeShift.lines,
          isOff: false,
          isClosed: false,
          isPinned: false,
          isNight: activeShift.isNight
        };
      });
      addRow(unit.rowKey, unit.defaultName, unit.role, unit.count, cells, unit.shiftIndex, rowInfo);
    });
  }

  // Verificar cobertura diária em cada dia aberto
  const requiredPerOpenDay = cfg.scaleType === "turnos"
    ? cfg.minSimultaneous * numShifts
    : (cfg.scaleType === "12x36" && cfg.is24h ? cfg.minSimultaneous * 2 : cfg.minSimultaneous);

  const understaffedDays = openDayIndices.filter(dIdx => dayCounts[dIdx] < requiredPerOpenDay);
  const allOpenDaysCovered = understaffedDays.length === 0;
  const hasCoverage = cfg.employees >= neededEmployees && allOpenDaysCovered;

  // Alertas apenas quando há ajuste necessário ou observação importante
  const alerts = [];
  if (cfg.employees < neededEmployees) {
    const missing = neededEmployees - cfg.employees;
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Faltam ${missing} funcionário(s):</strong> para manter ${cfg.minSimultaneous} pessoa(s) por ${numShifts > 1 ? "turno" : "dia"}, o ideal são <strong>${neededEmployees} funcionários</strong>.`
    });
  } else if (!allOpenDaysCovered) {
    const dayLabels = understaffedDays.map(d => `${WEEK_DAYS[d]} (${dayCounts[d]}/${requiredPerOpenDay})`).join(", ");
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Dias abaixo do mínimo:</strong> ${dayLabels}. Ajuste clicando na grade ou em <em>Reorganizar Automático</em>.`
    });
  }

  if (hasConsecutive12x36) {
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Atenção 12x36:</strong> há dias consecutivos de trabalho na grade manual, o que reduz o intervalo mínimo de 36 horas de descanso.`
    });
  }

  if (breakOutOfRange) {
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Intervalo fora do turno padrão:</strong> o horário de intervalo (<strong>${escapeHtml(cfg.breakStart)}–${escapeHtml(cfg.breakEnd)}</strong>) deve ficar dentro de ${escapeHtml(cfg.start)} às ${escapeHtml(cfg.end)}.`
    });
  }

  const outOfRangeCustom = rows.filter(r => r.isCustomSchedule && r.scheduleSpec.breakOutOfRange);
  if (outOfRangeCustom.length > 0) {
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Intervalo fora do turno individual:</strong> verifique ${outOfRangeCustom.map(r => escapeHtml(r.name)).join(", ")}.`
    });
  }

  const shortBreakRows6h = rows.filter(r => r.scheduleSpec.netMinutes > 360 && r.scheduleSpec.breakMin < 60);
  const shortBreakRows4h = rows.filter(r => r.scheduleSpec.netMinutes > 240 && r.scheduleSpec.netMinutes <= 360 && r.scheduleSpec.breakMin < 15);
  if (shortBreakRows6h.length > 0) {
    const who = customScheduleCount > 0 ? ` (${shortBreakRows6h.map(r => escapeHtml(r.name)).join(", ")})` : "";
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Intervalo CLT${who}:</strong> jornadas acima de 6h/dia exigem intervalo mínimo de <strong>1 hora</strong> (ou 30 min mediante acordo coletivo).`
    });
  } else if (shortBreakRows4h.length > 0) {
    const who = customScheduleCount > 0 ? ` (${shortBreakRows4h.map(r => escapeHtml(r.name)).join(", ")})` : "";
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Intervalo CLT${who}:</strong> jornadas entre 4h e 6h/dia exigem intervalo mínimo de <strong>15 minutos</strong>.`
    });
  }

  const over44Rows = cfg.scaleType !== "12x36" ? rows.filter(r => r.rowWeeklyMinutes > 2640) : [];
  if (over44Rows.length > 0) {
    const detail = customScheduleCount > 0
      ? over44Rows.map(r => `${escapeHtml(r.name)} (${r.rowWeeklyLabel})`).join(", ")
      : `${formatDurationHm(weeklyNetMinutes)}/semana por colaborador`;
    alerts.push({
      type: "warn",
      icon: "alert-circle",
      text: `<strong>Carga semanal acima de 44h:</strong> ${detail}.`
    });
  }

  const hasAnyNight = shifts.some(s => s.isNight) || rows.some(r => r.scheduleSpec.shiftWindow.isNight);
  if (hasAnyNight) {
    alerts.push({
      type: "info",
      icon: "info",
      text: `<strong>Horário noturno (22h às 05h):</strong> há turno em período noturno (aplica-se adicional noturno e hora noturna reduzida de 52m30s).`
    });
  }

  if (openDaySet.has(6) && cfg.scaleType !== "12x36") {
    alerts.push({
      type: "info",
      icon: "info",
      text: `<strong>Funcionamento aos domingos:</strong> observe o rodízio de folga dominical conforme a CLT e a convenção coletiva da categoria.`
    });
  }

  return {
    shifts,
    grossMinutes,
    netMinutes,
    breakMin,
    openMask,
    openDayIndices,
    openCount,
    numShifts,
    workDaysPerEmp,
    offsInsideOpen,
    neededEmployees,
    requiredPerOpenDay,
    understaffedDays,
    hasCoverage,
    weeklyNetMinutes,
    rows,
    dayCounts,
    manualPinCount,
    customScheduleCount,
    over44Count: over44Rows.length,
    alerts
  };
}

let scaleOpenDaysMask = [true, true, true, true, true, true, false];
let scaleManualOffDays = {};
let scaleManual12x36Overrides = {};
let scaleManualNames = {};
let scaleManualRowSchedules = {};
let activeModalRowKey = null;
let lastScaleState = null;
let lastScalePlan = null;
let lastScaleSummary = "";

function readScaleState() {
  return {
    sector: (document.getElementById("scaleSector")?.value || "Operação").trim() || "Operação",
    scaleType: document.getElementById("scaleType")?.value || "6x1",
    employees: Math.max(1, parseInt(document.getElementById("scaleEmployees")?.value, 10) || 1),
    minSimultaneous: Math.max(1, parseInt(document.getElementById("scaleMinSimultaneous")?.value, 10) || 1),
    openDaysMask: scaleOpenDaysMask.slice(),
    shiftCount: parseInt(document.getElementById("scaleShiftCount")?.value, 10) || 2,
    is24h: (document.getElementById("scaleIs24h")?.value || "day") === "24h",
    start: document.getElementById("scaleStart")?.value || "08:00",
    breakStart: document.getElementById("scaleBreakStart")?.value ?? "12:00",
    breakEnd: document.getElementById("scaleBreakEnd")?.value ?? "13:00",
    end: document.getElementById("scaleEnd")?.value || "16:20",
    manualOffDays: scaleManualOffDays,
    manual12x36Overrides: scaleManual12x36Overrides,
    manualNames: scaleManualNames,
    manualRowSchedules: scaleManualRowSchedules
  };
}

function syncScaleUIState(scaleType) {
  document.querySelectorAll("#scaleTypeCards .scale-type-card").forEach(card => {
    const active = card.getAttribute("data-scale") === scaleType;
    card.classList.toggle("active", active);
    card.setAttribute("aria-checked", active ? "true" : "false");
  });

  document.querySelectorAll("#scaleWeekdayToggles .day-toggle").forEach(btn => {
    const d = parseInt(btn.getAttribute("data-day"), 10);
    const active = Boolean(scaleOpenDaysMask[d]);
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function toggleCellDayOff(rowKey, dayIdx) {
  if (!lastScaleState || !lastScalePlan) return;
  if (!scaleOpenDaysMask[dayIdx]) return;

  if (lastScaleState.scaleType === "12x36") {
    const row = lastScalePlan.rows.find(r => r.rowKey === rowKey);
    if (!row) return;
    const currentlyOff = row.daysCells[dayIdx].isOff;
    if (!scaleManual12x36Overrides[rowKey]) scaleManual12x36Overrides[rowKey] = {};
    scaleManual12x36Overrides[rowKey][dayIdx] = currentlyOff;
    renderScalePlanner();
    return;
  }

  const currentList = (scaleManualOffDays[rowKey] || []).slice();
  const pos = currentList.indexOf(dayIdx);
  if (pos !== -1) {
    currentList.splice(pos, 1);
  } else {
    currentList.push(dayIdx);
    const maxPins = lastScalePlan.offsInsideOpen > 0 ? lastScalePlan.offsInsideOpen : 1;
    while (currentList.length > maxPins) {
      currentList.shift();
    }
  }

  if (currentList.length === 0) {
    delete scaleManualOffDays[rowKey];
  } else {
    scaleManualOffDays[rowKey] = currentList;
  }
  renderScalePlanner();
}

function buildScaleSummaryText(cfg, plan) {
  const shiftLines = plan.shifts.map((s, idx) =>
    plan.shifts.length > 1 ? `  - Turno ${idx + 1}: ${s.label}` : `  - Horário: ${s.label}`
  ).join("\n");
  const rowLines = plan.rows.map(r => {
    const displayName = (cfg.manualNames && cfg.manualNames[r.rowKey]) ? cfg.manualNames[r.rowKey] : r.name;
    return `${displayName} (${r.role}): ` + r.daysCells.map((c, i) => `${WEEK_DAYS[i]}=${c.text}`).join(" | ");
  }).join("\n");

  return `ESCALA DE TRABALHO — ${cfg.sector}\n` +
    `Modelo: ${SCALE_LABELS[cfg.scaleType]} | Equipe: ${cfg.employees} funcionários (mín. simultâneo: ${cfg.minSimultaneous})\n` +
    `Horários:\n${shiftLines}\n` +
    `Intervalo: ${plan.shifts[0].breakRange} (${formatDurationHm(plan.breakMin)}) | Jornada líquida: ${formatDurationHm(plan.netMinutes)}/dia\n\n` +
    rowLines;
}

function csvCell(value) {
  const str = String(value == null ? "" : value);
  return /[;"\r\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function renderScalePlanner() {
  const scaleTypeEl = document.getElementById("scaleType");
  if (!scaleTypeEl) return;

  const cfg = readScaleState();
  syncScaleUIState(cfg.scaleType);

  const shiftsGroup = document.getElementById("scaleShiftsGroup");
  const group24h = document.getElementById("scale24hGroup");
  if (shiftsGroup) shiftsGroup.style.display = cfg.scaleType === "turnos" ? "block" : "none";
  if (group24h) group24h.style.display = cfg.scaleType === "12x36" ? "block" : "none";

  const plan = buildSchedulePlan(cfg);
  lastScaleState = cfg;
  lastScalePlan = plan;

  const resetBtn = document.getElementById("scaleResetOffBtn");
  if (resetBtn) {
    resetBtn.style.display = (plan.manualPinCount > 0 || plan.customScheduleCount > 0) ? "inline-flex" : "none";
  }

  const summaryArea = document.getElementById("scaleSummaryArea");
  if (summaryArea) {
    const hasCustomSchedules = plan.customScheduleCount > 0;
    const weeklyLabel = hasCustomSchedules
      ? `${formatDurationHm(Math.min(...plan.rows.map(r => r.rowWeeklyMinutes)))} a ${formatDurationHm(Math.max(...plan.rows.map(r => r.rowWeeklyMinutes)))}`
      : (cfg.scaleType === "12x36" ? "~38h30 a 42h/sem" : `${formatDurationHm(plan.weeklyNetMinutes)}/sem`);
    const weeklyNote = cfg.scaleType === "12x36"
      ? "Plantão alternado"
      : (plan.over44Count === 0 ? "Dentro das 44h CLT" : "Há jornada acima de 44h");
    const dayDurationLabel = hasCustomSchedules
      ? `${formatDurationHm(Math.min(...plan.rows.map(r => r.scheduleSpec.netMinutes)))} a ${formatDurationHm(Math.max(...plan.rows.map(r => r.scheduleSpec.netMinutes)))}`
      : formatDurationHm(plan.netMinutes);
    const breakSub = hasCustomSchedules
      ? `${plan.customScheduleCount} horário(s) personalizado(s)`
      : (plan.breakMin > 0
          ? `Intervalo: ${plan.shifts[0].breakRange} (${formatDurationHm(plan.breakMin)})`
          : "Sem intervalo");
    const coverageTitle = plan.hasCoverage
      ? "Cobertura OK"
      : (cfg.employees < plan.neededEmployees ? `Faltam ${plan.neededEmployees - cfg.employees}` : "Ajustar folgas");
    const coverageSub = plan.hasCoverage
      ? `${cfg.employees} colab. • mín. ${cfg.minSimultaneous}/dia`
      : `Ideal: ${plan.neededEmployees} colab.`;

    summaryArea.innerHTML = `
      <div class="scale-kpis-row">
        <div class="scale-kpi-card">
          <span class="calc-kpi-label">Jornada por Dia</span>
          <div class="calc-kpi-val">${dayDurationLabel}</div>
          <span class="calc-kpi-sub">${breakSub}</span>
        </div>
        <div class="scale-kpi-card ${plan.over44Count > 0 ? "warn" : ""}">
          <span class="calc-kpi-label">Carga Semanal</span>
          <div class="calc-kpi-val">${weeklyLabel}</div>
          <span class="calc-kpi-sub">${weeklyNote}</span>
        </div>
        <div class="scale-kpi-card ${plan.hasCoverage ? "ok" : "warn"}">
          <span class="calc-kpi-label">Cobertura da Equipe</span>
          <div class="calc-kpi-val">${coverageTitle}</div>
          <span class="calc-kpi-sub">${coverageSub}</span>
        </div>
      </div>
      ${plan.alerts.length > 0 ? `
      <div class="scale-alerts-stack">
        ${plan.alerts.map(a => `
          <div class="scale-alert ${a.type}">
            <i data-lucide="${a.icon}"></i>
            <div>${a.text}</div>
          </div>
        `).join("")}
      </div>` : ""}
    `;
  }

  const gridSub = document.getElementById("scaleGridSubtitle");
  if (gridSub) {
    const shiftText = plan.shifts.map((s, idx) =>
      plan.shifts.length > 1 ? `T${idx + 1}: ${s.label}` : `${s.label}`
    ).join(" • ");
    gridSub.textContent = `${cfg.sector} • ${shiftText} • Clique no nome para editar ou em um dia para fixar folga`;
  }

  const tableEl = document.getElementById("scaleGridTable");
  if (tableEl) {
    const headHtml = `
      <thead>
        <tr>
          <th>Funcionário</th>
          ${WEEK_DAYS.map((d, idx) => `<th>${d}${plan.openMask[idx] ? "" : "<br><small>(Fechado)</small>"}</th>`).join("")}
          <th>Horas/sem</th>
        </tr>
      </thead>
    `;
    const bodyHtml = `
      <tbody>
        ${plan.rows.map(r => {
          const roleNote = (r.count > 1 || plan.shifts.length > 1) ? `<small style="display:block;color:var(--text-muted);font-weight:500;">${escapeHtml(r.role)}</small>` : "";
          const editLabel = r.isCustomSchedule ? `${r.shiftSummary} (editar)` : "Editar horário";
          return `
          <tr>
            <td>
              <div class="scale-emp-cell">
                ${r.editableName
                  ? `<input type="text" class="scale-name-input" data-row-key="${escapeHtml(r.rowKey)}" value="${escapeHtml(r.name)}" aria-label="Nome do funcionário">`
                  : `<span>${escapeHtml(r.name)}</span>`
                }
                ${roleNote}
                <button type="button" class="btn-edit-shift ${r.isCustomSchedule ? "custom" : ""}" data-row-key="${escapeHtml(r.rowKey)}" title="Definir horário individual de entrada, intervalo e saída">
                  <i data-lucide="clock"></i> <span>${editLabel}</span>
                </button>
              </div>
            </td>
            ${r.daysCells.map((c, dIdx) => {
              const cls = [
                c.isOff ? "off" : "",
                c.isNight ? "night" : "",
                c.isPinned ? "pinned" : "",
                c.isClosed ? "closed" : ""
              ].filter(Boolean).join(" ");
              const actionTitle = c.isClosed
                ? "Setor fechado neste dia"
                : (c.isOff ? "Clique para remover folga fixa / alternar" : "Clique para fixar folga neste dia");
              const pillContent = (c.lines && c.lines.length > 1)
                ? c.lines.map(l => `<span class="shift-line">${l}</span>`).join("")
                : c.text;
              return `<td>
                <button type="button" class="shift-cell-btn" data-row-key="${escapeHtml(r.rowKey)}" data-day-idx="${dIdx}" ${c.isClosed ? "disabled" : ""} title="${actionTitle}">
                  <span class="shift-pill ${cls}">${pillContent}</span>
                </button>
              </td>`;
            }).join("")}
            <td><strong>${r.rowWeeklyLabel}</strong></td>
          </tr>
        `;
        }).join("")}
      </tbody>
    `;
    const footHtml = `
      <tfoot>
        <tr>
          <td>Trabalhando no dia</td>
          ${plan.dayCounts.map((cnt, dIdx) => {
            const isWarn = plan.openMask[dIdx] && cnt < plan.requiredPerOpenDay;
            return `<td class="${isWarn ? "scale-foot-warn" : ""}">${plan.openMask[dIdx] ? `${cnt}` : "—"}</td>`;
          }).join("")}
          <td>${cfg.employees} total</td>
        </tr>
      </tfoot>
    `;
    tableEl.innerHTML = headHtml + bodyHtml + footHtml;
  }

  lastScaleSummary = buildScaleSummaryText(cfg, plan);

  if (window.lucide) window.lucide.createIcons();
}

function exportScaleCsv() {
  if (!lastScaleState || !lastScalePlan) return;
  const sep = ";";
  const lines = [
    ["Setor", lastScaleState.sector, "Modelo", SCALE_LABELS[lastScaleState.scaleType]].map(csvCell).join(sep),
    ["Funcionarios", lastScaleState.employees, "Minimo por dia/turno", lastScaleState.minSimultaneous].map(csvCell).join(sep),
    ["Intervalo", lastScalePlan.shifts[0].breakRange, "Duracao", formatDurationHm(lastScalePlan.breakMin), "Jornada Liquida", formatDurationHm(lastScalePlan.netMinutes)].map(csvCell).join(sep),
    "",
    ["Funcionario", ...WEEK_DAYS, "Horas/sem"].map(csvCell).join(sep)
  ];

  lastScalePlan.rows.forEach(r => {
    const displayName = scaleManualNames[r.rowKey] ? scaleManualNames[r.rowKey] : r.name;
    lines.push([displayName, ...r.daysCells.map(c => c.text), r.rowWeeklyLabel].map(csvCell).join(sep));
  });
  lines.push(["Trabalhando no dia", ...lastScalePlan.dayCounts, `${lastScaleState.employees} total`].map(csvCell).join(sep));

  const csvContent = "\uFEFF" + lines.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const slug = lastScaleState.sector.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "equipe";
  const link = document.createElement("a");
  link.href = url;
  link.download = `escala-${slug}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToastNotification("Planilha da escala baixada em CSV!");
}

function updateScaleModalPreview() {
  const previewEl = document.getElementById("scaleModalPreview");
  if (!previewEl) return;
  const startVal = document.getElementById("scaleModalStart")?.value || "08:00";
  const bStartVal = document.getElementById("scaleModalBreakStart")?.value ?? "";
  const bEndVal = document.getElementById("scaleModalBreakEnd")?.value ?? "";
  const endVal = document.getElementById("scaleModalEnd")?.value || "16:20";

  const spec = computeShiftSpec(startVal, bStartVal, bEndVal, endVal);
  if (spec.breakOutOfRange) {
    previewEl.className = "scale-modal-preview warn";
    previewEl.innerHTML = `<strong>Atenção:</strong> o intervalo (${escapeHtml(bStartVal)}–${escapeHtml(bEndVal)}) precisa ficar entre ${escapeHtml(startVal)} e ${escapeHtml(endVal)}.`;
  } else {
    previewEl.className = "scale-modal-preview";
    previewEl.innerHTML = `<strong>Grade diária:</strong> ${spec.shiftWindow.label} &bull; <strong>Jornada líquida:</strong> ${formatDurationHm(spec.netMinutes)}/dia`;
  }
}

function openScaleShiftModal(rowKey) {
  if (!lastScalePlan) return;
  const row = lastScalePlan.rows.find(r => r.rowKey === rowKey);
  const modal = document.getElementById("scaleShiftModal");
  if (!row || !modal) return;

  activeModalRowKey = rowKey;
  const nameEl = document.getElementById("scaleModalEmpName");
  const startEl = document.getElementById("scaleModalStart");
  const bStartEl = document.getElementById("scaleModalBreakStart");
  const bEndEl = document.getElementById("scaleModalBreakEnd");
  const endEl = document.getElementById("scaleModalEnd");
  const resetModalBtn = document.getElementById("scaleModalResetBtn");

  const displayName = scaleManualNames[rowKey] ? scaleManualNames[rowKey] : row.name;
  if (nameEl) nameEl.textContent = displayName;
  if (startEl) startEl.value = row.scheduleSpec.startStr;
  if (bStartEl) bStartEl.value = row.scheduleSpec.breakStartStr;
  if (bEndEl) bEndEl.value = row.scheduleSpec.breakEndStr;
  if (endEl) endEl.value = row.scheduleSpec.endStr;
  if (resetModalBtn) resetModalBtn.style.display = row.isCustomSchedule ? "inline-flex" : "none";

  updateScaleModalPreview();
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  if (window.lucide) window.lucide.createIcons();
}

function closeScaleShiftModal() {
  const modal = document.getElementById("scaleShiftModal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
  activeModalRowKey = null;
}

function initScalePlanner() {
  const scaleTypeEl = document.getElementById("scaleType");
  if (!scaleTypeEl) return;

  const empEl = document.getElementById("scaleEmployees");
  const minEl = document.getElementById("scaleMinSimultaneous");
  const tableEl = document.getElementById("scaleGridTable");

  // Seleção pelos 4 cartões de modelo de escala
  document.querySelectorAll("#scaleTypeCards .scale-type-card").forEach(card => {
    card.addEventListener("click", () => {
      const nextType = card.getAttribute("data-scale");
      if (!nextType || !SCALE_DEFAULTS[nextType]) return;
      scaleTypeEl.value = nextType;
      const def = SCALE_DEFAULTS[nextType];
      scaleOpenDaysMask = def.openDaysMask.slice();
      const startEl = document.getElementById("scaleStart");
      const breakStartEl = document.getElementById("scaleBreakStart");
      const breakEndEl = document.getElementById("scaleBreakEnd");
      const endEl = document.getElementById("scaleEnd");
      if (startEl) startEl.value = def.start;
      if (breakStartEl) breakStartEl.value = def.breakStart;
      if (breakEndEl) breakEndEl.value = def.breakEnd;
      if (endEl) endEl.value = def.end;
      scaleManualOffDays = {};
      scaleManual12x36Overrides = {};
      scaleManualRowSchedules = {};
      renderScalePlanner();
    });
  });

  // Botões de dias específicos de funcionamento/folga fixa do setor
  document.querySelectorAll("#scaleWeekdayToggles .day-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const dayIdx = parseInt(btn.getAttribute("data-day"), 10);
      if (isNaN(dayIdx)) return;
      const openTotal = scaleOpenDaysMask.filter(Boolean).length;
      if (scaleOpenDaysMask[dayIdx] && openTotal <= 1) {
        showToastNotification("Mantenha pelo menos 1 dia de funcionamento no setor.");
        return;
      }
      scaleOpenDaysMask[dayIdx] = !scaleOpenDaysMask[dayIdx];
      renderScalePlanner();
    });
  });

  const watchedIds = [
    "scaleSector", "scaleEmployees", "scaleMinSimultaneous",
    "scaleShiftCount", "scaleIs24h", "scaleStart", "scaleBreakStart", "scaleBreakEnd", "scaleEnd"
  ];
  watchedIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", renderScalePlanner);
    el.addEventListener("change", renderScalePlanner);
  });

  // Delegação de clique (folga ou editar horário) e edição de nome diretamente na grade
  if (tableEl) {
    tableEl.addEventListener("click", (e) => {
      const editBtn = e.target.closest(".btn-edit-shift");
      if (editBtn) {
        const rowKey = editBtn.getAttribute("data-row-key");
        if (rowKey) openScaleShiftModal(rowKey);
        return;
      }
      const btn = e.target.closest(".shift-cell-btn");
      if (!btn || btn.disabled) return;
      const rowKey = btn.getAttribute("data-row-key");
      const dayIdx = parseInt(btn.getAttribute("data-day-idx"), 10);
      if (rowKey && !isNaN(dayIdx)) {
        toggleCellDayOff(rowKey, dayIdx);
      }
    });

    tableEl.addEventListener("input", (e) => {
      const input = e.target.closest(".scale-name-input");
      if (!input) return;
      const rowKey = input.getAttribute("data-row-key");
      if (rowKey) {
        const val = input.value;
        if (val.trim()) scaleManualNames[rowKey] = val;
        else delete scaleManualNames[rowKey];
        if (lastScaleState && lastScalePlan) {
          lastScaleState.manualNames = scaleManualNames;
          lastScaleSummary = buildScaleSummaryText(lastScaleState, lastScalePlan);
        }
      }
    });
  }

  // Steppers
  document.getElementById("scaleEmpMinus")?.addEventListener("click", () => {
    if (!empEl) return;
    empEl.value = String(Math.max(1, (parseInt(empEl.value, 10) || 1) - 1));
    renderScalePlanner();
  });
  document.getElementById("scaleEmpPlus")?.addEventListener("click", () => {
    if (!empEl) return;
    empEl.value = String((parseInt(empEl.value, 10) || 0) + 1);
    renderScalePlanner();
  });
  document.getElementById("scaleMinMinus")?.addEventListener("click", () => {
    if (!minEl) return;
    minEl.value = String(Math.max(1, (parseInt(minEl.value, 10) || 1) - 1));
    renderScalePlanner();
  });
  document.getElementById("scaleMinPlus")?.addEventListener("click", () => {
    if (!minEl) return;
    minEl.value = String((parseInt(minEl.value, 10) || 0) + 1);
    renderScalePlanner();
  });

  // Botões de ação
  document.getElementById("scaleResetOffBtn")?.addEventListener("click", () => {
    scaleManualOffDays = {};
    scaleManual12x36Overrides = {};
    scaleManualRowSchedules = {};
    renderScalePlanner();
    showToastNotification("Escala reorganizada automaticamente!");
  });

  // Modal de horário individual do colaborador
  ["scaleModalStart", "scaleModalBreakStart", "scaleModalBreakEnd", "scaleModalEnd"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", updateScaleModalPreview);
      el.addEventListener("change", updateScaleModalPreview);
    }
  });

  document.getElementById("scaleModalSaveBtn")?.addEventListener("click", () => {
    if (!activeModalRowKey) return;
    scaleManualRowSchedules[activeModalRowKey] = {
      start: document.getElementById("scaleModalStart")?.value || "08:00",
      breakStart: document.getElementById("scaleModalBreakStart")?.value ?? "",
      breakEnd: document.getElementById("scaleModalBreakEnd")?.value ?? "",
      end: document.getElementById("scaleModalEnd")?.value || "16:20"
    };
    closeScaleShiftModal();
    renderScalePlanner();
    showToastNotification("Horário individual aplicado!");
  });

  document.getElementById("scaleModalResetBtn")?.addEventListener("click", () => {
    if (!activeModalRowKey) return;
    delete scaleManualRowSchedules[activeModalRowKey];
    closeScaleShiftModal();
    renderScalePlanner();
    showToastNotification("Horário padrão restaurado para o colaborador!");
  });

  document.getElementById("scaleModalClose")?.addEventListener("click", closeScaleShiftModal);
  const shiftModal = document.getElementById("scaleShiftModal");
  if (shiftModal) {
    shiftModal.addEventListener("click", (e) => {
      if (e.target === shiftModal) closeScaleShiftModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && shiftModal && shiftModal.classList.contains("active")) {
      closeScaleShiftModal();
    }
  });

  document.getElementById("scaleDownloadCsvBtn")?.addEventListener("click", exportScaleCsv);

  document.getElementById("scalePrintBtn")?.addEventListener("click", () => {
    document.body.classList.add("printing-scale");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-scale"), 500);
  });

  document.getElementById("scaleCopyBtn")?.addEventListener("click", async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(lastScaleSummary);
      }
      showToastNotification("Escala copiada para a área de transferência!");
    } catch (e) {
      showToastNotification("Use Baixar Planilha (CSV) ou Imprimir para exportar.");
    }
  });

  renderScalePlanner();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScalePlanner);
} else {
  initScalePlanner();
}
