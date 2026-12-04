# Como contribuir

Obrigado por querer ajudar. Este guia mostra o caminho do clone até o pull
request aceito. Se for a sua primeira contribuição em código aberto, siga na
ordem; se já tiver prática, os pontos que importam aqui são as branches, os
commits e o roteiro de teste manual.

## Antes de começar

- **Bug pequeno ou erro de texto:** pode mandar o pull request direto.
- **Funcionalidade nova ou mudança de comportamento:** abra uma
  [issue](https://github.com/devGuerra/extensao-gerar-cpf-cnpj/issues) antes
  e descreva a ideia. Assim a gente combina o caminho antes de você gastar
  tempo, e evita um PR que não pode entrar.
- **Permissão nova no manifest:** sempre começa por uma issue. Cada permissão
  aparece para quem instala e passa pela análise da Chrome Web Store. A
  extensão hoje não pede acesso a nenhum site, e isso é de propósito.

## Fluxo de branches

| Branch | Papel |
|---|---|
| `master` | O que está publicado na loja. Protegida: só recebe código por pull request |
| `develop` | Onde as mudanças se juntam antes de virar versão |
| `sua-branch` | Onde você trabalha |

Abra o seu pull request **contra a `develop`**, não contra a `master`.

## Passo a passo

### 1. Faça um fork e clone

No GitHub, clique em **Fork**. Depois:

```bash
git clone https://github.com/SEU-USUARIO/extensao-gerar-cpf-cnpj.git
cd extensao-gerar-cpf-cnpj
git remote add upstream https://github.com/devGuerra/extensao-gerar-cpf-cnpj.git
```

### 2. Crie uma branch a partir da develop atualizada

```bash
git fetch upstream
git switch -c fix/validade-do-cartao upstream/develop
```

Dê à branch um nome que diga o que ela faz, com o mesmo prefixo do commit
(`feat/`, `fix/`, `docs/`, `chore/`).

### 3. Instale e rode

Requer Node 20.19 ou superior (ou 22.12+).

```bash
npm install
npm run dev     # popup no navegador, com recarga automática
npm run build   # extensão completa em build/
```

`npm run dev` serve para mexer no layout do popup. O menu de contexto depende
das APIs `chrome.*`, que só existem com a extensão carregada: para ele, rode
`npm run build` e carregue a pasta `build/` em `chrome://extensions` (veja o
[README](README.md#rodar-a-partir-do-código)).

### 4. Faça a mudança

- Mantenha o pull request pequeno e com um assunto só. Dois assuntos, dois PRs.
- Siga o estilo do arquivo que você está editando.
- Nomes de variáveis, funções e comentários em português, como no resto do
  código.
- Comentário explica **por que**, não o que a linha faz. Veja os de
  `src/background.js` como exemplo.
- Cor, fonte, espaçamento e raio vêm dos tokens em `src/css/tokens.css`. Não
  coloque valores soltos no CSS dos componentes, para o tema escuro continuar
  funcionando.
- Não suba `build/`, `.zip`, `.crx` nem `.pem`.

### 5. Teste à mão

Ainda não há testes automatizados, então o roteiro abaixo é o que garante que
nada quebrou. Rode `npm run build`, recarregue a extensão em
`chrome://extensions` e confira o que a sua mudança toca:

**Popup**
- [ ] Abre com um CPF já gerado.
- [ ] **Gerar CPF** e **Gerar CNPJ** funcionam com e sem **Usar máscara**.
- [ ] Com **CNPJ alfanumérico** marcado, o CNPJ sai com letras.
- [ ] O botão de copiar copia e mostra o aviso "Copiado".
- [ ] Na aba **Cartão**, as quatro bandeiras geram número, validade e CVV.
- [ ] O botão de tema troca entre claro e escuro, e a escolha continua ao
      fechar e abrir o popup.

**Menu de contexto**
- [ ] Botão direito num `<input>`: os itens **Preencher** aparecem e preenchem
      o campo.
- [ ] Botão direito fora de um campo: os itens **Copiar** aparecem, copiam e
      o ícone mostra **✓**.
- [ ] Numa página onde o Chrome bloqueia extensões (a própria Chrome Web
      Store, por exemplo), o ícone mostra **!** em vez de falhar calado.
- [ ] Num formulário React ou Vue, o valor preenchido é aceito pelo
      formulário (por exemplo, o botão de enviar habilita).

Se mexeu nos geradores, confira alguns valores num validador de CPF, CNPJ ou
Luhn.

### 6. Commit

Mensagens em português, no padrão
[Conventional Commits](https://www.conventionalcommits.org/pt-br/), com o
verbo no presente:

```
feat: preenche campos pelo menu de contexto
fix: corrige validade de cartão inválida em dezembro
docs: explica como carregar a extensão sem compactação
chore: atualiza o Vite
```

| Prefixo | Quando |
|---|---|
| `feat` | Algo novo para quem usa a extensão |
| `fix` | Correção de bug |
| `docs` | Só documentação |
| `refactor` | Muda o código sem mudar o comportamento |
| `chore` | Dependências, configuração, versão |

### 7. Abra o pull request

```bash
git push origin fix/validade-do-cartao
```

No GitHub, abra o pull request da sua branch para a **`develop`** do
repositório original. Na descrição, conte:

- **o que** mudou e **por quê** (link da issue, se houver);
- **como testou**: quais itens do roteiro acima você conferiu;
- **um print** quando a mudança for visual, no tema claro e no escuro.

Toda mudança passa por revisão antes de entrar. Se pedirem ajuste, faça novos
commits na mesma branch: o pull request se atualiza sozinho.

## Versões e publicação

Quem publica na Chrome Web Store é o mantenedor. Você não precisa mexer na
versão no seu pull request.

Para referência, uma versão nova segue estes passos:

1. Sobe a versão em `public/manifest.json` e `package.json` (por exemplo,
   `chore: 1.8.1`).
2. Leva a `develop` para a `master` por pull request.
3. Roda `npm run build` e compacta o conteúdo de `build/` num `.zip`.
4. Envia o `.zip` no Painel do Desenvolvedor da Chrome Web Store.

O texto e as imagens da ficha da loja ficam em [`docs/`](docs/ficha-web-store.md).

## Dúvidas

Abra uma [issue](https://github.com/devGuerra/extensao-gerar-cpf-cnpj/issues)
com a pergunta. Não existe pergunta boba, e a resposta costuma ajudar quem vem
depois.
