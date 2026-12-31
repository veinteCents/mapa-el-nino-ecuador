// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-30T15:58:00-05:00";
const INFORME = {"n":175,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_175_Lluvias_29082026_al_30122026_15h58.pdf","total":{"ev":3782,"fa":112,"per":395728,"viv":101731,"des":498}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",393,123536,8,17366,40],
  ["Guayas",887,82426,15,18906,4],
  ["Manabí",438,73750,34,27595,146],
  ["Esmeraldas",303,60383,21,20632,129],
  ["El Oro",248,21044,4,8392,5],
  ["Santa Elena",200,12271,6,3298,48],
  ["Galápagos",24,8527,2,3310,0],
  ["Bolívar",214,5087,3,731,77],
  ["Loja",126,4767,0,508,15],
  ["Santo Domingo",132,1032,5,314,9],
  ["Azuay",118,588,4,147,3],
  ["Pichincha",249,556,1,188,3],
  ["Cotopaxi",91,431,1,34,6],
  ["Chimborazo",81,326,3,61,2],
  ["Carchi",30,218,1,65,0],
  ["Imbabura",58,208,2,50,2],
  ["Zamora Chinchipe",28,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",24,104,0,26,3],
  ["Morona Santiago",39,73,0,19,3],
  ["Cañar",39,53,0,11,2],
  ["Napo",30,36,0,4,0],
  ["Tungurahua",8,4,0,1,0],
  ["Sucumbíos",3,4,0,1,0]
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = [
 {
  "p": "Carchi",
  "c": "Tulcán",
  "r": "Río Gualpi"
 },
 {
  "p": "Cotopaxi",
  "c": "La Mana",
  "r": "Río San Pablo"
 },
 {
  "p": "El Oro",
  "c": "Piñas",
  "r": "Quebrada Saracay"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Babahoyo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Chilintomo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río La Clementina"
 },
 {
  "p": "Los Ríos",
  "c": "Puebloviejo",
  "r": "Estero Hondo"
 },
 {
  "p": "Los Ríos",
  "c": "Urdaneta",
  "r": "Río Salampe"
 },
 {
  "p": "Los Ríos",
  "c": "Urdaneta",
  "r": "Río Catarama"
 },
 {
  "p": "Santa Elena",
  "c": "Santa Elena",
  "r": "Río Tambo"
 }
];
const SUBIENDO = [
 {
  "p": "Cotopaxi",
  "c": "Pujili",
  "r": "Río Puembo"
 },
 {
  "p": "Guayas",
  "c": "Santa Lucia",
  "r": "Río Daule"
 },
 {
  "p": "Guayas",
  "c": "Simon Bolivar",
  "r": "Río Los Amarillos"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Caracol"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Estero El Jobo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Chilintomo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Babahoyo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Chilintomo"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río La Clementina"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Caracol"
 },
 {
  "p": "Los Ríos",
  "c": "Quinsaloma",
  "r": "Río Chipe"
 },
 {
  "p": "Los Ríos",
  "c": "Quinsaloma",
  "r": "Río Calope"
 },
 {
  "p": "Los Ríos",
  "c": "Quinsaloma",
  "r": "Río Calabí"
 },
 {
  "p": "Los Ríos",
  "c": "Ventanas",
  "r": "Río Oncebi"
 },
 {
  "p": "Los Ríos",
  "c": "Ventanas",
  "r": "Río Ventanas"
 },
 {
  "p": "Los Ríos",
  "c": "Vinces",
  "r": "Río Vinces"
 }
];
// fa = fallecidas, alb = personas en albergues
const CANTONES = {
 "Los Ríos": {
  "Quevedo": {
   "fa": 3
  },
  "Mocache": {
   "fa": 3,
   "alb": 94
  },
  "Babahoyo": {
   "fa": 2,
   "alb": 158
  },
  "Montalvo": {
   "alb": 36
  },
  "Urdaneta": {
   "alb": 26
  },
  "Ventanas": {
   "alb": 43
  },
  "Vinces": {
   "alb": 48
  }
 },
 "Guayas": {
  "Playas": {
   "fa": 1
  },
  "Guayaquil": {
   "fa": 10
  },
  "Naranjito": {
   "fa": 1,
   "alb": 2
  },
  "Santa Lucia": {
   "fa": 1,
   "alb": 50
  },
  "Nobol": {
   "fa": 1
  },
  "Duran": {
   "fa": 1
  },
  "Balao": {
   "alb": 38
  },
  "Balzar": {
   "alb": 117
  },
  "Salitre": {
   "alb": 11
  }
 },
 "Manabí": {
  "Manta": {
   "fa": 3
  },
  "San Vicente": {
   "fa": 29
  },
  "Rocafuerte": {
   "fa": 1
  },
  "Jipijapa": {
   "fa": 1
  },
  "Montecristi": {
   "alb": 6
  },
  "Portoviejo": {
   "alb": 108
  },
  "Sucre": {
   "alb": 249
  }
 },
 "Esmeraldas": {
  "Esmeraldas": {
   "fa": 14,
   "alb": 730
  },
  "Atacames": {
   "fa": 7,
   "alb": 660
  }
 },
 "El Oro": {
  "Santa Rosa": {
   "fa": 1
  },
  "Piñas": {
   "fa": 1
  },
  "Machala": {
   "fa": 1
  },
  "Pasaje": {
   "fa": 1
  }
 },
 "Santa Elena": {
  "La Libertad": {
   "fa": 2
  },
  "Santa Elena": {
   "fa": 4,
   "alb": 185
  },
  "Salinas": {
   "alb": 36
  }
 },
 "Galápagos": {
  "Santa Cruz": {
   "fa": 2,
   "alb": 110
  }
 },
 "Bolívar": {
  "San Miguel": {
   "fa": 1,
   "alb": 39
  },
  "Caluma": {
   "fa": 2,
   "alb": 26
  },
  "Chimbo": {
   "alb": 12
  },
  "Echeandía": {
   "alb": 40
  }
 },
 "Santo Domingo": {
  "Santo Domingo": {
   "fa": 5,
   "alb": 18
  }
 },
 "Azuay": {
  "Camilo Ponce Enríquez": {
   "fa": 4
  },
  "Cuenca": {
   "alb": 6
  }
 },
 "Pichincha": {
  "Mejía": {
   "fa": 1
  }
 },
 "Cotopaxi": {
  "Pangua": {
   "fa": 1
  }
 },
 "Chimborazo": {
  "Riobamba": {
   "fa": 1
  },
  "Guamote": {
   "fa": 2
  }
 },
 "Carchi": {
  "Tulcán": {
   "fa": 1
  }
 },
 "Imbabura": {
  "Ibarra": {
   "fa": 1
  },
  "Cotacachi": {
   "fa": 1
  }
 },
 "Zamora Chinchipe": {
  "Paquisha": {
   "fa": 2
  }
 }
};
