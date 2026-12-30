# Biblioteca interativa

Dois livros-jogos em inglês A1–A2 para quem fala português: *Mystery in London* e *Survive!*. São 60 finais, com ficha de personagem, dados, combate, sobrevivência, narração e exercícios.

## Como abrir

- **Na internet:** https://eli-mesquita.github.io/biblioteca-interativa/
- **No computador:** baixe a pasta inteira e abra `index.html`. Funciona sem internet, menos os links e as ilustrações originais do IFLEARN.

Quando o site do IFLEARN está acessível, Ajustes mostra a opção de usar as ilustrações originais, carregadas direto de lá.

## Onde mudar

| Arquivo | O que tem |
|---|---|
| `historia-londres.js`, `historia-survive.js` | textos, escolhas, testes, combates e finais (o formato está explicado no topo do primeiro) |
| `dicionario.js` | tradução palavra por palavra e verbos irregulares |
| `aula.js` | exercícios tirados das frases de cada página, sessão sem repetição, caderno de revisão e microfone |
| `motor.js` | regras: ficha, itens, perfis, clima, acampamento, combate (`prepara`, `rodada`) e preço da tradução (`custoPagina`, `traduzPalavra`) |
| `telas.js`, `estilo.css`, `fontes.css` | tudo o que aparece na página |
| `conta.js` | contas no aparelho (nome, avatar, progresso), exportar e importar por arquivo |
| `pesquisa.js` | modo de pesquisa: códigos sorteados, modo de tradução travado, dados iguais, registro por página e tabelas em CSV |
| `arte.js`, `pixel.js` | desenhos e sua conversão em pixel art. `PALCO`, em `arte.js`, diz quem aparece em cada página, onde e com que expressão |
| `som.js` | efeitos e ambiente, gerados por código |
| `voz.js`, `indice-voz.js`, `voz/` | narração (se mudar um texto em inglês, a gravação daquela página fica antiga) |
| `iflearn.js` | página equivalente no IFLEARN original |

## Modo de pesquisa

Em Professores, "Ligar o modo de pesquisa neste computador" faz o navegador abrir sempre na tela de código.

1. **Códigos:** a Área do pesquisador sorteia um código por aluno, em blocos de 12 dentro de cada turma. O código guarda a ordem das histórias e os dois modos de tradução, e confere erros de digitação. Sorteie uma vez só e guarde a lista.
2. **Leitura:** 35 minutos de jogo e 10 livres (`Pesq.MIN`). Ficha (`Pesq.FICHA`) e dados (`Pesq.SEM`) são iguais para todos.
3. **Português:** só aparece pela tradução da página, quando o modo permite. A interface e as regras continuam em português.
4. **Dados:** ficam no navegador. Baixe o arquivo de cada computador e abra todos na Área do pesquisador para gerar as tabelas de páginas e de ações. O nome do aluno nunca é pedido.

Ao mudar regras, textos ou registro, mude também `Pesq.VER`: a versão sai em cada linha das tabelas.

## Antes de enviar uma mudança

Rode `node verifica.js`. Ele aponta links quebrados, páginas inalcançáveis, marcas sem uso, palavras sem tradução ou sem voz e gravações de tamanho estranho.

## Fontes e direitos

- Os textos são novos e partem das premissas de *Mystery in London* e *Survive!*, de Helen Brooke (Oxford Bookworms, Oxford University Press), como aparecem no [IFLEARN](https://eli-mesquita.github.io/IFLEARN/), de Elielson Mesquita (IFCE/ProfEPT). Nenhuma imagem, áudio ou texto do original está nesta pasta.
- **Autorização dos titulares das histórias originais: pendente.** Resolva isso antes de divulgar.
- Narração sintética: Piper, vozes "cori" e "ljspeech", treinadas com gravações em domínio público.
- Fontes: Jersey 10 e Atkinson Hyperlegible, licença SIL Open Font License 1.1.
