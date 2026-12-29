const OCUPACOES = [
  {
    "id": "enfermeiro-registrado",
    "ocupacao": "Enfermeiro(a) Registrado(a)",
    "ocupacao_en": "Registered Nurse (RN)",
    "noc": "31301",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de enfermagem provincial",
    "orgao_regulador": "College of Nurses de cada província (ex: CNO Ontário, BCCNM Colúmbia Britânica, OIIQ Quebec)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Cadastre-se no NNAS (National Nursing Assessment Service) para avaliação de credenciais",
      "Envie diplomas, históricos escolares e comprovantes de registro do país de origem",
      "NNAS emite relatório de equivalência enviado ao College of Nurses da província escolhida",
      "O College pode exigir cursos complementares, exame de adaptação ou supervised practice",
      "Comprovar proficiência em inglês ou francês (IELTS, CELBAN, TEF ou TCF)"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais via NNAS",
      "Exame de registro (NCLEX-RN para inglês / exame OIIQ para francês no Quebec)",
      "Solicitar licença junto ao College of Nurses provincial"
    ],
    "como_aplicar": "Inscreva-se no NNAS (nnas.ca), aguarde o relatório de equivalência e, em seguida, solicite registro no College of Nurses da província de destino.",
    "link_oficial": "https://www.nnas.ca/",
    "notas": "Demanda alta em praticamente todas as províncias. O processo de equivalência pode levar de 6 a 18 meses."
  },
  {
    "id": "medico",
    "ocupacao": "Médico(a)",
    "ocupacao_en": "Physician / Medical Doctor",
    "noc": "31100",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de prática médica provincial",
    "orgao_regulador": "College of Physicians and Surgeons de cada província (ex: CPSO Ontário, CPSBC Colúmbia Britânica)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais médicas via MCC (Medical Council of Canada) - ECA ou credentials verification",
      "Exame MCCQE Parte 1 (conhecimentos médicos)",
      "Exame MCCQE Parte 2 ou NAC OSCE (habilidades clínicas)",
      "Comprovar pós-graduação (residência) reconhecida ou fazer nova residência no Canadá",
      "Obter certificado LMCC (Licentiate of the Medical Council of Canada)"
    ],
    "caminho_documentacao": [
      "Credenciais via MCC (mcc.ca)",
      "Exames MCCQE 1 e 2",
      "Residência (CaRMS) se exigido",
      "Licença junto ao College of Physicians and Surgeons provincial"
    ],
    "como_aplicar": "Registre-se no MCC para avaliação de credenciais, faça os exames MCCQE, participe do CaRMS para residência (se necessário) e solicite licença no College provincial.",
    "link_oficial": "https://www.mcc.ca/",
    "notas": "Processo longo e complexo. Médicos formados fora do Canadá precisam geralmente repetir parte da residência. Alta demanda em áreas rurais e norte."
  },
  {
    "id": "dentista",
    "ocupacao": "Dentista",
    "ocupacao_en": "Dentist",
    "noc": "31110",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de odontologia provincial",
    "orgao_regulador": "Colegio/College of Dental Surgeons de cada província (ex: RCDSO Ontário, CDSBC Colúmbia Britânica)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais via NDEB (National Dental Examining Board of Canada)",
      "Exame de equivalência NDEB (Assessment of Fundamental Knowledge - AFK)",
      "Exame clínico NDEB (Assessment of Clinical Performance - ACS)",
      "Comprovar proficiência em inglês ou francês",
      "Solicitar licença junto ao College of Dental Surgeons provincial"
    ],
    "caminho_documentacao": [
      "Credenciais via NDEB (ndeb.ca)",
      "Exames AFK e ACS",
      "Licença junto ao Colegio of Dental Surgeons provincial"
    ],
    "como_aplicar": "Inscreva-se no NDEB para avaliação de equivalência, faça os exames AFK e ACS, depois solicite registro no College of Dental Surgeons da província.",
    "link_oficial": "https://www.ndeb.ca/",
    "notas": "Dentistas formados fora do Canadá precisam passar pelos exames NDEB. Demanda varia por província."
  },
  {
    "id": "farmacêutico",
    "ocupacao": "Farmacêutico(a)",
    "ocupacao_en": "Pharmacist",
    "noc": "31120",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de farmácia provincial",
    "orgao_regulador": "Colégio de Farmacêuticos de cada província (ex: Ontario College of Pharmacists)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas via PEBC (Pharmacy Examining Board of Canada)",
      "Exame PEBC Evaluating Examination",
      "Exame PEBC Qualifying Examination (Partes 1 e 2)",
      "Estágio/treinamento supervisionado provincial",
      "Comprovar proficiência em inglês ou francês"
    ],
    "caminho_documentacao": [
      "Credenciais via PEBC (pebc.ca)",
      "Exames PEBC Evaluating e Qualifying",
      "Estágio supervisionado",
      "Registro no Colégio de Farmacêuticos provincial"
    ],
    "como_aplicar": "Inicie pelo PEBC para avaliação de credenciais, faça os exames exigidos, conclua estágio provincial e solicite registro no Colégio de Farmacêuticos da província de destino.",
    "link_oficial": "https://www.pebc.ca/",
    "notas": "Processo pode ser longo. Demanda varia entre farmácias comunitárias e hospitais."
  },
  {
    "id": "fisioterapeuta",
    "ocupacao": "Fisioterapeuta",
    "ocupacao_en": "Physiotherapist / Physical Therapist",
    "noc": "31202",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de fisioterapia provincial",
    "orgao_regulador": "Colégio de Fisioterapeutas de cada província (ex: College of Physiotherapists of Ontario)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais via CAPR (Canadian Alliance of Physiotherapy Regulators)",
      "Exame de competência escrita (PC Written Exam)",
      "Exame clínico prático (PC Clinical Exam)",
      "Comprovar proficiência em inglês ou francês",
      "Registro junto ao Colégio de Fisioterapeutas provincial"
    ],
    "caminho_documentacao": [
      "Credenciais via CAPR (physiotherapy.ca)",
      "Exames PC Written e PC Clinical",
      "Registro no Colégio de Fisioterapeutas provincial"
    ],
    "como_aplicar": "Cadastre-se no CAPR para avaliação de credenciais, faça os exames de competência e solicite registro no Colégio de Fisioterapeutas da província de destino.",
    "link_oficial": "https://www.physiotherapy.ca/",
    "notas": "O CAPR avalia fisioterapeutas formados fora do Canadá para fins de registro provincial."
  },
  {
    "id": "terapeuta-ocupacional",
    "ocupacao": "Terapeuta Ocupacional",
    "ocupacao_en": "Occupational Therapist",
    "noc": "31203",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de terapia ocupacional provincial",
    "orgao_regulador": "Colégio de Terapeutas Ocupacionais de cada província (ex: OTO Ontário, CAOT nacional)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas de terapia ocupacional",
      "Exame de certificação nacional (ACOT ou provincial)",
      "Comprovar estágio supervisionado equivalente",
      "Proficiência em inglês ou francês",
      "Registro no Colégio provincial de terapeutas ocupacionais"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas",
      "Exame de certificação (ACOT/exame provincial)",
      "Registro no Colégio de Terapeutas Ocupacionais provincial"
    ],
    "como_aplicar": "Entre em contato com o Colégio de Terapeutas Ocupacionais da província para verificar requisitos de equivalência de diploma.",
    "link_oficial": "https://www.caot.ca/",
    "notas": "Cada província tem seu próprio processo de registro. Equivalência de diploma exigida para formados fora do Canadá."
  },
  {
    "id": "psicologo",
    "ocupacao": "Psicólogo(a)",
    "ocupacao_en": "Psychologist",
    "noc": "31200",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Registro de psicólogo provincial",
    "orgao_regulador": "Colégio/Ordem de Psicólogos de cada província (ex: CPO Ontário, OPQ Quebec)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas (graduação e pós-graduação em psicologia)",
      "Comprovar horas de experiência supervisionada equivalente",
      "Exame de prática profissional provincial (EPPP ou equivalente)",
      "Proficiência em inglês ou francês",
      "Registro no Colégio de Psicólogos provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas",
      "Experiência supervisionada comprovada",
      "Exame de prática profissional (EPPP)",
      "Registro no Colégio de Psicólogos provincial"
    ],
    "como_aplicar": "Entre em contato com o Colégio ou Ordem de Psicólogos da província de destino para verificar requisitos de equivalência de diploma.",
    "link_oficial": "https://www.cpa.ca/",
    "notas": "Psicólogos precisam de registro provincial. O EPPP é exigido em muitas províncias."
  },
  {
    "id": "veterinario",
    "ocupacao": "Veterinário(a)",
    "ocupacao_en": "Veterinarian",
    "noc": "31103",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de medicina veterinária provincial",
    "orgao_regulador": "Colégio de Veterinários de cada província (ex: CVO Ontário, CVBC Colúmbia Britânica)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais via National Examining Board (NEB) ou provincial",
      "Exame de certificação veterinária canadense (NAVLE)",
      "Comprovar proficiência em inglês ou francês",
      "Registro no Colégio de Veterinários provincial"
    ],
    "caminho_documentacao": [
      "Credenciais via NEB ou avaliação provincial",
      "Exame NAVLE",
      "Registro no Colégio de Veterinários provincial"
    ],
    "como_aplicar": "Entre em contato com o Colégio de Veterinários da província para iniciar a avaliação de equivalência de diploma.",
    "link_oficial": "https://www.canadianveterinarians.net/",
    "notas": "Demanda crescente, especialmente em áreas rurais."
  },
  {
    "id": "nutricionista",
    "ocupacao": "Nutricionista / Dietista",
    "ocupacao_en": "Dietitian / Nutritionist",
    "noc": "31121",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Registro de dietista provincial",
    "orgao_regulador": "Colégio de Dietistas de cada província (ex: College of Dietitians of Ontario)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas em nutrição/dietetica",
      "Comprovar estágio supervisionado equivalente",
      "Exame de registro provincial (se exigido)",
      "Proficiência em inglês ou francês",
      "Registro no Colégio de Dietistas provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas",
      "Estágio supervisionado comprovado",
      "Registro no Colégio de Dietistas provincial"
    ],
    "como_aplicar": "Entre em contato com o Colégio de Dietistas da província de destino para verificar requisitos de equivalência de diploma.",
    "link_oficial": "https://www.dietitians.ca/",
    "notas": "A título 'dietista' é protegido e regulamentado; 'nutricionista' pode não ser em algumas províncias."
  },
  {
    "id": "engenheiro-civil",
    "ocupacao": "Engenheiro Civil",
    "ocupacao_en": "Civil Engineer",
    "noc": "21300",
    "categoria": "Engenharia",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "P.Eng. (Professional Engineer) - Licença de Engenharia",
    "orgao_regulador": "Associação de Engenheiros de cada província (ex: PEO Ontário, APEGA Alberta)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas de engenharia (via associação provincial ou Engineers Canada)",
      "Exame de prática profissional e ética da província (NPPE)",
      "Experiência de trabalho supervisionada por engenheiro P.Eng (geralmente 48 meses)",
      "Comprovar proficiência em inglês ou francês",
      "Solicitar licença P.Eng. junto à associação provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas (ECA/equivalent)",
      "Exame NPPE",
      "Experiência supervisionada documentada",
      "Licença P.Eng. na associação provincial"
    ],
    "como_aplicar": "Entre em contato com a associação de engenheiros da província (ex: Engineers Geoscientists Manitoba, PEO Ontario) para iniciar o processo de licenciamento.",
    "link_oficial": "https://www.engineerscanada.ca/",
    "notas": "Somente engenheiros com licença P.Eng. podem assumir responsabilidade técnica por projetos de engenharia."
  },
  {
    "id": "engenheiro-eletrico",
    "ocupacao": "Engenheiro Elétrico",
    "ocupacao_en": "Electrical Engineer",
    "noc": "21310",
    "categoria": "Engenharia",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "P.Eng. (Professional Engineer)",
    "orgao_regulador": "Associação de Engenheiros de cada província",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas de engenharia elétrica",
      "Exame de prática profissional e ética (NPPE)",
      "Experiência supervisionada por P.Eng (geralmente 4 anos)",
      "Proficiência em inglês ou francês",
      "Licença P.Eng. na associação provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas",
      "Exame NPPE",
      "Experiência supervisionada documentada",
      "Licença P.Eng. na associação provincial"
    ],
    "como_aplicar": "Procure a associação de engenheiros da província de destino para iniciar o processo de licenciamento P.Eng.",
    "link_oficial": "https://www.engineerscanada.ca/",
    "notas": "Alta demanda em energia, telecomunicações e construção."
  },
  {
    "id": "engenheiro-mecanico",
    "ocupacao": "Engenheiro Mecânico",
    "ocupacao_en": "Mechanical Engineer",
    "noc": "21320",
    "categoria": "Engenharia",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "P.Eng. (Professional Engineer)",
    "orgao_regulador": "Associação de Engenheiros de cada província",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas de engenharia mecânica",
      "Exame de prática profissional e ética (NPPE)",
      "Experiência supervisionada por P.Eng (geralmente 4 anos)",
      "Proficiência em inglês ou francês",
      "Licença P.Eng. na associação provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas",
      "Exame NPPE",
      "Experiência supervisionada documentada",
      "Licença P.Eng. na associação provincial"
    ],
    "como_aplicar": "Entre em contato com a associação de engenheiros da província de destino para iniciar o processo de licenciamento.",
    "link_oficial": "https://www.engineerscanada.ca/",
    "notas": "Demanda em manufatura, automotivo, óleo e gás."
  },
  {
    "id": "arquiteto",
    "ocupacao": "Arquiteto",
    "ocupacao_en": "Architect",
    "noc": "21200",
    "categoria": "Engenharia e Construção",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de arquitetura provincial",
    "orgao_regulador": "Associação de Arquitetos de cada província (ex: OAA Ontário, AIBC Colúmbia Britânica)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas de arquitetura via CACB (Canadian Architectural Certification Board)",
      "Exame de registro de arquitetos (ExAC ou equivalente provincial)",
      "Experiência de trabalho supervisionada (Internship in Architecture)",
      "Proficiência em inglês ou francês",
      "Licença junto à associação de arquitetos provincial"
    ],
    "caminho_documentacao": [
      "Credenciais via CACB (cacb.ca)",
      "Exame de registro (ExAC)",
      "Experiência supervisionada",
      "Licença provincial de arquitetura"
    ],
    "como_aplicar": "Solicite avaliação de equivalência de diploma via CACB, complete o exame de registro e solicite licença na associação de arquitetos da província.",
    "link_oficial": "https://www.cacb.ca/",
    "notas": "O título de arquiteto é protegido por lei em todas as províncias."
  },
  {
    "id": "contador-cpa",
    "ocupacao": "Contador Profissional (CPA)",
    "ocupacao_en": "Chartered Professional Accountant (CPA)",
    "noc": "11100",
    "categoria": "Negócios",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Designação CPA",
    "orgao_regulador": "CPA provincial (ex: CPA Ontario, CPA BC)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais acadêmicas em contabilidade pelo CPA provincial",
      "Cursos complementares (CPA Prerequisite Education Program) se houver lacunas",
      "Programa de desenvolvimento profissional CPA (CPA PEP)",
      "Exame Common Final Examination (CFE)",
      "Experiência prática supervisionada relevante",
      "Designação CPA e registro no organismo provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais acadêmicas pelo CPA provincial",
      "CPA PEP e exame CFE",
      "Experiência prática supervisionada",
      "Designação CPA"
    ],
    "como_aplicar": "Entre em contato com o CPA da província onde pretende atuar para iniciar o reconhecimento de credenciais.",
    "link_oficial": "https://www.cpacanada.ca/",
    "notas": "Profissão regulamentada. O registro é provincial, mas a designação CPA é reconhecida nacionalmente."
  },
  {
    "id": "professor-k12",
    "ocupacao": "Professor(a) K-12",
    "ocupacao_en": "Elementary / Secondary School Teacher",
    "noc": "41220",
    "categoria": "Educação",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Ensino Provincial (Teaching Certificate)",
    "orgao_regulador": "Ministério/Colégio de Educação de cada província (ex: Ontario College of Teachers)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais de ensino e diplomas acadêmicos",
      "Comprovar formação de professores reconhecida ou curso complementar",
      "Exame de certificação de ensino da província",
      "Proficiência em inglês ou francês",
      "Certificado de ensino provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais de ensino",
      "Curso de formação de professores (se necessário)",
      "Exame de certificação provincial",
      "Certificado de ensino provincial"
    ],
    "como_aplicar": "Procure o colégio ou ministério de educação da província (ex: Ontario College of Teachers) para verificar requisitos de certificação.",
    "link_oficial": "https://www.oct.ca/",
    "notas": "Cada província tem seu próprio certificado de ensino. Não há certificado nacional único."
  },
  {
    "id": "advogado",
    "ocupacao": "Advogado",
    "ocupacao_en": "Lawyer / Attorney",
    "noc": "41101",
    "categoria": "Direito",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença para exercer advocacia provincial (Bar admission)",
    "orgao_regulador": "Law Society de cada província (ex: Law Society of Ontario, Barreau du Québec)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais jurídicas via NCA (National Committee on Accreditation)",
      "Exames NCA de direito canadense (quantidade varia conforme a formação)",
      "Bar Admission Course e articling (estágio supervisionado)",
      "Exame do barra (bar exam) provincial",
      "Proficiência em inglês ou francês"
    ],
    "caminho_documentacao": [
      "Credenciais via NCA (nca.ca)",
      "Exames NCA",
      "Curso de admissão ao barra e estágio (articling)",
      "Licença na Law Society provincial"
    ],
    "como_aplicar": "Solicite avaliação de equivalência de diploma via NCA, complete os exames exigidos, faça o curso de admissão ao barra e solicite licença na Law Society da província.",
    "link_oficial": "https://nca.ca/",
    "notas": "Advogados formados fora do Canadá precisam geralmente passar por exames NCA e estágio (articling) provincial."
  },
  {
    "id": "motorista-carreta",
    "ocupacao": "Motorista de Carreta / Caminhoneiro",
    "ocupacao_en": "Transport Truck Driver",
    "noc": "73300",
    "categoria": "Transporte e Logística",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Licença de motorista comercial (Classe 1 / Classe A) e certificado médico",
    "orgao_regulador": "Ministério/Departamento de Transportes de cada província (ex: MTO Ontário, ICBC Colúmbia Britânica, SAAQ Quebec, MPI Manitoba)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Não há equivalência de diploma acadêmico exigida",
      "Carteira de motorista válida do país de origem pode ser aceita para troca (depende de acordo bilateral com a província)",
      "Certificado médico de aptidão para direção de veículos pesados",
      "Comprovar experiência de direção (se exigido pela província)",
      "Curso MELT (Mandatory Entry-Level Training) onde obrigatório"
    ],
    "caminho_documentacao": [
      "Idade mínima (geralmente 18 ou 21 anos)",
      "Carteira de motorista válida (classe comum)",
      "Exame médico e de visão",
      "Curso MELT (quando exigido pela província)",
      "Teste teórico de conhecimento",
      "Teste prático de direção (road test) com veículo pesado",
      "Licença comercial Classe 1 / Classe A"
    ],
    "como_aplicar": "Procure o departamento de transportes da província (ex: MTO em Ontário, ICBC na Colúmbia Britânica, SAAQ no Quebec) para iniciar o processo de licença comercial.",
    "link_oficial": "https://www.mto.gov.on.ca/",
    "notas": "Uma das ocupações em maior demanda no Canadá. O visto de trabalho pode ser facilitado com oferta de emprego de transportadora canadense."
  },
  {
    "id": "eletricista-industrial",
    "ocupacao": "Eletricista / Eletricista Industrial",
    "ocupacao_en": "Industrial Electrician",
    "noc": "72200",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação (Certificate of Qualification) / Red Seal",
    "orgao_regulador": "Autoridade de aprendizagem e certificação de ofícios de cada província (ex: Skilled Trades Ontario, ITA BC)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à autoridade provincial de ofícios",
      "Comprovar experiência de trabalho como eletricista (horas documentadas)",
      "Exame de Certificado de Qualificação provincial",
      "Selo Red Seal (opcional, permite trabalhar em qualquer província)"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Horas de experiência documentadas",
      "Exame de Certificado de Qualificação",
      "Selo Red Seal (opcional)"
    ],
    "como_aplicar": "Entre em contato com a autoridade de ofícios da província (ex: Skilled Trades Ontario, ITA BC) para iniciar o processo de certificação.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Ofício em alta demanda. O selo Red Seal permite mobilidade entre províncias."
  },
  {
    "id": "soldador",
    "ocupacao": "Soldador",
    "ocupacao_en": "Welder",
    "noc": "72106",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação (Certificate of Qualification) / Red Seal",
    "orgao_regulador": "Autoridade de aprendizagem e certificação de ofícios provincial",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à autoridade provincial",
      "Comprovar experiência ou formação em soldagem",
      "Exame de certificação de soldador provincial",
      "Selo Red Seal (opcional)"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Experiência ou formação em soldagem",
      "Exame de certificação provincial",
      "Selo Red Seal (opcional)"
    ],
    "como_aplicar": "Procure a autoridade de ofícios da província de destino (ex: Apprenticeship Manitoba, Skilled Trades Ontario) para iniciar a certificação.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Grande demanda em construção, mineração, óleo e gás, especialmente em Alberta e Saskatchewan."
  },
  {
    "id": "encanador",
    "ocupacao": "Encanador / Encanador de Vapor e Tubulações",
    "ocupacao_en": "Plumber / Pipefitter",
    "noc": "72300",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação (Certificate of Qualification)",
    "orgao_regulador": "Autoridade de aprendizagem e certificação de ofícios provincial",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à província",
      "Comprovar formação técnica ou experiência como encanador",
      "Exame de certificação provincial",
      "Licença para exercer (se exigido pelo município/província)"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Formação técnica ou experiência",
      "Exame de certificação provincial",
      "Licença municipal/provincial (se exigido)"
    ],
    "como_aplicar": "Contate a autoridade de ofícios da província para iniciar o processo de aprendizagem e certificação.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Demanda constante em construção residencial e comercial."
  },
  {
    "id": "mecanico-automotivo",
    "ocupacao": "Mecânico de Serviços Automotivos",
    "ocupacao_en": "Automotive Service Technician",
    "noc": "72410",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação (Certificate of Qualification)",
    "orgao_regulador": "Autoridade de ofícios/aprendizagem provincial",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à província",
      "Comprovar formação ou experiência como mecânico automotivo",
      "Exame de certificação provincial",
      "Certificado de qualificação"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Formação ou experiência",
      "Exame de certificação provincial",
      "Certificado de qualificação"
    ],
    "como_aplicar": "Procure a autoridade de ofícios da província (ex: Trades Certification Ontario, ITA BC) para iniciar o processo.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Demanda média. O selo Red Seal está disponível para este ofício."
  },
  {
    "id": "mecanico-diesel",
    "ocupacao": "Mecânico de Motores Diesel / Caminhão",
    "ocupacao_en": "Heavy-Duty Equipment Technician / Diesel Mechanic",
    "noc": "73210",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação (Certificate of Qualification)",
    "orgao_regulador": "Autoridade de aprendizagem e certificação de ofícios provincial",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à província",
      "Comprovar formação ou experiência como mecânico diesel",
      "Exame de certificação provincial",
      "Certificado de qualificação"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Formação ou experiência em motores diesel",
      "Exame de certificação provincial",
      "Certificado de qualificação"
    ],
    "como_aplicar": "Procure a autoridade de ofícios da província de destino (ex: Skilled Trades Ontario, ITA BC).",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Demanda alta em transporte, mineração e agricultura."
  },
  {
    "id": "operador-equipamento-pesado",
    "ocupacao": "Operador de Equipamento Pesado",
    "ocupacao_en": "Heavy Equipment Operator",
    "noc": "73400",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação / Licença de operador provincial",
    "orgao_regulador": "Autoridade de ofícios/aprendizagem provincial (ex: Ontario College of Trades, WorkSafeBC)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à autoridade provincial",
      "Comprovar experiência ou formação em operação de equipamentos pesados",
      "Curso de segurança e operação reconhecido (ex: CSA, WCB)",
      "Exame de certificação provincial",
      "Licença/certificado de operador"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Experiência ou formação em equipamentos pesados",
      "Curso de segurança (CSA/WCB)",
      "Exame de certificação provincial"
    ],
    "como_aplicar": "Contate a autoridade de ofícios ou de segurança do trabalho da província de destino.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Alta demanda em mineração, construção, óleo e gás, especialmente em Alberta, Saskatchewan e Colúmbia Britânica."
  },
  {
    "id": "tecnico-hvac",
    "ocupacao": "Técnico HVAC (Aquecimento, Ventilação e Ar Condicionado)",
    "ocupacao_en": "HVAC Technician",
    "noc": "72402",
    "categoria": "Ofícios especializados",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": true,
    "certificacao": "Certificado de Qualificação / Licença de gás e refrigeração",
    "orgao_regulador": "Autoridade de ofícios e segurança provincial (ex: TSSA em Ontário)",
    "demanda": "Média",
    "equivalencia_diploma": [
      "Avaliação de credenciais/ofício junto à província",
      "Comprovar formação em HVAC/R",
      "Exames de certificação (incluindo gás e refrigeração, quando exigido)",
      "Licença/certificado provincial"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais/ofício provincial",
      "Formação em HVAC/R",
      "Exames de certificação (gás/refrigeração)",
      "Licença provincial"
    ],
    "como_aplicar": "Contate a autoridade de ofícios ou de segurança técnica da província de destino.",
    "link_oficial": "https://www.red-seal.ca/",
    "notas": "Algumas províncias exigem licenças separadas para trabalho com gás natural e refrigeração."
  },
  {
    "id": "cuidador-idoso-psw",
    "ocupacao": "Cuidador(a) de Idosos / PSW",
    "ocupacao_en": "Personal Support Worker (PSW) / Health Care Aide",
    "noc": "33102",
    "categoria": "Saúde",
    "provincia": ["Alberta", "Colúmbia Britânica", "Ilha do Príncipe Eduardo", "Manitoba", "New Brunswick", "Nova Escócia", "Ontário", "Quebec", "Saskatchewan", "Terra Nova e Labrador", "Territórios do Noroeste", "Nunavut", "Yukon"],
    "regulamentada": false,
    "certificacao": "Certificado de PSW / HCA (não é profissão regulamentada por lei, mas empregadores exigem)",
    "orgao_regulador": "Não aplicável (faculdades e empregadores certificam)",
    "demanda": "Alta",
    "equivalencia_diploma": [
      "Avaliação de credenciais de curso de cuidador/PSW do país de origem (por faculdade ou empregador)",
      "Comprovar horas de estágio prático equivalente",
      "Concluir curso de PSW ou Health Care Aide em college canadense reconhecido (geralmente 6 a 12 meses)",
      "Verificação de antecedentes criminais (vulnerable sector check)",
      "Comprovar vacinação e exames de saúde exigidos pelo empregador"
    ],
    "caminho_documentacao": [
      "Avaliação de credenciais do curso de cuidador",
      "Curso de PSW/HCA em college canadense (se exigido)",
      "Estágio clínico supervisionado",
      "Verificação de antecedentes e vacinação"
    ],
    "como_aplicar": "Inscreva-se em um programa de PSW/HCA em um college canadense e, após concluir, candidate-se a vagas em lares de longa duração, hospitais e cuidados domiciliares.",
    "link_oficial": "https://www.jobbank.gc.ca/",
    "notas": "Não é profissão regulamentada por lei, mas a maioria dos empregadores exige certificado de college canadense e verificação de antecedentes. Alta demanda por envelhecimento da população."
  }
];