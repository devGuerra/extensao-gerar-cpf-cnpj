import helper from './Helpers/createCpf';
import createCard from './Helpers/createCard';

const MENU_RAIZ = 'gerador-raiz';
const BANDEIRAS = ['visa', 'master', 'amex', 'discover'];

const ITENS = [
  { id: 'cpf', title: 'Preencher CPF' },
  { id: 'cnpj', title: 'Preencher CNPJ' },
  { id: 'cnpj-alfanumerico', title: 'Preencher CNPJ alfanumérico' },
  { id: 'separador', type: 'separator' },
  { id: 'cartao-numero', title: 'Número do cartão' },
  { id: 'cartao-validade', title: 'Validade' },
  { id: 'cartao-cvv', title: 'CVV' },
];

function criarMenus() {
  // removeAll antes de criar evita "duplicate id" quando o worker
  // reinstala os itens em uma atualizacao da extensao.
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_RAIZ,
      title: 'Gerador de CPF, CNPJ e Cartão',
      contexts: ['editable'],
    });

    ITENS.forEach((item) => {
      chrome.contextMenus.create({
        id: item.id,
        parentId: MENU_RAIZ,
        title: item.title,
        type: item.type || 'normal',
        contexts: ['editable'],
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

const MS_AVISO = 2000;

// Em pagina restrita (chrome://, Web Store, visualizador de PDF) o Chrome
// bloqueia a injecao. Sem sinal nenhum o clique parece apenas nao
// funcionar, entao o icone da extensao pisca um aviso. O badge e por aba,
// para nao vazar para as outras.
async function avisarFalha(tabId) {
  try {
    await chrome.action.setBadgeBackgroundColor({ color: '#c0392b' });
    await chrome.action.setBadgeText({ tabId, text: '!' });
    await chrome.action.setTitle({
      tabId,
      title: 'Não é possível preencher campos nesta página',
    });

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

  const valor = await gerar(info.menuItemId);

  if (valor == null) {
    return;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, frameIds: [info.frameId ?? 0] },
      func: preencherCampo,
      args: [valor],
    });
  } catch (erro) {
    await avisarFalha(tab.id);
  }
});
