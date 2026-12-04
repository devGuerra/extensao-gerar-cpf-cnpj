# Ficha da Chrome Web Store

Texto para colar no Painel do Desenvolvedor. O **nome** e a **descrição breve**
não ficam aqui: saem de `public/manifest.json` e só mudam com um pacote novo.

Medições de 04/12/2026 estão em `pesquisa-web-store.md`, ao lado deste arquivo.

---

## Nome (manifest `name`, limite 75)

```
Gerador de CPF, CNPJ e Cartão de Crédito
```

## Descrição breve (manifest `description`, limite 132)

```
Gere CPF, CNPJ (inclusive o alfanumérico) e cartão de crédito para teste. Preencha o campo pelo botão direito, sem abrir nada.
```

## Categoria

Ferramentas para desenvolvedores

## Descrição detalhada (Painel, limite 16.000)

```
Gere CPF, CNPJ e cartão de crédito de teste sem sair da página que você está testando.

O QUE FAZ

• CPF válido no dígito verificador, com ou sem máscara.
• CNPJ nos dois formatos: o numérico de sempre e o alfanumérico, em vigor desde 31/07/2026.
• Cartão de crédito de teste nas bandeiras Visa, Mastercard, American Express e Discover, com número válido no algoritmo de Luhn, validade e CVV.
• Preenchimento direto no campo: clique com o botão direito dentro de um input e escolha o que gerar. O valor entra no campo e dispara os eventos que formulários em React e Vue esperam.
• Fora de um campo, o mesmo menu copia o valor para a área de transferência.
• Tema claro e escuro, com a sua escolha guardada.
• Funciona offline.

PRIVACIDADE

A extensão não coleta, não armazena e não transmite nenhum dado. Não pede acesso aos sites que você visita: ela só enxerga a aba no instante em que você escolhe um item do menu de contexto.

CÓDIGO ABERTO

https://github.com/devGuerra/extensao-gerar-cpf-cnpj

AVISO

Os números são gerados por algoritmo e servem para testar formulários e sistemas. Os dados de cartão não funcionam em compras. O uso das informações é de responsabilidade do usuário.

--------------------------------------------------------------------------------

Generate test CPF, CNPJ and credit card numbers without leaving the page you are testing.

WHAT IT DOES

• CPF with a valid check digit, with or without punctuation.
• CNPJ in both formats: the usual numeric one and the alphanumeric one, in force since 2026-07-31.
• Test credit card numbers for Visa, Mastercard, American Express and Discover, valid under the Luhn algorithm, with expiry date and CVV.
• Fills the field directly: right-click inside an input and pick what to generate. The value lands in the field and fires the events React and Vue forms expect.
• Outside a field, the same menu copies the value to the clipboard.
• Light and dark themes.
• Works offline.

PRIVACY

The extension collects, stores and transmits nothing. It does not ask for access to the sites you visit: it only sees the tab at the moment you pick an item from the context menu.

OPEN SOURCE

https://github.com/devGuerra/extensao-gerar-cpf-cnpj

WARNING

The numbers are algorithmically generated and exist to test forms and systems. The card details do not work for purchases. Use of the information is the user's responsibility.
```

---

## Justificativas de permissão (aba Privacidade)

Cinco campos obrigatórios, todos vazios em 04/12/2026 — é o que trava o botão
"Enviar para análise". Em inglês de propósito: quem lê é a equipe de análise.

### contextMenus

```
The extension adds a context menu so the user can generate a test CPF, CNPJ or credit card number directly from the field being tested. This menu is the extension's main interface: without it, every value would have to be produced in the popup and then copied and pasted by hand.
```

### activeTab

```
When the user clicks an item in the extension's context menu, the extension writes the generated value into the field that was right-clicked, or copies it to the clipboard. activeTab grants access to that single tab and only at that moment, which is precisely why the extension requests no host permissions and cannot read any site the user has not acted on.
```

### scripting

```
The generated value is written into the focused field by a function injected with chrome.scripting.executeScript into the tab where the user opened the context menu. The injected function also dispatches the input and change events that React and Vue forms require in order to register the new value. Nothing is injected without that explicit click on a menu item.
```

### storage

```
chrome.storage.local holds the user's own preferences: whether to apply punctuation to the document, whether to use the alphanumeric CNPJ format, the selected card brand and the colour theme. The service worker that builds the context menu reads these so that the menu produces values in the same format as the popup. No personal data and no browsing data is stored.
```

### clipboardWrite

```
When the user opens the context menu outside an editable field there is nothing to fill in, so the menu copies the generated value to the clipboard instead. Only the value the user has just asked for is written. The extension never reads the clipboard.
```

## Imagens (aba Ficha da loja)

Em `docs/loja/`, nos tamanhos exatos que a loja pede e sem canal alfa. As telas
do popup são capturas do build 1.8.0. A fonte de cada imagem está no canvas
do Claude Design do projeto.

| Campo no Painel | Arquivo |
|---|---|
| Capturas de tela (1280 × 800), nesta ordem | `captura-1-um-clique.png`, `captura-2-cnpj-alfanumerico.png`, `captura-3-cartao.png`, `captura-4-botao-direito.png`, `captura-5-claro-escuro.png` |
| Bloco promocional pequeno (440 × 280) | `bloco-pequeno-440x280.png` |
| Bloco de divulgação (1400 × 560) | `bloco-divulgacao-1400x560.png` |

O ícone da loja não se envia no Painel: sai do pacote, em `public/icons/icon-128.png`. O desenho fonte está em `icone.svg` (128) e `icone-16.svg`, uma versão redesenhada no grid de 16 px para a barra do Chrome e o menu do botão direito.

## Único propósito (já preenchido, 94/1.000)

```
Facilitar geração de dados aleatórios para testes de integração em desenvolvimento de software
```
