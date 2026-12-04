# Gerador de CPF, CNPJ e Cartão de Crédito

Extensão para Chrome que gera CPF, CNPJ (inclusive o alfanumérico) e cartão de
crédito válidos para teste, e preenche o campo pelo botão direito sem abrir
nada.

[Instalar na Chrome Web Store](https://chromewebstore.google.com/detail/eagnmhnoikagiajecjnhkkacobkciiia)
· [Como contribuir](CONTRIBUTING.md)
· Licença [MIT](LICENSE)

![O popup da extensão com um CPF gerado](docs/loja/captura-1-um-clique.png)

## O que faz

- **CPF** com dígito verificador válido, com ou sem máscara. O popup já abre
  com um pronto para copiar.
- **CNPJ** nos dois formatos: o numérico e o alfanumérico, com letras na raiz
  e dígitos verificadores calculados pela regra nova da Receita.
- **Cartão de crédito** de teste nas bandeiras Visa, Mastercard, American
  Express e Discover, válido no algoritmo de Luhn, com validade e CVV.
- **Preenchimento pelo botão direito**: clique com o direito num campo e
  escolha o que gerar. O valor entra no campo e dispara os eventos `input` e
  `change`, então formulários em React e Vue registram a mudança.
- **Cópia pelo botão direito**: fora de um campo, o mesmo menu copia o valor
  para a área de transferência.
- **Tema claro e escuro**, com a escolha guardada.
- Funciona offline e não envia nada para lugar nenhum.

> Os números são gerados por algoritmo e servem só para testar formulários e
> sistemas. Os dados de cartão não funcionam em compras.

## Como usar

### Pelo popup

Clique no ícone da extensão na barra do Chrome.

| Aba | O que tem |
|---|---|
| Dados pessoais | Botões **Gerar CPF** e **Gerar CNPJ**, as opções **Usar máscara** e **CNPJ alfanumérico**, e o botão de copiar ao lado do valor |
| Cartão | Escolha da bandeira, número, validade e CVV, cada um com o seu botão de copiar |

As opções ficam salvas e valem também para o menu de contexto.

### Pelo botão direito

1. Clique com o botão direito dentro de um campo de texto.
2. Abra **Gerador de CPF, CNPJ e Cartão**.
3. Escolha **Preencher CPF**, **Preencher CNPJ**, **Preencher CNPJ
   alfanumérico**, **Número do cartão**, **Validade** ou **CVV**.

Fora de um campo, os itens viram **Copiar CPF**, **Copiar CNPJ** e assim por
diante.

O ícone da extensão avisa o resultado por dois segundos: **✓** verde quando
copiou, **!** vermelho quando a página não deixa. O Chrome bloqueia extensões
em páginas como `chrome://`, a própria Chrome Web Store e o visualizador de
PDF.

## Privacidade e permissões

A extensão não coleta, não guarda e não transmite dado nenhum. Ela não pede
acesso aos sites que você visita.

| Permissão | Para quê |
|---|---|
| `contextMenus` | Criar o menu do botão direito |
| `activeTab` | Mexer na aba só no instante em que você escolhe um item do menu |
| `scripting` | Escrever o valor no campo ou copiá-lo, nessa mesma aba |
| `storage` | Guardar as suas preferências: máscara, CNPJ alfanumérico, bandeira e tema |
| `clipboardWrite` | Copiar o valor quando não há campo para preencher |

## Rodar a partir do código

Requer **Node 20.19 ou superior** (ou 22.12+), por causa do Vite 8.

```bash
git clone https://github.com/devGuerra/extensao-gerar-cpf-cnpj.git
cd extensao-gerar-cpf-cnpj
npm install
npm run build
```

O build sai em `build/`. Para carregar no Chrome:

1. Abra `chrome://extensions`.
2. Ligue o **Modo do desenvolvedor**, no canto superior direito.
3. Clique em **Carregar sem compactação** e selecione a pasta `build/`.

Depois de cada `npm run build`, clique no ícone de recarregar do cartão da
extensão em `chrome://extensions`. O service worker do menu de contexto só
pega o código novo assim.

### Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Abre o popup num servidor local, com recarga automática. Serve para mexer no layout: as APIs `chrome.*` não existem ali, então o menu de contexto não roda |
| `npm run build` | Gera a extensão em `build/` |
| `npm run preview` | Serve o conteúdo de `build/` no navegador |

### Onde fica cada coisa

```
public/manifest.json      manifesto MV3: nome, permissões e versão
public/icons/             ícone em 16, 32, 48 e 128 px (fonte em docs/loja/icone*.svg)
src/index.jsx             entrada do popup; aplica o tema antes de renderizar
src/components/           telas do popup (App, Cpf, Card) e peças (Valor, Aviso)
src/background.js         service worker: menu de contexto, preencher e copiar
src/Helpers/createCpf.js  CPF, CNPJ e CNPJ alfanumérico
src/Helpers/createCard.js números de cartão, validade e CVV
src/Helpers/storage.js    preferências no localStorage, espelhadas no chrome.storage
src/Helpers/tema.js       tema claro e escuro
src/css/                  tokens e componentes do design system GrupoBot
docs/                     ficha e imagens da Chrome Web Store
```

## Contribuir

Correções e ideias são bem-vindas. Leia o [guia de contribuição](CONTRIBUTING.md)
antes de abrir um pull request: ele explica o fluxo de branches, o padrão de
commits e o que testar à mão.

Achou um bug? Abra uma [issue](https://github.com/devGuerra/extensao-gerar-cpf-cnpj/issues)
dizendo o que você fez, o que esperava e o que aconteceu.

## Licença

[MIT](LICENSE) © Roberto Guerra
