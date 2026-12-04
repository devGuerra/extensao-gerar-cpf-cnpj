import React, { Component } from 'react';
import helper from '../../Helpers/createCpf';
import storage from '../../Helpers/storage';
import Valor from '../Valor/index';
import Aviso from '../Aviso/index';

export default class Cpf extends Component {
  constructor(props) {
    super(props);

    this.state = {
      documento: '',
      mask: storage.get('mask') === 'true',
      alfanumerico: storage.get('cnpjAlfanumerico') === 'true',
      copiado: false,
    };

    this.aviso = null;
  }

  // O popup nunca abre vazio: ja entrega um CPF pronto para copiar, que e
  // o que se quer em quase toda abertura.
  componentDidMount() {
    this.gerarCPF();
  }

  componentWillUnmount() {
    clearTimeout(this.aviso);
  }

  gerarCPF = () => {
    this.setState({ documento: helper.gerarCPF(this.state.mask), copiado: false });
  };

  gerarCNPJ = () => {
    const cnpj = this.state.alfanumerico
      ? helper.gerarCNPJAlfanumerico(this.state.mask)
      : helper.gerarCNPJ(this.state.mask);

    this.setState({ documento: cnpj, copiado: false });
  };

  copiar = () => {
    if (!this.state.documento) {
      return;
    }

    navigator.clipboard.writeText(this.state.documento).then(() => {
      clearTimeout(this.aviso);
      this.setState({ copiado: true });
      this.aviso = setTimeout(() => this.setState({ copiado: false }), 1800);
    });
  };

  usarMascara = (e) => {
    storage.set('mask', e.target.checked);
    this.setState({ mask: e.target.checked });
  };

  usarAlfanumerico = (e) => {
    storage.set('cnpjAlfanumerico', e.target.checked);
    this.setState({ alfanumerico: e.target.checked });
  };

  render() {
    return (
      <div className="tela cpf">
        <Valor
          id="dataInput"
          rotulo="Documento"
          valor={this.state.documento}
          onCopiar={this.copiar}
        />

        <Aviso visivel={this.state.copiado} />

        <div className="opcoes">
          <label className="gb-check">
            <input
              id="box-mask"
              type="checkbox"
              checked={this.state.mask}
              onChange={this.usarMascara}
            />
            <span>Usar máscara</span>
          </label>
          <label className="gb-check">
            <input
              id="box-alfanumerico"
              type="checkbox"
              checked={this.state.alfanumerico}
              onChange={this.usarAlfanumerico}
            />
            <span>
              CNPJ alfanumérico
              <br />
              <span className="gb-small gb-muted">
                Formato em vigor desde 31/07/2026
              </span>
            </span>
          </label>
        </div>

        <div className="acoes">
          <button
            type="button"
            id="btn-cpf"
            className="gb-btn gb-btn--primary"
            onClick={this.gerarCPF}
          >
            Gerar CPF
          </button>
          <button
            type="button"
            id="btn-cnpj"
            className="gb-btn gb-btn--secondary"
            onClick={this.gerarCNPJ}
          >
            Gerar CNPJ
          </button>
        </div>

        <p className="gb-small gb-muted dica">
          Clique com o direito em qualquer campo para preencher sem abrir isto.
        </p>
      </div>
    );
  }
}
