# Cardápio Digital — Sushi Delivery

Cardápio digital mobile-first com carrinho de pedidos persistente (`localStorage`), envio formatado para o WhatsApp e integração opcional com **Google Sheets** para o dono gerenciar preços, disponibilidade e novos pratos sem mexer no código.

## ⚙️ Configuração rápida (`script.js`)

No topo do arquivo `script.js`:

```js
const WHATSAPP_DELIVERY = '13863380176'; // DDI + DDD + número (somente dígitos)
const TAXA_ENTREGA = null;               // Ex.: 5.00 para taxa fixa, ou null para "Taxa de entrega a confirmar"
const GOOGLE_SHEET_CSV_URL = '';         // Link CSV publicado do Google Sheets
```

## 📊 Como gerenciar o cardápio pelo Google Sheets (sem mexer no código)

1. Acesse [sheets.google.com](https://sheets.google.com) logado na conta **`deliverysushi692@gmail.com`**.
2. Crie uma **Planilha em branco** e vá em **Arquivo → Importar → Fazer upload**, selecionando o arquivo `cardapio-planilha.csv` desta pasta (escolha *Substituir planilha* e separador *Vírgula*).
3. Na planilha importada, o dono pode a qualquer momento:
   - **Pausar / Reativar um prato:** mudar a coluna `disponivel` para `NAO` (oculta na hora) ou `SIM`.
   - **Alterar preço:** editar a coluna `preco` (ex.: `$25` ou `25,00`).
   - **Excluir prato:** apagar a linha.
   - **Adicionar prato:** inserir uma nova linha seguindo as colunas (`categoria_id`, `categoria_nome`, `prato`, `preco`, `disponivel`, etc.).
4. Para conectar ao site (feito apenas 1 vez):
   - No Google Sheets, clique em **Arquivo → Compartilhar → Publicar na Web**.
   - Escolha **Página inteira / Aba atual** e formato **Valores separados por vírgula (.csv)** e clique em **Publicar**.
   - Copie o link gerado e cole em `GOOGLE_SHEET_CSV_URL` no topo do `script.js` (e envie no GitHub).
   - A partir daí, **toda alteração na planilha atualiza o site automaticamente**, sem precisar mexer em código!

## 🚀 GitHub Pages

O site está configurado para publicação na conta `deliverysushi` (`https://deliverysushi.github.io/sushi-delivery/`).
