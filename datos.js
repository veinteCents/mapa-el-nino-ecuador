// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-31T12:09:00-05:00";
const INFORME = {"n":176,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_176_Lluvias_29082026_al_31122026_12h09.pdf","total":{"ev":3817,"fa":113,"per":403308,"viv":103365,"des":567}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",398,129740,8,18121,53],
  ["Guayas",891,82426,15,18906,4],
  ["Manabí",440,73808,34,27599,146],
  ["Esmeraldas",307,61583,21,21453,129],
  ["El Oro",258,21129,4,8437,5],
  ["Santa Elena",202,12275,6,3299,48],
  ["Galápagos",24,8527,2,3310,56],
  ["Bolívar",215,5087,3,731,77],
  ["Loja",127,4767,0,508,15],
  ["Santo Domingo",132,1032,5,314,9],
  ["Azuay",118,588,4,147,3],
  ["Pichincha",249,556,1,188,3],
  ["Cotopaxi",91,460,1,42,6],
  ["Chimborazo",84,326,3,61,2],
  ["Carchi",30,218,2,65,0],
  ["Imbabura",58,208,2,50,2],
  ["Zamora Chinchipe",28,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",26,104,0,26,3],
  ["Morona Santiago",39,73,0,19,3],
  ["Cañar",40,53,0,11,2],
  ["Napo",30,36,0,4,0],
  ["Tungurahua",8,4,0,1,0],
  ["Sucumbíos",3,4,0,1,0]
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = [
 {
  "p": "Chimborazo",
  "c": "Cumanda",
  "r": "Río Chimbo"
 },
 {
  "p": "Cotopaxi",
  "c": "La Mana",
  "r": "Río San Pablo"
 },
 {
  "p": "El Oro",
  "c": "Arenillas",
  "r": "Quebrada Las Palmas"
 },
 {
  "p": "El Oro",
  "c": "Machala",
  "r": "Canal El Macho"
 },
 {
  "p": "El Oro",
  "c": "Santa Rosa",
  "r": "Río Barranco Blanco"
 },
 {
  "p": "El Oro",
  "c": "Santa Rosa",
  "r": "Río Carne Amarga"
 },
 {
  "p": "El Oro",
  "c": "Santa Rosa",
  "r": "Río Carne Amarga"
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
 }
];
const SUBIENDO = [
 {
  "p": "Chimborazo",
  "c": "Alausí",
  "r": "Río San Pablo"
 },
 {
  "p": "Cotopaxi",
  "c": "Pangua",
  "r": "Río Calope"
 },
 {
  "p": "Cotopaxi",
  "c": "Pujili",
  "r": "Río Puembo"
 },
 {
  "p": "El Oro",
  "c": "Chilla",
  "r": "Río Dumary"
 },
 {
  "p": "El Oro",
  "c": "Huaquillas",
  "r": "Canal Zarumilla"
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
   "alb": 162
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
   "alb": 51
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
   "alb": 726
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
   "alb": 15
  }
 },
 "Santo Domingo": {
  "Santo Domingo": {
   "fa": 5,
   "alb": 18
  }
 },
 "Azuay": {
  "Camilo Ponce Enriquez": {
   "fa": 4
  },
  "Cuenca": {
   "alb": 6
  }
 },
 "Pichincha": {
  "Mejia": {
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
