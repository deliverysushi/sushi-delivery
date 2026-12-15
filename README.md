# Cardápio Digital — Sushi Delivery

Cardápio digital mobile-first com carrinho de pedidos persistente (`localStorage`) e envio formatado para o WhatsApp, pronto para hospedagem gratuita no **GitHub Pages**.

## ⚙️ Configuração rápida (WhatsApp e Taxa de Entrega)

Abra o arquivo `script.js` e edite as duas primeiras constantes no topo do arquivo:

```js
const WHATSAPP_DELIVERY = '13863380176'; // DDI + DDD + número (somente dígitos)
const TAXA_ENTREGA = null;               // Ex.: 5.00 para taxa fixa, ou null para "Taxa de entrega a confirmar"
```

## 🚀 Como publicar gratuitamente no GitHub Pages

1. Crie uma conta (ou faça login) em [github.com](https://github.com).
2. Clique em **New** (Novo repositório), dê um nome (ex.: `cardapio-sushi`), deixe como **Public** e clique em **Create repository**.
3. Envie os arquivos do site para o repositório:
   - Pelo site do GitHub: clique em **uploading an existing file**, arraste `index.html`, `style.css`, `script.js` e a pasta `images/` (não precisa enviar os `.pdf` nem as fotos soltas originais), e clique em **Commit changes**.
   - Ou via Git no terminal:
     ```bash
     git init
     git add index.html style.css script.js images README.md
     git commit -m "Publica cardápio digital"
     git branch -M main
     git remote add origin https://github.com/SEU_USUARIO/cardapio-sushi.git
     git push -u origin main
     ```
4. No repositório do GitHub, acesse **Settings** → **Pages** (no menu lateral).
5. Em **Build and deployment**, selecione **Source: Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde ~1 minuto e atualize a página: o link público (`https://SEU_USUARIO.github.io/cardapio-sushi/`) aparecerá no topo para compartilhar no WhatsApp!
