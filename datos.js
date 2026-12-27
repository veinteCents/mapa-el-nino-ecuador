// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-27T12:00:00-05:00";
const INFORME = {"n":169,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_169_Lluvias_29082026_al_27122026_12h00.pdf","total":{"ev":3611,"fa":108,"per":376780,"viv":93232,"des":378}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",383,117449,8,14325,40],
  ["Guayas",849,78808,15,17997,4],
  ["Manabí",411,71727,34,26574,144],
  ["Esmeraldas",294,52792,18,17051,37],
  ["El Oro",235,20823,4,8299,5],
  ["Santa Elena",190,13252,6,3502,17],
  ["Galápagos",24,8442,2,3310,0],
  ["Bolívar",205,5073,3,727,77],
  ["Loja",116,4613,0,508,15],
  ["Santo Domingo",131,960,5,276,15],
  ["Azuay",112,580,4,145,3],
  ["Pichincha",244,552,1,183,3],
  ["Cotopaxi",86,431,1,34,6],
  ["Chimborazo",72,323,3,60,1],
  ["Carchi",28,218,0,65,0],
  ["Imbabura",55,200,2,48,2],
  ["Zamora Chinchipe",28,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",19,98,0,26,3],
  ["Morona Santiago",33,64,0,14,3],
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
  "p": "Esmeraldas",
  "c": "Esmeraldas",
  "r": "Río Esmeraldas"
 },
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
  "c": "Daule",
  "r": "Río Pula"
 },
 {
  "p": "Guayas",
  "c": "Guayaquil",
  "r": "Río Gato"
 },
 {
  "p": "Guayas",
  "c": "Guayaquil",
  "r": "Río Palo"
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
 },
 {
  "p": "Napo",
  "c": "Archidona",
  "r": "Río Awayacu"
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
   "alb": 210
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
   "alb": 200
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
   "alb": 71
  },
  "Sucre": {
   "alb": 143
  }
 },
 "Esmeraldas": {
  "Esmeraldas": {
   "fa": 14,
   "alb": 339
  },
  "Atacames": {
   "fa": 4,
   "alb": 240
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
   "alb": 180
  },
  "Salinas": {
   "alb": 36
  }
 },
 "Galápagos": {
  "Santa Cruz": {
   "fa": 2,
   "alb": 125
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
