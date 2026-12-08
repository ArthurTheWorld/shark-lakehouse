# Shark Lakehouse

Lakehouse de registros abertos de tubarões (OBIS e GBIF) em tabelas **Apache Iceberg**, com
controle de qualidade que explica cada rejeição, deduplicação entre fontes, um modelo avaliado
com validação espacial e um painel em Streamlit.

O foco geográfico padrão é a costa brasileira e o Atlântico Sul ocidental
([`config/species.yml`](config/species.yml)), com 10 espécies. Dá para trocar a lista e a área
sem mexer em código.

> **Estado honesto do projeto.** O pipeline, a quarentena, o Iceberg, o modelo e o painel estão
> testados com dados **simulados** no formato documentado das APIs. A coleta nas APIs reais já rodou
> uma vez, em teste pequeno (até 200 registros por espécie e fonte). Veja
> [O que está validado](#o-que-está-validado-e-o-que-não-está).

## Por que Iceberg

| Recurso | Onde aparece |
|---|---|
| **Upsert por chave** (`occurrence_id`): rodar a coleta de novo não duplica | [`sharklake/lake.py`](sharklake/lake.py) |
| **Time travel**: ler a tabela como estava num snapshot antigo | `python -m sharklake timetravel` |
| **Evolução de schema** sem reescrever dados | `lake.add_column_if_missing` |
| Catálogo local (SQLite) e arquivos Parquet, sem servidor | `data/lake/` |

## Arquitetura

```
OBIS (cursor) ─┐                                       ┌─ silver.occurrence  (Iceberg, upsert)
               ├─> bronze (JSON cru, gz) ─> qualidade ─┤
GBIF (offset) ─┘                                       └─ silver.quarantine  (com o motivo)
                                                                  │
                                      gold (DuckDB): deduplicação entre fontes, grade 1 grau,
                                      esforço amostral ──> modelo + painel Streamlit
```

- **Bronze**: a resposta crua de cada página, um arquivo por página. Dá para reprocessar sem chamar a
  API de novo.
- **Qualidade** ([`quality.py`](sharklake/quality.py)): 11 regras, cada rejeição guarda o motivo. Entre
  elas, as que só quem olhou dados de biodiversidade pensa: **dentes fósseis** aparecem como registros
  de espécies atuais, registros de **ausência**, ponto em (0, 0) e incerteza de coordenada de centenas
  de quilômetros.
- **Deduplicação**: o OBIS republica dados no GBIF. O mesmo avistamento chega duas vezes, com ids
  diferentes. A chave é espécie + coordenada (4 casas) + data, e em duplicata fica o registro do OBIS.
- **Precisão da data**: cada registro guarda a data como a fonte mandou (`event_date_raw`), a
  precisão (`date_precision`: dia, mês, ano, intervalo ou nenhuma) e a flag `date_suspect_default`,
  ligada quando a data exata cai em 1º de janeiro, o preenchimento comum de quem só sabia o ano. A
  data não vai para a quarentena: o registro fica, marcado, e o painel usa a flag para avisar que a
  barra de janeiro está inflada.
- **Esforço amostral**: registros de *outras* espécies na mesma célula e mês, usados como proxy de
  quantos observadores havia ali.

## O modelo e o que ele não diz

Alvo: "a célula de 1 grau teve ao menos um registro desta espécie neste mês". **Isso é onde houve
registro, não onde havia tubarão.** Os dados são só de presença e refletem onde há mergulhadores,
pesquisadores e pesca.

- O esforço entra como feature e como baseline (`effort_only`).
- O esforço **exclui os registros da própria espécie**; incluí-los vazaria o alvo (há teste).
- A validação é por **blocos espaciais de 5 graus**, comparada com a aleatória. Células vizinhas são
  quase iguais, então a validação aleatória infla o resultado; a diferença entre as duas é o que o
  painel mostra.

## Como rodar

```bash
pip install -r requirements-dev.txt

# sem internet, com dados SIMULADOS (não são tubarões)
python -m sharklake demo
streamlit run dashboard/app.py

# com dados reais (precisa de internet)
python -m sharklake collect --max-records 200     # teste pequeno primeiro
python -m sharklake build
python -m sharklake report
python -m sharklake model
```

Se algum campo vier diferente do esperado na primeira coleta real, ajuste os `_pick(...)` em
`parse_obis` / `parse_gbif` em [`sources.py`](sharklake/sources.py).

## O que está validado e o que não está

**Validado** (79 testes, `python -m pytest`):

- Paginação (cursor do OBIS, offset e limite de 100.000 do GBIF), retry com backoff exponencial,
  erro 4xx que não repete, uma espécie com erro que não derruba as outras.
- Cada uma das 11 regras de qualidade, formatos de data (ISO, intervalo, ano só, epoch em ms,
  campos separados) e a precisão de cada um.
- Pipeline de ponta a ponta com contagens exatas, **idempotência** do build, upsert, **time travel**
  e evolução de schema no Iceberg, inclusive num lago criado antes das colunas novas (a pyiceberg
  0.12 falha no upsert sobre arquivos sem a coluna, então o lago é regravado uma vez quando ganha
  colunas).
- Deduplicação e prioridade de fonte; grade espacial e esforço.
- Modelo: esforço sem vazamento, validação aleatória inflada sobre dados com autocorrelação espacial,
  controle negativo (sem sinal, AUC perto de 0,5), determinismo. O determinismo tinha um furo: o
  DuckDB não garante a ordem das linhas, e o sorteio dos folds e o subsample do boosting dependem
  dela, então o mesmo lago dava AUCs diferentes a cada execução. A tabela do modelo agora é
  ordenada antes da avaliação, e há teste que embaralha as linhas e exige o mesmo resultado.
- Painel sobe sem exceção, com e sem lago, avisa quando o lago veio de `demo` (dados simulados) e o
  mapa não descarta registros sem mês; o projeto não contém emojis.
- **Coleta nas APIs reais** (dezembro de 2026, `collect --max-records 200`, 10 espécies): OBIS
  devolveu 522 registros e GBIF 1.843, sem erro de rede ou de paginação. O build aceitou 2.321 e
  mandou 44 para a quarentena:
  - `coordinate_too_uncertain`: 43 (13 do OBIS e 30 do GBIF), com incerteza de coordenada acima de
    50 km.
  - `invalid_date`: 1 (OBIS). O `eventDate` vem como `10/16/1911` (mês/dia/ano) e o parser lê o "10"
    como ano. É limitação do parser de datas, não do dado; fica como próximo passo.
- **Precisão da data na coleta real**: 91 registros únicos do tubarão-cabeça-chata têm data em
  1º de janeiro de 1988. Com a flag, 75 são data exata em 1º de janeiro (marcados como suspeitos)
  e 16 são o intervalo `1988-01-01/1989-12-31`. As colunas novas entraram no lago existente por
  evolução de schema, com teste. O parser também passou a montar a data a partir de ano, mês e dia
  em campos separados: 11 registros do OBIS ganharam data, bateram com a cópia no GBIF, e os
  registros únicos foram de 1.838 para 1.833.
- A primeira coleta real mostrou um campo errado: no GBIF, `scientificName` às vezes traz um código
  de DNA (`BOLD:AAA6060`) ou o nome com grafia errada (`Sphyrna leweni`), o que mandava 51 registros
  válidos para a quarentena. O `parse_gbif` passou a ler primeiro o campo `species`, que vem com o
  nome aceito; há teste com esses trechos reais.
- **Mutação**: inverter a prioridade de fonte, desligar a regra de fósseis, vazar o esforço e trocar a
  validação por blocos pela aleatória fazem testes falharem.

**Não validado:**

- **Coleta completa.** Só a coleta pequena (até 200 registros por espécie e fonte) foi executada;
  a coleta sem limite ainda não.
- **Resultados do modelo em dados reais.** O modelo já rodou sobre a coleta pequena, mas a amostra
  é pequena demais para citar números aqui. Os números de qualquer execução em `demo` vêm de dados
  simulados e **não dizem nada sobre tubarões**.
- A regra "ponto em terra" (um tubarão registrado no meio do continente) **não existe**: exigiria um
  polígono de costa. Fica como próximo passo.
- O painel foi testado com o framework de testes do Streamlit e visualmente em captura de tela; o
  mapa usa tiles de internet.

## Estrutura

```
config/species.yml     espécies, região e limites de qualidade
sharklake/             sources, quality, lake (Iceberg), gold, model, pipeline, simulate, CLI
dashboard/             app.py (Streamlit), logic.py (testável) e components/ (tanque em ASCII)
tests/                 79 testes
```

## Créditos e termos

Dados: [OBIS](https://obis.org) e [GBIF](https://www.gbif.org). Cada conjunto de dados tem sua
própria licença e exige citação; confira antes de redistribuir. **Os dados não fazem parte deste
repositório** (`data/` está no `.gitignore`).

O tanque animado no topo do painel usa o kit `ocean` do
[asciify-engine](https://www.npmjs.com/package/asciify-engine) (licença MIT), empacotado em
`dashboard/components/shark_tank.js`; a licença está em
`dashboard/components/LICENSE-asciify-engine.txt` e o código de entrada em `shark_tank_entry.js`.

Autor: Luiz Arthur Rufino Rodrigues, [@ArthurTheWorld](https://github.com/ArthurTheWorld)
