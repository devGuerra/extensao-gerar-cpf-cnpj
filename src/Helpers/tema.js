import storage from './storage';

// O padrao e o tema claro. O sistema operacional nao decide: quem decide e
// o botao do cabecalho, e a escolha fica gravada.
const CLARO = 'claro';
const ESCURO = 'escuro';

class tema {
  atual() {
    return storage.get('tema') === ESCURO ? ESCURO : CLARO;
  }

  aplicar(valor) {
    const raiz = document.documentElement;

    if (valor === ESCURO) {
      raiz.setAttribute('data-tema', ESCURO);
    } else {
      raiz.removeAttribute('data-tema');
    }
  }

  gravar(valor) {
    storage.set('tema', valor);
    this.aplicar(valor);
  }

  oposto(valor) {
    return valor === ESCURO ? CLARO : ESCURO;
  }
}

export default new tema();
export { CLARO, ESCURO };
