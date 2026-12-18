window.BombaApp = window.BombaApp || {};

window.BombaApp.DEFAULT_DATA = {
  siteInfo: {
    companyName: "Bomba Aconcagua",
    motto: "Abnegación y Constancia",
    foundedDate: "11 de Marzo de 1883",
    address: "Merced 832, San Felipe",
    heroDescription: "Más de un siglo protegiendo vidas y patrimonio en el Valle del Aconcagua con vocación voluntaria, disciplina y excelencia operativa.",
    bankHolder: "Primera Compañía de Bomberos de San Felipe",
    bankRut: "70.001.500-9",
    bankName: "Banco Scotiabank",
    bankAccount: "Cuenta Corriente N° 40027285",
    bankEmail: "oficialidadprimerasf@gmail.com"
  },

  timeline: [
    { year: "1883", text: "11 de marzo: Fundación de la Primera Compañía 'Bomba Aconcagua' en San Felipe." },
    { year: "1912", text: "Incorporación de las primeras bombas mecanizadas y consolidación del cuartel." },
    { year: "1974", text: "Especialización técnica en rescate vehicular y apoyo estructural en el valle." },
    { year: "Hoy", text: "Flota moderna B-1, R-1 y C-1 con museo abierto a la comunidad en Merced 832." }
  ],

  units: [
    {
      id: "u-b1",
      code: "B-1",
      type: "activas",
      name: "Carro Bomba B-1",
      role: "Incendio Estructural y Abastecimiento",
      year: "2010",
      specs: "Estanque 5.000 L, cabina para 8 bomberos.",
      description: "Unidad principal de primera respuesta ante incendios estructurales urbanos y rurales en San Felipe.",
      image: "assets/img/b1.jpeg"
    },
    {
      id: "u-r1",
      code: "R-1",
      type: "activas",
      name: "Unidad de Rescate R-1",
      role: "Rescate Vehicular y Trauma",
      year: "2015",
      specs: "Herramientas hidráulicas de extricación a batería, estabilizadores, desfibrilador y camillas.",
      description: "Unidad especializada en rescate vehicular y atención de trauma en emergencias.",
      image: "assets/img/r1.jpeg"
    },
    {
      id: "u-c1",
      code: "C-1",
      type: "activas",
      name: "Unidad de Aire y Logística C-1",
      role: "Logística",
      year: "2022",
      specs: "Unidad especializada en recarga de Cilindros de Aire para el control de incendios.",
      description: "Coordinación operativa, transporte de oficiales y apoyo logístico en emergencias prolongadas.",
      image: "assets/img/c1.jpeg"
    },
    {
      id: "u-rel1",
      code: "REL-1883",
      type: "reliquias",
      name: "Bomba a Palanca Centenaria",
      role: "Reliquia Fundacional",
      year: "1883",
      specs: "Accionamiento manual a balancín, cuerpo de bronce y madera restaurada por voluntarios.",
      description: "Símbolo fundacional de los primeros voluntarios que combatieron incendios a pulso en San Felipe.",
      image: "assets/img/palanca.jpeg"
    },
    {
      id: "u-rel2",
      code: "REL-1954",
      type: "reliquias",
      name: "Bomba a Vapor",
      role: "Patrimonio Motorizado",
      year: "1902",
      specs: "Bomba a vapor de diseño clásico, utilizada en los primeros años de la historia de la Compañía.",
      description: "Participa anualmente en el aniversario del 11 de marzo y actos cívicos de la comuna.",
      image: "assets/img/vapor.jpeg"
    }
  ],

  museum: [
    {
      id: "m-1",
      year: "1910",
      title: "Libro Oficial de Guardia informado Fallecimiento del Martir Jose Ciriaco Olivares Gutierrez",
      category: "Documentos",
      description: "Oficio N.° 23 del 23 de septiembre de 1910, mediante el cual el Secretario General Antonio L. Almeyda informa al Superintendente del Cuerpo de Bomberos de Llaillai el sensible fallecimiento en actos del servicio del auxiliar don J. Ciriaco Olivares, citando a sus funerales para el domingo 25 de septiembre.",
      image: "assets/img/Museo/libro-martir.jpeg"
    },
    {
      id: "m-2",
      year: "1905",
      title: "Antiguo Cuartel de la Primera Compañia",
      category: "Antiguo Cuartel",
      description: "Fotografía histórica del antiguo cuartel de la Primera Compañía. El inmueble destaca por su fachada de líneas neoclásicas, su portal de arcos en el primer nivel y su característica torre central coronada por un reloj, cúpula y mástil.",
      image: "assets/img/Museo/cuartel.jpeg"
    },
    {
      id: "m-3",
      year: "1883",
      title: "Primer Estandarte de la Primera Compañía, Tejido con hilo de oro y seda",
      category: "Patrimonio",
      description: "Primer estandarte oficial de la Primera Compañía «Bomba Aconcagua», confeccionado en terciopelo rojo con flecos y finos bordados en hilos de oro. Destaca su trabajo en alto relieve con el lema «Abnegación i Constancia» —con la grafía antigua— y su emblema central compuesto por un casco tradicional de bombero, pitones cruzados, laurel y una rama de palma.",
      image: "assets/img/Museo/estandarte.jpeg"
    }
  ],

  news: [
    {
      id: "n-1",
      title: "Ceremonia de Aniversario: 143 años de Abnegación y Constancia",
      category: "Institucional",
      date: "2026-03-11",
      summary: "Con desfile en Merced 832 y entrega de premios por años de servicio, celebramos un nuevo aniversario junto a la comunidad.",
      content: "Voluntarios honorarios, activos y aspirantes conmemoraron los 143 años de la Bomba Aconcagua reafirmando el compromiso con San Felipe.",
      image: ""
    },
    {
      id: "n-2",
      title: "Ejercicio de Rescate Vehicular con Unidad R-1",
      category: "Emergencias",
      date: "2026-05-18",
      summary: "Jornada de entrenamiento nocturno enfocada en técnicas de extricación rápida y estabilización vehicular.",
      content: "El personal operativo ejecutó maniobras con herramientas hidráulicas de última generación reduciendo tiempos de respuesta.",
      image: ""
    },
    {
      id: "n-3",
      title: "Puertas Abiertas en el Museo Histórico de Merced 832",
      category: "Comunidad",
      date: "2026-06-02",
      summary: "Escuelas y familias de San Felipe recorrieron las vitrinas históricas y conocieron de cerca los carros B-1 y Reliquias.",
      content: "Más de 300 vecinos participaron en recorridos guiados por bomberos honorarios y aprendieron prevención de incendios domiciliarios.",
      image: ""
    }
  ],

  officers: [
    { id: "o-1", name: "Hernan Herrera Caballero", role: "Director", area: "Administrativa", since: "Período 2027", image: "assets/img/oficiales/director.jpg" },
    { id: "o-2", name: "Eymar Aguirre Muñoz", role: "Secretario", area: "Administrativa", since: "Período 2027", image: "assets/img/logo.jpeg" },
    { id: "o-3", name: "Raul Astorga Donoso", role: "Tesorero", area: "Administrativa", since: "Período 2027", image: "assets/img/oficiales/tesorero.jpg" },
    { id: "o-4", name: "Carlos Dominguez Contreras", role: "Intendente", area: "Administrativa", since: "Período 2027", image: "assets/img/oficiales/intendente.jpg" },
    { id: "o-5", name: "Francisco Lillo Ramirez", role: "Capitan", area: "Operativa", since: "Período 2027", image: "assets/img/oficiales/capitan.jpg" },
    { id: "o-6", name: "Bruno Victoriano Ibarra", role: "Teniente Primero", area: "Operativa", since: "Período 2027", image: "assets/img/oficiales/teniente1.jpg" },
    { id: "o-1", name: "Gabriel Fuentes Lipan", role: "Teniente Segundo", area: "Operativa", since: "Período 2027", image: "assets/img/oficiales/teniente2.jpg" },
    { id: "o-1", name: "Pablo Delgado Poblete", role: "Teniente Tercero", area: "Operativa", since: "Período 2027", image: "assets/img/logo.jpeg" },
    { id: "o-1", name: "Manuel Ahumada Contador", role: "Ayudante de Compañia", area: "Operativa", since: "Período 2027", image: "assets/img/oficiales/ayudante.jpg" },
    
  ],

  firefighters: [
    { id: "f-1", name: "Juan Alvarado Chaparro", rank: "Honorario", specialty: "Miembro Honorario", },
    { id: "f-2", name: "Juan Herrera Lillo", rank: "Honorario", specialty: "Comandante Honorario", },
    { id: "f-3", name: "Marco Celedon Fuenzalida", rank: "Honorario", specialty: "Miembro Honorario", },
    { id: "f-4", name: "Francisco Lillo Ramirez", rank: "Honorario", specialty: "Capitan",},
    { id: "f-5", name: "Walter Staforelli Delgado", rank: "Honorario", specialty: "Miembro Honorario", },
    { id: "f-6", name: "Viviana Herrera Lillo", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-7", name: "Roberto Gallegos Nuñez", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-8", name: "Julio Hardoy Baylaucq", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-9", name: "Raul Astorga Donoso", rank: "Honorario", specialty: "Tesorero",  },
    { id: "f-10", name: "Luis Pinilla Altamirano", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-11", name: "Sergio Franco Alcayaga", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-12", name: "Jorge Miranda Nuñez", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-13", name: "Yenny Ortiz Vivar", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-14", name: "Marco Carvallo Ahumada", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-15", name: "Erika Alvarado Salinas", rank: "Honorario", specialty: "Miembro Honorario",  },
    { id: "f-16", name: "Hernan Herrera Caballero", rank: "Honorario", specialty: "Director",  },
    { id: "f-17", name: "Mario Ramirez Marin", rank: "Activo", specialty: "Bombero",  },
    { id: "f-18", name: "Gabriel Fuentes Lipan", rank: "Activo", specialty: "Bombero",  },
    { id: "f-19", name: "Luis Dominguez Contreras", rank: "Activo", specialty: "Bombero",  },
    { id: "f-20", name: "Ruben Zamora Gonzalez", rank: "Activo", specialty: "Bombero",  },
    { id: "f-21", name: "Pablo Parraguez Bascur", rank: "Activo", specialty: "Bombero",  },
    { id: "f-22", name: "Carlos Dominguez Contreras", rank: "Activo", specialty: "Intendente",  },
    { id: "f-23", name: "Gabriela Lobos Cortes", rank: "Activo", specialty: "Bombero",  },
    { id: "f-24", name: "Bruno Victoriano Ibarra", rank: "Activo", specialty: "Bombero",  },
    { id: "f-25", name: "Gabriela Oyarzun Fuenzalida", rank: "Activo", specialty: "Bombero",  },
    { id: "f-26", name: "Pia Perez Trujillo", rank: "Activo", specialty: "Bombero",  },
    { id: "f-27", name: "Sebastian Vilos Vilos", rank: "Activo", specialty: "Bombero",  },
    { id: "f-28", name: "Alejandra Sanchez Herrera", rank: "Activo", specialty: "Bombero",  },
    { id: "f-29", name: "Carla Franco Diaz", rank: "Activo", specialty: "Bombero",  },
    { id: "f-30", name: "Daniel Aranda Loyola", rank: "Activo", specialty: "Bombero",  },
    { id: "f-31", name: "Mauricio Sanchez Silva", rank: "Activo", specialty: "Bombero",  },
    { id: "f-32", name: "Sergio Stuardo Bonilla", rank: "Activo", specialty: "Bombero",  },
    { id: "f-33", name: "Guillermo Borquez Molina", rank: "Activo", specialty: "Bombero",  },
    { id: "f-34", name: "Antonia Puentes Aballay", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Eymar Aguirre Muñoz", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Nicolas Donoso Ortiz", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Katherine Leiva de la Barrera", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Nicole Contreras Lopez", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Victoria Pavez Chacoff", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Sofia Guamparito Salinas", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Maximiliano Pinilla Espinoza", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Esteban Yañez Llaipen", rank: "Activo", specialty: "Bombero",  },
    { id: "f-35", name: "Cristobal Palma Ortiz", rank: "Activo", specialty: "Aspirante",  },







  ]
};