import React, { Component } from 'react';
import Cpf from './Cpf/index';
import Card from './Card/index';
import storage from '../Helpers/storage';
import tema, { ESCURO } from '../Helpers/tema';
import '../css/style.css';

const REPOSITORIO = 'https://github.com/devGuerra/extensao-gerar-cpf-cnpj';

export default class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      aba: storage.get('hash') === 'card' ? 'card' : 'cpf',
      tema: tema.atual(),
    };
  }

  trocarAba = (aba) => {
    if (aba === this.state.aba) {
      return;
    }

    this.setState({ aba });
    storage.set('hash', aba);
  };

  trocarTema = () => {
    const proximo = tema.oposto(this.state.tema);

    tema.gravar(proximo);
    this.setState({ tema: proximo });
  };

  render() {
    const { aba } = this.state;
    const escuro = this.state.tema === ESCURO;

    return (
      <div className="gb popup">
        <div className="popup__topo">
          <h1 className="gb-h2 popup__nome">Gerador</h1>
          <button
            type="button"
            id="btn-tema"
            className="gb-btn gb-btn--ghost gb-btn--sm popup__icone"
            onClick={this.trocarTema}
            aria-label={escuro ? 'Usar o tema claro' : 'Usar o tema escuro'}
            title={escuro ? 'Tema claro' : 'Tema escuro'}
          >
            {escuro ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" />
              </svg>
            )}
          </button>
          <a
            className="gb-btn gb-btn--ghost gb-btn--sm popup__icone"
            href={REPOSITORIO}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver o projeto no GitHub"
            title="Ver o projeto no GitHub"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
        </div>

        <div className="gb-seg" role="group" aria-label="Tipo de dado">
          <button
            type="button"
            id="menu_cpf"
            aria-pressed={aba === 'cpf'}
            onClick={() => this.trocarAba('cpf')}
          >
            Dados pessoais
          </button>
          <button
            type="button"
            id="menu_card"
            aria-pressed={aba === 'card'}
            onClick={() => this.trocarAba('card')}
          >
            Cartão
          </button>
        </div>

        <div className="slide-next" data-aba={aba}>
          <Cpf />
          <Card />
        </div>
      </div>
    );
  }
}
