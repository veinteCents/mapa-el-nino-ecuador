// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-29T11:30:00-05:00";
const INFORME = {"n":172,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_172_Lluvias_29082026_al_29122026_11h18.pdf","total":{"ev":3711,"fa":111,"per":384967,"viv":96970,"des":405}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",389,119749,8,16344,40],
  ["Guayas",864,82426,15,18906,4],
  ["Manabí",422,73099,34,27453,145],
  ["Esmeraldas",300,54096,21,17051,37],
  ["El Oro",245,21034,4,8369,5],
  ["Santa Elena",198,12286,6,3310,48],
  ["Galápagos",24,8527,2,3310,0],
  ["Bolívar",211,5087,3,731,77],
  ["Loja",125,4767,0,508,15],
  ["Santo Domingo",132,1026,5,312,9],
  ["Azuay",114,588,4,146,3],
  ["Pichincha",247,556,1,188,3],
  ["Cotopaxi",87,431,1,34,6],
  ["Chimborazo",79,325,3,61,2],
  ["Carchi",28,218,0,65,0],
  ["Imbabura",57,206,2,49,2],
  ["Zamora Chinchipe",28,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",23,98,0,26,3],
  ["Morona Santiago",39,73,0,19,3],
  ["Cañar",39,53,0,11,2],
  ["Napo",30,10,0,3,0],
  ["Tungurahua",8,4,0,1,0],
  ["Sucumbíos",3,4,0,1,0]
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = [
 {
  "p": "Cotopaxi",
  "c": "La Mana",
  "r": "Río San Pablo"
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
  "p": "El Oro",
  "c": "Machala",
  "r": "Canal El Macho"
 },
 {
  "p": "El Oro",
  "c": "Machala",
  "r": "Canal La Puentecita"
 },
 {
  "p": "El Oro",
  "c": "Pasaje",
  "r": "Río Casacay"
 },
 {
  "p": "El Oro",
  "c": "Portovelo",
  "r": "Río Amarillo"
 },
 {
  "p": "El Oro",
  "c": "Santa Rosa",
  "r": "Río Santa Rosa"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Río Atacames"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Río Atacames"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Estero Tigre"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Río Atacames, Cabecera Cantonal"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Estero Same"
 },
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Río Tonchigüe"
 },
 {
  "p": "Guayas",
  "c": "Santa Lucia",
  "r": "Río Daule"
 },
 {
  "p": "Guayas",
  "c": "Simón Bolívar",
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
 },
 {
  "p": "Manabí",
  "c": "Santa Ana",
  "r": "Río Grande"
 },
 {
  "p": "Santa Elena",
  "c": "Santa Elena",
  "r": "Río Grande"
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
   "alb": 192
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
   "fa": 1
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
  "Milagro": {
   "alb": 17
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
   "fa": 29,
   "alb": 236
  },
  "Rocafuerte": {
   "fa": 1
  },
  "Jipijapa": {
   "fa": 1
  },
  "Montecristi": {
   "alb": 8
  },
  "Portoviejo": {
   "alb": 108
  },
  "Sucre": {
   "alb": 143
  }
 },
 "Esmeraldas": {
  "Esmeraldas": {
   "fa": 14,
   "alb": 521
  },
  "Atacames": {
   "fa": 7,
   "alb": 420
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
