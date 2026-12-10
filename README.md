## Diferença entre roteamento HTML tradicional e SPA com React Router

No HTML tradicional cada página é um arquivo .html diferente. Quando clico em
um link, o navegador pede o novo arquivo para o servidor e a página inteira
recarrega, inclusive o menu e o rodapé.

Na SPA existe só um arquivo HTML. O React Router troca os componentes na tela
de acordo com a URL, sem recarregar o navegador. Por isso a navegação fica
mais rápida e fluida, e o menu e o rodapé continuam na tela (usando o Outlet).
Também dá para usar rotas dinâmicas, como /item/:id, e pegar o valor da URL
com o useParams.