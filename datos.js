// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2026-12-25T16:19:00-05:00";
const INFORME = {"n":166,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_166_Lluvias_29082026_al_25122026_16h19.pdf","total":{"ev":3564,"fa":101,"per":372017,"viv":92154,"des":369}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",381,117410,8,14325,40],
  ["Guayas",848,78608,14,17947,4],
  ["Manabí",410,69748,34,25966,144],
  ["Esmeraldas",279,52057,12,17050,34],
  ["El Oro",232,20074,4,8101,5],
  ["Santa Elena",187,12198,6,3282,11],
  ["Galápagos",24,8442,2,3310,0],
  ["Bolívar",205,5073,3,727,77],
  ["Loja",107,4606,0,507,15],
  ["Santo Domingo",131,960,5,276,15],
  ["Azuay",110,580,4,145,3],
  ["Pichincha",244,552,1,183,3],
  ["Cotopaxi",85,431,1,34,6],
  ["Chimborazo",72,323,3,60,1],
  ["Carchi",28,218,0,65,0],
  ["Imbabura",55,200,2,48,2],
  ["Zamora Chinchipe",27,159,2,37,0],
  ["Orellana",19,145,0,35,1],
  ["Pastaza",15,98,0,26,3],
  ["Morona Santiago",33,64,0,14,3],
  ["Cañar",34,53,0,11,2],
  ["Napo",28,10,0,3,0],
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
  "c": "Muisne",
  "r": "Río Salima"
 },
 {
  "p": "Esmeraldas",
  "c": "Quininde",
  "r": "Río Viche"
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
  "c": "Guayaquil",
  "r": "Río Guayas"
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
 },
 {
  "p": "Santa Elena",
  "c": "Santa Elena",
  "r": "Río Miñay"
 },
 {
  "p": "Santa Elena",
  "c": "Santa Elena",
  "r": "Río Dos Bocas"
 }
];
const SUBIENDO = [
 {
  "p": "Esmeraldas",
  "c": "Esmeraldas",
  "r": "Río Esmeraldas"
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
  "p": "Manabí",
  "c": "Manta",
  "r": "Río Manta"
 },
 {
  "p": "Orellana",
  "c": "Aguarico",
  "r": "Río Napo"
 },
 {
  "p": "Santo Domingo",
  "c": "Santo Domingo",
  "r": "Río Cristal"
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
 "Esmeraldas": {
  "Esmeraldas": {
   "fa": 8,
   "alb": 8
  },
  "Atacames": {
   "fa": 4
  },
  "Muisne": {
   "alb": 14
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
   "alb": 171
  },
  "Salinas": {
   "alb": 36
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
