// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-28T17:00:00-05:00";
const INFORME = {"n":171,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_171_Lluvias_29082026_al_28122026_15h42.pdf","total":{"ev":3656,"fa":108,"per":382624,"viv":95309,"des":380}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",386,119631,8,15487,40],
  ["Guayas",853,81988,15,18841,4],
  ["Manabí",414,72080,34,26875,144],
  ["Esmeraldas",298,54096,18,17051,37],
  ["El Oro",239,21032,4,8368,5],
  ["Santa Elena",192,11554,6,3158,24],
  ["Galápagos",24,8527,2,3310,0],
  ["Bolívar",207,5084,3,730,77],
  ["Loja",125,4753,0,508,15],
  ["Santo Domingo",131,1026,5,312,9],
  ["Azuay",113,580,4,145,3],
  ["Pichincha",244,552,1,183,3],
  ["Cotopaxi",86,431,1,34,6],
  ["Chimborazo",76,323,3,60,2],
  ["Carchi",28,218,0,65,0],
  ["Imbabura",56,203,2,49,2],
  ["Zamora Chinchipe",28,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",21,98,0,26,3],
  ["Morona Santiago",39,73,0,19,3],
  ["Cañar",37,53,0,11,2],
  ["Napo",30,10,0,3,0],
  ["Tungurahua",8,4,0,1,0],
  ["Sucumbíos",2,4,0,1,0]
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = [
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Río Atacames"
 },
 {
  "p": "Guayas",
  "c": "Milagro",
  "r": "Río Milagro"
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
 }
];
const SUBIENDO = [
 {
  "p": "Esmeraldas",
  "c": "Atacames",
  "r": "Estero Same"
 },
 {
  "p": "Esmeraldas",
  "c": "Esmeraldas",
  "r": "Río Esmeraldas"
 },
 {
  "p": "Esmeraldas",
  "c": "Esmeraldas",
  "r": "Río Esmeraldas"
 },
 {
  "p": "Esmeraldas",
  "c": "Esmeraldas",
  "r": "Río Teaone"
 },
 {
  "p": "Esmeraldas",
  "c": "Quinindé",
  "r": "Río Quinindé"
 },
 {
  "p": "Esmeraldas",
  "c": "Quinindé",
  "r": "Río Blanco"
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
  "p": "Loja",
  "c": "Catamayo",
  "r": "Río Catamayo"
 },
 {
  "p": "Loja",
  "c": "Loja",
  "r": "Río Zamora"
 },
 {
  "p": "Loja",
  "c": "Loja",
  "r": "Río Malacatos"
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
   "alb": 205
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
   "fa": 3,
   "alb": 16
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
   "alb": 446
  },
  "Atacames": {
   "fa": 4,
   "alb": 300
  },
  "Muisne": {
   "alb": 25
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
