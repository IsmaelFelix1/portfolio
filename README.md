# Portfólio — Ismael Felix

Portfólio web de página única para **Ismael Felix**, desenvolvedor de sistemas em Fortaleza (CE), com foco em Delphi, SQL Server e integrações de pagamentos e banking. O conteúdo foi organizado a partir das informações dos prints do perfil fornecidos.

![Prévia do portfólio em desktop](preview-desktop.png)

<p align="center">
  <img src="preview-mobile.png" width="300" alt="Prévia mobile do portfólio de Ismael Felix">
</p>

Seção de Formação com o tecnólogo pela UNIFOR incluído:

![Seção de Formação do portfólio com MBA USP/Esalq, SENAI/SC e Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNIFOR](preview-formacao.png)

## O que tem no site

- **Hero** com nome, posicionamento profissional, status de disponibilidade, destaques de experiência e um “mapa de atuação” animado em SVG/CSS.
- **Sobre** com resumo profissional, citação do perfil e cartão de informações rápidas.
- **Experiência** na Konstroi: cargo atual como Desenvolvedor de Sistemas e passagem como Estagiário de Desenvolvimento.
- **Projetos** Destrava Língu e Blog Pessoal, com capas ilustrativas feitas em HTML/CSS e chamada para o GitHub.
- **Formação e stack**: Tecnólogo em Análise e Desenvolvimento de Sistemas pela UNIFOR (2017–2020), MBA em Engenharia de Software (USP/Esalq, em andamento), Computer Support Specialist (SENAI/SC) e agrupamento de tecnologias e competências.
- **Contato** com link confirmado para o GitHub e botão para copiar o endereço do portfólio.
- Layout responsivo, menu móvel com foco preso e fechamento por `Esc`, navegação com seção ativa, animações de entrada, efeito de luz nos cartões e respeito a `prefers-reduced-motion`. O “mapa de atuação” usa animações CSS (inclusive os pontos que percorrem as linhas), sem depender de SMIL.

## Ver localmente

Não há etapa de build nem dependências para executar o site. Basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor estático:

```bash
python -m http.server 8080
```

Depois, acesse `http://localhost:8080`. Para o clipboard funcionar em todos os navegadores, prefira `localhost` em vez de abrir por `file://`.

## Estrutura

```text
.
├── index.html
├── README.md
├── preview-desktop.png
├── preview-mobile.png
├── preview-formacao.png
└── assets
    ├── css
    │   └── styles.css
    ├── js
    │   └── main.js
    ├── fonts
    │   ├── bricolage-grotesque-latin.woff2
    │   ├── dm-sans-latin.woff2
    │   ├── instrument-serif-latin.woff2
    │   ├── instrument-serif-italic-latin.woff2
    │   ├── jetbrains-mono-latin.woff2
    │   └── licenses/
    └── img
        ├── favicon.svg
        ├── ismael-felix.png
        └── og-cover.png
```

## Personalização

### 1. Contato

O GitHub indicado no print foi confirmado e já está configurado. **LinkedIn e e-mail não aparecem nos prints**, por isso não foram inventados: os botões correspondentes ficam ocultos até serem preenchidos.

Em `assets/js/main.js`, edite o objeto no topo do arquivo:

```js
const PROFILE_LINKS = {
  github: "https://github.com/IsmaelFelix1",
  linkedin: "", // ex.: "https://www.linkedin.com/in/seu-perfil"
  email: "", // ex.: "voce@email.com"
};
```

Ao preencher `linkedin` e/ou `email`, os botões extras aparecem automaticamente na seção de contato e o ícone do LinkedIn também aparece no rodapé. Para e-mail, o site monta o link `mailto:` sozinho.

### 2. Conteúdo e projetos

- Textos, datas, tags e seções estão em `index.html`.
- As capas de Destrava Língu e Blog Pessoal são **prévias ilustrativas** em HTML/CSS, inspiradas nas informações e referências visuais dos prints — não são capturas oficiais dos sistemas. Quando houver imagens reais, substitua os blocos `.mock` dentro de cada `.project__visual` por `<img>` (mantendo o texto alternativo).
- O avatar em `assets/img/ismael-felix.png` foi recortado do próprio print do LinkedIn. Ele funciona bem nos tamanhos em que aparece, mas a resolução original é limitada; vale substituí-lo por uma foto de maior qualidade quando possível.
- Os números “4+ anos” e “desde 2021” devem ser revisados periodicamente. “Pós-graduando” pode virar “Pós-graduado” após a conclusão do MBA.

### 3. Cores, fontes e imagem de compartilhamento

- As cores, fontes, raios e espaçamentos estão centralizados em `:root`, no início de `assets/css/styles.css`.
- As fontes são auto-hospedadas (Bricolage Grotesque, DM Sans, Instrument Serif e JetBrains Mono) e não dependem de CDN.
- A imagem `assets/img/og-cover.png` (1200 × 630) é usada nas metatags `og:image` e `twitter:image`. Antes de publicar, troque os caminhos relativos em `index.html` pela URL absoluta definitiva (por exemplo, `https://seu-dominio.com/assets/img/og-cover.png`), pois algumas redes sociais exigem URL completa.

### 4. Se o repositório for publicado em um subdiretório

O site usa apenas caminhos relativos, então funciona em GitHub Pages de projeto (`usuario.github.io/repositorio/`) sem mudanças. Apenas a URL absoluta da imagem de compartilhamento precisa ser ajustada.

## Publicação

O projeto é 100% estático:

- **GitHub Pages**: envie os arquivos para o repositório, abra *Settings → Pages* e publique a branch principal na raiz.
- **Netlify / Vercel / Cloudflare Pages**: conecte o repositório, deixe o comando de build vazio e use a raiz do projeto como diretório de publicação.

Também é possível arrastar a pasta para qualquer hospedagem estática.

## Acessibilidade e desempenho

- Estrutura semântica com `header`, `nav`, `main`, `section`, `article`, `aside` e `footer`.
- Link “Pular para o conteúdo”, foco visível, navegação por teclado e menu móvel com `aria-expanded`, `inert`, foco preso e retorno de foco ao fechar.
- Animações e efeitos são desativados em `prefers-reduced-motion: reduce`. Quem estiver com essa preferência ativa vê um botão “Ativar animações” abaixo do card do hero e pode liberar as animações manualmente; a escolha fica salva em `localStorage`.
- Sem bibliotecas de terceiros, sem rastreadores e sem requisições externas em tempo de carregamento.
- Animações contínuas são pausadas quando a seção sai da tela e o header dispensa `backdrop-filter` em telas pequenas, reduzindo o custo de CPU/GPU no celular.
- Fontes locais em WOFF2, avatar leve e capas vetoriais/CSS.

Validação local realizada com Chrome 159 (headless) e Playwright:

- 34 verificações funcionais aprovadas (navegação, menu móvel, foco, âncoras, cópia de link, movimento reduzido e ausência de overflow horizontal).
- Larguras testadas: 320, 360, 390, 430, 540, 640, 768, 820, 1024, 1280, 1440 e 1920 px.
- Axe-core (WCAG 2.1 A/AA + boas práticas): **0 violações automatizadas** em desktop e mobile. Testes automatizados não substituem uma revisão manual com leitor de tela.

## Créditos e observações

- Dados profissionais, projetos, formação e competências foram extraídos dos prints fornecidos; o perfil público do GitHub foi consultado apenas para confirmar o endereço já indicado no print.
- Capas dos projetos, ícones e composições visuais foram criados para este portfólio.
- Fontes distribuídas sob SIL Open Font License 1.1; os textos das licenças estão em `assets/fonts/licenses/`.
- O código do site (HTML, CSS e JavaScript) é de uso livre para o portfólio de Ismael Felix.
