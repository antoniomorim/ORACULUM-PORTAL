# ORACULUM — edição de 21 de dezembro de 2026

## O que foi incluído

- **Pergaminho Digital nº 002**: *O futuro começa a encontrar seus limites*, com o radar de oito dimensões, o sinal do dia, a matriz fuzzy heurística, hipótese causal, cenários e previsão aberta.
- Cinco novos sinais da memória externa, com suas fontes e limitações.
- Um leitor de Pergaminhos dentro do PWA com atualização pelo botão **Verificar atualização**.
- Cache de serviço atualizado para tentar carregar a edição mais recente da rede e usar a última edição disponível quando estiver offline.
- Exportador automatizado que, depois de configurado no GitHub Actions, gera um boletim técnico diário baseado nas linhas da planilha. Uma edição editorial curada, quando existir no repositório, não é substituída.

## Atenção: o que ainda NÃO aconteceu

O arquivo `ORACULUM-APP.zip` que você enviou não foi disponibilizado no ambiente de edição desta conversa. Este ZIP é uma **versão de recuperação independente**, não uma modificação verificável dos arquivos originais.

**O aplicativo instalado no smartphone NÃO é atualizado apenas por gerar este arquivo.** Para aparecer no endereço público, este pacote precisa ser mesclado e publicado no repositório real que hospeda o ORACULUM. Não conseguimos confirmar nem efetuar esse push a partir desta sessão.

## Como ativar atualizações futuras

1. Integrar este código à raiz do repositório que realmente publica o portal, preservando suas alterações originais. Testar primeiro numa branch de homologação.
2. Confirmar GitHub Pages habilitado para a branch/pasta correta.
3. Habilitar GitHub Actions com permissão de gravar conteúdos e autenticação Google Cloud Workload Identity para ler a `ORACULUM_MEMORY` (sem expor chave no navegador). O workflow já agenda execução às 09:30 de Brasília, mas o GitHub pode atrasar.
4. Executar **Actions → ORACULUM - Publicar sinais do dia → Run workflow** uma vez e conferir o commit; a rotina `ORACULUM Research` do ChatGPT somente grava a memória, não atualiza sozinha a hospedagem.
5. No smartphone, reabrir o PWA para o serviço atualizar. Se a internet falhar, será exibida a última cópia carregada.

## Limitações científicas

O Pergaminho nº 002 usa a pesquisa diária já produzida em 21/12/2026. Os cinco sinais mais novos têm notas heurísticas fuzzy, sem novos índices Mamdani para essa data. Cenários não têm probabilidades calibradas. Fontes secundárias e links truncados continuam identificados como preliminares; **não foram substituídos por referências inventadas**.

A atualização automática nos dias seguintes gera um **boletim técnico factual** baseado na planilha, não a narrativa editorial completa do ChatGPT. Para reproduzir a narrativa integral das próximas edições, a tarefa ORACULUM Research precisa publicar o texto editorial em uma origem acessível ao repositório — essa integração não está realizada.

Memória: https://docs.google.com/spreadsheets/d/1bJtID6YWdlSTGDIXadBvsB_YxXgw5fWIaW3KfvFGuxM/edit
