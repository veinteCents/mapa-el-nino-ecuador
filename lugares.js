// Lugares afectados dentro de cada provincia y videos comprobados.
// Escrito a mano: no cambia con cada informe. Fallecidos, albergues y ríos por cantón salen solos de datos.js (CANTONES).
// S = informe n.º 163, del 23 de diciembre, donde se leyeron esos hechos.
// Videos: solo publicados desde el 29 de agosto de 2026, con la fecha revisada en YouTube.
const FUENTES = {
  S: ['Gestión de Riesgos, informe n.º 163', 'https://www.gestionderiesgos.gob.ec/wp-content/uploads/2026/12/SitRep_No_163_Lluvias_29082026_al_23122026_15h47.pdf'],
  U: ['El Universo, 9 de diciembre', 'https://www.eluniverso.com/comunidad/guayaquil/estos-son-los-sectores-de-guayaquil-con-acumulacion-de-agua-tras-intensa-lluvia-nota/'],
  V: ['Vistazo con datos de Segura EP, 18 de diciembre', 'https://www.vistazo.com/actualidad/2026-12-18-guayaquil-fuerte-lluvia-sectores-afectados-suspenden-clases-presenciales-BE11374151'],
  P: ['Primicias, 9 de diciembre', 'https://www.primicias.ec/sociedad/tormenta-electrica-guayaquil-lluvias-inundaciones-elnino-ecuador-139005/'],
  C: ['Catomedia, 18 de diciembre', 'https://www.catomedia.net/2026/12/aguacero-del-viernes-18-de-diciembre-inunda-viviendas-y-afecta-a-decenas-de-sectores-de-guayaquil/']
};
// id de YouTube: [título, canal, fecha]
const VIDEOS = {
  'hk3eWnkKX6Q': ['Inundada la avenida Víctor Emilio Estrada, en Urdesa', 'Ecuavisa', '2026-12-16'],
  '9Qm9z_cywJ0': ['Aguacero en Guayaquil: 16 sectores afectados y río desbordado en Bucay', 'Ecuavisa', '2026-12-02'],
  '9CHY4HTh3rs': ['Dos fallecidos por las lluvias en Flor de Bastión y Durán', 'Ecuavisa', '2026-11-04'],
  '6-Y1zMdxpss': ['¿Por qué se inundan Sauces, Fortín, Flor de Bastión y Ceibos?', 'Ecuavisa', '2026-10-28'],
  'xgZxdtXI9yQ': ['Joven de 18 años muere arrastrado por la crecida de una zanja en Flor de Bastión', 'RTS La Noticia', '2026-10-27'],
  'mekeob_jaiI': ['Avenida del Bombero y Leopoldo Carrera anegadas', 'Ecuavisa', '2026-12-16'],
  'Xn5ZawcwaM8': ['Alcantarillas taponadas agravan la inundación en Los Ceibos', 'TC Televisión', '2026-12-16'],
  'IKoqjsTJLrg': ['Inundaciones en Pascuales: el desborde de una zanja afecta viviendas', 'TC Televisión', '2026-12-18'],
  'VF5RVPc_MFs': ['Aguacero y tormenta inundan la Coop. 5 de Diciembre', 'Ecuavisa', '2026-12-18'],
  'Q2K_QyW1pDo': ['Lluvias inundan los exteriores del mercado de Sauces 9', 'Ecuavisa', '2026-12-09'],
  'MCF5K08bkto': ['Aguaje inunda Urdesa, Sauces, el centro y el suburbio', 'TC Televisión', '2026-11-24'],
  'lqGzzAlAdew': ['El estero Mogollón inunda calles del Suburbio', 'Ecuavisa', '2026-11-26'],
  'wUK5hNLCoYg': ['Tres niños murieron tras un deslizamiento en Balerio Estacio', 'Teleamazonas', '2026-12-09'],
  'Myeex8AgFS8': ['Deslizamiento en Balerio Estacio', 'TC Televisión', '2026-12-09'],
  'yE7XGZeyyv4': ['Inundaciones en Posorja y deslave menor en Puerto Santa Ana', 'Ecuavisa', '2026-12-17'],
  'Qi0m-jgTQKU': ['Familias lo pierden todo: Milagro en emergencia', 'Ecuavisa', '2026-11-16'],
  'Fx8iQ-1bRAE': ['Milagro inundado y puente caído en Montalvo', 'Ecuavisa', '2026-11-27'],
  'Yg-N4v_6pVo': ['Naranjal: más de 5 sectores inundados tras 4 horas de lluvia', 'Ecuavisa', '2026-11-25'],
  'OdhUqh5GWlQ': ['Santa Lucía tras el desbordamiento del río Daule', 'Canal 9 TV', '2026-12-23'],
  'yHR0d5YTaTM': ['El 85 % de Salitre quedó inundado tras cuatro horas de lluvia', 'TVC Noticias', '2026-12-10'],
  'dXi_M1q5vSQ': ['Lluvias en Playas, Puerto López, Salango y Olón', 'Ecuavisa', '2026-12-14'],
  'G4yJ6GNptPQ': ['Marea alta: inundaciones en Isabela, Naranjito, Guayaquil y Loja', 'Ecuavisa', '2026-11-27'],
  '6ivli-D68CA': ['Santo Domingo: evacuan a 12 familias. También Colimes, en Guayas', 'Ecuavisa', '2026-12-21'],
  'lqTNQ0AGnL8': ['Vías convertidas en ríos en Babahoyo', 'TVC En la Comunidad', '2026-11-27'],
  'by_RE_GopiE': ['Varias zonas de Babahoyo bajo el agua', 'TC Televisión', '2026-11-26'],
  'McpkjwZa4Qc': ['La creciente del río deja sin agua potable a Montalvo', 'TVC Noticias', '2026-12-18'],
  'yyChXuQtDAY': ['El río Tigrera vuelve a desbordarse y hay familias que dejan sus casas', 'TC Televisión', '2026-12-20'],
  'irUVPXkPatA': ['Quevedo: colapsan 50 metros del muro del malecón', 'Ecuavisa', '2026-12-16'],
  'Go0oa_uaCaU': ['Emergencia en San Vicente, Quevedo y Guayaquil', 'Ecuavisa', '2026-12-22'],
  'ByUpvdkzBNM': ['Deslizamiento de tierra en Barrio Lindo, Mocache', 'AV.TV.Digital', '2026-11-25'],
  '5289jpI26yc': ['Crece el río San José en Echeandía y cae un puente en Urdaneta', 'Ecuavisa', '2026-12-15'],
  'Aqk7G3QIhMA': ['San Vicente tras el segundo aluvión', 'Ecuavisa', '2026-12-21'],
  'PHXzgOkkBug': ['San Vicente en zona de desastre y Manta bajo el agua', 'Ecuavisa', '2026-12-18'],
  'CL0eYQm3CFU': ['¿Qué pasó en Manta tras el desborde de los ríos Burro y Manta?', 'Ecuavisa', '2026-12-18'],
  '0s_qFDTcThc': ['Inundaciones en Manta, Portoviejo y Puerto López', 'Ecuavisa', '2026-12-22'],
  'TjbmqVLhq0o': ['Manabí: ríos desbordados dejan 5 cantones afectados', 'Ecuavisa', '2026-12-22'],
  'uUr9mrKbVmo': ['Emergencia en Chone: la zona rural sigue bajo el agua', 'Hechos Ecuador Noticias', '2026-12-05'],
  'fpoUjQtNpyQ': ['Tosagua bajo el agua y socavón en la Ruta del Spondylus', 'Ecuavisa', '2026-12-11'],
  'ARhbDsWqoPo': ['Puerto López: ríos desbordados e inundación en hoteles', 'Ecuavisa', '2026-12-23'],
  'WIFznxYl0vg': ['¿Por qué se inunda Atacames otra vez? Ríos desbordados en Esmeraldas', 'Ecuavisa', '2026-12-18'],
  'ftyFu-iVtWE': ['Lluvias vuelven a inundar Atacames y Muisne', 'Ecuavisa', '2026-12-18'],
  'aCPjryY3qeM': ['Cinco ríos desbordados en Esmeraldas', 'TC Televisión', '2026-12-06'],
  'WZSQrwvui7M': ['El canal El Macho vuelve a desbordarse e inunda barrios de Machala', 'TC Televisión', '2026-12-07'],
  'odMIJNYZ8nw': ['Dos canales desbordados anegan más de 7 barrios de Machala', 'RTS La Noticia', '2026-12-07'],
  'kRPanEgsUmk': ['Santa Rosa bajo el agua', 'Jimmy Jairala', '2026-12-23'],
  '4WgxFnKdx60': ['Santa Elena: madre e hija mueren por las lluvias', 'Ecuavisa', '2026-12-14'],
  'B_PnhXxKljM': ['Inundaciones en Santa Elena', 'Teleamazonas', '2026-12-13'],
  'vSHFi1kwbYo': ['Inundaciones y deslizamientos en comunas de Santa Elena', 'Ecuavisa', '2026-12-17'],
  '7zt3goIv7fM': ['Emergencia en Santa Cruz tras 15 horas de lluvia', 'RTS La Noticia', '2026-11-03'],
  '-LLnI3TOkck': ['Galápagos: familias siguen sin poder regresar a sus hogares', 'Curiquingue TV', '2026-12-15'],
  'v562Wp0En2I': ['Río Caluma se desborda: 7 casas destruidas y 150 familias afectadas', 'Ecuavisa', '2026-12-08'],
  'l22rVWdyG_4': ['El desborde del río destruye siete viviendas en Caluma', 'RTS La Noticia', '2026-12-09'],
  'O1VlKjP2dfg': ['Aluvión en Balsapamba deja familias albergadas y un policía fallecido', 'Teleamazonas', '2026-12-20'],
  'VOGaztRBOjs': ['La Maná en emergencia y derrumbe en la vía Sozoranga–Macará', 'Ecuavisa', '2026-12-04'],
  'CPcK9ZDX5_U': ['Ríos se desbordan en La Maná, Las Naves, El Triunfo y Daule', 'Ecuavisa', '2026-12-04'],
  'uDkNqqaDnhw': ['El desborde del río Baba afecta a más de 100 familias', 'Teleamazonas', '2026-12-06'],
  'VAmu5y96r30': ['El río Blanco de Valle Hermoso se desbordó', 'Zaracay Televisión', '2026-12-11'],
  'wje-g8GwmRQ': ['Nuevo desborde del río Estero Piedras en Molleturo', 'Unsion TV', '2026-12-01'],
  'sWBbkeRibfA': ['Zamora Chinchipe: deslizamiento deja dos fallecidos', 'TC Televisión', '2026-12-11'],
  '2K9IprnO4Qw': ['Aluvión en Riobamba deja una joven fallecida y dos heridos', 'LUMS TV', '2026-11-24']
};
// n nombre, c cantón si el nombre es otro, g grupo, d datos [texto, fuente], v videos. Y = lo cuenta el video.
const G = 'Sectores de Guayaquil', OTROS = 'Otros cantones', K = OTROS;
const LUGARES = {
  'Guayas': [
    { n: 'Urdesa', g: G, d: [['18 de diciembre: agua acumulada en la av. Víctor Emilio Estrada y Laureles, y en la calle Carlos Cueva, entre Rotarismo y Cedros.', 'V'], ['9 de diciembre: agua acumulada en Víctor Emilio Estrada y Laureles, y en la av. Enrique Ortega Moreira.', 'U']], v: ['hk3eWnkKX6Q', '9Qm9z_cywJ0', 'MCF5K08bkto'] },
    { n: 'Flor de Bastión', g: G, d: [['18 de diciembre: agua acumulada en el bloque 7, pasaje 63 NO.', 'V'], ['9 de diciembre: agua acumulada en la av. Manuela Garaycoa de Calderón y calle 27 N.', 'U']], v: ['9CHY4HTh3rs', '6-Y1zMdxpss', 'xgZxdtXI9yQ'] },
    { n: 'Los Ceibos', g: G, d: [['18 de diciembre: agua acumulada en la av. Leopoldo Carrera.', 'V'], ['9 de diciembre: agua acumulada en la av. del Bombero, la av. Leopoldo Carrera y la av. Francisco Martínez.', 'U']], v: ['mekeob_jaiI', 'Xn5ZawcwaM8'] },
    { n: 'Pascuales', g: G, d: [['18 de diciembre: el desborde de un canal metió el agua en casas de la cooperativa 5 de Diciembre, en algunas hasta la cintura.', 'C'], ['18 de diciembre: agua acumulada en Joya de los Sachas, calle Salitre, Limoncocha y av. Narcisa de Jesús.', 'V']], v: ['IKoqjsTJLrg', 'VF5RVPc_MFs'] },
    { n: 'Balerio Estacio', g: G, d: [['9 de diciembre: un deslizamiento de tierra derrumbó la pared de una casa. Murieron tres niños.', 'P'], ['9 de diciembre: agua acumulada en el bloque 9.', 'U']], v: ['wUK5hNLCoYg', 'Myeex8AgFS8'] },
    { n: 'Sauces', g: G, d: [['18 de diciembre: agua acumulada en Sauces 6, av. Gabriel Roldós, y en Sauces 7.', 'V'], ['9 de diciembre: agua acumulada en Sauces 6 y Sauces 9, av. Antonio Parra Velasco.', 'U']], v: ['Q2K_QyW1pDo', 'MCF5K08bkto', '6-Y1zMdxpss'] },
    { n: 'Suburbio', g: G, d: [['26 de noviembre: el estero Mogollón inundó al menos seis cuadras, entre los callejones 25 y 29.', 'Y']], v: ['lqGzzAlAdew', 'MCF5K08bkto'] },
    { n: 'Posorja', g: G, d: [['17 de diciembre: el aguacero inundó sectores de la parroquia.', 'Y']], v: ['yE7XGZeyyv4'] },
    { n: 'Bastión Popular', g: G, d: [['18 de diciembre: agua acumulada en la av. 38B NO, la av. 38E y el bloque 11.', 'V'], ['9 de diciembre: agua acumulada en el bloque 1.', 'U']] },
    { n: 'Alborada', g: G, d: [['9 de diciembre: agua acumulada en las etapas 6, 10 y 13.', 'U']] },
    { n: 'Samanes', g: G, d: [['18 de diciembre: agua acumulada en Samanes 2, av. Francisco Rizzo, y en Samanes 6.', 'V'], ['9 de diciembre: agua acumulada en Samanes 1 y Samanes 6.', 'U']] },
    { n: 'Mucho Lote', g: G, d: [['18 de diciembre: agua acumulada en Mucho Lote 1, etapa 4.', 'V'], ['9 de diciembre: agua acumulada en Mucho Lote 1 y Mucho Lote 2.', 'U']] },
    { n: 'Guasmo', g: G, d: [['18 de diciembre: agua acumulada en Flor del Guasmo, av. 25 de Julio y Clemente Huerta.', 'V']] },
    { n: 'Las Orquídeas', g: G, d: [['9 de diciembre: agua acumulada en tres puntos de la zona.', 'U']] },
    { n: 'Todo el cantón Guayaquil', c: 'Guayaquil', g: K, d: [], v: ['Go0oa_uaCaU'], b: 'Guayaquil' },
    { n: 'Milagro', g: K, d: [['Declarado en emergencia el 16 de noviembre.', 'S']], v: ['Fx8iQ-1bRAE', 'Qi0m-jgTQKU'] },
    { n: 'Balzar', g: K, d: [] },
    { n: 'Santa Lucía', g: K, d: [], v: ['OdhUqh5GWlQ'] },
    { n: 'Salitre', g: K, d: [['Declarado en emergencia el 8 de diciembre.', 'S']], v: ['yHR0d5YTaTM'] },
    { n: 'Naranjal', g: K, d: [], v: ['Yg-N4v_6pVo'] },
    { n: 'Colimes', g: K, d: [], v: ['6ivli-D68CA'] },
    { n: 'Durán', g: K, d: [], v: ['9CHY4HTh3rs'] },
    { n: 'Naranjito', g: K, d: [], v: ['G4yJ6GNptPQ'] },
    { n: 'Playas', g: K, d: [['Declarado en emergencia el 20 de diciembre.', 'S']], v: ['dXi_M1q5vSQ'] },
    { n: 'Bucay', g: K, d: [['2 de diciembre: el desborde de un río inundó el sector Aguas Claras.', 'Y']], v: ['9Qm9z_cywJ0'] },
    { n: 'Daule', g: K, d: [['4 de diciembre: la crecida del río inundó la parroquia Laurel.', 'Y']], v: ['CPcK9ZDX5_U'] },
    { n: 'Simón Bolívar', g: K, d: [['10 de diciembre: inundación en Lorenzo de Garaicoa (Bella Luz, San Agustín, Palmas de Limonal). 632 personas y 158 viviendas afectadas.', 'S']] },
    { n: 'Nobol', g: K, d: [] },
    { n: 'Balao', g: K, d: [] },
    { n: 'Palestina', g: K, d: [] },
    { n: 'Pedro Carbo', g: K, d: [] }
  ],
  'Los Ríos': [
    { n: 'Babahoyo', d: [['Declarado en emergencia el 23 de noviembre.', 'S']], v: ['lqTNQ0AGnL8', 'by_RE_GopiE'] },
    { n: 'Montalvo', d: [['18 de diciembre: los ríos Tigrera y Cristal inundaron el centro, Pisagua Alto, San Cristóbal y La Constancia. 2.124 personas damnificadas, 24 afectadas y 30 viviendas afectadas.', 'S']], v: ['yyChXuQtDAY', 'McpkjwZa4Qc'] },
    { n: 'Quevedo', d: [['15 de diciembre: inundación en Buen Vivir, 20 de Febrero y La Alborada. 147 personas damnificadas y 72 viviendas afectadas.', 'S']], v: ['Go0oa_uaCaU', 'irUVPXkPatA'] },
    { n: 'Mocache', d: [['Declarado en emergencia el 27 de noviembre.', 'S']], v: ['ByUpvdkzBNM'] },
    { n: 'Baba', d: [['18 de diciembre: inundación en la ciudadela Rincón de Cuba. 525 personas y 250 viviendas afectadas.', 'S']] },
    { n: 'Urdaneta', d: [], v: ['5289jpI26yc'] },
    { n: 'Ventanas', d: [['Declarado en emergencia el 23 de noviembre.', 'S']] },
    { n: 'Vinces', d: [] },
    { n: 'Puebloviejo', d: [] }
  ],
  'Manabí': [
    { n: 'San Vicente', d: [['18 de diciembre: aluvión por el desborde de quebradas y del río Alcatraz. 21 personas fallecidas, 8.420 afectadas, 580 damnificadas y 3.626 viviendas afectadas.', 'S'], ['Declarado en emergencia el 29 de noviembre.', 'S']], v: ['Go0oa_uaCaU', 'Aqk7G3QIhMA', 'PHXzgOkkBug'] },
    { n: 'Manta', d: [['18 de diciembre: el río Burro inundó Jocay, 4 de Noviembre, San Pedro, San Valentín, María Auxiliadora, Porvenir Alto y Miraflores. 19.764 personas y 4.941 viviendas afectadas.', 'S'], ['Declarado en emergencia el 7 de diciembre.', 'S']], v: ['0s_qFDTcThc', 'CL0eYQm3CFU'] },
    { n: 'Chone', d: [['18 de diciembre: inundación en varios sectores. 199 personas damnificadas, 74 afectadas y 77 viviendas afectadas.', 'S'], ['9 de diciembre: inundación en Los Almendros. 168 personas afectadas y 91 damnificadas.', 'S'], ['Declarado en emergencia el 2 de diciembre.', 'S']], v: ['uUr9mrKbVmo'] },
    { n: 'Portoviejo', d: [], v: ['TjbmqVLhq0o', '0s_qFDTcThc'] },
    { n: 'Puerto López', d: [['22 de diciembre: las lluvias inundaron las calles.', 'Y']], v: ['ARhbDsWqoPo', '0s_qFDTcThc'] },
    { n: 'Tosagua', d: [['11 de diciembre: 15 comunidades llevaban tres semanas bajo el agua.', 'Y']], v: ['fpoUjQtNpyQ'] },
    { n: 'Rocafuerte', d: [] }, { n: 'Jipijapa', d: [] },
    { n: 'Sucre', d: [] }, { n: 'Montecristi', d: [], v: ['CL0eYQm3CFU'] }
  ],
  'Esmeraldas': [
    { n: 'Atacames', d: [['18 de diciembre: el río Tigre inundó cinco sectores. En el barrio Alberto Jiménez el agua llegó a 40 centímetros.', 'Y']], v: ['WIFznxYl0vg', 'ftyFu-iVtWE'] },
    { n: 'Muisne', d: [['Declarado en emergencia el 4 de octubre.', 'S'], ['18 de diciembre: se desbordaron dos ríos.', 'Y']], v: ['ftyFu-iVtWE', 'aCPjryY3qeM'] },
    { n: 'Esmeraldas (cantón)', c: 'Esmeraldas', b: 'Esmeraldas ciudad', d: [['Declarado en emergencia el 29 de septiembre.', 'S']], v: ['aCPjryY3qeM'] },
    { n: 'Eloy Alfaro', d: [['Declarado en emergencia el 28 de septiembre.', 'S']] }
  ],
  'El Oro': [
    { n: 'Machala', d: [['19 de diciembre: inundación en El Retiro (Samanes, 8 de Noviembre y Harry Álvarez). 143 personas damnificadas, 83 afectadas y 80 viviendas afectadas.', 'S'], ['Declarado en emergencia el 16 de diciembre.', 'S']], v: ['WZSQrwvui7M', 'odMIJNYZ8nw'] },
    { n: 'Santa Rosa', d: [['Declarado en emergencia el 28 de octubre.', 'S']], v: ['kRPanEgsUmk'] },
    { n: 'Pasaje', d: [['18 de diciembre: el río Buenavista inundó El Zapote, Las Brisas, 3 de Abril, Mariana y El Chofer. 454 personas damnificadas, 123 afectadas y 337 viviendas afectadas.', 'S']] },
    { n: 'Piñas', d: [] },
    { n: 'Las Lajas', d: [['Declarado en emergencia el 2 de noviembre.', 'S']] }
  ],
  'Santa Elena': [
    { n: 'Santa Elena (cantón)', c: 'Santa Elena', b: 'Santa Elena', d: [['8 de diciembre: el río Bejuco arrastró un vehículo en la vía Julio Moreno–Sacachún. Murieron sus 4 ocupantes.', 'S'], ['Declarado en emergencia el 11 de noviembre.', 'S']], v: ['vSHFi1kwbYo', 'B_PnhXxKljM'] },
    { n: 'La Libertad', d: [['13 de diciembre: inundación en varios sectores. 47 personas damnificadas y 11 viviendas afectadas.', 'S']], v: ['4WgxFnKdx60', 'B_PnhXxKljM'] },
    { n: 'Salinas', d: [] },
    { n: 'Olón', d: [['14 de diciembre: daños por la lluvia y el oleaje.', 'Y']], v: ['dXi_M1q5vSQ'] }
  ],
  'Galápagos': [
    { n: 'Santa Cruz', d: [['Declarado en emergencia el 30 de octubre.', 'S']], v: ['-LLnI3TOkck', '7zt3goIv7fM'] },
    { n: 'Isabela', d: [['27 de noviembre: inundaciones por la marea alta.', 'Y']], v: ['G4yJ6GNptPQ'] }
  ],
  'Bolívar': [
    { n: 'Caluma', d: [['Declarado en emergencia el 24 de noviembre.', 'S']], v: ['l22rVWdyG_4', 'v562Wp0En2I'] },
    { n: 'San Miguel', b: 'Balsapamba San Miguel de Bolívar', d: [], v: ['O1VlKjP2dfg'] },
    { n: 'Echeandía', d: [['Declarado en emergencia el 24 de noviembre.', 'S']], v: ['5289jpI26yc'] },
    { n: 'Las Naves', d: [['Declarado en emergencia el 8 de octubre.', 'S']], v: ['CPcK9ZDX5_U'] },
    { n: 'Chimbo', d: [] }
  ],
  'Loja': [
    { n: 'Celica', d: [['Declarado en emergencia el 11 de diciembre.', 'S']] },
    { n: 'Vía Sozoranga–Macará', d: [['4 de diciembre: un derrumbe bloqueó la vía.', 'Y']], v: ['VOGaztRBOjs'] }
  ],
  'Santo Domingo': [
    { n: 'Valle Hermoso', d: [['19 de diciembre: el río Cristal entró en las viviendas. 332 personas afectadas, 116 damnificadas y 7 viviendas destruidas.', 'S']], v: ['6ivli-D68CA', 'VAmu5y96r30'] },
    { n: 'San Gabriel del Baba', d: [['5 de diciembre: el río Baba se desbordó y afectó a más de 100 familias.', 'Y']], v: ['uDkNqqaDnhw'] },
    { n: 'Santo Domingo (cantón)', c: 'Santo Domingo', b: 'Santo Domingo de los Tsáchilas', d: [['Los 5 fallecimientos registrados hasta el 24 de diciembre fueron por deslizamientos.', 'S']] }
  ],
  'Azuay': [
    { n: 'Camilo Ponce Enríquez', d: [['Los 4 fallecimientos registrados hasta el 24 de diciembre fueron por deslizamientos.', 'S'], ['Declarado en emergencia el 10 de noviembre.', 'S']] },
    { n: 'Molleturo (Cuenca)', c: 'Cuenca', b: 'Molleturo', d: [], v: ['wje-g8GwmRQ'] }
  ],
  'Pichincha': [{ n: 'Mejía', d: [['El fallecimiento registrado hasta el 24 de diciembre fue por un deslizamiento.', 'S']] }],
  'Cotopaxi': [
    { n: 'La Maná', d: [['Declarado en emergencia el 25 de noviembre.', 'S']], v: ['VOGaztRBOjs', 'CPcK9ZDX5_U'] },
    { n: 'Pangua', d: [['El fallecimiento registrado hasta el 24 de diciembre fue por una tormenta eléctrica.', 'S']] }
  ],
  'Chimborazo': [
    { n: 'Riobamba', d: [['El fallecimiento registrado hasta el 24 de diciembre fue por un aluvión.', 'S']], v: ['2K9IprnO4Qw'] },
    { n: 'Guamote', d: [['Los 2 fallecimientos registrados hasta el 24 de diciembre fueron por una tormenta eléctrica.', 'S']] }
  ],
  'Imbabura': [
    { n: 'Ibarra', d: [['El fallecimiento registrado hasta el 24 de diciembre fue por una tormenta eléctrica.', 'S']] },
    { n: 'Cotacachi', d: [['El fallecimiento registrado hasta el 24 de diciembre fue por una tormenta eléctrica.', 'S']] }
  ],
  'Zamora Chinchipe': [{ n: 'Paquisha', d: [['Los 2 fallecimientos registrados hasta el 24 de diciembre fueron por un deslizamiento.', 'S']], v: ['sWBbkeRibfA'] }]
};
// Un hecho destacado por provincia (informe n.º 163)
const HECHOS = {
  'Manabí': 'El 18 de diciembre, un aluvión en San Vicente dejó 21 fallecidos. Ese día el río Burro se desbordó en Manta y afectó a 19.764 personas.',
  'Los Ríos': 'El 18 de diciembre, los ríos Tigrera y Cristal inundaron Montalvo: 2.124 personas damnificadas.',
  'Guayas': 'El 10 de diciembre, una inundación en el cantón Simón Bolívar afectó a 632 personas.',
  'El Oro': 'El 18 de diciembre, el río Buenavista se desbordó en Pasaje: 454 personas damnificadas.',
  'Santa Elena': 'El 8 de diciembre, el río Bejuco arrastró un vehículo en la parroquia Simón Bolívar. Murieron sus 4 ocupantes.',
  'Santo Domingo': 'El 19 de diciembre, el río Cristal se desbordó en Valle Hermoso: 332 personas afectadas y 7 viviendas destruidas.'
};
