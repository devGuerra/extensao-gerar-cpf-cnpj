const DIGITOS = '0123456789';
const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

class create {
  random(n) {
    // 0 a n, inclusive, com distribuicao uniforme. Math.round daria
    // metade da probabilidade para os extremos.
    return Math.floor(Math.random() * (n + 1));
  }
  mod(dividend, divisor) {
    return Math.round(dividend - Math.floor(dividend / divisor) * divisor);
  }

  sumNumbers(numbers) {
    return numbers
      .slice()
      .reverse()
      .reduce(function(a, b, i) {
        return a + b * (i + 2);
      }, 0);
  }

  gerarCPF(mask, placeholder) {
    var defaultMask = 'xxx.xxx.xxx-xx';
    var defaultPlaceholder = 'x';

    var numbers = [];
    var last;
    var result;

    while (numbers.length < 9) {
      numbers[numbers.length] = this.random(9);
    }

    while (numbers.length < 11) {
      last = 11 - this.mod(this.sumNumbers(numbers), 11);

      if (last >= 10) {
        last = 0;
      }

      numbers[numbers.length] = last;
    }

    result = numbers.join('');

    if (typeof mask === 'boolean' && mask) {
      mask = defaultMask;
    }

    if (mask && mask.length) {
      if (typeof placeholder === 'undefined') {
        placeholder = defaultPlaceholder;
      }

      if (mask.match(new RegExp(placeholder, 'g')).length < 11) {
        throw new Error('The CPF mask should contain 11 placeholders');
      }

      var placeholderRegex = new RegExp(placeholder);
      var i = -1;

      while (++i < 11) {
        mask = mask.replace(placeholderRegex, result[i]);
      }

      result = mask;
    }

    return result;
  }

  // Valor de um caractere no calculo do digito verificador: codigo ASCII
  // menos 48. Assim '0'-'9' valem 0-9 e 'A'-'Z' valem 17-42, conforme a
  // regra do CNPJ alfanumerico, em vigor desde 31/07/2026. Para um CNPJ
  // somente numerico o resultado e identico ao calculo antigo.
  valorDoCaractere(caractere) {
    return caractere.toUpperCase().charCodeAt(0) - 48;
  }

  // Mod 11 com pesos 2 a 9, da direita para a esquerda.
  digitoVerificadorCNPJ(base) {
    var soma = 0;
    var peso = 2;

    for (var i = base.length - 1; i >= 0; i--) {
      soma += this.valorDoCaractere(base[i]) * peso;
      peso = peso === 9 ? 2 : peso + 1;
    }

    var resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  }

  // Os dois digitos verificadores sao sempre numericos, inclusive no
  // CNPJ alfanumerico. O segundo e calculado sobre a base mais o primeiro.
  digitosVerificadoresCNPJ(base) {
    var d1 = this.digitoVerificadorCNPJ(base);
    var d2 = this.digitoVerificadorCNPJ(base + d1);

    return '' + d1 + d2;
  }

  formatarCNPJ(cnpj) {
    return cnpj.replace(
      /^(.{2})(.{3})(.{3})(.{4})(.{2})$/,
      '$1.$2.$3/$4-$5'
    );
  }

  // Monta um CNPJ a partir de uma raiz de 8 caracteres, com a ordem
  // fixa em 0001 (matriz), que e o formato mais comum.
  montarCNPJ(raiz, comPontos) {
    var base = raiz + '0001';
    var cnpj = base + this.digitosVerificadoresCNPJ(base);

    return comPontos ? this.formatarCNPJ(cnpj) : cnpj;
  }

  gerarCNPJ(comPontos) {
    var raiz = '';

    while (raiz.length < 8) {
      raiz += this.random(9);
    }

    return this.montarCNPJ(raiz, comPontos);
  }

  gerarCNPJAlfanumerico(comPontos) {
    var alfabeto = DIGITOS + LETRAS;
    var raiz = '';

    while (raiz.length < 8) {
      raiz += alfabeto[this.random(alfabeto.length - 1)];
    }

    return this.montarCNPJ(raiz, comPontos);
  }

  generateRandomString(num) {
    return Math.random()
      .toString(36)
      .replace(/[^a-z]+/g, '')
      .substr(0, num);
  }
}

export default new create();
