# Site - Profissões Regulamentadas e Alta Demanda no Canadá

Site estático que lista ocupações regulamentadas no Canadá, funções em alta demanda, órgão regulador responsável, caminho de documentação e como aplicar.

## Estrutura

```
site-imigracao-canadense/
├── index.html        # Página principal (busca, filtros, lista de ocupações)
├── css/
│   └── style.css     # Estilos (responsivo, português)
├── js/
│   └── app.js        # Lógica de carregamento, filtro e renderização
├── data/
│   └── ocupacoes.json# Banco de dados das ocupações (18 ocupações, 13 províncias/territórios)
└── README.md         # Este arquivo
```

## Como usar

1. Abra o `index.html` no navegador — não precisa de servidor.
2. Edite `data/ocupacoes.json` para adicionar, editar ou remover ocupações.
3. Hospede em qualquer serviço de site estático (GitHub Pages, Netlify Drop, Vercel, etc.).

## Fontes oficiais para preencher/atualizar os dados

- **CICIC - Diretório de Perfis Ocupacionais:** https://www.cicic.ca/ (verificar se ocupação é regulamentada por província)
- **Job Bank do Canadá:** https://www.jobbank.gc.ca/ (demanda por ocupação e NOC)
- **IRCC / Canada.ca:** https://www.canada.ca/en/immigration-refugees-citizenship.html (caminhos de imigração: Express Entry, PNP, etc.)
- **Red Seal:** https://www.red-seal.ca/ (ofícios especializados - certificado de qualificação)

> ⚠️ **Aviso:** Os dados iniciais em `data/ocupacoes.json` são exemplos ilustrativos com base em conhecimento geral. Antes de publicar ou usar para fins reais, verifique cada ocupação, província, código NOC e requisitos nos sites oficiais acima. Requisitos de licenciamento mudam conforme a província e podem mudar com o tempo.

## Ocupações já incluídas (exemplo)

O JSON vem pré-preenchido com 18 ocupações, incluindo:

- **Saúde:** Enfermeiro(a) Registrado(a), Farmacêutico(a), Fisioterapeuta, Cuidador(a) de Idosos / PSW
- **Ofícios especializados:** Eletricista Industrial, Soldador, Encanador, Carpinteiro, Mecânico Automotivo, Mecânico Diesel, Operador de Equipamento Pesado, Técnico HVAC
- **Transporte e Logística:** Motorista de Carreta / Caminhoneiro
- **Tecnologia da Informação:** Desenvolvedor de Software
- **Negócios:** Contador CPA
- **Educação:** Professor(a) K-12
- **Engenharia:** Engenheiro Civil
- **Hospitalidade:** Cozinheiro

Todas as 13 províncias e territórios do Canadá estão mapeadas nas ocupações:
Alberta, Colúmbia Britânica, Ilha do Príncipe Eduardo, Manitoba, New Brunswick, Terra Nova e Labrador, Nova Escócia, Ontário, Quebec, Saskatchewan, Territórios do Noroeste, Nunavut e Yukon.

### Destaque: Motorista de Carreta (NOC 73300)
Uma das ocupações em maior demanda no Canadá. O passo a passo incluído no site cobre: idade mínima, carteira de motorista válida, exame médico e de visão, curso MELT (quando exigido pela província), teste teórico, teste prático (road test) e obtenção da licença comercial Classe 1 / Classe A junto ao departamento de transportes provincial (ex: MTO Ontário, ICBC Colúmbia Britânica, SAAQ Quebec).

## Campos do JSON (`data/ocupacoes.json`)

| Campo | Descrição |
|-------|-----------|
| `id` | Identificador único da ocupação |
| `ocupacao` | Nome da profissão em português |
| `ocupacao_en` | Nome em inglês (útil para buscar em sites oficiais) |
| `noc` | Código NOC 2021 (5 dígitos) |
| `categoria` | Ex: Saúde, Ofícios, Educação, Negócios, Engenharia, TI |
| `provincia` | String ou array de províncias (ex: "Ontário", "Todas", ["BC", "ON"]) |
| `regulamentada` | `true` se exige licença/certificado para exercer |
| `certificacao` | Nome do certificado ou licença exigido |
| `orgao_regulador` | Órgão regulador provincial/territorial |
| `demanda` | `"Alta"`, `"Média"` ou `"Baixa"` |
| `caminho_documentacao` | Array de passos para obter a documentação |
| `como_aplicar` | Resumo do processo de aplicação |
| `link_oficial` | URL da fonte oficial |
| `notas` | Observações adicionais |

## Próximos passos sugeridos

1. Preencher `data/ocupacoes.json` com as ocupações que interessam (comece pelas de alta demanda).
2. Verificar cada uma no CICIC e no Job Bank.
3. Adicionar mais províncias e órgãos reguladores conforme necessário.
4. Hospedar o site e compartilhar o link.
