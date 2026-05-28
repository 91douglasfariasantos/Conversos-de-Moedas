
# 💱Conversor de moedas by DevClub 

Aplicação web desenvolvida com **HTML, CSS e JavaScript**, criada para converter valores de **Real Brasileiro (BRL)** para outras moedas, como **Dólar Americano, Euro, Bitcoin e Iene Japonês**.

<img  src="./assest/readme.png" alt="readme">

## 🚀 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Intl.NumberFormat

## 📌 Funcionalidades

- Conversão de Real Brasileiro para Dólar Americano
- Conversão de Real Brasileiro para Euro
- Conversão de Real Brasileiro para Iene Japonês
- Alteração dinâmica do nome da moeda
- Alteração dinâmica da imagem da moeda
- Formatação automática dos valores monetários
- Interface simples, moderna e responsiva

## 🎨 Layout

O projeto possui uma interface visual moderna com:

- Fundo roxo
- Card centralizado
- Campos de seleção e entrada
- Botão de conversão
- Área de resultado com ícones das moedas
- Design limpo e intuitivo

## 📁 Estrutura do projeto

```bash
devclub-convert-money/
│
├── index.html
├── style.css
├── scripts.js
└── assest/
    ├── logo.gif
    ├── REal (1).png
    ├── Dolar.png
    ├── Euro.png
    ├── Bit.png
    ├── Iene.jpg
    └── seta.png
````

## 🖥️ Como executar

1. Clone o repositório:

```bash
git clone https://github.com/seu-usuario/devclub-convert-money.git
```

2. Acesse a pasta do projeto:

```bash
cd devclub-convert-money
```

3. Abra o arquivo `index.html` no navegador.

## 💻 Como funciona

O usuário informa um valor em Real Brasileiro, escolhe a moeda de destino e clica no botão **Converter**.

O JavaScript captura o valor digitado, identifica a moeda escolhida e realiza o cálculo com base nas taxas configuradas no código.

```javascript
const dolarToday = 5.2;
const euroToday = 6.2;
const ieneToday = 0.035;
```

Depois, o resultado é exibido na tela com a formatação correta de cada moeda usando `Intl.NumberFormat`.


## 👨‍💻 Autor

Desenvolvido por **Douglas Faria**  e **Devclub**.


