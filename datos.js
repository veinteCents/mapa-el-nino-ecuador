// Lo escribe solo actualizador/actualizar.mjs a partir del informe de la SNGR. No cambiar a mano.
const CORTE = "2027-01-01T16:07:00-05:00";
const INFORME = {"n":178,"url":"https://www.gestionderiesgos.gob.ec/wp-content/uploads/2027/01/SitRep_No_178_Lluvias_29082026_al_01012027_16h07.pdf","total":{"ev":3844,"fa":116,"per":404713,"viv":103737,"des":570}};
// provincia, eventos, personas impactadas, fallecidas, viviendas afectadas, viviendas destruidas
const FILAS = [
  ["Los Ríos",400,129740,8,18121,53],
  ["Guayas",900,82963,15,19032,4],
  ["Manabí",442,74561,34,27805,148],
  ["Esmeraldas",307,61583,24,21453,129],
  ["El Oro",261,21220,4,8471,5],
  ["Santa Elena",205,12275,6,3299,48],
  ["Galápagos",25,8527,2,3310,56],
  ["Bolívar",216,5108,3,732,78],
  ["Loja",127,4767,0,508,15],
  ["Santo Domingo",133,1032,5,317,9],
  ["Azuay",120,586,4,147,3],
  ["Pichincha",249,556,1,188,3],
  ["Cotopaxi",91,460,1,42,6],
  ["Chimborazo",85,326,3,63,2],
  ["Carchi",31,218,2,65,0],
  ["Imbabura",59,213,2,50,2],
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
  "c": "Cumandá",
  "r": "Río Chimbo"
 },
 {
  "p": "Cotopaxi",
  "c": "La Maná",
  "r": "Río San Pablo"
 },
 {
  "p": "Guayas",
  "c": "Isidro Ayora",
  "r": "Río Bachillero"
 },
 {
  "p": "Guayas",
  "c": "Isidro Ayora",
  "r": "Río Ciénega Redonda"
 },
 {
  "p": "Guayas",
  "c": "Santa Lucía",
  "r": "Río Daule"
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
  "p": "Manabí",
  "c": "Portoviejo",
  "r": "Quebrada El Corozo"
 },
 {
  "p": "Manabí",
  "c": "Santa Ana",
  "r": "Estero Taina"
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
  "c": "Pujilí",
  "r": "Río Puembo"
 },
 {
  "p": "El Oro",
  "c": "Chilla",
  "r": "Río Chilola"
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
  "c": "Olmedo",
  "r": "Río Puca"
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
  "Durán": {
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
   "alb": 803
  },
  "Atacames": {
   "fa": 10,
   "alb": 660
  }
 },
 "El Oro": {
  "Santa Rosa": {
   "fa": 1,
   "alb": 35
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
   "alb": 105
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
