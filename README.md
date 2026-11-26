Minha Primeira Aplicação React

Projeto desenvolvido para o Entregável 1 da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas – Semana 08.

Sobre o projeto

O objetivo deste projeto é colocar em prática os conceitos iniciais de React, JSX e componentização, desenvolvendo uma aplicação com componentes funcionais e reutilizáveis.

Componentes desenvolvidos
Header: apresenta o título da aplicação.
Footer: apresenta o texto do rodapé.
Card: recebe título e descrição por meio de props.
Lista: recebe um array de strings e utiliza o método .map() para renderizar os itens em uma lista HTML (<ul>), utilizando key para identificar cada elemento.
Reflexão: abordagem imperativa e declarativa

A abordagem imperativa, utilizada no JavaScript puro, consiste em informar passo a passo como o navegador deve realizar determinada tarefa. Por exemplo, para adicionar elementos à página, podemos manipular diretamente o DOM utilizando métodos como document.createElement() e appendChild().

Já a abordagem declarativa, utilizada pelo React, consiste em descrever como a interface deve aparecer de acordo com os dados disponíveis. O React fica responsável por atualizar a interface quando esses dados são modificados, tornando o desenvolvimento mais organizado e facilitando a manutenção do código.

O Virtual DOM otimiza a performance porque permite que o React compare a representação anterior da interface com a nova versão. Dessa forma, identifica quais elementos precisam ser atualizados e aplica as alterações necessárias no DOM real, evitando manipulações desnecessárias.

Conclusão

Com o desenvolvimento deste projeto, foi possível compreender os fundamentos do React, a sintaxe JSX, a criação de componentes funcionais, o compartilhamento de informações por meio de props e a renderização dinâmica de listas utilizando o método .map().

Essa atividade contribuiu para entender a importância da componentização e da abordagem declarativa na criação de interfaces modernas e reutilizáveis.