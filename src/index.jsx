import React from 'react';
import ReactDOM from 'react-dom';

import App from './components/App'
import tema from './Helpers/tema'

// Antes de renderizar: o localStorage e sincrono, entao o popup ja abre no
// tema certo em vez de piscar do claro para o escuro.
tema.aplicar(tema.atual());

ReactDOM.render(
    <App />,
    document.getElementById('root')
);
