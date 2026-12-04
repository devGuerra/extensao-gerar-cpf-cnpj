import helper from './Helpers/createCpf';
import createCard from './Helpers/createCard';

const MENU_RAIZ = 'gerador-raiz';
const BANDEIRAS = ['visa', 'master', 'amex', 'discover'];

const PREENCHER = 'preencher';
const COPIAR = 'copiar';

// Dentro de um campo editavel o menu preenche. Fora dele nao ha o que
// preencher, entao o mesmo menu copia para a area de transferencia.
//
// 'selection' ficou de fora de proposito. A lista de contextos casa por
// "qualquer um", e um texto selecionado dentro de um input chega com
// editable e selectionText preenchidos ao mesmo tempo: incluir os dois
// arriscaria mostrar os dois grupos no mesmo menu.
const CONTEXTOS = {
  [PREENCHER]: ['editable'],
  [COPIAR]: ['page', 'link', 'image', 'video', 'audio'],
};

const ITENS = [
  { id: 'cpf', preencher: 'Preencher CPF', copiar: 'Copiar CPF' },
  { id: 'cnpj', preencher: 'Preencher CNPJ', copiar: 'Copiar CNPJ' },
  {
    id: 'cnpj-alfanumerico',
    preencher: 'Preencher CNPJ alfanumérico',
    copiar: 'Copiar CNPJ alfanumérico',
  },
  { id: 'separador', type: 'separator' },
  {
    id: 'cartao-numero',
    preencher: 'Número do cartão',
    copiar: 'Copiar número do cartão',
  },
  { id: 'cartao-validade', preencher: 'Validade', copiar: 'Copiar validade' },
  { id: 'cartao-cvv', preencher: 'CVV', copiar: 'Copiar CVV' },
];

function criarMenus() {
  // removeAll antes de criar evita "duplicate id" quando o worker
  // reinstala os itens em uma atualizacao da extensao.
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_RAIZ,
      title: 'Gerador de CPF, CNPJ e Cartão',
      contexts: [...CONTEXTOS[PREENCHER], ...CONTEXTOS[COPIAR]],
    });

    // Os dois grupos sao criados sempre; quem decide qual aparece e o
    // contexto de cada item, nao o worker.
    [PREENCHER, COPIAR].forEach((acao) => {
      ITENS.forEach((item) => {
        chrome.contextMenus.create({
          id: `${acao}:${item.id}`,
          parentId: MENU_RAIZ,
          title: item[acao],
          type: item.type || 'normal',
          contexts: CONTEXTOS[acao],
        });
      });
    });
  });
}

// O service worker nao tem origem propria, entao nao enxerga o
// localStorage do popup. O storage.js espelha cada gravacao em
// chrome.storage.local, que e o que lemos aqui.
async function lerPreferencias() {
  const salvo = await chrome.storage.local.get(['mask', 'type']);

  return {
    mask: salvo.mask === 'true',
    bandeira: BANDEIRAS.includes(salvo.type) ? salvo.type : null,
  };
}

function numeroDoCartao(bandeira) {
  switch (bandeira) {
    case 'visa':
      return createCard.visa();
    case 'master':
      return createCard.masterCard();
    case 'amex':
      return createCard.amex();
    case 'discover':
      return createCard.discover();
    default:
      return null;
  }
}

async function gerar(itemId) {
  const { mask, bandeira } = await lerPreferencias();

  switch (itemId) {
    case 'cpf':
      return helper.gerarCPF(mask);
    case 'cnpj':
      return helper.gerarCNPJ(mask);
    case 'cnpj-alfanumerico':
      return helper.gerarCNPJAlfanumerico(mask);
    case 'cartao-numero':
      // Sem bandeira escolhida no popup, sorteia uma.
      return numeroDoCartao(
        bandeira || BANDEIRAS[Math.floor(Math.random() * BANDEIRAS.length)]
      );
    case 'cartao-validade':
      return createCard.exp();
    case 'cartao-cvv':
      return String(createCard.cvv());
    default:
      return null;
  }
}

// Roda dentro da pagina, serializada pelo scripting.executeScript, entao
// nao pode referenciar nada deste arquivo alem do argumento.
function preencherCampo(valor) {
  const alvo = document.activeElement;

  if (!alvo) {
    return;
  }

  const prototipo =
    alvo instanceof HTMLTextAreaElement
      ? HTMLTextAreaElement.prototype
      : alvo instanceof HTMLInputElement
        ? HTMLInputElement.prototype
        : null;

  if (prototipo) {
    // Atribuir alvo.value direto nao funciona em formularios React: o
    // React troca o setter da instancia por um que registra o valor como
    // ja conhecido, e o onChange nunca dispara. Chamar o setter do
    // prototipo contorna esse rastreador.
    const setter = Object.getOwnPropertyDescriptor(prototipo, 'value').set;
    setter.call(alvo, valor);
  } else if (alvo.isContentEditable) {
    alvo.textContent = valor;
  } else {
    return;
  }

  alvo.dispatchEvent(new Event('input', { bubbles: true }));
  alvo.dispatchEvent(new Event('change', { bubbles: true }));
}

// Roda dentro da pagina. Copiar e invisivel, entao devolve true ou false
// para o worker saber se deve avisar no icone.
async function copiarValor(valor) {
  try {
    await navigator.clipboard.writeText(valor);
    return true;
  } catch (erro) {
    // Pagina sem foco, ou Clipboard API barrada pela politica de
    // permissoes do site: cai no caminho antigo.
  }

  if (!document.body) {
    return false;
  }

  // O execCommand copia o que estiver selecionado, entao e preciso
  // selecionar um campo so para isso. A selecao e o foco que o usuario
  // tinha voltam no fim.
  const selecao = document.getSelection();
  const intervalos = [];

  if (selecao) {
    for (let i = 0; i < selecao.rangeCount; i++) {
      intervalos.push(selecao.getRangeAt(i));
    }
  }

  const focoAnterior = document.activeElement;
  const area = document.createElement('textarea');

  area.value = valor;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:-1000px;opacity:0';
  document.body.appendChild(area);
  area.select();

  let copiou = false;

  try {
    copiou = document.execCommand('copy');
  } catch (erro) {
    copiou = false;
  }

  area.remove();

  // O foco volta antes da selecao, e nao depois: focar um elemento move a
  // selecao do documento para dentro dele e desfaria o que acabou de ser
  // restaurado.
  if (focoAnterior && typeof focoAnterior.focus === 'function') {
    focoAnterior.focus();
  }

  if (selecao) {
    selecao.removeAllRanges();
    intervalos.forEach((intervalo) => selecao.addRange(intervalo));
  }

  return copiou;
}

const MS_AVISO = 2000;
const VERMELHO = '#c0392b';
const VERDE = '#0f6e52';

// O icone da extensao e o unico lugar onde o menu de contexto pode falar
// com o usuario. Serve para dois casos: a pagina restrita (chrome://,
// Web Store, visualizador de PDF), onde o Chrome bloqueia a injecao e sem
// sinal nenhum o clique parece apenas nao funcionar, e a copia, que nao
// muda nada na tela. O badge e por aba, para nao vazar para as outras.
async function avisar(tabId, texto, cor, titulo) {
  try {
    await chrome.action.setBadgeBackgroundColor({ color: cor });
    await chrome.action.setBadgeText({ tabId, text: texto });
    await chrome.action.setTitle({ tabId, title: titulo });

    setTimeout(() => {
      // Titulo vazio devolve o do manifest.
      chrome.action.setBadgeText({ tabId, text: '' }).catch(() => {});
      chrome.action.setTitle({ tabId, title: '' }).catch(() => {});
    }, MS_AVISO);
  } catch (erro) {
    // A aba pode ter sido fechada entre o clique e o aviso.
  }
}

chrome.runtime.onInstalled.addListener(criarMenus);

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab || tab.id == null) {
    return;
  }

  const separador = String(info.menuItemId).indexOf(':');

  if (separador < 0) {
    return;
  }

  const acao = String(info.menuItemId).slice(0, separador);
  const itemId = String(info.menuItemId).slice(separador + 1);
  const copiar = acao === COPIAR;
  const valor = await gerar(itemId);

  if (valor == null) {
    return;
  }

  const falha = copiar
    ? 'Não foi possível copiar nesta página'
    : 'Não é possível preencher campos nesta página';

  try {
    const [resultado] = await chrome.scripting.executeScript({
      target: { tabId: tab.id, frameIds: [info.frameId ?? 0] },
      func: copiar ? copiarValor : preencherCampo,
      args: [valor],
    });

    if (copiar) {
      await (resultado && resultado.result
        ? avisar(tab.id, '✓', VERDE, 'Copiado')
        : avisar(tab.id, '!', VERMELHO, falha));
    }
  } catch (erro) {
    await avisar(tab.id, '!', VERMELHO, falha);
  }
});
