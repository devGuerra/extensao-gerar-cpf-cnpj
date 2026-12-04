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
