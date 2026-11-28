# Atualização do estoque UZILAI

## O que foi adicionado
- Sete referências de fotos reais dos shorts enviadas pelo proprietário: Verde escuro, Grafite, Telha, Cinza mescla, Preto, Branco e Marrom.
- Cadastro de produto com várias cores no mesmo formulário: selecione várias cores de uma vez, escolha/envie uma foto por cor e crie automaticamente as variações P, M, G e GG para cada cor, com SKU próprio.
- Estoque inicial das variações começa em zero; ajuste a quantidade de cada cor/tamanho pela tela Estoque e produtos > Movimentar.
- Upload de novas fotos diretamente no cadastro, pelo celular ou computador.
- As fotos enviadas são reduzidas para WebP e salvas na tabela `image_assets` do banco Turso, vinculadas à conta da loja. Não dependem do armazenamento temporário do Vercel.
- A tabela `image_assets` é criada automaticamente pelo inicializador do banco quando o app acessa o Turso; não é necessário apagar nem recriar tabelas existentes.
- `.gitignore` atualizado para não enviar arquivos `.env*` ao GitHub (exceto `.env.example`).

## Como publicar
1. Descompacte este projeto atualizado.
2. Substitua os arquivos do repositório GitHub pelos arquivos desta pasta, preservando os arquivos de ambiente locais e sem enviar segredos.
3. Faça commit e push para a branch `main`.
4. O Vercel conectado ao GitHub deve iniciar um novo deployment automaticamente.
5. Entre na UZILAI, abra **Estoque e produtos** e use **Cadastrar produto com várias cores**. Cadastre o modelo uma vez, selecione todas as cores, associe uma foto a cada cor e informe custo e preços. O estoque começa em zero e cada quantidade por cor/tamanho pode ser ajustada depois na tela de estoque.

## Cores incluídas
Verde escuro, Grafite, Telha, Cinza mescla, Preto, Branco e Marrom.

As fotos de blusas foram deixadas de fora. A foto dobrada cuja cor não estava clara também foi deixada de fora para não cadastrar uma cor errada.

## Observação
Os preços e as quantidades reais não foram inventados. O cadastro da grade pede que sejam informados antes de salvar. Se ainda não souber a quantidade, pode informar zero e fazer a entrada depois pela função **Movimentar estoque**.
- Sessão administrativa persistente por 365 dias (1 ano) em cada dispositivo, com cookie HttpOnly/Secure/SameSite; sair encerra a sessão daquele dispositivo. A senha não é salva no navegador.

## Limpeza de dados de teste

Em Configurações > Dados e formação de preço existe a ação **Limpar vendas e estoque de teste**. Após confirmação, ela apaga as vendas, produtos/estoque e movimentações; preserva clientes e despesas. A ação só é executada quando o proprietário confirma dentro do painel.
