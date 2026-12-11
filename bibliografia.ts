// --- 1. Definição dos Tipos de Referência (ABNT) ---

interface Autor {
  nome: string;
  sobrenome: string;
}

interface ReferenciaBase {
  autores?: Autor[]; // Opcional, pois sites/documentos podem ter autor institucional ou entrar pelo título
  titulo: string;
  subtitulo?: string;
  ano: number;
}

interface Livro extends ReferenciaBase {
  tipo: 'livro';
  autores: Autor[];
  edicao?: number;
  cidade: string;
  editora: string;
}

interface Artigo extends ReferenciaBase {
  tipo: 'artigo';
  autores: Autor[];
  revista: string; // Em artigos, o negrito vai no nome da revista
  volume?: number;
  numero?: number;
  paginas: string;
  doi?: string;
}

interface FonteInternet extends ReferenciaBase {
  tipo: 'internet';
  autorInstitucional?: string; // Ex: "W3C", "MINISTÉRIO DA EDUCAÇÃO"
  site?: string;
  url: string;
  dataAcesso: string; // Ex: "10 dez. 2026"
}

interface TrabalhoAcademico extends ReferenciaBase {
  tipo: 'academico';
  autores: Autor[];
  tipoTrabalho: string; // Ex: "Dissertação (Mestrado em Ciência da Computação)"
  instituicao: string;
  cidade: string;
}

type Referencia = Livro | Artigo | FonteInternet | TrabalhoAcademico;

// --- 2. Funções de Formatação ---

function formatarAutores(autores?: Autor[], institucional?: string): string {
  if (institucional) {
    return `${institucional.toUpperCase()}. `;
  }
  if (!autores || autores.length === 0) {
    return '';
  }

  const formatarUnico = (a: Autor) => `${a.sobrenome.toUpperCase()}, ${a.nome}`;

  if (autores.length > 3) {
    return `${formatarUnico(autores[0])} <em>et al.</em>. `;
  }

  return `${autores.map(formatarUnico).join('; ')}. `;
}

function formatarTitulo(titulo: string, subtitulo?: string, emNegrito: boolean = true): string {
  const tituloHtml = emNegrito ? `<strong>${titulo}</strong>` : titulo;
  return subtitulo ? `${tituloHtml}: ${subtitulo}` : tituloHtml;
}

function gerarHtmlReferencia(ref: Referencia): string {
  switch (ref.tipo) {
    case 'livro': {
      const autores = formatarAutores(ref.autores);
      const titulo = formatarTitulo(ref.titulo, ref.subtitulo, true);
      const edicao = ref.edicao ? `${ref.edicao}. ed. ` : '';
      return `${autores}${titulo}. ${edicao}${ref.cidade}: ${ref.editora}, ${ref.ano}.`;
    }

    case 'artigo': {
      const autores = formatarAutores(ref.autores);
      // Na ABNT, o título do artigo fica normal e o nome da revista vai em negrito
      const titulo = formatarTitulo(ref.titulo, ref.subtitulo, false);
      const vol = ref.volume ? `, v. ${ref.volume}` : '';
      const num = ref.numero ? `, n. ${ref.numero}` : '';
      const doi = ref.doi ? ` DOI: <a href="${ref.doi}" target="_blank" rel="noopener noreferrer">${ref.doi}</a>.` : '';
      return `${autores}${titulo}. <strong>${ref.revista}</strong>${vol}${num}, p. ${ref.paginas}, ${ref.ano}.${doi}`;
    }

    case 'internet': {
      const autores = formatarAutores(ref.autores, ref.autorInstitucional);
      const titulo = formatarTitulo(ref.titulo, ref.subtitulo, !autores); // Se não há autor, a primeira palavra do título costuma ganhar destaque
      const nomeSite = ref.site ? `${ref.site}, ` : '';
      return `${autores}${titulo}. ${nomeSite}${ref.ano}. Disponível em: <a href="${ref.url}" target="_blank" rel="noopener noreferrer">${ref.url}</a>. Acesso em: ${ref.dataAcesso}.`;
    }

    case 'academico': {
      const autores = formatarAutores(ref.autores);
      const titulo = formatarTitulo(ref.titulo, ref.subtitulo, true);
      return `${autores}${titulo}. ${ref.ano}. ${ref.tipoTrabalho} – ${ref.instituicao}, ${ref.cidade}, ${ref.ano}.`;
    }
  }
}

// --- 3. Dados Estáticos do Portal EduES ---

const referencias: Referencia[] = [
  {
    tipo: 'livro',
    autores: [{ nome: 'Ian', sobrenome: 'Sommerville' }],
    titulo: 'Engenharia de Software',
    edicao: 10,
    cidade: 'São Paulo',
    editora: 'Pearson',
    ano: 2019
  },
    {
    tipo: 'livro',
    autores: [{ nome: 'Roger S.', sobrenome: 'Pressman' }],
    titulo: 'Engenharia de software: uma abordagem profissional',
    edicao: 7,
    cidade: 'Porto Alegre',
    editora: 'AMGH',
    ano: 2011
  },
      {
    tipo: 'livro',
    autores: [{ nome: 'Lilian.', sobrenome: 'Bacich' }, { nome: 'José', sobrenome: 'Moran' }],
    titulo: 'Metodologias ativas para uma educação inovadora: uma abordagem teórico-prática',
    edicao: 1,
    cidade: 'Porto Alegre',
    editora: 'Penso',
    ano: 2017
  },
    {
    tipo: 'livro',
    autores: [{ nome: 'Cristiane', sobrenome: 'Soares' }],
    titulo: 'Metodologias ativas na educação: uma abordagem teórico-prática',
    edicao: 1,
    cidade: 'São Paulo',
    editora: 'Cortez',
    ano: 2021
  },
  {
    tipo: 'livro',
    autores: [{ nome: 'Gabriel Filho', sobrenome: 'Elmôr' },{ nome: ' Laurete Zanol', sobrenome: 'Sauer' },
              { nome: 'Nival Nunes de', sobrenome: 'Almeida' }, { nome: 'Valquíria', sobrenome: 'Villas-Boas' }
    ],
    titulo: 'Uma nova sala de aula é possível',
    edicao: 1,
    cidade: 'São Paulo',
    editora: 'LTC',
    ano: 2019
  },
   {
    tipo: 'livro',
    autores: [{ nome: 'Paul C.', sobrenome: 'Jorgensen' }
    ],
    titulo: 'Software Testing: A Craftsmans Approach',
    edicao: 1,
    cidade: 'Boca Raton',
    editora: 'CRC Press',
    ano: 1995
  }, 
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Peter', sobrenome: 'Wu' }
    ],
    titulo: 'Measuring broader impact of nsf-funded project on software engineering education',
    subtitulo: '2018 ASEE Annual Conference & Exposition',
    revista: 'ASEE Conferences, 2018',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2018,
    doi: 'https://peer.asee.org/30793'
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Peter', sobrenome: 'Wu' },
              { nome: 'Priyadarshan', sobrenome: 'Manohar' },{ nome: 'Walter W.', sobrenome: 'Schilling' }
    ],
    titulo: 'Enhancing verification and validation education using active learning tools developed through an academia-industry partnership',
    subtitulo: '2016 ASEE Annual Conference & Exposition',
    revista: 'ASEE Conferences, 2016',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2016,
    doi: 'https://peer.asee.org/27300'
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' },{ nome: 'Walter W.', sobrenome: 'Schilling' }
    ],
    titulo: 'Effective active learning approaches to teaching software verification',
    subtitulo: '2012 ASEE Annual Conference & Exposition',
    revista: 'ASEE Conferences, 2012',
    volume: 0,
    numero: 0,
    paginas: '',
    ano: 2012,
    doi: 'https://peer.asee.org/21258'
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Peter', sobrenome: 'Wu' },
              { nome: 'Priyadarshan', sobrenome: 'Manohar' },{ nome: 'Walter W.', sobrenome: 'Schilling' }
    ],
    titulo: 'Integrated active learning tools for enhanced pedagogy in a software engineering course',
    subtitulo: '2016 ASEE Annual Conference & Exposition',
    revista: 'Computers in Education Journal',
    volume: 16,
    numero: 1,
    paginas: '17–28',
    ano: 2016,
    doi: ''
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Peter', sobrenome: 'Wu' },
              { nome: 'Priyadarshan', sobrenome: 'Manohar' },{ nome: 'Bruce. R.', sobrenome: 'Maxim' }
    ],
    titulo: 'Strategies for delivering active learning tools in software verification & validation education',
    subtitulo: '2017 ASEE Annual Conference & Exposition',
    revista: 'ASEE Conferences, 2017',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2017,
    doi: 'http://peer.asee.org/28852'
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' },{ nome: 'Walter W.', sobrenome: 'Schilling' }
    ],
    titulo: 'Infusing software security in software engineering',
    subtitulo: 'ASEE Annual Conference & Exposition, 2017',
    revista: 'ASEE Conferences, 2017',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2017,
    doi: '10.18260/1-2--28530'
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Peter', sobrenome: 'Wu' },
              { nome: 'Priyadarshan', sobrenome: 'Manohar' }
    ],
    titulo: 'Using case study videos to effectively teach software development best practices',
    subtitulo: 'International Institute of Informatics and Systemics',
    revista: 'The International Institute of Informatics and Cybernetics',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2016,
    doi: 'http://iiisci.org/journal/sci/FullText.asp?var=&id=SA866RO16',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Vanessa Novaes', sobrenome: 'Barros' }, { nome: 'Kátia Simone Kietzer', sobrenome: 'Liberti' },
    ],
    titulo: 'O impacto das discrepâncias socioeconômicas no desempenho acadêmico: uma comparação entre metodologia ativa e tradicional',
    subtitulo: ' ',
    revista: 'Revista Temas em Educação',
    volume: 33,
    numero: 1,
    paginas: 'e–rte331202457',
    ano: 2024,
    doi: 'https://periodicos.ufpb.br/index.php/rteo/article/view/70284',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Tamaike', sobrenome: 'Brown' }, { nome: 'Bastian', sobrenome: 'Tenbergen' },
    ],
    titulo: 'Teaching software quality assurance (sqa) during covid-19 using the hyflex approach – course design, results, and experiences',
    subtitulo: '2021 ASEE Virtual Annual Conference Content Access',
    revista: 'Virtual Conference: ASEE Conferences, 2021',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2021,
    doi: 'https://peer.asee.org/37820',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Nadejde', sobrenome: 'Camélia-Petrina' }, { nome: 'Radu', sobrenome: 'Gaceanu' },
              { nome: 'Andréea', sobrenome: 'Vescan' }
    ],
    titulo: 'Teaching integration testing using varkbased activities',
    subtitulo: '2021 ASEE Virtual Annual Conference Content Access',
    revista: '29th International Conference on Knowledge-Based and Intelligent Information Engineering Systems (KES 2025)',
    volume: 270,
    numero: 0,
    paginas: '1488–1497',
    ano: 2025,
    doi: 'https://www.sciencedirect.com/science/article/pii/S1877050925029436',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'David', sobrenome: 'Carrington' }
    ],
    titulo: 'Teaching software design and testing',
    subtitulo: 'FIE ’98. 28th Annual Frontiers in Education Conference',
    revista: '28th Annual Frontiers in Education Conference',
    volume: 2,
    numero: 2,
    paginas: '547–550',
    ano: 1998,
    doi: 'https://www.sciencedirect.com/science/article/pii/S1877050925029436',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Edgar', sobrenome: 'Ceh-Varela' }, { nome: 'Carlos', sobrenome: 'Canto-Bonilla' },
              { nome: 'Dhimitraq', sobrenome: 'Duni' }
    ],
    titulo: 'Application of project-based learning to a software engineering course in a hybrid class environment',
    subtitulo: 'Information and Software Technology',
    revista: ' ',
    volume: 158,
    numero: 0,
    paginas: '107189',
    ano: 2023,
    doi: 'https://doi.org/10.1016/j.infsof.2023.107189',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Tianjiao', sobrenome: 'Chen' }, { nome: 'Heng', sobrenome: 'Luo' },
              { nome: 'Peiyu', sobrenome: 'Wang' }, { nome: 'Xin', sobrenome: 'Yin' },
              { nome: 'Jiaxin', sobrenome: 'Yang' }
    ],
    titulo: 'The role of pre-class and in-class behaviors in predicting learning performance and experience in flipped classrooms',
    subtitulo: 'Heliyon',
    revista: ' ',
    volume: 9,
    numero: 4,
    paginas: 'p.e15234',
    ano: 2023,
    doi: 'http://doi.org/10.1016/j.heliyon.2023.e15234',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Peter J.', sobrenome: 'Clarke' }, { nome: 'Debra Lee', sobrenome: 'Davis' },
              { nome: 'Ingrid A.', sobrenome: 'Buckley' }, { nome: 'Geoff', sobrenome: 'Potvin' },
              { nome: 'Mandayam', sobrenome: 'Thirunarayanan' }, { nome: 'Edward L.', sobrenome: 'Jones' }
    ],
    titulo: 'An approach to integrating learning and engagement strategies (less) into cs class activities',
    subtitulo: 'ASEE Annual Conference & Exposition, 2019',
    revista: 'ASEE Conferences, 2019',
    volume: 0,
    numero: 0,
    paginas: '14',
    ano: 2019,
    doi: 'https://doi.org/10.18260/1-2--32057',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Peter J.', sobrenome: 'Clarke' }, { nome: 'Debra Lee', sobrenome: 'Davis' },
              { nome: 'Ingrid A.', sobrenome: 'Buckley' }, { nome: 'Geoff', sobrenome: 'Potvin' },
              { nome: 'Mandayam', sobrenome: 'Thirunarayanan' }, { nome: 'Edward L.', sobrenome: 'Jones' }
    ],
    titulo: 'Combining learning and engagement strategies in a software testing learning environment',
    subtitulo: 'Association for Computing Machinery',
    revista: 'ACM Trans. Comput. Educ.',
    volume: 22,
    numero: 2,
    paginas: '14',
    ano: 2021,
    doi: 'https://doi.org/10.18260/1-2--32057>',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Jarbele', sobrenome: 'Coutinho' }, { nome: 'Wilkerson', sobrenome: 'Andrade' },
              { nome: 'Patricia', sobrenome: 'Machado' }
    ],
    titulo: 'Teaching exploratory tests through pbl and jitt: an experience report in a context of distributed teams',
    subtitulo: 'Anais do XXXV Simpósio Brasileiro de Engenharia de Software',
    revista: 'Sociedade Brasileira de Computação',
    volume: 0,
    numero: 0,
    paginas: '205–214',
    ano: 2021,
    doi: 'https://doi.org/10.1145/3474624.3476977',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Lin', sobrenome: 'Deng' }, { nome: 'Josh', sobrenome: 'Dehlinger' },
              { nome: 'Suranjan ', sobrenome: 'Chakraborty' }
    ],
    titulo: 'Teaching software testing with free and open source software',
    subtitulo: 'IEEE International Conference on Software Testing, Verification and Validation Workshops (ICSTW), 2020',
    revista: 'IEEE Computer Society',
    volume: 0,
    numero: 0,
    paginas: '412–418',
    ano: 2020,
    doi: 'https://doi.org/10.1109/ICSTW50294.2020.00074',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Simena', sobrenome: 'Dinas' }, { nome: 'Carlos Giovanny', sobrenome: 'Hidalgo' },
              { nome: 'Fabian H. Posso', sobrenome: 'Gordillo' }, { nome: 'Diana Paola Muñoz', sobrenome: 'Martinez' }
    ],
    titulo: 'Enhancing computer science education: Gamification for developing technical and transversal competences',
    subtitulo: '2024 IEEE VII Congreso Internacional en Inteligencia Ambiental, Ingeniería de Software y Salud Electrónica y Móvil (AmITIC)',
    revista: '00',
    volume: 0,
    numero: 0,
    paginas: '1-7',
    ano: 2024,
    doi: 'https://doi.org/10.1109/AmITIC62658.2024.10747606.',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Isaac Souza', sobrenome: 'Elgrably' }, { nome: 'Sandro Ronaldo Oliveira', sobrenome: 'Bezerra' }
    ],
    titulo: 'Using flipped classroom to promote active learning and engagement in a software testing subject remotely during the covid-19 pandemic',
    subtitulo: '2022 IEEE Frontiers in Education Conference (FIE)',
    revista: 'IEEE Xplore Digital Library',
    volume: 0,
    numero: 0,
    paginas: '1-6',
    ano: 2022,
    doi: 'https://doi.org/10.1109/FIE56618.2022.9962379',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Isaac Souza', sobrenome: 'Elgrably' }, { nome: 'Sandro Ronaldo Oliveira', sobrenome: 'Bezerra' }
    ],
    titulo: 'Uma Abordagem para o Ensino de Testes de Software utilizando Metodologias Ativas em Cursos Superiores de Computação',
    subtitulo: 'Anais Estendidos do XII Congresso Brasileiro de Informática na Educação',
    revista: 'SBC Sociedade Brasileira de Computação',
    volume: 0,
    numero: 0,
    paginas: '13-25',
    ano: 2023,
    doi: 'https://doi.org/10.5753/cbie_estendido.2023.234630',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Anna Rita', sobrenome: 'Fasolino' }, { nome: 'Beatriz', sobrenome: 'Marín' },
              { nome: 'Tanja E. J.', sobrenome: 'Vos' }, { nome: 'Alexandra', sobrenome: 'Mendes' },
              { nome: 'Ana C. R.', sobrenome: 'Paiva' }, { nome: 'Felix', sobrenome: 'Cammaerts' },
              { nome: 'Monique', sobrenome: 'Snoeck' }, { nome: 'Mehrdad', sobrenome: 'Saadatmand' },
              { nome: 'Porfirio', sobrenome: 'Tramontana' }
    ],
    titulo: 'Teachers’ perspective on software testing education',
    subtitulo: 'ACM Transactions on Computing Education, Association for Computing Machinery',
    revista: 'ACM',
    volume: 26,
    numero: 1,
    paginas: '0',
    ano: 2025,
    doi: 'https://doi.org/10.1145/3772090',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Muztaba,', sobrenome: 'Fuad' }
    ],
    titulo: 'Dysgu: A Tool to Keep Students Engaged Outside the Classroom',
    subtitulo: '2019 IEEE International Conference on Engineering, Technology and Education (TALE)',
    revista: 'IEEE',
    volume: 0,
    numero: 0,
    paginas: '1-8',
    ano: 2019,
    doi: 'https://doi.org/10.1109/TALE48000.2019.9225894',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Andreea', sobrenome: 'Galbin-Nasui' }, { nome: 'Andreea', sobrenome: 'Vescan' }
    ],
    titulo: 'Teaching bug advocacy through flipped classroom',
    subtitulo: 'IEEE Conference on Software Testing, Verification and Validation (ICST)',
    revista: 'IEEE',
    volume: 0,
    numero: 0,
    paginas: '658–667',
    ano: 2025,
    doi: 'https://doi.org/10.1109/ICST62969.2025.10989013',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Vəhid', sobrenome: 'Goruslu' }, { nome: 'Austen', sobrenome: 'Rainer' },
              { nome: 'Per', sobrenome: 'Lauvås' }, { nome: 'Andrea', sobrenome: 'Arcuri' }
    ],
    titulo: 'Software-testing education: A systematic literature mapping',
    subtitulo: 'Journal of Systems and Software',
    revista: '00',
    volume: 165,
    numero: 0,
    paginas: '110570',
    ano: 2020,
    doi: 'https://doi.org/10.48550/arXiv.2003.03843',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Bhuvana', sobrenome: 'Gopal' }, { nome: 'Stephen', sobrenome: 'Cooper' }
    ],
    titulo: 'Peer instruction in online synchronous software engineering - findings from fine-grained clicker data',
    subtitulo: '2021 IEEE Frontiers in Education Conference (FIE)',
    revista: 'IEEE',
    volume: 0,
    numero: 0,
    paginas: '1-8',
    ano: 2021,
    doi: 'https://doi.org/10.1109/FIE49875.2021.9637353',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Bhuvana', sobrenome: 'Gopal' }, { nome: 'Stephen', sobrenome: 'Cooper' }
    ],
    titulo: 'Peer instruction in software testing and continuous integration',
    subtitulo: 'Proceedings of the 52nd ACM Technical Symposium on Computer Science Education',
    revista: 'ACM (SIGCSE ’21)',
    volume: 0,
    numero: 0,
    paginas: '548–554',
    ano: 2021,
    doi: 'https://doi.org/10.1145/3408877.3432404',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Bhuvana', sobrenome: 'Gopal' }, { nome: 'Stephen', sobrenome: 'Cooper' }
    ],
    titulo: 'POGIL-like Learning in Undergraduate Software Testing and DevOps - A Pilot Study',
    subtitulo: 'ITiCSE 22: Proceedings of the 27th ACM Conference on on Innovation and Technology in Computer Science Education',
    revista: 'ACM',
    volume: 1,
    numero: 0,
    paginas: '484–490',
    ano: 2022,
    doi: 'https://doi.org/10.1145/3502718.3524776',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Bhuvana', sobrenome: 'Gopal' }, { nome: 'Stephen', sobrenome: 'Cooper' }
    ],
    titulo: 'A comparison of Peer Instruction and Process Oriented Guided Inquiry Learning -like pedagogies in teaching Software Testing and DevOps',
    subtitulo: '2023 IEEE Frontiers in Education Conference (FIE)',
    revista: 'IEEE Xplore',
    volume: 0,
    numero: 0,
    paginas: '1-9',
    ano: 2023,
    doi: 'https://doi.org/10.1109/FIE58773.2023.10343501',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Bhuvaneswari', sobrenome: 'Gopal' }, { nome: 'Stephen', sobrenome: 'Cooper' }
    ],
    titulo: 'Process oriented guided inquiry-based learning-like pedagogy (pogil-like) in online software testing and devops – a replication study',
    subtitulo: '2023 IEEE International Conference on Software Testing, Verification and Validation Workshops (ICSTW)',
    revista: 'IEEE Xplore',
    volume: 0,
    numero: 0,
    paginas: '438–445',
    ano: 2023,
    doi: 'https://doi.org/',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Cengiz', sobrenome: 'Günay' }, { nome: 'Anca', sobrenome: 'Doloc-Mihu' },
              { nome: 'Rahaf', sobrenome: 'Barakat' }, { nome: 'Thomas', sobrenome: 'Gluick' },
              { nome: 'Catherine A.', sobrenome: 'Moore' }
    ],
    titulo: 'Improving critical thinking in software development via interdisciplinary projects at a most diverse college',
    subtitulo: 'Proceedings of the 21st Annual Conference on Information Technology Education',
    revista: 'ACM (SIGITE ’20)',
    volume: 0,
    numero: 0,
    paginas: '206–212',
    ano: 2020,
    doi: 'https://doi.org/10.1145/3368308.3415411',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Juan Ignacio', sobrenome: 'Irabedra' }, { nome: 'Martín', sobrenome: 'Solari' }
    ],
    titulo: 'Active learning methodology for advanced agile software engineering and devops practices',
    subtitulo: '2025 IEEE Engineering Education World Conference (EDUNINE)',
    revista: 'IEEE Xplore',
    volume: 0,
    numero: 0,
    paginas: '1-6',
    ano: 1900,
    doi: 'https://doi.org/10.1109/EDUNINE62377.2025.10981332',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Stan', sobrenome: 'Kurkovsky' }
    ],
    titulo: 'A lego-based approach to introducing test-driven development',
    subtitulo: '2016 ACM Conference on Innovation and Technology in Computer Science Education',
    revista: 'ACM (ITiCSE ’16)',
    volume: 0,
    numero: 0,
    paginas: '246–247',
    ano: 2016,
    doi: 'https://doi.org/10.1145/2899415.2925500',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'David', sobrenome: 'Carrington' }
    ],
    titulo: '00',
    subtitulo: '00',
    revista: '00',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 1900,
    doi: 'https://doi.org/',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sushil', sobrenome: 'Acharya' }, { nome: 'Priyadarshan Anant', sobrenome: 'Manohar' },
              { nome: 'Peter', sobrenome: 'Wu' }, { nome: 'Bruce', sobrenome: 'Maxim' },
              { nome: 'Mary', sobrenome: 'Hansen' }
    ],
    titulo: 'Dissemination of active learning tools for software v&v education and their pedagogical assessment',
    subtitulo: '2018 ASEE Annual Conference & Exposition',
    revista: 'ASEE Conferences, 2018',
    volume: 0,
    numero: 0,
    paginas: '19',
    ano: 2018,
    doi: 'https://doi.org/10.18260/1-2--30338',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sophia', sobrenome: 'McNamarah' }, { nome: 'Charmaine', sobrenome: 'DeLisser' }
    ],
    titulo: 'An evaluation of student engagement and experiential learning using enterprise application testing',
    subtitulo: '11th annual International Conference of Education',
    revista: 'IATED, 2018',
    volume: 0,
    numero: 0,
    paginas: '1841–1846',
    ano: 2018,
    doi: 'https://doi.org/10.21125/iceri.2018.1406',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Kai', sobrenome: 'Petersen' }, { nome: 'Sairam', sobrenome: 'Vakkalanka' }, 
              { nome: 'Ludwik', sobrenome: 'Kuzniarz' }
    ],
    titulo: 'Guidelines for conducting systematic mapping studies in software engineering: An update',
    subtitulo: ' ',
    revista: 'Information and Software Technology',
    volume: 64,
    numero: 0,
    paginas: '1-18',
    ano: 2015,
    doi: 'https://doi.org/10.1016/j.infsof.2015.03.007',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Cristiane Soares', sobrenome: 'Ramos' }, { nome: 'Ricardo Ajax Dias', sobrenome: 'Kosloski' },
              { nome: 'Elaine', sobrenome: 'Venson' }, { nome: 'Rejane Maria da Costa', sobrenome: 'Figueiredo' },
              { nome: 'Victor Hugo A', sobrenome: 'Deon' }
    ],
    titulo: 'Tbl as an active learning-teaching methodology for software engineering courses',
    subtitulo: 'Association for Computing Machinery, 2018',
    revista: 'Proceedings of the XXXII Brazilian Symposium on Software Engineering',
    volume: 0,
    numero: 0,
    paginas: '289–297',
    ano: 2018,
    doi: 'https://doi.org/10.1145/3266237.3266253',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Walter W. Jr.', sobrenome: 'Schilling' }, { nome: 'Brad', sobrenome: 'Dennis' }
    ],
    titulo: 'Wip: Active learning exercises to promote system performance testing',
    subtitulo: 'ASEE Conferences, 2017',
    revista: '2017 ASEE Annual Conference & Exposition',
    volume: 0,
    numero: 0,
    paginas: '12',
    ano: 2017,
    doi: 'https://doi.org/10.18260/1-2--29130',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Natalia', sobrenome: 'Silvis-Cividjian' }, { nome: 'Jasper', sobrenome: 'Veltman' },
              { nome: 'Auke', sobrenome: 'Buchel' }, { nome: 'Erik', sobrenome: 'Link' },
              { nome: 'Joshua', sobrenome: 'Kenyon' }, { nome: 'Michel', sobrenome: 'Oey' }
    ],
    titulo: 'Bug hunting games to add enthusiasm in software testing and programming classes',
    subtitulo: '2025 IEEE/ACM 37th International Conference on Software Engineering Education and Training (CSEET)',
    revista: '00',
    volume: 0,
    numero: 0,
    paginas: '359 - 364',
    ano: 2025,
    doi: 'https://doi.org/10.1109/CSEET66350.2025.0004',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Xiaotao', sobrenome: 'Song' }
    ],
    titulo: 'Application Research of CDIO Education Initiative in Reforming Online-Offline Hybrid Teaching of "Software Testing" Course',
    subtitulo: '2022 IEEE International Conference on Teaching',
    revista: 'Assessment and Learning for Engineering (TALE)',
    volume: 0,
    numero: 0,
    paginas: '270–275',
    ano: 2022,
    doi: 'https://api.semanticscholar.org/CorpusID:259158811',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Sufatrio', sobrenome: ' ' }, { nome: 'Jan', sobrenome: 'Vykopal' },
              { nome: 'Ee-Chien', sobrenome: 'Chang' }
    ],
    titulo: 'Collaborative paradigm of teaching penetration testing using real-world university applications',
    subtitulo: 'Proceedings of the 24th Australasian Computing Education Conference',
    revista: 'ACM',
    volume: 0,
    numero: 0,
    paginas: '114–122',
    ano: 2022,
    doi: 'https://doi.org/10.1145/3511861.3511874',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Dave', sobrenome: 'Towey' }, { nome: 'Tsong Yueh', sobrenome: 'Chen' },
              { nome: 'Fei-Ching', sobrenome: 'Kuo' }, { nome: 'Huai', sobrenome: 'Liu' },
              { nome: 'Zhi Quan', sobrenome: 'Zhou' }
    ],
    titulo: 'Metamorphic testing: A new student engagement approach for a new software testing paradigm',
    subtitulo: '2016 IEEE International Conference on Teaching, Assessment, and Learning for Engineering (TALE)',
    revista: 'IEEE',
    volume: 0,
    numero: 0,
    paginas: '0',
    ano: 2016,
    doi: 'https://doi.org/10.1109/TALE.2016.7851797',
  },
  {
    tipo: 'artigo',
    autores: [{ nome: 'Alexander', sobrenome: 'Soska' }, { nome: 'Jürgen', sobrenome: 'Mottok' },
              { nome: 'Christian', sobrenome: 'Wolff' }
    ],
    titulo: 'An experimental card game for software testing: Development, design and evaluation of a physical card game to deepen the knowledge of students in academic software testing education',
    subtitulo: '2016 IEEE Global Engineering Education Conference (EDUCON)',
    revista: '00',
    volume: 0,
    numero: 0,
    paginas: '576–584',
    ano: 2016,
    doi: 'https://doi.org/10.1109/EDUCON.2016.7474609',
  },

  {
    tipo: 'internet',
    autorInstitucional: 'IEEE Computer Society',
    titulo: 'Guide to the Software Engineering Body of Knowledge (SWEBOK)',
    site: 'IEEE',
    ano: 2024,
    url: 'https://www.computer.org/education/bodies-of-knowledge/software-engineering/v3',
    dataAcesso: '10 jun. 2026'
  },

  {
    tipo: 'academico',
    autores: [{ nome: 'Isaac Souza', sobrenome: 'Elgrably' }],
    titulo: 'Uma abordagem para o ensino de testes de software utilizando metodologias ativas em cursos superiores de computação',
    tipoTrabalho: 'Tese (Doutorado em Ciência da Computação)',
    instituicao: 'Universidade Federal do Pará (UFPA)',
    cidade: 'Belém',
    ano: 2022
  }
];

// --- 4. Renderização na Página ---

function renderizarBibliografia(): void {
  const secao = document.querySelector<HTMLElement>('.secao-referencias');
  if (!secao) return;

  // Ordena alfabeticamente pelo texto renderizado (padrão ABNT)
  const itensOrdenados = [...referencias].sort((a, b) => {
    const textoA = gerarHtmlReferencia(a).replace(/<[^>]*>/g, '');
    const textoB = gerarHtmlReferencia(b).replace(/<[^>]*>/g, '');
    return textoA.localeCompare(textoB, 'pt-BR');
  });

  const lista = document.createElement('ul');
  lista.className = 'lista-referencias';

  itensOrdenados.forEach((ref) => {
    const item = document.createElement('li');
    item.innerHTML = gerarHtmlReferencia(ref);
    lista.appendChild(item);
  });

  secao.innerHTML = '';
  secao.appendChild(lista);
}

document.addEventListener('DOMContentLoaded', renderizarBibliografia);