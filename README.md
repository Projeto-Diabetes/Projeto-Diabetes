# Informe Diabetes

**Informação e cuidado | Conecta Saúde — Tecnologia que Cuida**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

<img src="imagens/logo-informe-diabetes.png" alt="Logo do Informe Diabetes" width="260">

> Diabetes: a informação é o primeiro passo para a prevenção. Cuide-se hoje. Viva melhor amanhã.

## Sobre o projeto

O **Informe Diabetes** é um site informativo e educativo desenvolvido no contexto do projeto interdisciplinar **Conecta Saúde — Tecnologia que Cuida**, que integra a disciplina de Experiência do Usuário (UX) e a área de Enfermagem.

A proposta é reunir informações sobre diabetes em um ambiente digital simples, organizado e interativo, facilitando a compreensão da doença, de seus diferentes tipos, dos sinais de alerta e dos cuidados relacionados à prevenção e ao controle.

O projeto aproxima os conhecimentos de desenvolvimento web das necessidades da área da saúde, valorizando a conscientização, a educação em saúde e o acesso à informação.

## Problema e justificativa

Embora exista uma grande quantidade de informações sobre saúde na internet, nem sempre esses conteúdos são apresentados de forma clara, organizada e fácil de compreender. A linguagem excessivamente técnica e as dificuldades de navegação podem criar barreiras para quem busca orientações.

Diante desse cenário, o Informe Diabetes propõe uma experiência educativa que combina textos, imagens, recursos interativos e referências institucionais em uma única página. A proposta não é substituir o atendimento profissional, mas facilitar o acesso ao conhecimento e incentivar a busca por orientação adequada.

## Objetivos

### Objetivo geral

Desenvolver uma solução web educativa sobre diabetes, aplicando princípios de Experiência do Usuário para facilitar o acesso à informação e contribuir para a conscientização sobre a saúde.

### Objetivos específicos

- Explicar o que é diabetes e qual é a função da insulina no organismo.
- Apresentar os principais tipos de diabetes, seus sintomas e características.
- Divulgar hábitos saudáveis e cuidados relacionados à prevenção do diabetes tipo 2 e ao controle da doença.
- Estimular o aprendizado por meio de um quiz com feedback educativo.
- Disponibilizar contatos e referências de instituições da área da saúde.
- Oferecer uma interface responsiva, intuitiva e com recursos de acessibilidade.

## Público-alvo

O site é direcionado à população em geral, especialmente às pessoas interessadas em conhecer melhor o diabetes, familiares, cuidadores e estudantes que buscam informações introdutórias sobre o tema. A interface também considera usuários com diferentes níveis de familiaridade com a tecnologia.

## Funcionalidades

| Seção | Descrição |
| --- | --- |
| Início | Banner de conscientização e menu de navegação entre as seções da página. |
| Sobre o diabetes | Card interativo com efeito de rotação, explicando a doença e o funcionamento da insulina. |
| Tipos de diabetes | Cards informativos sobre diabetes tipo 1, tipo 2, pré-diabetes e diabetes gestacional. |
| Prevenção e cuidados | Carrossel com nove conteúdos educativos, navegação manual, reprodução automática e janelas com informações complementares. |
| Quiz educativo | Seis perguntas de múltipla escolha, feedback explicativo, contador de acertos, barra de progresso, resultado final e opção de reiniciar. |
| Contatos | Links úteis, instituições de referência, telefones e canais de orientação em saúde. |
| Acessibilidade | Integração com o VLibras e recursos de apoio à navegação por teclado. |

## Experiência do Usuário (UX)

O desenvolvimento considera a facilidade de utilização e a compreensão das informações como aspectos centrais da experiência.

Entre os recursos implementados no código estão:

- Navegação por seções, com menu adaptável a dispositivos móveis.
- Identidade visual baseada em tons de verde, associada à temática de saúde e cuidado.
- Organização das informações em blocos, cards e elementos visuais.
- Feedback imediato no quiz, com explicações das respostas.
- Bloqueio do avanço no quiz antes da seleção de uma alternativa.
- Indicadores de progresso e pontuação.
- Textos alternativos em imagens e atributos ARIA em componentes da interface.
- Estilos de foco para navegação por teclado e suporte à preferência por movimento reduzido.
- Integração com o VLibras, ferramenta de tradução de conteúdos digitais para Libras.

Esses recursos representam iniciativas de acessibilidade e usabilidade, sem constituir uma certificação de conformidade com padrões de acessibilidade.

## Metodologia do projeto

O roteiro do Conecta Saúde estabelece seis etapas de desenvolvimento centrado no usuário:

| Etapa | Finalidade |
| --- | --- |
| 1. Empatia e pesquisa | Compreender as dificuldades, experiências e necessidades dos estudantes de enfermagem por meio de entrevistas. |
| 2. Definição do problema | Analisar as informações coletadas, priorizar necessidades e definir o público-alvo e a persona. |
| 3. Proposta de solução | Planejar o site, suas funcionalidades, a organização das informações e a identidade visual. |
| 4. Desenvolvimento | Implementar a solução web e seus recursos educativos e interativos. |
| 5. Pré-teste e validação | Observar a utilização da solução por dois participantes da pesquisa inicial, registrar dificuldades e realizar melhorias. |
| 6. Apresentação final | Demonstrar o produto e apresentar o processo de desenvolvimento e as decisões de UX. |

A pesquisa com usuários é orientada por questões sobre familiaridade com tecnologia, acesso a informações confiáveis, dificuldades de navegação e preferências por formatos educativos.

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| HTML5 | Estruturação das seções e dos conteúdos. |
| CSS3 | Identidade visual, layout, responsividade e efeitos de interação. |
| JavaScript | Funcionamento dos cards, carrossel, modais e quiz. |
| Bootstrap 5.3.3 | Componentes de interface, sistema de grid e menu responsivo. |
| Font Awesome 6.7.2 | Ícones utilizados na interface. |
| VLibras | Recurso complementar de acessibilidade em Libras. |
| Git e GitHub | Versionamento e organização colaborativa do código-fonte. |

## Estrutura do repositório

```text
Projeto-Diabetes/
├── imagens/       # Imagens, identidade visual e favicon
├── index.html     # Estrutura e conteúdo da página
├── style.css      # Estilização e responsividade
├── cards.js       # Interações dos cards informativos
├── script.js      # Carrossel e modais de prevenção e cuidados
├── quiz.js        # Perguntas, respostas, feedback e pontuação
└── README.md      # Documentação do projeto
```
## Como executar o projeto

O **Informe Diabetes** está hospedado no GitHub Pages e pode ser acessado gratuitamente por meio de qualquer navegador, tanto em computadores quanto em dispositivos móveis.

Não é necessário realizar instalações, baixar arquivos ou configurar qualquer ambiente de desenvolvimento.

**Acesse o site:** [Informe Diabetes](https://projeto-diabetes.github.io/Projeto-Diabetes/)

## Equipe e divisão de responsabilidades

O desenvolvimento foi dividido entre os quatro integrantes da equipe, de acordo com as seções e funcionalidades do site.

| Integrante | Responsabilidades |
| --- | --- |
| Gabriel Henrique Vieira Miranda | Seção inicial, banner e menu de navegação. |
| Mateus Guimarães Souza | Seções sobre diabetes e tipos de diabetes, incluindo os cards informativos e suas interações. |
| Jhonata Gabriel Rodrigues de Souza Dias | Seção de prevenção e cuidados, incluindo o carrossel de conteúdos e suas interações. |
| Yago Teixeira Almeida Nascimento | Quiz educativo, lógica de perguntas e respostas, feedback e pontuação, além do rodapé com contatos, links úteis e instituições de referência. |

## Fontes de informação

O site disponibiliza referências e canais de orientação de instituições relacionadas à saúde e ao diabetes:

- [Ministério da Saúde — Diabetes](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/diabetes)
- [Ministério da Saúde — Diagnóstico precoce e tratamento](https://www.gov.br/saude/pt-br/assuntos/noticias/2022/novembro/diabetes-tem-tratamento-e-o-diagnostico-precoce-evita-complicacoes)
- [Sociedade Brasileira de Diabetes (SBD)](https://diabetes.org.br/)
- [Associação Nacional de Atenção ao Diabetes (ANAD)](https://www.anad.org.br/)
- [ADJ Diabetes Brasil](https://adj.org.br/)
- [Prefeitura de Belo Horizonte — Diabetes](https://prefeitura.pbh.gov.br/saude/informacoes/vigilancia/vigilancia-epidemiologica/doencas-e-agravos-nao-transmissiveis/diabetes)

A validação das informações de saúde por um professor de enfermagem é uma orientação do projeto interdisciplinar antes de eventual publicação.

## Aviso importante

O Informe Diabetes possui finalidade exclusivamente informativa e educativa. Seus conteúdos e o quiz não oferecem diagnósticos, prescrições ou recomendações clínicas automatizadas e não substituem a avaliação ou o acompanhamento de profissionais de saúde.

## Considerações finais

O Informe Diabetes demonstra como o desenvolvimento web pode contribuir para a educação em saúde por meio de uma interface que busca tornar informações relevantes mais compreensíveis e acessíveis. O projeto também proporciona uma oportunidade de aplicar conhecimentos de programação, design de interfaces, colaboração em equipe e Experiência do Usuário em um contexto interdisciplinar.

---

**Informe Diabetes — Conecta Saúde | Projeto acadêmico, 2026.**
