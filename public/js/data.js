/* =========================================================
   ÁKRA LEUKÉ · Datos de la web
   Fuente: M. H. Olcina Doménech, El Tossal de Manises – Ákra Leuké.
   Historiografía del yacimiento arqueológico y la etapa prerromana.
   MARQ, Serie Mayor 16, Alicante, 2024 (3 vols.).
   ========================================================= */

var AL = window.AL = {};

/* ---------- Figuras (galería y referencias) ---------- */
AL.fig = {
  "aerea-2021": { t: "Vista aérea del sector central del Tossal de Manises en 2021.", f: "Fig. V.217", s: "ATM" },
  "recreacion-fortificacion": { t: "Recreación de la fortificación bárquida del tramo 5, vista hacia el sureste: torres huecas, muralla y antemural.", f: "Fig. VI.68", s: "Dibujo de I. Cano" },
  "casa-patio-triangular-reconstruccion": { t: "Reconstrucción de la «casa de patio triangular», con la bajante de agua hacia el pozo de decantación y la cisterna.", f: "Fig. VI.128", s: "Vol. II" },
  "cabo-huerta-aerea": { t: "Vista aérea del Cabo de la Huerta: se distingue el color blanquecino de sus rocas.", f: "Fig. VII.38", s: "Vol. II" },
  "vuelo-1956": { t: "Situación del yacimiento en la bahía de la Albufereta. Vuelo Americano, serie B, 1956.", f: "Fig. II.1", s: "Vol. I" },
  "plano-albufereta-s17": { t: "Plano de la Albufereta, siglo XVII. Archivo Municipal de Alicante.", f: "Fig. II.2a", s: "Vol. I" },
  "albufereta-1941": { t: "La Albufereta en 1941: a la izquierda el Tossal de Manises; al fondo, el Cabo de la Huerta o Alcodre.", f: "Fig. II.4", s: "Archivo Municipal de Alicante" },
  "albufereta-1943": { t: "La Albufereta y el Cabo de la Huerta en 1943, vistos desde la Serra Grossa.", f: "Fig. II.5", s: "Vol. I" },
  "albufereta-hoy": { t: "La misma vista, hoy.", f: "Fig. II.6", s: "Foto A. Guilabert" },
  "vuelo-ruiz-alda-1929": { t: "Fotograma aéreo del Tossal de Manises (vuelo Ruiz de Alda, 1929). Ya se adivina la silueta de «hacha» del recinto.", f: "Fig. II.12", s: "Confederación Hidrográfica del Segura" },
  "unidades-topograficas": { t: "Las dos grandes unidades topográficas (A y B) sobre las que se asienta la ciudad.", f: "Fig. II.25", s: "Astil / ATM" },
  "inscripcion-astranio": { t: "Inscripción del seviro augustal Publio Astranio Venusto, con la forma LVCENTIS.", f: "Fig. IV.8", s: "Vol. I" },
  "inscripcion-marco-aurelio": { t: "Inscripción de los emperadores Marco Aurelio y Cómodo, hallada en Benalúa, que menciona el municipio.", f: "Fig. IV.9", s: "Vol. I" },
  "oratio-luculenta": { t: "Oratio luculenta de laudibus Valentie de Alonso de Proaza (1505), primera cita conocida en España de Annio de Viterbo.", f: "Fig. V.1", s: "Vol. I" },
  "antologia-romana": { t: "Antología Romana (1777), donde se publicó la carta del conde de Lumiares sobre sus excavaciones en Lucentum.", f: "Fig. V.2", s: "Vol. I" },
  "cisterna-lumiares": { t: "Cisterna descrita por el conde de Lumiares en el Tossal de Manises.", f: "Fig. V.4", s: "Abascal, Die, Cebrián, 2009" },
  "plano-laborde": { t: "Plano de la Albufereta incluido en la obra de A. de Laborde (atribuido a F. Pérez Bayer).", f: "Fig. V.6", s: "Vol. I" },
  "lafuente-excavacion": { t: "José Lafuente Vidal en la excavación de la que llamó «casa de la última época imperial».", f: "Fig. V.16", s: "ATM" },
  "papeleta-figueras": { t: "Papeleta del diario de excavación de Francisco Figueras Pacheco (abril de 1934).", f: "Fig. V.28", s: "AFM. Legado Figueras Pacheco" },
  "calle-popilio-1934": { t: "Excavaciones de Figueras Pacheco: la calle de Popilio completamente excavada, vista hacia el sureste.", f: "Fig. V.38", s: "Vol. I" },
  "visita-figueras-1944": { t: "Visita de Figueras Pacheco al Tossal de Manises en 1944, en el extremo sureste de la calle de Popilio.", f: "Fig. V.40", s: "Vol. I" },
  "figueras-congreso-1948": { t: "Figueras Pacheco con asistentes al IV Congreso Arqueológico del Sudeste, al pie del Tossal (mayo de 1948).", f: "Fig. V.42", s: "Vol. I" },
  "excavacion-1958": { t: "Fotografías de la excavación de 1958, con la presencia de Miquel Tarradell.", f: "Fig. V.50", s: "Vol. I" },
  "zona-arqueologica-plano": { t: "Plano de la Zona Arqueológica de Lucentum (Dirección General de Bellas Artes), con las zonas de protección A y B.", f: "Fig. V.52", s: "Vol. I" },
  "edificios-1965": { t: "Diciembre de 1965: los edificios Lucentum y Panorama, recién terminados, pegados al yacimiento.", f: "Fig. V.63", s: "Vol. I" },
  "nordstrom": { t: "Solveig Nordström a finales de los años 50.", f: "Fig. V.65a", s: "Vol. I" },
  "albufereta-1961": { t: "La Albufereta en enero de 1961: solo unos chalets al pie del Tossal.", f: "Fig. V.66", s: "Vol. I" },
  "albufereta-1965": { t: "La Albufereta en abril de 1965: la urbanización avanza a gran velocidad.", f: "Fig. V.67", s: "Vol. I" },
  "tarradell-pericot-llobregat": { t: "Miquel Tarradell, Lluís Pericot y Enrique Llobregat en 1971.", f: "Fig. V.81a", s: "ATM" },
  "tossal-1971": { t: "El Tossal de Manises en 1971, visto desde el edificio Chicharra, entonces en construcción.", f: "Fig. V.98", s: "ATM" },
  "pinturas-murales": { t: "Pinturas murales de la Domus de la Puerta Oriental, reconstruidas en la Sala de Cultura Romana del MARQ.", f: "Fig. V.120b", s: "ATM" },
  "entrada-1989": { t: "Una de las entradas al yacimiento en 1989: abandono y degradación.", f: "Fig. V.125", s: "ATM" },
  "yacimiento-1990": { t: "El yacimiento en 1990, cercado ya por los bloques de apartamentos.", f: "Fig. V.126", s: "ATM" },
  "yacimiento-1993": { t: "El yacimiento a finales de 1993 o inicios de 1994, antes de la recuperación.", f: "Fig. V.149", s: "ATM" },
  "gota-fria-1997": { t: "El Tossal el 2 de octubre de 1997, menos de 48 horas después de la gota fría.", f: "Fig. V.163", s: "ATM" },
  "yacimiento-1996": { t: "El Tossal en 1996, acabada la fase de consolidación.", f: "Fig. V.164", s: "Foto Paisajes Españoles" },
  "yacimiento-1998": { t: "Verano de 1998: recién acabada la musealización y preparado para abrir al público.", f: "Fig. V.169", s: "ATM" },
  "plano-musealizacion": { t: "Plano de las zonas consolidadas y musealizadas, con los edificios y espacios de las ciudades antiguas.", f: "Fig. V.170", s: "ATM" },
  "foro-maqueta": { t: "Reconstrucción del foro de Lucentum en la Sala de Cultura Romana del MARQ.", f: "Fig. V.176", s: "MARQ" },
  "termas-muralla-1994": { t: "Las Termas de la Muralla en 1994.", f: "Fig. V.186", s: "ATM" },
  "termas-muralla-1998": { t: "Las Termas de la Muralla en 1998, tras la intervención.", f: "Fig. V.186", s: "ATM" },
  "muralla-recreacion-marq": { t: "Recreación de parte de la muralla de la primera fase en el tramo 5 (Sala de Cultura Romana del MARQ, 2000).", f: "Fig. V.193", s: "MARQ" },
  "descubrimiento-cisterna": { t: "Descubrimiento de la cisterna «a bagnarola» (cisterna helenística I).", f: "Fig. V.197", s: "ATM" },
  "calle-popilio-hoy": { t: "Vestigios del lado noreste de la calle de Popilio.", f: "Fig. V.211", s: "Vol. I" },
  "calle-popilio-recreacion": { t: "Recreación del lado noreste de la calle de Popilio, desde el mismo punto de vista.", f: "Fig. V.212", s: "Vol. I" },
  "foro-reconstruccion": { t: "Reconstrucción del foro romano de Lucentum tras las excavaciones de la primera década del siglo XXI.", f: "Fig. V.214", s: "Vol. I" },
  "mano-bronce": { t: "Mano de bronce de una gran estatua, hallada en el foro: empuña una espada cuyo pomo es una doble cabeza de águila. Una pieza sin paralelos.", f: "Fig. V.215", s: "ATM" },
  "esquema-cronoestratigrafico": { t: "Esquema cronoestratigráfico actual del Tossal de Manises y sus principales fases históricas.", f: "Fig. V.216", s: "Vol. I" },
  "plano-fortificacion": { t: "Vestigios conservados de la fortificación prerromana, por tramos.", f: "Fig. VI.3", s: "ATM" },
  "puerta-situacion": { t: "Situación de la puerta oriental de la muralla bárquida (foto de 2022).", f: "Fig. VI.72", s: "ATM" },
  "puerta-recreacion": { t: "Recreación hipotética de la puerta de la muralla prerromana, con el camino tallado en la roca y sus carriladas.", f: "Fig. VI.73", s: "Ilustración de I. Cano" },
  "ballista": { t: "Esquema de una ballista, catapulta de torsión lanzapiedras.", f: "Fig. VI.74", s: "Olcina, 2009" },
  "proyectiles": { t: "Proyectiles de catapulta hallados en el Tossal de Manises.", f: "Fig. VI.79", s: "ATM" },
  "cisterna-casa": { t: "Restauración de la cisterna de la casa de patio triangular (1996).", f: "Fig. VI.131", s: "ATM" },
  "casa-patio-actual": { t: "Aspecto actual de la casa de patio triangular: al fondo, el patio cerrado por la torre VI y la muralla.", f: "Fig. VI.132", s: "ATM" },
  "cisterna-ii": { t: "Cisterna helenística II, con sus extremos redondeados.", f: "Fig. VI.143", s: "ATM" },
  "oinocoe-iberico": { t: "Oinocoe ibérico con decoración figurada.", f: "Fig. VI.230", s: "ATM" },
  "jinete-pithos": { t: "Detalle del jinete de un pithos ibérico.", f: "Fig. VI.232", s: "ATM" },
  "crater-iberica": { t: "Imitación ibérica de una crátera griega de campana.", f: "Fig. VI.234", s: "ATM" },
  "tossal-les-basses": { t: "Plano del Tossal de les Basses, al otro lado de la Albufereta.", f: "Fig. VI.235c", s: "Rosser et alii, 2008" },
  "birreme": { t: "Birreme de terracota hallada en el Tossal de les Basses: una nave de guerra púnica en miniatura.", f: "Fig. VI.236", s: "ATM" },
  "mapa-sureste": { t: "Mapa del sureste peninsular con los lugares y rutas citados.", f: "Fig. VI.237", s: "Vol. II" },
  "panoramica-360": { t: "Panorámica de 360° desde la cumbre del Tossal (1994): del cabo de Santa Pola a la Serra Gelada.", f: "Fig. VI.238", s: "Foto G. Hernández «Goyo»" },
  "eclogae-hoeschel": { t: "Eclogae Legationum de D. Hoeschel (Augsburgo, 1603): la vía por la que llegó a Europa el pasaje de Ákra Leuké.", f: "Fig. VII.1", s: "Vol. II" },
  "diodoro-rhodoman": { t: "Edición de la Biblioteca Histórica de Diodoro de L. Rhodoman (1604).", f: "Fig. VII.3", s: "Vol. II" },
  "tzetzes": { t: "Manuscrito de las Quiliadas de J. Tzetzes con el poema dedicado a Aníbal. BnF, Grec 2750.", f: "Fig. VII.7a", s: "Biblioteca Nacional de Francia" },
  "codex-puteanus": { t: "Codex Puteanus (s. V), BnF lat. 5730: el manuscrito más antiguo de Livio dice Castrum ALTUM.", f: "Fig. VII.10", s: "Biblioteca Nacional de Francia" },
  "reichard-1819": { t: "Orbis terrarum antiquus de C. G. Reichard (1819): Acra Leuce situada en la costa alicantina, cerca de l'Albir.", f: "Fig. VII.18", s: "Vol. II" },
  "tofino-1786": { t: "Carta esférica de la costa de España de V. Tofiño (1786).", f: "Fig. VII.26", s: "Vol. II" },
  "kiepert-1861": { t: "Atlas Antiquus de H. Kiepert (1861): Acraleuce en Alicante.", f: "Fig. VII.29", s: "Vol. II" },
  "litoral-alicante": { t: "El litoral de Alicante: aun con el puerto y los edificios, domina el tono blanquecino del relieve costero.", f: "Fig. VII.37", s: "Foto M. Olcina" },
  "zonas-mineras": { t: "Principales zonas mineras antiguas de la Península Ibérica.", f: "Fig. VIII.1a", s: "Arboledas et alii, 2017" },
  "relieve-sur": { t: "Relieve del sur peninsular: la barrera de las sierras de Segura y Cazorla entre el Guadalquivir y el sureste.", f: "Fig. VIII.2", s: "Cortesía de J. Molina Lamothe" },
  "dominio-amilcar": { t: "Propuesta de área de dominio peninsular de Amílcar Barca.", f: "Fig. VIII.4", s: "Vol. II" },
  "helike-akra-leuke": { t: "Propuesta de localización de Hélike y Ákra Leuké y movimientos de Amílcar y sus hijos.", f: "Fig. VIII.5a", s: "Vol. II" },
  "avance-escipion": { t: "Propuesta de avance de las tropas de P. Cornelio Escipión según Livio XXIV, 41.", f: "Fig. VIII.6", s: "Vol. II" },
  "jucar-cofrentes": { t: "El río Júcar a su paso por Cofrentes (junio de 2023).", f: "Fig. VIII.6a", s: "Foto M. Olcina" },
  "castellar-meca": { t: "Vista del Castellar de Meca (Ayora), candidato a Hélike / Castrum Altum.", f: "Fig. VIII.7", s: "Foto M. Olcina" },
  "portada-vol1": { t: "Portada del volumen I.", f: "Cubierta", s: "MARQ" },
  "portada-vol2": { t: "Portada del volumen II: reconstrucción de la casa de patio triangular (dibujo de I. Cano).", f: "Cubierta", s: "MARQ" },
  "portada-vol3": { t: "Portada del volumen III: inscripción griega de un armador de Nicomedia (s. II).", f: "Cubierta", s: "MARQ" }
};

/* ---------- Estructura de la obra ---------- */
AL.obra = [
  { vol: "Vol. I", pp: "300 pp.", tit: "Historiografía del yacimiento", img: "portada-vol1",
    caps: [
      ["I", "Introducción", "Qué se pregunta la tesis y con qué archivos trabaja: más de 300 documentos del MARQ, las actas de la Comisión Provincial de Monumentos y el legado de Figueras Pacheco."],
      ["II", "El entorno geográfico", "La Albufereta, la colina y su forma de hacha: la topografía dicta el trazado de la primera ciudad."],
      ["III", "La toponimia actual", "Tossal de Manises, Cabo de la Huerta, Alcodre… y un nombre medieval olvidado: Alascerat."],
      ["IV", "El nombre de la ciudad romana", "Seis variantes antiguas del nombre, su etimología latina y por qué «Lucentum solo hay uno»."],
      ["V", "Historia de la investigación", "Del Renacimiento a hoy: cronistas, ilustrados, excavadores, especuladores y la recuperación del yacimiento."]
    ]},
  { vol: "Vol. II", pp: "350 pp.", tit: "La etapa prerromana y Ákra Leuké", img: "portada-vol2",
    caps: [
      ["VI", "La etapa prerromana", "La ciudad bárquida: murallas, artillería, casa púnica, cisternas, urbanismo, cerámica y destrucción."],
      ["VII", "Ákra Leuké / Helike / Castrum Altum / Castrum Album", "Cómo se transmitieron los textos y cómo se ha buscado la ciudad de Amílcar durante cuatro siglos."],
      ["VIII", "Conclusiones", "El conocimiento del Tossal y la gran pregunta: ¿estuvo Ákra Leuké en el Tossal de Manises?"],
      ["IX", "Bibliografía", "Fuentes clásicas y bibliografía general."]
    ]},
  { vol: "Vol. III", pp: "170 pp.", tit: "Anexos documentales", img: "portada-vol3",
    caps: [
      ["A-I", "Papiers de Montfaucon", "Manuscritos de la Biblioteca Nacional de Francia (Latin 11911), con transcripción."],
      ["A-II", "Carta del conde de Lumiares", "Su relato de las excavaciones en Lucentum publicado en la Antología Romana (1777)."],
      ["A-III", "Legado Figueras Pacheco", "Relación de trabajos sobre arqueología e historia antigua de Alicante del Archivo Fundación Mediterráneo."],
      ["A-IV", "Diario de 1934-1935", "Transcripción de las papeletas manuscritas de las excavaciones de Figueras Pacheco."],
      ["A-V", "Objetos de 1934-1935", "Catálogo de los objetos hallados por Figueras Pacheco y conservados en el MARQ."],
      ["A-VI", "Comentario de Forbiger (1825)", "El pasaje de Livio XXIV, 41: original, transcripción y traducción."]
    ]}
];

/* ---------- Seis nombres para una ciudad ---------- */
AL.nombres = [
  { n: "Lucentia", src: "Pomponio Mela (s. I d. C.)", txt: "La forma documentada más antigua. Pertenece al grupo de ciudades tardorrepublicanas acabadas en -tia, como Valentia o Florentia. Para el autor aludiría a un establecimiento militar (castra) de la primera mitad del siglo I a. C." },
  { n: "Lucentum", src: "Plinio el Viejo (s. I d. C.)", txt: "La más difundida hoy, gracias sobre todo al conde de Lumiares. Plinio la cita entre las ciudades de derecho latino («Latinorum Lucentum»). Concordaría con la palabra municipium: la ciudad ya con estatuto de municipio." },
  { n: "Λούκεντον", src: "Ptolomeo (s. II d. C.)", txt: "La versión griega del geógrafo alejandrino, que el autor ha rastreado directamente en los manuscritos vaticanos." },
  { n: "Lucentis", src: "Lápida de P. Astranio Venusto (s. II)", txt: "Apareció en 1978-79 junto a la muralla del Tossal, cuando todos situaban Lucentum en Benalúa, y causó revuelo. Para el autor, junto con Lucentes, sería el nombre más «real» de la ciudad en época altoimperial." },
  { n: "Lucent(—)", src: "Inscripción de Marco Aurelio y Cómodo (177-180)", txt: "Lápida incompleta hallada en el barranco de San Blas (Benalúa). El autor demuestra que apareció en 1862, no en 1877. Fue la prueba clave para situar durante décadas la ciudad romana en Benalúa y no en el Tossal." },
  { n: "Lucentes", src: "Anónimo de Rávena (s. VIII)", txt: "No es una forma tardía en plural, como se había dicho: que no se convirtiera al ablativo prueba que el anónimo la copió de una fuente mucho más antigua." }
];

/* ---------- Historia de la investigación ---------- */
AL.eras = [
  { id: "barroco", n: "Humanistas y Barroco", r: "s. XVI–XVII", c: "#8a6a3c" },
  { id: "ilustracion", n: "Ilustración", r: "s. XVIII", c: "#3f6f8f" },
  { id: "xix", n: "El «erial» del XIX", r: "s. XIX", c: "#7a7a72" },
  { id: "pioneros", n: "Los pioneros", r: "1900–1940", c: "#b5582f" },
  { id: "peligro", n: "Especulación y peligro", r: "1940–1973", c: "#a33b3b" },
  { id: "olvido", n: "Salvado… y olvidado", r: "1973–1992", c: "#6c5a87" },
  { id: "recuperacion", n: "La recuperación", r: "1992–hoy", c: "#2f7a5f" }
];

AL.historia = [
  { y: "1505", e: "barroco", t: "Annio de Viterbo llega a Valencia", d: "Alonso de Proaza cita en su Oratio luculenta las fabulaciones de Annio de Viterbo, que contaminarán la historia antigua de Alicante hasta finales del siglo XIX. La tesis revela que fue él quien las introdujo en España.", img: "oratio-luculenta" },
  { y: "s. XVII", e: "barroco", t: "Alicante quiere ser Ilici", d: "El deán Vicente Bendicho y los jesuitas J. B. Maltés y L. López sostienen que Alicante era la colonia Ilici. Buscan dignidad antigua para su ciudad. Las ruinas del Tossal, junto a una charca insalubre, apenas interesan: la ciudad antigua tenía que estar bajo los pies de los alicantinos.", img: "plano-albufereta-s17" },
  { y: "c. 1700", e: "ilustracion", t: "Manuel Martí, la oportunidad perdida", d: "El mejor novator valenciano pudo haber cambiado el rumbo de la historiografía local, pero no escribió nada sobre Alicante. Quizá fue él quien pasó a Montfaucon unas inscripciones que, demuestra el autor, procedían de la crónica de los jesuitas." },
  { y: "1776", e: "ilustracion", t: "Lumiares excava: es Lucentum", d: "Los días 12 y 13 de mayo de 1776 Antonio Valcárcel, conde de Lumiares, excava en el Tossal y lo identifica con la Lucentum de Plinio. Acierta, pero según el autor no lo movía solo el conocimiento: respondía a las excavaciones ilicitanas de La Alcudia de meses antes.", img: "antologia-romana" },
  { y: "1782", e: "ilustracion", t: "Viajeros ilustrados", d: "Pérez Bayer y Cavanilles siguen a Lumiares. Pero su influencia en la historiografía local será escasa: durante siglo y medio nadie volverá a excavar en la Albufereta.", img: "plano-laborde" },
  { y: "1862", e: "xix", t: "Una lápida en San Blas", d: "Al sacar tierra y piedra en los Antigons para el puerto aparece una inscripción de Marco Aurelio y Cómodo que nombra el municipio de Lucent(…). La tradición la fechaba en 1877; el autor recupera el testimonio de Viravens, que la sitúa quince años antes. Será la prueba para llevar Lucentum a Benalúa.", img: "inscripcion-marco-aurelio" },
  { y: "1869", e: "xix", t: "Hübner pone Ákra Leuké en Alicante", d: "El epigrafista alemán, apoyándose en geógrafos de su país, identifica en el CIL II la ciudad de Amílcar con Alicante: Ákra Leuké, Castrum Album y Lucentum significarían lo mismo. Schulten y García y Bellido mantendrán la idea durante décadas.", img: "kiepert-1861" },
  { y: "1876", e: "xix", t: "Rafael Viravens: vuelta al Barroco", d: "El cronista oficial de la ciudad defiende de nuevo que Alicante fue Ilici, con postulados que encajarían en el siglo XVII. Durante siglo y medio, desde Lumiares, nadie excava en la Albufereta." },
  { y: "1892", e: "xix", t: "Manuel Rico y la gran Lucentum de Benalúa", d: "Con las obras del nuevo barrio de Benalúa afloran construcciones romanas. Rico sitúa allí una Lucentum grande, como antes los cronistas barrocos habían imaginado su Ilici. Su manuscrito tendrá poco eco hasta que Tarradell lo rescate setenta años después." },
  { y: "1931-33", e: "pioneros", t: "José Lafuente Vidal excava", d: "Financiado por la Comisión Provincial de Monumentos, busca la fundación de Amílcar. Su interpretación es caótica: sitúa Ákra Leuké en el Benacantil e inventa para el Tossal un nombre inexistente, «Leukon Teichos», y llega a explicar «Manises» como «montículo de los Manes».", img: "lafuente-excavacion" },
  { y: "1932", e: "pioneros", t: "Nace el Museo Arqueológico", d: "Se funda en el Palacio Provincial, nutrido en buena parte por los hallazgos del Tossal de Manises." },
  { y: "1934-35", e: "pioneros", t: "Francisco Figueras Pacheco", d: "Excava con rigor estratigráfico y anota cada día en papeletas. Prudente, solo propone que el Tossal es Acra Leuca tras analizar los materiales: los niveles iniciales son púnicos. Su esquema —una ciudad cartaginesa y una romana— coincide en lo básico con el de hoy.", img: "papeleta-figueras" },
  { y: "1948", e: "peligro", t: "IV Congreso Arqueológico del Sudeste", d: "Los congresistas visitan el Tossal. Figueras es aún la autoridad local, aunque la arqueología académica le presta poco crédito.", img: "figueras-congreso-1948" },
  { y: "1955", e: "peligro", t: "La Diputación intenta comprar", d: "Ofrece adquirir los terrenos de la mayor propietaria, Leonor Ramos. Ella los vende a particulares por un precio mayor: los intereses privados ya son fuertes." },
  { y: "1958", e: "peligro", t: "Llega Miquel Tarradell", d: "En su primera excavación no menciona ningún nivel púnico: el Tossal sería un poblado ibérico nacido en el siglo IV a. C. Es el inicio de un giro de 180° que su discípulo Enrique Llobregat completará.", img: "excavacion-1958" },
  { y: "1961", e: "peligro", t: "Monumento Histórico-Artístico", d: "Se declara con dos zonas: A, en lo alto, no edificable; B, edificable tras excavar. Pero todos los terrenos siguen en manos privadas.", img: "zona-arqueologica-plano" },
  { y: "1965-66", e: "peligro", t: "El Estado ejerce el retracto", d: "En noviembre de 1965 Bellas Artes se entera por la prensa de que se han subastado los terrenos que Lafuente excavó. En mayo de 1966 el Ministerio ejerce el derecho de retracto y se queda con la finca, de 3.500 m². Serán los únicos terrenos públicos hasta 1973. Junto al yacimiento se levantan los edificios Lucentum y Panorama.", img: "edificios-1965" },
  { y: "1965-68", e: "peligro", t: "El momento más crítico", d: "Una constructora patrocina las excavaciones de 1966-67 y planea un gran edificio en la zona A. La Dirección General de Bellas Artes llega a conceder permiso con limitaciones. El Tossal había dejado de ser Ákra Leuké y aún no volvía a ser Lucentum: era un lugar anónimo.", img: "albufereta-1965" },
  { y: "Mito", e: "peligro", t: "La leyenda de Solveig Nordström", d: "Se contó que la arqueóloga sueca se plantó ante las excavadoras y salvó el yacimiento. El autor no encuentra ningún documento que lo respalde y considera el relato más leyenda que historia, magnificado por la prensa.", img: "nordstrom" },
  { y: "1968", e: "peligro", t: "Salvado por un plan urbanístico", d: "El Plan General de Ordenación Urbana califica la parte alta de la colina como «zona verde de uso público». La amenaza se aborta, aunque el entorno sucumbe a la especulación." },
  { y: "1970", e: "olvido", t: "Lucentum, otra vez en Benalúa", d: "Tarradell retoma la vieja idea de una gran ciudad romana de unas 30 ha en Benalúa. El «pobre» Tossal no podía ser una ciudad romana.", img: "tarradell-pericot-llobregat" },
  { y: "1973", e: "olvido", t: "Expropiación", d: "Tras un decreto de 1972, el Estado expropia los terrenos privados del yacimiento: en total, 42.306 m². Ese año excava J. Gran Aymerich, que sin saberlo descubre parte de la casa de patio triangular.", img: "tossal-1971" },
  { y: "1978-80", e: "olvido", t: "Consolidación… y abandono", d: "Se consolidan estructuras y se recuperan pinturas murales romanas. Después, otra vez el olvido: el yacimiento acaba convertido en una escombrera.", img: "pinturas-murales" },
  { y: "1978-79", e: "olvido", t: "Una lápida incómoda", d: "Al desbrozar junto a la muralla aparece la inscripción de Publio Astranio Venusto con el nombre LVCENTIS. Causa revuelo, porque entonces había consenso en que Lucentum estaba en Benalúa.", img: "inscripcion-astranio" },
  { y: "fin. 80", e: "olvido", t: "Lucentum vuelve al Tossal, por descarte", d: "Las excavaciones en Benalúa muestran una ocupación esencialmente tardía. Sin alternativa, Lucentum solo podía estar en el Tossal, como había dicho Lumiares dos siglos antes.", img: "entrada-1989" },
  { y: "1990-92", e: "recuperacion", t: "Vuelve la investigación", d: "Limpiezas y excavaciones. Aún no cambian la interpretación, pero en 1992 aparece un nivel de destrucción que inicia el giro.", img: "yacimiento-1990" },
  { y: "1993", e: "recuperacion", t: "Un proyecto para abrirlo a la sociedad", d: "El Museo Arqueológico (con Manuel Olcina) y el Área de Arquitectura de la Diputación (con Rafael Pérez) plantean la recuperación integral.", img: "yacimiento-1993" },
  { y: "1994-98", e: "recuperacion", t: "Consolidación y musealización", d: "En unos tres años efectivos de trabajo el yacimiento se transforma por completo. El autor no conoce un empeño similar en la arqueología española. Se localiza el foro, se excavan termas, la Puerta Oriental, la maqbara islámica y la primera cisterna púnica.", img: "yacimiento-1998" },
  { y: "1997", e: "recuperacion", t: "La gota fría", d: "Una riada se ensaña con el yacimiento en plena recuperación.", img: "gota-fria-1997" },
  { y: "1998", e: "recuperacion", t: "Abierto al público", d: "En julio de 1998 el yacimiento abre sus puertas, como preveía el proyecto de 1993. En 2000 el nuevo MARQ dedica a Lucentum su Sala de Cultura Romana, con grandes reconstrucciones de la vida cotidiana.", img: "foro-maqueta" },
  { y: "s. XXI", e: "recuperacion", t: "Se reafirma la nueva lectura", d: "Unos 2.500 m² excavados. Bajo el foro aparece una calle bárquida que se cruza con otra: una ciudad planificada, no un fortín. Se excava el foro completo, el único totalmente visible de las ciudades romanas valencianas, y en él aparece la mano de bronce. La maqbara resulta ser un cementerio emiral (s. VIII-X) con 109 individuos.", img: "foro-reconstruccion" },
  { y: "2017", e: "recuperacion", t: "La Diputación, propietaria", d: "El 15 de junio de 2017 el Estado cede gratuitamente la propiedad del yacimiento a la Diputación de Alicante." },
  { y: "2023", e: "recuperacion", t: "La tesis", d: "El 25 de abril de 2023 Manuel H. Olcina Doménech defiende su tesis doctoral, dirigida por Lorenzo Abad Casal. En 2024 el MARQ la publica en tres volúmenes.", img: "portada-vol1" }
];

/* ---------- El péndulo de las identidades ---------- */
AL.pendulo = {
  from: 1500, to: 2025,
  rows: [
    { n: "Alicante = Ilici", c: "#8a6a3c", spans: [[1600, 1880]] },
    { n: "Lucentum en el Tossal", c: "#3f6f8f", spans: [[1776, 1800], [1931, 1958], [1988, 2025]] },
    { n: "Lucentum en Benalúa", c: "#7a7a72", spans: [[1890, 1930], [1966, 1988]] },
    { n: "Ákra Leuké en Alicante", c: "#b5582f", spans: [[1869, 1966], [2000, 2025]] },
    { n: "Poblado ibérico anónimo", c: "#6c5a87", spans: [[1958, 1994]] },
    { n: "Fundación bárquida", c: "#2f7a5f", spans: [[1934, 1958], [1996, 2025]] }
  ],
  marks: [[1776, "Lumiares"], [1869, "Hübner"], [1934, "Figueras"], [1958, "Tarradell"], [1968, "Sumner"], [1994, "Recuperación"], [2023, "Tesis"]]
};

/* ---------- La ciudad bárquida: puntos de exploración ---------- */
AL.ciudad = [
  { id: "muralla", n: "La muralla", k: "≈ 650 m · 2,2–2,5 ha", img: "recreacion-fortificacion",
    d: "Rodea la parte alta de la colina siguiendo el relieve para defenderse mejor. Encierra incluso una pequeña elevación al sureste: dejarla fuera habría regalado al enemigo una plataforma de asedio. De ahí su forma de hacha.",
    m: "Muralla, antemural de aparejo ciclópeo y muro intermedio forman un sistema escalonado. En las torres VI y VIII se usó cal en el mortero. El autor recuerda que ese «muro ciclópeo» que Lafuente creyó una muralla primitiva era, en realidad, el paramento exterior del antemural bárquida." },
  { id: "torres", n: "Torres huecas para artillería", k: "torres VI y VIII", img: "puerta-recreacion",
    d: "Las torres se compartimentaron por dentro para soportar pisos y el peso de máquinas de guerra. No tienen paralelo en la arquitectura ibérica contestana.",
    m: "Entre Qart Hadast y Ampurias no hay en la costa una fortificación tan formidable a finales del siglo III a. C. No se pensó contra los iberos, sino para resistir un ejército de tipo helenístico; y en ese momento solo había uno en el Mediterráneo occidental: el de Roma." },
  { id: "artilleria", n: "Proyectiles de catapulta", k: "56 bolaños · 0,45–41 kg", img: "proyectiles",
    d: "Se conservan 56 proyectiles esféricos de piedra para catapultas de torsión (ballistae). La mayoría son de calcarenita local, pero un grupo notable es de andesita, una roca volcánica que no existe en Alicante: su análisis la sitúa en el entorno de Cartagena, muy probablemente el Cabezo Beaza. Seis aparecieron juntos en la cisterna pegada a la torre VIII, caídos quizá de su piso intermedio.",
    m: "El autor discute si los iberos usaron artillería: en ningún yacimiento ibérico sin relación púnica han aparecido máquinas o proyectiles anteriores a la conquista romana. En el Tossal, en cambio, hay una acumulación sistemática de defensas avanzadas, proyectadas de una sola vez." },
  { id: "casa", n: "La casa de patio triangular", k: "la más púnica de Iberia", img: "casa-patio-actual",
    d: "Una vivienda encajada entre las torres Va y VI y la muralla, con un patio triangular, estancias y una cisterna. Tiene paralelos exactos en el «barrio de Aníbal» de la propia Cartago.",
    m: "Se construyó al mismo tiempo que la muralla: estaba planificada desde el primer momento. Para el autor es la estructura no militar de carácter más púnico de la Península Ibérica, el rasgo que subraya sin duda que el enclave es una fundación cartaginesa." },
  { id: "cisternas", n: "Cisternas «a bagnarola»", k: "3 cisternas", img: "cisterna-ii",
    d: "Alargadas, con los extremos redondeados como una bañera, excavadas en la roca, revestidas de mortero hidráulico y cubiertas con losas. Recogían el agua de lluvia de tejados y patios.",
    m: "Son el tipo característico del mundo púnico, con paralelos en Cartago (barrio de Byrsa) y, la cuadrangular, en Cádiz. Se llamaron «helenísticas» por prudencia cuando apareció la primera, en los años 90." },
  { id: "urbanismo", n: "Calles en ángulo recto", k: "trazado ortogonal", img: "plano-fortificacion",
    d: "Dos calles amplias se cruzan en ángulo recto: un plan urbano regular, como en los barrios de Magón y de Aníbal en Cartago. No es un fortín, sino una verdadera ciudad, pequeña pero planificada.",
    m: "Su tamaño es comparable al de Baria o Abdera (3–5 ha) o al de Carteia (3 ha), ciudades de raíz fenicia." },
  { id: "incendio", n: "La «casa del incendio»", k: "presencia ibérica", img: "crater-iberica",
    d: "Junto a la casa púnica aparece un edificio de aire ibérico, con un gran hogar y grandes vasos decorados, entre ellos una imitación de crátera griega.",
    m: "Quizá un espacio sagrado o de reunión aristocrática. Las fundaciones fenicio-púnicas integraban a la población local: en Qart Hadast se piensa que la comunidad indígena era quizá mayor que la púnica." },
  { id: "final", n: "Fuego y destrucción", k: "último decenio del s. III a. C.", img: "esquema-cronoestratigrafico",
    d: "Incendios, derrumbes y objetos rotos en su sitio, sobre todo junto a la muralla del sureste. La vida de la ciudad cubre solo las tres últimas décadas del siglo III a. C.",
    m: "El autor relaciona el asalto con la toma romana de Qart Hadast en el 209 a. C.: conquistada la capital, Roma eliminó después las plazas fieles a Cartago (La Serreta y La Escuera tampoco sobreviven al siglo III a. C.). Siguió un vacío hasta un asentamiento militar en las guerras sertorianas." }
];

/* ---------- Fases ---------- */
AL.fases = [
  { f: "Fase I", d: "In absentia: materiales ibéricos (fin s. V – s. III a. C.) sin ocupación en la colina; llegaron con la tierra acarreada para la muralla." },
  { f: "II.1", d: "Ciudad bárquida. Fundación: cabañas provisionales de los constructores, muralla y nivelaciones." },
  { f: "II.2a", d: "Urbanización interior: calles, barrios, casas y cisternas." },
  { f: "II.2b", d: "Reformas y nuevos usos del proyecto inicial; refuerzo defensivo." },
  { f: "II.3", d: "Destrucción violenta, en los últimos años de la Segunda Guerra Púnica." },
  { f: "III.1", d: "Abandono: sin trama urbana durante el siglo II a. C." },
  { f: "III.2-3", d: "Castellum: nueva muralla en las guerras sertorianas; bastión y Puerta Oriental en la guerra entre César y Pompeyo." },
  { f: "IV-V", d: "Municipium de Lucentum, desde Augusto. Crisis desde finales del s. I d. C. y expolio de sus ruinas desde el s. III." },
  { f: "VI-VII", d: "Frecuentación ocasional de las ruinas (s. III-V)." },
  { f: "VIII", d: "Maqbara: cementerio islámico emiral (s. VIII-X). El nombre sobrevive como Laqant." },
  { f: "IX", d: "Épocas moderna y contemporánea: cultivos, excavaciones y urbanización del entorno." }
];

/* ---------- Cadena de transmisión de Diodoro ---------- */
AL.cadena = [
  { y: "c. 30 a. C.", n: "Diodoro de Sicilia", d: "Escribe la Biblioteca Histórica. El libro XXV narra los años 240-219 a. C. con unas 300 palabras sobre los nueve años de Amílcar en Iberia." },
  { y: "s. X–XII", n: "Un compilador anónimo", d: "Extracta pasajes de los libros perdidos. Los extractos varían de longitud y algunos parecen resúmenes." },
  { y: "s. XII", n: "Juan Tzetzes", d: "Último autor que tuvo el texto completo de Diodoro. En su poema sobre Aníbal hace morir a Amílcar en el río «Ebro»." },
  { y: "1204", n: "Saqueo de Constantinopla", d: "Probablemente desaparecen los últimos códices completos de Diodoro." },
  { y: "s. XVI", n: "Códice de Ludovico Alemanni", d: "Un manuscrito florentino, hoy perdido, que el inglés R. Thomson copia en Italia." },
  { y: "1603", n: "D. Hoeschel, Eclogae Legationum", d: "Publica los fragmentos en Augsburgo. Por primera vez Europa puede leer «Ákra Leuké».", img: "eclogae-hoeschel" },
  { y: "1604", n: "L. Rhodoman", d: "Los incluye en su edición latina de Diodoro y traduce Akra como arx, ‘ciudadela’. Esa elección pesará durante siglos.", img: "diodoro-rhodoman" },
  { y: "1666", n: "J. Pellicer de Ossau", d: "Primer español que cita los fragmentos. Antes de esa fecha nadie en España pudo conocer Ákra Leuké." },
  { y: "1687", n: "Marqués de Mondéjar", d: "Propone que el Castrum Altum de Livio es en realidad Album, es decir, la Ákra Leuké de Diodoro. Su obra no se publicará hasta 118 años después." },
  { y: "1740", n: "A. Drakenborch", d: "El editor de Livio corrige Altum por Album citando a Diodoro. La enmienda se impone en toda Europa." },
  { y: "1746", n: "P. Wesseling", d: "Prefiere traducir «Promontorium Album»: cabo blanco." }
];

/* ---------- Fuentes antiguas (traducciones orientativas propias de la web) ---------- */
AL.fuentes = {
  diodoro: {
    ref: "Diodoro de Sicilia, Biblioteca Histórica XXV, 10",
    gr: "ὁ δὲ Ἀμίλκας περὶ τὴν Ἰβηρίαν πόλεις πολλὰς ὑποτάξας, ἔκτισε πόλιν μεγίστην, καλέσας αὐτὴν ἐκ τῆς τοῦ τόπου θέσεως Ἄκραν Λευκήν.",
    es: [
      ["Amílcar, tras someter muchas ciudades de Iberia,", ""],
      ["fundó una ciudad grandísima", "πόλιν μεγίστην: no un fortín, sino una gran ciudad."],
      ["y la llamó, por la posición del lugar,", "ἐκ τῆς τοῦ τόπου θέσεως: θέσις es emplazamiento, situación geográfica."],
      ["Ákra Leuké.", "Ἄκρα: ¿ciudadela o cabo? Λευκή: blanca. Aquí está el nudo del problema."],
      ["Mientras asediaba la ciudad de Hélike, envió la mayor parte del ejército y los elefantes a invernar en la ciudad que había fundado.", "La ciudad nueva es la base de invierno: debía estar a una distancia razonable del frente."],
      ["El rey de los orisos, fingiendo amistad, acudió en ayuda de los sitiados y puso en fuga a Amílcar.", "Los orisos suelen identificarse con los oretanos."],
      ["Este salvó a sus hijos y amigos desviándose por otro camino; perseguido, entró con su caballo en un gran río y murió arrastrado por la corriente.", "Tzetzes llamará a ese río «Ebro»."],
      ["Sus hijos Aníbal y Asdrúbal llegaron a salvo a Ákra Leuké.", "La ciudad fundada es el refugio: los hijos huyen en dirección contraria al enemigo."]
    ]
  },
  livio: {
    ref: "Tito Livio, Ab Urbe Condita XXIV, 41, 3-4",
    la: "Primo ad Castrum Altum — locus est insignis caede magni Hamilcaris — castra Romani habuere. Arx erat munita et convexerant ante frumentum.",
    es: "Primero, los romanos acamparon junto a Castrum Altum, lugar célebre por la muerte del gran Amílcar. Era una ciudadela fortificada, y antes habían acumulado allí trigo."
  }
};

/* ---------- ¿Ciudadela o cabo? ---------- */
AL.akra = {
  ciudadela: {
    t: "Ἄκρα = ciudadela",
    d: "Es la lectura de Rhodoman (1604): «arx», una ciudadela blanca. Entonces el nombre no dice nada de la costa: la ciudad podría estar en cualquier altura del interior. Por eso muchos autores la buscaron en Andalucía. Goukowsky (2006) va más allá y propone «Muro Blanco», por el enlucido de las murallas.",
    obj: "Objeción del autor: el enlucido de cal blanca era común a todas las murallas púnicas (Cartago, Kerkouane, Cartagena). No identificaría a una ciudad frente a otras. Y si Diodoro hubiera querido decir muralla habría usado τεῖχος; en púnico, una fortificación sería qrt, ḥmyt o mḥnt, palabras que no dan akra."
  },
  cabo: {
    t: "Ἄκρα = cabo",
    d: "Es la primera acepción en los diccionarios griegos: punta de tierra que entra en el mar. Con θέσις («por la posición del lugar») la frase queda: Amílcar fundó una gran ciudad y la llamó Cabo Blanco por su situación geográfica. En púnico sería algo como Rš Lbn, y el griego lo traduciría como Hippou Akra o Rusadir.",
    obj: "Consecuencia: si es un cabo, no hacía falta decir que estaba junto al mar; el nombre ya lo dice. Por eso, para Cartago Nova, cuyo nombre no indica lugar, Diodoro sí precisa que era «junto al mar». El argumento clásico para llevar Ákra Leuké al interior se da la vuelta."
  }
};

/* ---------- Mapa: dónde se ha buscado y lugares de la historia ---------- */
AL.lugares = [
  { id: "tossal", n: "Tossal de Manises (Alicante)", ll: [38.3606, -0.4408], tipo: "clave", d: "Propuesta de la tesis para Ákra Leuké. Fundación bárquida de finales del siglo III a. C." },
  { id: "cabo", n: "Cabo de la Huerta / Alcodre", ll: [38.3537, -0.4005], tipo: "clave", d: "El cabo que los derroteros del siglo XVIII describen como de piedra «blanquinosa». Para el autor, el más ajustado al «Cabo Blanco» de Diodoro." },
  { id: "basses", n: "Tossal de les Basses", ll: [38.3655, -0.4470], tipo: "sitio", d: "Poblado ibérico (s. V-III a. C.) con embarcadero, metalurgia de la plata y maquetas de barcos púnicos." },
  { id: "gadir", n: "Gadir (Cádiz)", ll: [36.531, -6.293], tipo: "sitio", d: "Desembarco de Amílcar en el 237 a. C." },
  { id: "castulo", n: "Cástulo (Linares)", ll: [38.035, -3.620], tipo: "hip", ep: "Sumner, 1968 (y antes G. Mayans)", d: "Zona propuesta para Ákra Leuké por Sumner, seguida casi unánimemente desde los años 70. Para el autor, base de Amílcar por sus minas de plata, no el lugar de la ciudad." },
  { id: "carmo", n: "Carmo (Carmona)", ll: [37.471, -5.642], tipo: "hip", ep: "Bendala, 2015", d: "Última propuesta para Ákra Leuké. El autor objeta las 350-400 km de huida desde la zona de Hélike, atravesando territorio enemigo." },
  { id: "albir", n: "L'Albir (Alfàs del Pi)", ll: [38.570, -0.060], tipo: "hip", ep: "Reichard, 1819", d: "El cartógrafo alemán buscó un «cabo blanco» y situó Acra Leuce cerca de Altea; el autor cree que confundió el Cap Blanc de Moraira." },
  { id: "alicante", n: "Alicante (Benacantil)", ll: [38.349, -0.478], tipo: "hip", ep: "Hübner, 1869; Lafuente, años 30", d: "Hübner fija la ciudad de Amílcar en Alicante por el color blanquecino del Benacantil y la Serra Grossa. Lafuente la pone en el propio Benacantil." },
  { id: "meca", n: "Castellar de Meca (Ayora)", ll: [38.865, -1.105], tipo: "clave", d: "Propuesta del autor para Hélike / Castrum Altum: gran oppidum de 15 ha junto al «Camino de Aníbal», con una ciudadela natural en su extremo occidental." },
  { id: "elche-sierra", n: "Elche de la Sierra", ll: [38.452, -2.048], tipo: "hip", ep: "García y Bellido; tradición", d: "Reducción tradicional de Hélike. El autor la descarta: no tiene apoyo toponímico antiguo." },
  { id: "ilici", n: "Ilici (La Alcudia, Elche)", ll: [38.243, -0.700], tipo: "hip", ep: "Wesseling y geógrafos alemanes", d: "Durante el siglo XIX se identificó Hélike con Ilici, lo que arrastró a Ákra Leuké hacia Alicante." },
  { id: "jucar", n: "Río Júcar (Cofrentes)", ll: [39.231, -1.061], tipo: "clave", d: "Para el autor, el «gran río» donde murió Amílcar y el Iberus de Livio en estos episodios." },
  { id: "qart", n: "Qart Hadast (Cartagena)", ll: [37.600, -0.986], tipo: "sitio", d: "Fundada por Asdrúbal. Tomada por Escipión en el 209 a. C." },
  { id: "baria", n: "Baria (Villaricos)", ll: [37.248, -1.776], tipo: "sitio", d: "Ciudad fenicia fiel a Cartago y puerta al mar de la plata. Tomada por Roma en el 209/208 a. C." },
  { id: "basti", n: "Basti (Baza)", ll: [37.490, -2.772], tipo: "sitio", d: "Nudo entre el Guadalquivir y el sureste por los valles del Guadiana Menor y el Almanzora." },
  { id: "sucro", n: "Campamento del Sucro", ll: [39.160, -0.255], tipo: "sitio", d: "Base romana en el Júcar desde la que, según el autor, partió Escipión hacia Cartagena." },
  { id: "serreta", n: "La Serreta (Alcoi)", ll: [38.715, -0.485], tipo: "sitio", d: "Capital ibérica del interior, aliada de los púnicos; no sobrevive al siglo III a. C." },
  { id: "illeta", n: "Illeta dels Banyets (El Campello)", ll: [38.428, -0.391], tipo: "sitio", d: "Enclave costero propuesto como espacio de control económico púnico." },
  { id: "ibiza", n: "Ebusus (Ibiza)", ll: [38.907, 1.433], tipo: "sitio", d: "Fiel aliada de Cartago." }
];

/* ---------- Relato de la campaña (mapa narrativo) ---------- */
AL.relato = [
  { y: "237 a. C.", t: "Desembarco en Gadir", d: "Tras perder Sicilia y Cerdeña y pagar fuertes indemnizaciones a Roma, Cartago necesita plata. Amílcar cruza el Estrecho con su hijo Aníbal, de nueve años, para «recuperar los intereses» (pragmata) de Cartago en Iberia.", c: [36.53, -6.29], z: 6 },
  { y: "Primeros años", t: "Hacia las minas de Cástulo", d: "Remonta el Guadalquivir y se hace con la región minera de Cástulo, probablemente pactando con la élite oretana.", c: [38.03, -3.62], z: 6 },
  { y: "Años siguientes", t: "La tenaza del sureste", d: "Desde Cástulo, por los valles del Guadiana Menor y el Almanzora, alcanza Baria y los distritos argentíferos de Mazarrón y Cartagena. Por el norte, el «Camino de Aníbal» lleva hacia el Júcar.", c: [37.6, -2.0], z: 6 },
  { y: "235 o 231 a. C.", t: "Fundación de Ákra Leuké", d: "Para proteger esos territorios y controlar la costa entre el cabo de Palos y el Júcar necesita un puerto propio, seguro y bien comunicado con África: funda una gran ciudad en el Tossal de Manises, frente a un cabo blanco. El autor prefiere la fecha alta.", c: [38.36, -0.44], z: 8 },
  { y: "229/228 a. C.", t: "Asedio de Hélike", d: "Asedia Hélike (para el autor, el Castellar de Meca). Envía el grueso del ejército y los elefantes a invernar a Ákra Leuké. El rey de los orisos le traiciona.", c: [38.86, -1.10], z: 8 },
  { y: "229/228 a. C.", t: "Muerte en el gran río", d: "Para salvar a sus hijos, que huyen al sur por el valle del Vinalopó hacia Ákra Leuké, Amílcar atrae a sus perseguidores hacia el norte y muere arrastrado por el Júcar.", c: [39.23, -1.06], z: 8 },
  { y: "228-221 a. C.", t: "Asdrúbal y Qart Hadast", d: "Su yerno Asdrúbal se dirige a Ákra Leuké con más de cien elefantes, castiga a los culpables, somete doce ciudades y funda junto al mar Cartago Nova.", c: [37.6, -0.99], z: 7 },
  { y: "209 a. C.", t: "Roma toma Cartagena", d: "Escipión parte del campamento del Sucro y toma Qart Hadast por sorpresa. Después caen las plazas fieles a Cartago. La ciudad del Tossal arde y se abandona.", c: [38.2, -0.7], z: 7 }
];

/* ---------- Balanza de argumentos ---------- */
AL.balanza = [
  { id: "arq", t: "Hay una fundación púnica de nueva planta en el Tossal", d: "Muralla con artillería, casa púnica, cisternas y urbanismo ortogonal; sin ocupación previa; vida en las tres últimas décadas del s. III a. C.", w: 3, lado: "pro" },
  { id: "cabo", t: "Ákra significa «cabo», y la ciudad debió de estar en la costa", d: "Análisis de ἄκρα y θέσις en Diodoro, Polibio y Estrabón.", w: 2, lado: "pro" },
  { id: "blanco", t: "El Cap de l'Horta es un «cabo blanco» para los marinos", d: "Tofiño (1787) lo describe de piedra blanquinosa, sin conocer a Diodoro. Apenas hay cabos blancos en la costa mediterránea peninsular.", w: 2, lado: "pro" },
  { id: "nombre", t: "Lucentum traduce al latín «la brillante»", d: "El nombre romano no es ibérico: deriva de lucere y podría verter un topónimo semita recogido en griego.", w: 1, lado: "pro" },
  { id: "estrategia", t: "Encaja en la estrategia de Amílcar", d: "Plata del sureste, puerto seguro frente a África y salida al interior por el Vinalopó.", w: 2, lado: "pro" },
  { id: "helike", t: "Hélike en Meca hace coherente el relato de Diodoro", d: "Base de invierno cercana y huida de los hijos lejos del enemigo.", w: 1, lado: "pro" },
  { id: "epi", t: "Falta la prueba epigráfica", d: "Ninguna inscripción nombra la ciudad. El propio autor reconoce que sin ella no se puede afirmar con seguridad absoluta.", w: 3, lado: "contra" },
  { id: "asdrubal", t: "Podría ser la ciudad sin nombre de Asdrúbal", d: "Diodoro dice que Asdrúbal fundó «otra ciudad» tras Cartago Nova. La horquilla entre ambas fundaciones (237-228 a. C.) es de menos de diez años y la cerámica no permite decidir.", w: 2, lado: "contra" },
  { id: "interior", t: "La tradición la sitúa en el interior", d: "Desde Sumner (1968) la mayoría de la investigación la busca en el Alto Guadalquivir; Bendala propone Carmo.", w: 2, lado: "contra" }
];

/* ---------- Personajes ---------- */
AL.personas = [
  { n: "Amílcar Barca", r: "General cartaginés (m. 229/228 a. C.)", d: "Padre de Aníbal. Llegó a Iberia en el 237 a. C. y, según Diodoro, fundó Ákra Leuké. Murió en un gran río perseguido por el rey de los orisos." , g: "antig" },
  { n: "Asdrúbal el Bello", r: "Yerno de Amílcar", d: "Tomó el mando en el 228 a. C., fundó Qart Hadast y «otra ciudad» sin nombre.", g: "antig" },
  { n: "Aníbal Barca", r: "Hijo de Amílcar", d: "Se salvó con su hermano en Ákra Leuké tras la muerte de su padre.", g: "antig" },
  { n: "Diodoro de Sicilia", r: "Historiador griego (c. 90-30 a. C.)", d: "Única fuente que nombra Ákra Leuké y Hélike, en los fragmentos del libro XXV.", g: "antig" },
  { n: "Tito Livio", r: "Historiador romano (59 a. C.-17 d. C.)", d: "Cita Castrum Altum como lugar de la muerte de Amílcar.", g: "antig" },
  { n: "Juan Tzetzes", r: "Erudito bizantino (s. XII)", d: "Último lector del Diodoro completo; sitúa la muerte de Amílcar en el «Ebro».", g: "antig" },
  { n: "Conde de Lumiares", r: "Antonio Valcárcel, ilustrado alicantino", d: "Primer estudioso que trata con cuidado el yacimiento y lo identifica con Lucentum. Excavó en 1776.", g: "mod" },
  { n: "Marqués de Mondéjar", r: "Gaspar Ibáñez de Segovia, erudito (s. XVII)", d: "Primero en plantear que el Castrum Altum de Livio era Album, medio siglo antes que Drakenborch.", g: "mod" },
  { n: "Emil Hübner", r: "Epigrafista alemán (s. XIX)", d: "Fijó en el CIL II la equivalencia Ákra Leuké = Castrum Album = Lucentum = Alicante.", g: "mod" },
  { n: "José Lafuente Vidal", r: "Erudito alicantino", d: "Excavó en 1931-1933; obsesionado con probar la fundación de Amílcar, llegó a inventar leyendas epigráficas.", g: "cont" },
  { n: "Francisco Figueras Pacheco", r: "Polígrafo alicantino", d: "Excavó en 1934-35 con rigor estratigráfico. Su obra, olvidada durante décadas, ha sido reivindicada.", g: "cont" },
  { n: "Solveig Nordström", r: "Arqueóloga sueca (n. 1922)", d: "Discípula de Lafuente. Protagonista de una leyenda de salvación del yacimiento que el autor no puede documentar.", g: "cont" },
  { n: "Miquel Tarradell", r: "Arqueólogo catalán", d: "Excavó en 1958, 1965 y 1966-67. Convirtió el Tossal en un poblado ibérico y llevó Lucentum a Benalúa.", g: "cont" },
  { n: "Enrique Llobregat", r: "Director del Museo (desde 1966)", d: "Discípulo de Tarradell, desmontó la tesis cartaginesa de los eruditos alicantinos.", g: "cont" },
  { n: "G. V. Sumner", r: "Historiador (1968)", d: "Sumner situó Ákra Leuké y Hélike en el Alto Guadalquivir; su tesis fue aceptada casi unánimemente.", g: "cont" },
  { n: "Lorenzo Abad Casal", r: "Catedrático de Arqueología", d: "Director de la tesis. Reivindicó en 1993 que Lucentum estaba en el Tossal.", g: "cont" },
  { n: "Manuel H. Olcina Doménech", r: "Director del MARQ", d: "Autor de la tesis. Dirige la investigación del Tossal desde los años 90.", g: "cont" }
];

/* ---------- Glosario ---------- */
AL.glosario = [
  ["Ákra Leuké", "Nombre griego (Ἄκρα Λευκή) de la ciudad que fundó Amílcar según Diodoro. Suele traducirse «ciudadela blanca»; el autor defiende «cabo blanco»."],
  ["Albufereta", "Laguna litoral junto al Tossal, abierta al mar en la Antigüedad y desecada en 1928. Da nombre a la bahía y a la partida."],
  ["Alcodre / Alcodra", "Nombre antiguo del Cabo de la Huerta. Según el autor alude a los humedales, no a la huerta."],
  ["Alascerat", "Topónimo de la crónica del normando Roger de Howden (s. XII) que el autor identifica con el Cabo de la Huerta."],
  ["Antemural", "Muro avanzado, delante de la muralla principal, que dificulta el acceso de los atacantes."],
  ["Bárquida", "Relativo a la familia Barca (Amílcar, Asdrúbal, Aníbal) y a su dominio en Iberia (237-206 a. C.)."],
  ["Ballista", "Catapulta de torsión que lanza proyectiles de piedra."],
  ["Bolaño", "Proyectil esférico de piedra para catapulta."],
  ["Cisterna «a bagnarola»", "Depósito de agua alargado y de extremos redondeados, con forma de bañera, típico del mundo púnico."],
  ["Castrum Altum / Album", "Lugar de la muerte de Amílcar según Livio. Los manuscritos dicen Altum; la corrección Album (blanco) la difundió Drakenborch en 1740."],
  ["Códice", "Libro manuscrito antiguo o medieval. El Codex Puteanus (s. V) es el más antiguo de la tercera década de Livio."],
  ["Derrotero", "Guía náutica que describe costas, cabos y fondeaderos. El de Vicente Tofiño (1787) es clave en el argumento del cabo blanco."],
  ["Eclogae", "Extractos o selecciones de textos. Las Eclogae Legationum de Hoeschel (1603) transmitieron el pasaje de Ákra Leuké."],
  ["Epikrateia / eparchia", "Dos formas de dominio: la primera, una supremacía o zona de influencia; la segunda, un territorio administrado directamente. Antes de los Barca, Iberia habría sido lo primero; desde el 237 a. C., lo segundo."],
  ["Estratigrafía", "Lectura de las capas de tierra superpuestas para ordenar en el tiempo lo que contienen."],
  ["Hélike", "Ciudad asediada por Amílcar antes de su muerte. Para el autor, la misma que el Castrum Altum de Livio, en el Castellar de Meca."],
  ["Hiato", "Interrupción del poblamiento de un lugar."],
  ["Iberus", "Nombre antiguo del Ebro… y, sostiene el autor, también del Júcar en ciertos pasajes de la Segunda Guerra Púnica."],
  ["Maqbara", "Cementerio islámico. Ocupó las ruinas del Tossal en época emiral (s. VIII-X): 109 individuos, casi todos con rito islámico."],
  ["Manises", "Plural de manisa, ‘azulejo’ en valenciano. Tossal de Manises sería la «colina de los tiestos», por la cerámica que afloraba en superficie."],
  ["Municipium", "Ciudad con estatuto jurídico romano. Lucentum lo obtuvo con Augusto."],
  ["Castellum", "Recinto militar fortificado. En el Tossal, el asentamiento del siglo I a. C., anterior al municipio romano."],
  ["Oppidum", "Asentamiento fortificado de cierta entidad, en especial en el mundo ibérico."],
  ["Opus signinum", "Pavimento de mortero de cal con fragmentos cerámicos."],
  ["Pragmata", "Palabra de Polibio para lo que Amílcar fue a «recuperar» en Iberia: intereses, asuntos de Estado. Para el autor, ante todo la plata."],
  ["Qart Hadast", "«Ciudad nueva» en púnico: Cartago y Cartagena (Cartago Nova)."],
  ["Seviro augustal", "Miembro de un colegio dedicado al culto imperial, a menudo un liberto enriquecido."],
  ["Stemma", "Árbol genealógico de los manuscritos de una obra, que muestra cuál deriva de cuál."],
  ["Topónimo", "Nombre propio de un lugar."]
];

/* ---------- Cuestionario ---------- */
AL.quiz = [
  { q: "¿Qué fuente antigua es la única que nombra Ákra Leuké?", o: ["Polibio", "Diodoro de Sicilia", "Tito Livio", "Estrabón"], a: 1, e: "Solo los fragmentos del libro XXV de Diodoro, conservados en unas Eclogae, mencionan Ákra Leuké (cuatro veces)." },
  { q: "¿Cuándo pudo leerse por primera vez en Europa el pasaje de Ákra Leuké?", o: ["En la Edad Media", "En 1603, con las Eclogae de Hoeschel", "En 1869, con Hübner", "En 1931"], a: 1, e: "Hasta 1603 era desconocido; en España no se cita hasta 1666 (Pellicer)." },
  { q: "¿Qué dicen los manuscritos más antiguos de Livio?", o: ["Castrum Album", "Castrum Altum", "Akra Leuke", "Castrum Novum"], a: 1, e: "El Codex Puteanus (s. V) y todos los que derivan de él dicen Altum. Album es una corrección moderna." },
  { q: "Según la tesis, ¿qué significa Ákra en el nombre de la ciudad?", o: ["Ciudadela", "Muralla", "Cabo", "Colina"], a: 2, e: "El autor defiende «cabo»: Ákra Leuké sería «Cabo Blanco»." },
  { q: "¿Qué elemento del Tossal considera el autor el más claramente púnico?", o: ["La muralla", "La casa de patio triangular", "Las termas", "El foro"], a: 1, e: "Tiene paralelos exactos en el «barrio de Aníbal» de Cartago y se construyó a la vez que la muralla." },
  { q: "¿Cuántos proyectiles de catapulta se conservan del Tossal?", o: ["6", "18", "56", "560"], a: 2, e: "56 bolaños, entre 0,45 y 41 kg." },
  { q: "¿Quién excavó en 1776 e identificó el Tossal con Lucentum?", o: ["Figueras Pacheco", "El conde de Lumiares", "Tarradell", "Hübner"], a: 1, e: "Antonio Valcárcel, conde de Lumiares, el 12 y 13 de mayo de 1776." },
  { q: "¿Qué salvó finalmente la cima del yacimiento de la construcción?", o: ["La acción de Solveig Nordström", "El Plan General de 1968, que la calificó de zona verde", "La declaración de 1931", "Una sentencia judicial"], a: 1, e: "El autor no encuentra pruebas de la acción de Nordström; fue el plan urbanístico de 1968 y la expropiación de 1973." },
  { q: "¿Dónde sitúa el autor Hélike / Castrum Altum?", o: ["Elche de la Sierra", "Ilici", "El Castellar de Meca", "Sagunto"], a: 2, e: "Un gran oppidum de 15 ha junto al «Camino de Aníbal», a unos 27 km del Júcar." },
  { q: "¿De qué deriva el nombre actual de Alicante?", o: ["De Ákra Leuké", "De Lucentum, a través del árabe Laqant", "De Ilici", "De Alcodre"], a: 1, e: "Lucentum dio el árabe Lqnt (Pacto de Teodomiro, 713) y de ahí Alacant/Alicante." },
  { q: "¿Afirma el autor con seguridad absoluta que el Tossal fue Ákra Leuké?", o: ["Sí, está demostrado", "No: falta la prueba epigráfica, aunque hay más razones aquí que en otros lugares", "No, la descarta", "Sí, por una inscripción"], a: 1, e: "Es su conclusión: no puede afirmarse con seguridad, pero tampoco descartarse; es la opción más consistente." }
];
