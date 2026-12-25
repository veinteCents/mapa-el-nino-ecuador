// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-24T15:07:00-05:00";
const INFORME = {"n":165,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_165_Lluvias_29082026_al_24122026_15h07.pdf","total":{"ev":3494,"fa":89,"per":369209,"viv":90384,"des":362}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",377,117721,8,14325,40],
  ["Guayas",839,78608,14,17947,4],
  ["Manabí",402,66664,34,24189,144],
  ["Esmeraldas",245,52029,0,17050,27],
  ["El Oro",232,20069,4,8101,5],
  ["Santa Elena",181,12198,6,3281,11],
  ["Galápagos",24,8442,2,3310,0],
  ["Bolívar",203,5073,3,735,77],
  ["Loja",106,4606,0,507,15],
  ["Santo Domingo",129,958,5,276,15],
  ["Azuay",110,580,4,145,3],
  ["Pichincha",242,552,1,183,3],
  ["Cotopaxi",84,431,1,34,6],
  ["Chimborazo",72,323,3,60,1],
  ["Carchi",28,218,0,65,0],
  ["Imbabura",55,200,2,48,2],
  ["Zamora Chinchipe",27,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",15,98,0,26,3],
  ["Morona Santiago",33,64,0,14,3],
  ["Cañar",33,53,0,11,2],
  ["Napo",28,10,0,3,0],
  ["Tungurahua",8,4,0,1,0],
  ["Sucumbíos",2,4,0,1,0]
];
// Ríos {p: provincia, c: cantón, r: río}; null si no se pudieron leer completos
const DESBORDADOS = [
 {
  "p": "Guayas",
  "c": "Balzar",
  "r": "Río Chicompe"
 },
 {
  "p": "Guayas",
  "c": "Balzar",
  "r": "Río Puca"
 },
 {
  "p": "Guayas",
  "c": "Balzar",
  "r": "Río Macul"
 },
 {
  "p": "Guayas",
  "c": "Balzar",
  "r": "Río Pucón"
 },
 {
  "p": "Guayas",
  "c": "Colimes",
  "r": "Río Daule"
 },
 {
  "p": "Guayas",
  "c": "Milagro",
  "r": "Estero Los Monos"
 },
 {
  "p": "Guayas",
  "c": "Milagro",
  "r": "Río Milagro"
 },
 {
  "p": "Guayas",
  "c": "Milagro",
  "r": "Río Venecia"
 },
 {
  "p": "Guayas",
  "c": "Naranjal",
  "r": "Río Tixay"
 },
 {
  "p": "Guayas",
  "c": "Naranjal",
  "r": "Estero San Jacinto"
 },
 {
  "p": "Guayas",
  "c": "Palestina",
  "r": "Río Daule"
 },
 {
  "p": "Guayas",
  "c": "Pedro Carbo",
  "r": "Río Bachillero"
 },
 {
  "p": "Guayas",
  "c": "Santa Lucia",
  "r": "Río Daule"
 },
 {
  "p": "Los Ríos",
  "c": "Babahoyo",
  "r": "Río Chilintomo"
 },
 {
  "p": "Los Ríos",
  "c": "Puebloviejo",
  "r": "Estero Hondo"
 }
];
const SUBIENDO = [
 {
  "p": "Guayas",
  "c": "Guayaquil",
  "r": "Río Guayas"
 },
 {
  "p": "Guayas",
  "c": "San Jacinto de Yaguachi",
  "r": "Río Yaguachi"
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
  "c": "Montalvo",
  "r": "Río Cristal"
 },
 {
  "p": "Los Ríos",
  "c": "Montalvo",
  "r": "Río Las Balsas"
 },
 {
  "p": "Los Ríos",
  "c": "Montalvo",
  "r": "Río Tigrera"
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
 },
 {
  "p": "Orellana",
  "c": "Aguarico",
  "r": "Río Napo"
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
   "alb": 201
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
   "alb": 47
  }
 },
 "Guayas": {
  "Guayaquil": {
   "fa": 10
  },
  "Naranjito": {
   "fa": 1
  },
  "Santa Lucia": {
   "fa": 1,
   "alb": 48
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
   "alb": 300
  },
  "Salitre": {
   "alb": 11
  }
 },
 "Manabí": {
  "Manta": {
   "fa": 3,
   "alb": 122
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
   "alb": 71
  },
  "Sucre": {
   "alb": 143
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
   "alb": 176
  },
  "Salinas": {
   "alb": 31
  }
 },
 "Galápagos": {
  "Santa Cruz": {
   "fa": 2,
   "alb": 132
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
