import React, { Component } from 'react';

// O valor fica num span, nao num input: ele nao e editavel, e o copiar
// virou um botao explicito. Antes o campo era um input que copiava no
// clique, comportamento que ninguem descobria sozinho.
export default class Valor extends Component {
  render() {
    const { id, rotulo, valor, duplo, onCopiar } = this.props;

    return (
      <div className="campo">
        <span className="gb-label">{rotulo}</span>
        <div className={duplo ? 'valor valor--duplo' : 'valor'}>
          <span className="gb-mono valor__texto" id={id} title={valor}>
            {valor}
          </span>
          <button
            type="button"
            className="gb-btn gb-btn--ghost gb-btn--sm valor__copiar"
            onClick={onCopiar}
            disabled={!valor}
            aria-label={`Copiar ${rotulo.toLowerCase()}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h8" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
}
