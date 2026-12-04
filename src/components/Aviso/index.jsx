import React, { Component } from 'react';

// Fica sempre no fluxo, so trocando a visibilidade, para o popup nao
// pular de altura quando o aviso aparece.
export default class Aviso extends Component {
  render() {
    return (
      <div className="aviso" aria-live="polite">
        <span
          className="gb-status gb-status--ok"
          id="copiado"
          style={{ visibility: this.props.visivel ? 'visible' : 'hidden' }}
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
            <path d="M20 6 9 17l-5-5" />
          </svg>
          Copiado
        </span>
      </div>
    );
  }
}
