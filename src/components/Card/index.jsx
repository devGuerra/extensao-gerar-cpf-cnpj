import React, { Component } from 'react';
import createCard from '../../Helpers/createCard';
import storage from '../../Helpers/storage';
import Valor from '../Valor/index';
import Aviso from '../Aviso/index';
import visa from '../../images/visa.svg';
import master from '../../images/master.svg';
import amex from '../../images/amex.svg';
import discover from '../../images/discover.svg';

const BANDEIRAS = [
  { id: 'visa', nome: 'Visa', img: visa, gerar: () => createCard.visa() },
  { id: 'master', nome: 'Mastercard', img: master, gerar: () => createCard.masterCard() },
  { id: 'amex', nome: 'American Express', img: amex, gerar: () => createCard.amex() },
  { id: 'discover', nome: 'Discover', img: discover, gerar: () => createCard.discover() },
];

export default class Card extends Component {
  constructor(props) {
    super(props);

    this.state = {
      type: storage.get('type'),
      number: storage.get('number'),
      expDate: storage.get('exp'),
      cvv: storage.get('cvv'),
      copiado: false,
    };

    this.aviso = null;
  }

  // So na primeira abertura, quando ainda nao ha nada gravado: nas outras
  // o cartao volta com os valores da ultima vez.
  componentDidMount() {
    if (!this.state.number) {
      this.gerar();
    }
  }

  componentWillUnmount() {
    clearTimeout(this.aviso);
  }

  componentDidUpdate() {
    storage.set('type', this.state.type);
    storage.set('number', this.state.number);
    storage.set('exp', this.state.expDate);
    storage.set('cvv', this.state.cvv);
  }

  gerar = (idBandeira) => {
    const id =
      idBandeira ||
      this.state.type ||
      BANDEIRAS[Math.floor(Math.random() * BANDEIRAS.length)].id;

    const bandeira = BANDEIRAS.find((b) => b.id === id) || BANDEIRAS[0];

    this.setState({
      type: bandeira.id,
      number: bandeira.gerar(),
      expDate: createCard.exp(),
      cvv: String(createCard.cvv()),
      copiado: false,
    });
  };

  copiar = (texto) => {
    if (!texto) {
      return;
    }

    navigator.clipboard.writeText(texto).then(() => {
      clearTimeout(this.aviso);
      this.setState({ copiado: true });
      this.aviso = setTimeout(() => this.setState({ copiado: false }), 1800);
    });
  };

  render() {
    const bandeiras = BANDEIRAS.map((bandeira) => (
      <button
        type="button"
        key={bandeira.id}
        id={`select_${bandeira.id}`}
        className="bandeira"
        aria-pressed={this.state.type === bandeira.id}
        aria-label={bandeira.nome}
        onClick={() => this.gerar(bandeira.id)}
      >
        <img src={bandeira.img} alt="" />
      </button>
    ));

    return (
      <div className="tela card">
        <div className="campo">
          <span className="gb-label">Bandeira</span>
          <div className="bandeiras">{bandeiras}</div>
        </div>

        <Valor
          id="input_card"
          rotulo="Número"
          valor={this.state.number}
          onCopiar={() => this.copiar(this.state.number)}
        />

        <div className="dupla">
          <Valor
            id="input_dateExp"
            rotulo="Validade"
            valor={this.state.expDate}
            duplo
            onCopiar={() => this.copiar(this.state.expDate)}
          />
          <Valor
            id="input_cvv"
            rotulo="CVV"
            valor={this.state.cvv}
            duplo
            onCopiar={() => this.copiar(this.state.cvv)}
          />
        </div>

        <Aviso visivel={this.state.copiado} />

        <button
          type="button"
          id="btn-card"
          className="gb-btn gb-btn--primary gb-btn--block"
          onClick={() => this.gerar()}
        >
          Gerar cartão
        </button>

        <p className="gb-small gb-muted dica">
          Números de teste, válidos no dígito verificador.
        </p>
      </div>
    );
  }
}
