/* Interactive map of the Circum-Caribbean (History page, Circum-Caribbean tab).
   - Every place has a marker. Island chains also have one marker per island.
   - Place names in the lists on the page (ul.aka inside #caribe) become clickable:
     clicking one flies the map to it.
   - Points are approximate centers of islands, countries, or public heritage parks.
     They are NOT archaeological site coordinates: never add PAMCI or unpublished site locations here.

   TO ADD A PLACE: add an entry to PLACES below (key: {es, en, cat, pt:[lat, lng], zoom}),
   then make sure its name appears in NAMES so the list item can find it. */
(function () {
  "use strict";

  const CATS = {
    ca:   { color: "#b8863b", es: "Centroamérica y México", en: "Central America and Mexico" },
    sa:   { color: "#8a5a2b", es: "Sudamérica caribeña y las Guayanas", en: "Caribbean South America and the Guianas" },
    co:   { color: "#3f8f6b", es: "Islas del Caribe occidental", en: "Western Caribbean Islands" },
    ga:   { color: "#4f6f95", es: "Antillas Mayores", en: "Greater Antilles" },
    lu:   { color: "#5fa3c7", es: "Archipiélago de las Lucayas", en: "Lucayan Archipelago" },
    lw:   { color: "#8e6bb0", es: "Antillas Menores: Islas de Sotavento", en: "Lesser Antilles: Leeward Islands" },
    ww:   { color: "#b0608e", es: "Antillas Menores: Islas de Barlovento", en: "Lesser Antilles: Windward Islands" },
    la:   { color: "#d08a3a", es: "Antillas de Sotavento", en: "Leeward Antilles" },
    at:   { color: "#6b6b6b", es: "Márgenes atlánticos", en: "Atlantic Margins" },
    city: { color: "#2b2b2b", es: "Ciudades y pueblos caribeños", en: "Caribbean Cities and Towns" }
  };

  // Major Caribbean cities and towns: [key, name (same in both languages unless es/en given), lat, lng]
  const CITIES = [
    ["cancun", "Cancún", 21.16, -86.85], ["chetumal", "Chetumal", 18.50, -88.30],
    ["belizecity", "Belize City", 17.50, -88.20], ["dangriga", "Dangriga", 16.97, -88.22],
    ["puertobarrios", "Puerto Barrios", 15.73, -88.60], ["livingston", "Lívingston", 15.83, -88.75],
    ["puertocortes", "Puerto Cortés", 15.85, -87.94], ["laceiba", "La Ceiba", 15.78, -86.79],
    ["trujillo", "Trujillo", 15.92, -85.95], ["puertolempira", "Puerto Lempira", 15.26, -83.77],
    ["bilwi", "Bilwi / Puerto Cabezas", 14.03, -83.39], ["pearllagoon", { es: "Laguna de Perlas", en: "Pearl Lagoon" }, 12.34, -83.67],
    ["kukrahill", "Kukra Hill", 12.241, -83.745], ["bluefields", "Bluefields", 12.01, -83.76], ["greytown", "San Juan de Nicaragua (Greytown)", 10.92, -83.70],
    ["tortuguero", "Tortuguero", 10.54, -83.50], ["limon", "Limón", 10.00, -83.03],
    ["cahuita", "Cahuita", 9.74, -82.84], ["puertoviejo", "Puerto Viejo de Talamanca", 9.65, -82.75],
    ["colonpa", "Colón", 9.36, -79.90], ["portobelo", "Portobelo", 9.55, -79.65],
    ["cartagena", "Cartagena de Indias", 10.39, -75.51], ["barranquilla", "Barranquilla", 10.96, -74.80],
    ["santamarta", "Santa Marta", 11.24, -74.20], ["riohacha", "Riohacha", 11.54, -72.91],
    ["maracaibo", "Maracaibo", 10.65, -71.64], ["caracas", "Caracas", 10.49, -66.88], ["cumana", "Cumaná", 10.46, -64.17],
    ["georgetown", "Georgetown", 6.80, -58.16], ["paramaribo", "Paramaribo", 5.85, -55.20], ["cayenne", "Cayenne", 4.92, -52.31],
    ["havana", { es: "La Habana", en: "Havana" }, 23.11, -82.37], ["camaguey", "Camagüey", 21.38, -77.92], ["santiagocuba", "Santiago de Cuba", 20.02, -75.82],
    ["kingston", "Kingston", 17.97, -76.79], ["portauprince", "Port-au-Prince / Pòtoprens", 18.54, -72.34],
    ["santodomingo", "Santo Domingo", 18.47, -69.89], ["sanjuan", "San Juan", 18.47, -66.11],
    ["nassau", "Nassau", 25.05, -77.35], ["pointeapitre", "Pointe-à-Pitre", 16.24, -61.53],
    ["fortdefrance", "Fort-de-France", 14.61, -61.07], ["kingstown", "Kingstown", 13.16, -61.23],
    ["bridgetown", "Bridgetown", 13.10, -59.62], ["portofspain", { es: "Puerto España", en: "Port of Spain" }, 10.66, -61.51],
    ["willemstad", "Willemstad", 12.11, -68.93], ["miami", "Miami", 25.76, -80.19], ["fortlauderdale", "Fort Lauderdale", 26.12, -80.14],
    // Mexico and Central America (more)
    ["merida", "Mérida", 20.97, -89.62], ["campeche", "Campeche", 19.85, -90.53], ["playadelcarmen", "Playa del Carmen", 20.63, -87.08],
    ["sanpedrosula", "San Pedro Sula", 15.50, -88.03],
    // Greater Antilles and Lucayan Archipelago (more)
    ["caphaitien", "Cap-Haïtien / Okap", 19.76, -72.20], ["santiagodr", "Santiago de los Caballeros", 19.45, -70.69],
    ["ponce", "Ponce", 18.01, -66.61], ["montegobay", "Montego Bay", 18.47, -77.92],
    ["georgetownky", "George Town", 19.29, -81.38], ["freeport", "Freeport", 26.53, -78.70],
    ["cockburntown", "Cockburn Town", 21.46, -71.14], ["hamilton", "Hamilton", 32.29, -64.78],
    // Lesser Antilles capitals
    ["charlotteamalie", "Charlotte Amalie", 18.34, -64.93], ["roadtown", "Road Town", 18.43, -64.62],
    ["thevalley", "The Valley", 18.22, -63.06], ["marigot", "Marigot", 18.07, -63.08],
    ["philipsburg", "Philipsburg", 18.03, -63.05], ["gustavia", "Gustavia", 17.90, -62.85],
    ["thebottom", "The Bottom", 17.63, -63.25], ["oranjestadstatia", "Oranjestad (Sint Eustatius)", 17.48, -62.98],
    ["basseterrekn", "Basseterre", 17.30, -62.72], ["charlestown", "Charlestown", 17.14, -62.62],
    ["stjohns", "St. John's", 17.12, -61.85], ["brades", "Brades", 16.79, -62.21],
    ["basseterregp", "Basse-Terre (ville / town)", 16.00, -61.73], ["roseau", "Roseau", 15.30, -61.39],
    ["castries", "Castries", 14.01, -60.99], ["stgeorges", "St. George's", 12.05, -61.75],
    ["scarborough", "Scarborough", 11.18, -60.74],
    // Leeward Antilles (more)
    ["oranjestadaruba", "Oranjestad (Aruba)", 12.52, -70.03], ["kralendijk", "Kralendijk", 12.15, -68.27],
    ["porlamar", "Porlamar", 10.96, -63.85]
  ];

  // key: es / en name, category, [lat, lng], zoom used when flying to it; parent = island chain it belongs to
  const PLACES = {
    mexico:   { es: "Península de Yucatán (México)", en: "Yucatán Peninsula (Mexico)", cat: "ca", pt: [20.5, -89.0], zoom: 6 },
    belize:   { es: "Belice", en: "Belize", cat: "ca", pt: [17.2, -88.6], zoom: 7 },
    guatemala:{ es: "Guatemala", en: "Guatemala", cat: "ca", pt: [15.6, -90.3], zoom: 6 },
    honduras: { es: "Honduras", en: "Honduras", cat: "ca", pt: [14.9, -86.8], zoom: 6 },
    salvador: { es: "El Salvador", en: "El Salvador", cat: "ca", pt: [13.75, -88.9], zoom: 7 },
    nicaragua:{ es: "Nicaragua", en: "Nicaragua", cat: "ca", pt: [12.9, -85.2], zoom: 6 },
    costarica:{ es: "Costa Rica", en: "Costa Rica", cat: "ca", pt: [9.9, -84.1], zoom: 7 },
    panama:   { es: "Panamá", en: "Panama", cat: "ca", pt: [8.6, -80.1], zoom: 7 },

    colombia: { es: "Colombia", en: "Colombia", cat: "sa", pt: [6.5, -74.0], zoom: 5 },
    venezuela:{ es: "Venezuela", en: "Venezuela", cat: "sa", pt: [7.5, -66.0], zoom: 5 },
    guyana:   { es: "Guyana", en: "Guyana", cat: "sa", pt: [5.0, -58.9], zoom: 6 },
    suriname: { es: "Surinam", en: "Suriname", cat: "sa", pt: [4.0, -56.0], zoom: 6 },
    guyane:   { es: "Guayana Francesa", en: "French Guiana", cat: "sa", pt: [4.0, -53.0], zoom: 7 },
    amapa:    { es: "Amapá (Brasil)", en: "Amapá (Brazil)", cat: "sa", pt: [1.4, -51.8], zoom: 6 },

    mujeres:  { es: "Isla Mujeres", en: "Isla Mujeres", cat: "co", pt: [21.23, -86.73], zoom: 11 },
    cozumel:  { es: "Cozumel", en: "Cozumel", cat: "co", pt: [20.42, -86.92], zoom: 10 },
    belizecays:{ es: "Cayos y atolones de Belice", en: "Belizean cays and atolls", cat: "co", pt: [17.0, -87.9], zoom: 8 },
    cayecaulker:{ es: "Caye Caulker", en: "Caye Caulker", cat: "co", pt: [17.75, -88.03], zoom: 12, parent: "belizecays" },
    stgeorgescaye:{ es: "St. George's Caye", en: "St. George's Caye", cat: "co", pt: [17.55, -88.07], zoom: 12, parent: "belizecays" },
    lighthouse:{ es: "Arrecife Lighthouse", en: "Lighthouse Reef", cat: "co", pt: [17.30, -87.53], zoom: 10, parent: "belizecays" },
    southwater:{ es: "South Water Caye", en: "South Water Caye", cat: "co", pt: [16.82, -88.08], zoom: 12, parent: "belizecays" },
    glovers:  { es: "Arrecife Glover", en: "Glover's Reef", cat: "co", pt: [16.82, -87.78], zoom: 10, parent: "belizecays" },
    snakecayes:{ es: "Snake Cayes", en: "Snake Cayes", cat: "co", pt: [16.21, -88.53], zoom: 11, parent: "belizecays" },
    wildcane: { es: "Wild Cane Cay", en: "Wild Cane Cay", cat: "co", pt: [16.2, -88.6], zoom: 10, parent: "belizecays" },
    frenchmans:{ es: "Frenchman's Caye", en: "Frenchman's Caye", cat: "co", pt: [16.18, -88.62], zoom: 10, parent: "belizecays" },
    sapodilla:{ es: "Cayos Zapotillos", en: "Sapodilla Cayes", cat: "co", pt: [16.12, -88.27], zoom: 11, parent: "belizecays" },
    chinchorro:{ es: "Banco Chinchorro", en: "Banco Chinchorro", cat: "co", pt: [18.58, -87.33], zoom: 10 },
    ambergris:{ es: "Ambergris Caye", en: "Ambergris Caye", cat: "co", pt: [18.0, -87.95], zoom: 10, parent: "belizecays" },
    turneffe: { es: "Atolón Turneffe", en: "Turneffe Atoll", cat: "co", pt: [17.39, -87.85], zoom: 10, parent: "belizecays" },
    bay:      { es: "Islas de la Bahía", en: "Bay Islands", cat: "co", pt: [16.3, -86.4], zoom: 8 },
    utila:    { es: "Utila", en: "Utila", cat: "co", pt: [16.10, -86.93], zoom: 11, parent: "bay" },
    roatan:   { es: "Roatán", en: "Roatán", cat: "co", pt: [16.33, -86.53], zoom: 10, parent: "bay" },
    guanaja:  { es: "Guanaja", en: "Guanaja", cat: "co", pt: [16.45, -85.89], zoom: 11, parent: "bay" },
    cochinos: { es: "Cayos Cochinos", en: "Cayos Cochinos", cat: "co", pt: [15.97, -86.48], zoom: 11, parent: "bay" },
    swan:     { es: "Islas del Cisne", en: "Swan Islands", cat: "co", pt: [17.40, -83.93], zoom: 11, parent: "bay" },
    bocas:    { es: "Bocas del Toro", en: "Bocas del Toro", cat: "co", pt: [9.35, -82.2], zoom: 9 },
    carenero: { es: "Isla Carenero", en: "Isla Carenero", cat: "co", pt: [9.34, -82.235], zoom: 13, parent: "bocas" },
    solarte:  { es: "Isla Solarte", en: "Isla Solarte", cat: "co", pt: [9.30, -82.20], zoom: 12, parent: "bocas" },
    sancristobalpa:{ es: "Isla San Cristóbal", en: "Isla San Cristóbal", cat: "co", pt: [9.26, -82.27], zoom: 11, parent: "bocas" },
    popa:     { es: "Isla Popa", en: "Isla Popa", cat: "co", pt: [9.17, -82.13], zoom: 11, parent: "bocas" },
    cayoagua: { es: "Cayo Agua", en: "Cayo Agua", cat: "co", pt: [9.15, -82.03], zoom: 12, parent: "bocas" },
    zapatilla:{ es: "Cayos Zapatilla", en: "Cayos Zapatilla", cat: "co", pt: [9.26, -82.05], zoom: 12, parent: "bocas" },
    escudo:   { es: "Isla Escudo de Veraguas", en: "Isla Escudo de Veraguas", cat: "co", pt: [9.10, -81.56], zoom: 11 },
    sanblas:  { es: "Archipiélago de San Blas (Guna Yala)", en: "San Blas Islands (Guna Yala)", cat: "co", pt: [9.57, -78.82], zoom: 9 },
    colcoast: { es: "Islas costeras del Caribe colombiano", en: "Colombian Caribbean coastal islands", cat: "co", pt: [9.65, -75.95], zoom: 8 },
    rosario:  { es: "Islas del Rosario", en: "Islas del Rosario", cat: "co", pt: [10.17, -75.76], zoom: 11, parent: "colcoast" },
    sanbernardo:{ es: "Archipiélago de San Bernardo", en: "Archipiélago de San Bernardo", cat: "co", pt: [9.78, -75.85], zoom: 11, parent: "colcoast" },
    islafuerte:{ es: "Isla Fuerte", en: "Isla Fuerte", cat: "co", pt: [9.39, -76.18], zoom: 13, parent: "colcoast" },
    tortuguilla:{ es: "Isla Tortuguilla", en: "Isla Tortuguilla", cat: "co", pt: [9.03, -76.34], zoom: 13, parent: "colcoast" },
    ramacay:  { es: "Rama Cay", en: "Rama Cay", cat: "co", pt: [11.881, -83.809], zoom: 13 },
    colon:    { es: "Isla Colón", en: "Isla Colón", cat: "co", pt: [9.40, -82.27], zoom: 11, parent: "bocas" },
    bastimentos:{ es: "Isla Bastimentos", en: "Bastimentos", cat: "co", pt: [9.30, -82.13], zoom: 11, parent: "bocas" },

    miskitocays:{ es: "Cayos Miskitos", en: "Miskito Cays", cat: "co", pt: [14.38, -82.77], zoom: 10 },
    pearlcays:{ es: "Cayos Perlas", en: "Pearl Cays", cat: "co", pt: [12.45, -83.42], zoom: 10 },
    corn:     { es: "Corn Islands", en: "Corn Islands", cat: "co", pt: [12.23, -83.01], zoom: 10, home: true },
    greatcorn:{ es: "Great Corn Island", en: "Great Corn Island", cat: "co", pt: [12.17, -83.04], zoom: 12, parent: "corn", home: true },
    littlecorn:{ es: "Little Corn Island", en: "Little Corn Island", cat: "co", pt: [12.29, -82.98], zoom: 13, parent: "corn", home: true },
    sanandres:{ es: "San Andrés", en: "San Andrés", cat: "co", pt: [12.55, -81.72], zoom: 11 },
    providencia:{ es: "Providencia y Santa Catalina", en: "Old Providence and Santa Catalina", cat: "co", pt: [13.36, -81.37], zoom: 11 },

    cuba:     { es: "Cuba", en: "Cuba", cat: "ga", pt: [21.5, -79.5], zoom: 6, main: true },
    colorados:{ es: "Archipiélago de los Colorados", en: "Colorados Archipelago", cat: "ga", pt: [22.88, -83.53], zoom: 9, parent: "cuba" },
    canarreos:{ es: "Archipiélago de los Canarreos", en: "Canarreos Archipelago", cat: "ga", pt: [21.62, -82.00], zoom: 8, parent: "cuba" },
    cayolargo:{ es: "Cayo Largo", en: "Cayo Largo", cat: "ga", pt: [21.64, -81.47], zoom: 11, parent: "cuba" },
    sabanacam:{ es: "Jardines del Rey (Archipiélago de Sabana-Camagüey)", en: "Jardines del Rey (Sabana-Camagüey Archipelago)", cat: "ga", pt: [22.55, -78.90], zoom: 8, parent: "cuba" },
    santamaria:{ es: "Cayo Santa María", en: "Cayo Santa María", cat: "ga", pt: [22.66, -79.00], zoom: 11, parent: "cuba" },
    guillermo:{ es: "Cayo Guillermo", en: "Cayo Guillermo", cat: "ga", pt: [22.60, -78.66], zoom: 12, parent: "cuba" },
    cayococo:{ es: "Cayo Coco", en: "Cayo Coco", cat: "ga", pt: [22.48, -78.47], zoom: 11, parent: "cuba" },
    romano:   { es: "Cayo Romano", en: "Cayo Romano", cat: "ga", pt: [22.08, -77.85], zoom: 10, parent: "cuba" },
    reina:    { es: "Jardines de la Reina", en: "Jardines de la Reina", cat: "ga", pt: [20.80, -78.90], zoom: 9, parent: "cuba" },
    juventud: { es: "Isla de la Juventud", en: "Isla de la Juventud", cat: "ga", pt: [21.70, -82.82], zoom: 9, parent: "cuba" },
    jamaica:  { es: "Jamaica", en: "Jamaica", cat: "ga", pt: [18.15, -77.3], zoom: 8 },
    cayman:   { es: "Islas Caimán", en: "Cayman Islands", cat: "ga", pt: [19.5, -80.6], zoom: 8 },
    grandcayman:{ es: "Gran Caimán", en: "Grand Cayman", cat: "ga", pt: [19.32, -81.25], zoom: 11, parent: "cayman" },
    caymanbrac:{ es: "Caimán Brac", en: "Cayman Brac", cat: "ga", pt: [19.72, -79.80], zoom: 11, parent: "cayman" },
    littlecayman:{ es: "Pequeño Caimán", en: "Little Cayman", cat: "ga", pt: [19.69, -80.05], zoom: 11, parent: "cayman" },
    haiti:    { es: "Haití", en: "Haiti", cat: "ga", pt: [19.0, -72.4], zoom: 7, main: true },
    dominicana:{ es: "República Dominicana", en: "Dominican Republic", cat: "ga", pt: [18.8, -70.2], zoom: 7 },
    puertorico:{ es: "Puerto Rico", en: "Puerto Rico", cat: "ga", pt: [18.22, -66.5], zoom: 8, main: true },
    tortue:   { es: "Isla de la Tortuga", en: "Tortuga Island", cat: "ga", pt: [20.05, -72.78], zoom: 11, parent: "haiti" },
    gonave:   { es: "Isla de la Gonâve", en: "Île de la Gonâve", cat: "ga", pt: [18.85, -73.05], zoom: 10, parent: "haiti" },
    vieques:  { es: "Vieques", en: "Vieques", cat: "ga", pt: [18.12, -65.44], zoom: 11, parent: "puertorico" },
    culebra:  { es: "Culebra", en: "Culebra", cat: "ga", pt: [18.31, -65.29], zoom: 12, parent: "puertorico" },
    mona:     { es: "Isla de Mona", en: "Mona Island", cat: "ga", pt: [18.08, -67.89], zoom: 12, parent: "puertorico" },

    bahamas:  { es: "Bahamas", en: "Bahamas", cat: "lu", pt: [24.25, -76.0], zoom: 6 },
    grandbahama:{ es: "Gran Bahama", en: "Grand Bahama", cat: "lu", pt: [26.65, -78.4], zoom: 9, parent: "bahamas" },
    abaco:    { es: "Ábaco", en: "Abaco", cat: "lu", pt: [26.4, -77.2], zoom: 9, parent: "bahamas" },
    andros:   { es: "Andros", en: "Andros", cat: "lu", pt: [24.4, -78.0], zoom: 8, parent: "bahamas" },
    newprovidence:{ es: "Nueva Providencia", en: "New Providence", cat: "lu", pt: [25.04, -77.35], zoom: 11, parent: "bahamas" },
    eleuthera:{ es: "Eleuthera", en: "Eleuthera", cat: "lu", pt: [25.2, -76.2], zoom: 9, parent: "bahamas" },
    bimini:   { es: "Bimini", en: "Bimini", cat: "lu", pt: [25.73, -79.27], zoom: 10, parent: "bahamas" },
    exuma:    { es: "Exuma", en: "Exuma", cat: "lu", pt: [23.57, -75.87], zoom: 9, parent: "bahamas" },
    catisland:{ es: "Cat Island", en: "Cat Island", cat: "lu", pt: [24.4, -75.5], zoom: 9, parent: "bahamas" },
    longisland:{ es: "Long Island", en: "Long Island", cat: "lu", pt: [23.27, -75.09], zoom: 9, parent: "bahamas" },
    crooked:  { es: "Crooked Island", en: "Crooked Island", cat: "lu", pt: [22.75, -74.2], zoom: 10, parent: "bahamas" },
    acklins:  { es: "Acklins", en: "Acklins", cat: "lu", pt: [22.45, -73.96], zoom: 10, parent: "bahamas" },
    mayaguana:{ es: "Mayaguana", en: "Mayaguana", cat: "lu", pt: [22.38, -72.95], zoom: 10, parent: "bahamas" },
    littleinagua:{ es: "Pequeña Inagua", en: "Little Inagua", cat: "lu", pt: [21.48, -73.00], zoom: 11, parent: "bahamas" },
    inagua:   { es: "Gran Inagua", en: "Great Inagua", cat: "lu", pt: [21.13, -73.33], zoom: 9, parent: "bahamas" },
    sansalvador:{ es: "San Salvador", en: "San Salvador", cat: "lu", pt: [24.05, -74.48], zoom: 11, parent: "bahamas" },
    turks:    { es: "Islas Turcas y Caicos", en: "Turks and Caicos", cat: "lu", pt: [21.75, -71.8], zoom: 8 },
    westcaicos:{ es: "Caicos del Oeste", en: "West Caicos", cat: "lu", pt: [21.66, -72.47], zoom: 11, parent: "turks" },
    northcaicos:{ es: "Caicos del Norte", en: "North Caicos", cat: "lu", pt: [21.88, -71.97], zoom: 11, parent: "turks" },
    middlecaicos:{ es: "Caicos del Medio", en: "Middle Caicos", cat: "lu", pt: [21.80, -71.75], zoom: 11, parent: "turks" },
    eastcaicos:{ es: "Caicos del Este", en: "East Caicos", cat: "lu", pt: [21.70, -71.50], zoom: 11, parent: "turks" },
    southcaicos:{ es: "Caicos del Sur", en: "South Caicos", cat: "lu", pt: [21.52, -71.52], zoom: 12, parent: "turks" },
    saltcay:  { es: "Salt Cay", en: "Salt Cay", cat: "lu", pt: [21.33, -71.20], zoom: 13, parent: "turks" },
    providenciales:{ es: "Providenciales", en: "Providenciales", cat: "lu", pt: [21.78, -72.27], zoom: 11, parent: "turks" },
    grandturk:{ es: "Gran Turca", en: "Grand Turk", cat: "lu", pt: [21.47, -71.14], zoom: 12, parent: "turks" },

    usvi:     { es: "Islas Vírgenes de los Estados Unidos", en: "U.S. Virgin Islands", cat: "lw", pt: [18.05, -64.85], zoom: 9 },
    stthomas: { es: "Santo Tomás", en: "St. Thomas", cat: "lw", pt: [18.34, -64.93], zoom: 11, parent: "usvi" },
    stjohn:   { es: "San Juan", en: "St. John", cat: "lw", pt: [18.33, -64.74], zoom: 11, parent: "usvi" },
    stcroix:  { es: "Santa Cruz", en: "St. Croix", cat: "lw", pt: [17.73, -64.75], zoom: 10, parent: "usvi" },
    bvi:      { es: "Islas Vírgenes Británicas", en: "British Virgin Islands", cat: "lw", pt: [18.5, -64.5], zoom: 10 },
    tortola:  { es: "Tórtola", en: "Tortola", cat: "lw", pt: [18.43, -64.62], zoom: 11, parent: "bvi" },
    virgingorda:{ es: "Virgen Gorda", en: "Virgin Gorda", cat: "lw", pt: [18.48, -64.40], zoom: 11, parent: "bvi" },
    anegada:  { es: "Anegada", en: "Anegada", cat: "lw", pt: [18.73, -64.33], zoom: 11, parent: "bvi" },
    jostvandyke:{ es: "Jost Van Dyke", en: "Jost Van Dyke", cat: "lw", pt: [18.45, -64.75], zoom: 12, parent: "bvi" },
    anguilla: { es: "Anguila", en: "Anguilla", cat: "lw", pt: [18.22, -63.05], zoom: 11 },
    stmartin: { es: "San Martín", en: "St. Martin", cat: "lw", pt: [18.08, -63.05], zoom: 12 },
    sintmaarten:{ es: "Sint Maarten", en: "Sint Maarten", cat: "lw", pt: [18.03, -63.07], zoom: 12 },
    stbarth:  { es: "San Bartolomé", en: "St. Barthélemy", cat: "lw", pt: [17.90, -62.83], zoom: 12 },
    saba:     { es: "Saba", en: "Saba", cat: "lw", pt: [17.63, -63.24], zoom: 12 },
    statia:   { es: "Sint Eustatius", en: "Sint Eustatius", cat: "lw", pt: [17.49, -62.98], zoom: 12 },
    stkitts:  { es: "San Cristóbal y Nieves", en: "St. Kitts and Nevis", cat: "lw", pt: [17.25, -62.68], zoom: 10 },
    kitts:    { es: "San Cristóbal (St. Kitts)", en: "St. Kitts", cat: "lw", pt: [17.33, -62.75], zoom: 11, parent: "stkitts" },
    nevis:    { es: "Nieves (Nevis)", en: "Nevis", cat: "lw", pt: [17.15, -62.58], zoom: 12, parent: "stkitts" },
    antigua:  { es: "Antigua y Barbuda", en: "Antigua and Barbuda", cat: "lw", pt: [17.35, -61.8], zoom: 9 },
    antiguaisl:{ es: "Antigua", en: "Antigua", cat: "lw", pt: [17.08, -61.80], zoom: 11, parent: "antigua" },
    barbuda:  { es: "Barbuda", en: "Barbuda", cat: "lw", pt: [17.63, -61.80], zoom: 11, parent: "antigua" },
    montserrat:{ es: "Montserrat", en: "Montserrat", cat: "lw", pt: [16.74, -62.19], zoom: 12 },
    guadeloupe:{ es: "Guadalupe", en: "Guadeloupe", cat: "lw", pt: [16.15, -61.45], zoom: 9, main: true },
    basseterre:{ es: "Basse-Terre", en: "Basse-Terre", cat: "lw", pt: [16.13, -61.67], zoom: 11, parent: "guadeloupe" },
    grandeterre:{ es: "Grande-Terre", en: "Grande-Terre", cat: "lw", pt: [16.30, -61.43], zoom: 11, parent: "guadeloupe" },
    mariegalante:{ es: "María Galante (Marie-Galante)", en: "Marie-Galante", cat: "lw", pt: [15.94, -61.27], zoom: 11, parent: "guadeloupe" },
    saintes:  { es: "Les Saintes", en: "Les Saintes", cat: "lw", pt: [15.86, -61.61], zoom: 12, parent: "guadeloupe" },
    desirade: { es: "La Désirade", en: "La Désirade", cat: "lw", pt: [16.32, -61.05], zoom: 12, parent: "guadeloupe" },

    dominica: { es: "Dominica", en: "Dominica", cat: "ww", pt: [15.42, -61.35], zoom: 10 },
    martinique:{ es: "Martinica", en: "Martinique", cat: "ww", pt: [14.64, -61.02], zoom: 10 },
    stlucia:  { es: "Santa Lucía", en: "St. Lucia", cat: "ww", pt: [13.91, -60.98], zoom: 10 },
    svg:      { es: "San Vicente y las Granadinas", en: "St. Vincent and the Grenadines", cat: "ww", pt: [12.95, -61.25], zoom: 9 },
    stvincent:{ es: "San Vicente", en: "St. Vincent", cat: "ww", pt: [13.25, -61.20], zoom: 11, parent: "svg" },
    bequia:   { es: "Bequia", en: "Bequia", cat: "ww", pt: [13.01, -61.23], zoom: 12, parent: "svg" },
    mustique: { es: "Mustique", en: "Mustique", cat: "ww", pt: [12.88, -61.18], zoom: 12, parent: "svg" },
    canouan:  { es: "Canouan", en: "Canouan", cat: "ww", pt: [12.71, -61.33], zoom: 12, parent: "svg" },
    union:    { es: "Union Island", en: "Union Island", cat: "ww", pt: [12.60, -61.43], zoom: 12, parent: "svg" },
    grenada:  { es: "Granada", en: "Grenada", cat: "ww", pt: [12.12, -61.68], zoom: 10, main: true },
    carriacou:{ es: "Carriacou", en: "Carriacou", cat: "ww", pt: [12.48, -61.45], zoom: 12, parent: "grenada" },
    petitemartinique:{ es: "Petite Martinique", en: "Petite Martinique", cat: "ww", pt: [12.53, -61.38], zoom: 13, parent: "grenada" },
    barbados: { es: "Barbados", en: "Barbados", cat: "ww", pt: [13.19, -59.54], zoom: 10 },
    trinidad: { es: "Trinidad y Tobago", en: "Trinidad and Tobago", cat: "ww", pt: [10.8, -61.1], zoom: 8 },
    trinidadisl:{ es: "Trinidad", en: "Trinidad", cat: "ww", pt: [10.45, -61.25], zoom: 9, parent: "trinidad" },
    tobago:   { es: "Tobago", en: "Tobago", cat: "ww", pt: [11.23, -60.67], zoom: 11, parent: "trinidad" },

    monjes:   { es: "Los Monjes", en: "Los Monjes", cat: "la", pt: [12.37, -70.90], zoom: 12 },
    aruba:    { es: "Aruba", en: "Aruba", cat: "la", pt: [12.52, -69.97], zoom: 11 },
    curacao:  { es: "Curazao", en: "Curaçao", cat: "la", pt: [12.17, -68.99], zoom: 10 },
    bonaire:  { es: "Bonaire", en: "Bonaire", cat: "la", pt: [12.18, -68.25], zoom: 11 },
    aves:     { es: "Las Aves", en: "Las Aves", cat: "la", pt: [11.98, -67.55], zoom: 10 },
    roques:   { es: "Los Roques", en: "Los Roques", cat: "la", pt: [11.85, -66.75], zoom: 10 },
    orchila:  { es: "La Orchila", en: "La Orchila", cat: "la", pt: [11.80, -66.18], zoom: 11 },
    tortuga:  { es: "La Tortuga", en: "La Tortuga", cat: "la", pt: [10.93, -65.32], zoom: 11 },
    blanquilla:{ es: "La Blanquilla", en: "La Blanquilla", cat: "la", pt: [11.85, -64.60], zoom: 11 },
    hermanos: { es: "Los Hermanos", en: "Los Hermanos", cat: "la", pt: [11.78, -64.42], zoom: 11 },
    nuevaesparta:{ es: "Nueva Esparta", en: "Nueva Esparta", cat: "la", pt: [10.95, -64.0], zoom: 9 },
    margarita:{ es: "Margarita", en: "Margarita", cat: "la", pt: [11.0, -63.9], zoom: 10, parent: "nuevaesparta" },
    coche:    { es: "Coche", en: "Coche", cat: "la", pt: [10.78, -63.98], zoom: 12, parent: "nuevaesparta" },
    cubagua:  { es: "Cubagua", en: "Cubagua", cat: "la", pt: [10.82, -64.18], zoom: 12, parent: "nuevaesparta" },
    testigos: { es: "Los Testigos", en: "Los Testigos", cat: "la", pt: [11.38, -63.12], zoom: 12 },

    bermuda:  { es: "Bermudas", en: "Bermuda", cat: "at", pt: [32.31, -64.75], zoom: 10 },
    florida:  { es: "Península de Florida (Estados Unidos)", en: "Florida Peninsula (United States)", cat: "at", pt: [27.8, -81.7], zoom: 6, main: true },
    keybiscayne:{ es: "Cayo Vizcaíno", en: "Key Biscayne", cat: "at", pt: [25.69, -80.16], zoom: 12, parent: "florida" },
    elliott:  { es: "Elliott Key", en: "Elliott Key", cat: "at", pt: [25.45, -80.20], zoom: 12, parent: "florida" },
    keys:     { es: "Cayos de la Florida", en: "Florida Keys", cat: "at", pt: [24.80, -81.65], zoom: 8 },
    keylargo: { es: "Key Largo", en: "Key Largo", cat: "at", pt: [25.10, -80.43], zoom: 11, parent: "keys" },
    islamorada:{ es: "Islamorada", en: "Islamorada", cat: "at", pt: [24.92, -80.63], zoom: 11, parent: "keys" },
    marathon: { es: "Marathon", en: "Marathon", cat: "at", pt: [24.71, -81.09], zoom: 12, parent: "keys" },
    bigpine:  { es: "Big Pine Key", en: "Big Pine Key", cat: "at", pt: [24.67, -81.36], zoom: 12, parent: "keys" },
    keywest:  { es: "Cayo Hueso", en: "Key West", cat: "at", pt: [24.56, -81.78], zoom: 12, parent: "keys" },
    drytortugas:{ es: "Dry Tortugas", en: "Dry Tortugas", cat: "at", pt: [24.63, -82.87], zoom: 11, parent: "keys" }
  };

  CITIES.forEach(([key, name, lat, lng]) => {
    const n = typeof name === "string" ? { es: name, en: name } : name;
    PLACES[key] = { es: n.es, en: n.en, cat: "city", pt: [lat, lng], zoom: 11 };
  });

  // Names as written on the page (either language) -> place key
  const NAMES = {
    "yucatán": "mexico", "mexico": "mexico", "belize": "belize", "guatemala": "guatemala", "honduras": "honduras",
    "el salvador": "salvador", "nicaragua": "nicaragua", "costa rica": "costarica", "panamá": "panama",
    "colombia": "colombia", "venezuela": "venezuela", "guyana": "guyana", "suriname": "suriname",
    "guyane française / french guiana": "guyane", "amapá": "amapa",
    "cozumel": "cozumel", "isla mujeres": "mujeres", "wild cane cay": "wildcane", "belizean cays and atolls": "belizecays", "caye caulker": "cayecaulker", "st. george's caye": "stgeorgescaye", "lighthouse reef": "lighthouse", "south water caye": "southwater", "glover's reef": "glovers", "snake cayes": "snakecayes", "sapodilla cayes": "sapodilla", "banco chinchorro": "chinchorro", "ambergris caye": "ambergris", "turneffe atoll": "turneffe",
    "bay islands / islas de la bahía": "bay", "utila": "utila", "roatán": "roatan", "guanaja": "guanaja", "cayos cochinos": "cochinos", "swan islands": "swan",
    "bocas del toro": "bocas", "isla colón": "colon", "bastimentos": "bastimentos", "isla carenero": "carenero", "isla solarte": "solarte", "isla san cristóbal": "sancristobalpa", "isla popa": "popa", "cayo agua": "cayoagua", "cayos zapatilla": "zapatilla", "isla escudo de veraguas": "escudo", "san blas islands / archipiélago de san blas": "sanblas", "colombian caribbean coastal islands / islas costeras del caribe colombiano": "colcoast", "islas del rosario": "rosario", "archipiélago de san bernardo": "sanbernardo", "isla fuerte": "islafuerte", "isla tortuguilla": "tortuguilla", "rama cay": "ramacay", "frenchman's caye": "frenchmans",
    "miskito cays / cayos miskitos": "miskitocays", "pearl cays / cayos perlas": "pearlcays", "corn islands": "corn",
    "great corn island": "greatcorn", "little corn island": "littlecorn", "san andrés": "sanandres",
    "providencia y santa catalina": "providencia",
    "cuba": "cuba", "isla de la juventud": "juventud", "archipiélago de los colorados": "colorados", "archipiélago de los canarreos": "canarreos", "cayo largo": "cayolargo", "archipiélago de sabana-camagüey": "sabanacam", "jardines del rey": "sabanacam", "cayo santa maría": "santamaria", "cayo guillermo": "guillermo", "cayo coco": "cayococo", "cayo romano": "romano", "jardines de la reina": "reina", "jamaica": "jamaica", "cayman islands": "cayman", "grand cayman": "grandcayman",
    "cayman brac": "caymanbrac", "little cayman": "littlecayman", "haití / ayiti": "haiti",
    "república dominicana": "dominicana", "puerto rico": "puertorico", "île de la gonâve": "gonave", "île de la tortue": "tortue", "vieques": "vieques", "culebra": "culebra", "mona": "mona",
    "bahamas": "bahamas", "grand bahama": "grandbahama", "abaco": "abaco", "andros": "andros",
    "new providence": "newprovidence", "eleuthera": "eleuthera", "san salvador": "sansalvador", "bimini": "bimini", "exuma": "exuma", "cat island": "catisland", "long island": "longisland", "crooked island": "crooked", "acklins": "acklins", "mayaguana": "mayaguana", "great inagua": "inagua", "little inagua": "littleinagua",
    "turks and caicos": "turks", "providenciales": "providenciales", "grand turk": "grandturk", "west caicos": "westcaicos", "north caicos": "northcaicos", "middle caicos": "middlecaicos", "east caicos": "eastcaicos", "south caicos": "southcaicos", "salt cay": "saltcay",
    "u.s. virgin islands": "usvi", "st. thomas": "stthomas", "st. john": "stjohn", "st. croix": "stcroix",
    "british virgin islands": "bvi", "tortola": "tortola", "virgin gorda": "virgingorda", "anegada": "anegada",
    "jost van dyke": "jostvandyke", "anguilla": "anguilla", "st. martin": "stmartin", "sint maarten": "sintmaarten",
    "st. barthélemy": "stbarth", "saba": "saba", "sint eustatius": "statia", "st. kitts and nevis": "stkitts",
    "antigua and barbuda": "antigua", "montserrat": "montserrat", "guadeloupe": "guadeloupe",
    "basse-terre": "basseterre", "grande-terre": "grandeterre", "marie-galante": "mariegalante",
    "les saintes": "saintes", "la désirade": "desirade",
    "dominica": "dominica", "martinique": "martinique", "st. lucia": "stlucia",
    "st. vincent and the grenadines": "svg", "st. vincent": "stvincent", "bequia": "bequia", "mustique": "mustique",
    "canouan": "canouan", "union island": "union", "grenada": "grenada", "carriacou": "carriacou",
    "petite martinique": "petitemartinique", "barbados": "barbados", "trinidad and tobago": "trinidad",
    "los monjes": "monjes", "archipiélago de los monjes": "monjes", "aruba": "aruba", "curaçao": "curacao", "bonaire": "bonaire", "las aves": "aves", "los roques": "roques",
    "la orchila": "orchila", "la tortuga": "tortuga", "la blanquilla": "blanquilla", "los hermanos": "hermanos", "nueva esparta": "nuevaesparta",
    "margarita": "margarita", "coche": "coche", "cubagua": "cubagua", "los testigos": "testigos",
    "bermuda": "bermuda", "florida": "florida", "florida keys": "keys", "key largo": "keylargo", "islamorada": "islamorada", "marathon": "marathon", "big pine key": "bigpine", "key west": "keywest", "dry tortugas": "drytortugas", "key biscayne": "keybiscayne", "elliott key": "elliott"
  };

  const box = document.getElementById("caribe-map");
  const panel = document.getElementById("escala-caribe");
  if (!box || !panel || !window.L) return;

  const norm = s => s.replace(/\s+/g, " ").trim().toLowerCase();
  const label = p => `<span data-lang="es">${p.es}</span><span data-lang="en">${p.en}</span>`;

  let map = null;
  const markers = {};

  function build() {
    map = L.map(box, { scrollWheelZoom: false, worldCopyJump: true }).setView([17.5, -74], 4);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 14,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    // Click the map to enable scroll-zoom (so the page still scrolls past it)
    map.on("click", () => map.scrollWheelZoom.enable());
    map.on("mouseout", () => map.scrollWheelZoom.disable());

    const cityLayer = L.layerGroup().addTo(map);
    Object.entries(PLACES).forEach(([key, p]) => {
      const c = CATS[p.cat];
      if (p.cat === "city") {
        const m = L.circleMarker(p.pt, { radius: 3.5, color: "#ffffff", weight: 1, fillColor: c.color, fillOpacity: 1 })
          .addTo(cityLayer);
        m.bindPopup(`<strong>${label(p)}</strong><br><span class="map-pop-cat">${label(c)}</span>`);
        m.bindTooltip(label(p), { direction: "top", offset: [0, -4] });
        markers[key] = m;
        return;
      }
      // a faded, smaller dot marks a true archipelago whose islands have their own markers;
      // a name that is also its main island (main: true, e.g. Cuba, Puerto Rico) stays solid
      const isGroup = !p.main && Object.values(PLACES).some(q => q.parent === key);
      const m = L.circleMarker(p.pt, {
        radius: p.home ? 8 : p.parent ? 5 : isGroup ? 4 : 7,
        color: p.home ? "#1b1b1b" : "#ffffff", weight: p.home ? 2.5 : 1.5,
        fillColor: c.color, fillOpacity: isGroup ? 0.35 : 0.95
      }).addTo(map);
      const parent = p.parent ? PLACES[p.parent] : null;
      m.bindPopup(`<strong>${label(p)}</strong>` +
        (parent ? `<br><span class="map-pop-sub">${label(parent)}</span>` : "") +
        `<br><span class="map-pop-cat" style="color:${c.color}">${label(c)}</span>`);
      m.bindTooltip(label(p), { direction: "top", offset: [0, -6] });
      markers[key] = m;
    });

    // Legend
    const legend = L.control({ position: "bottomleft" });
    legend.onAdd = () => {
      const d = L.DomUtil.create("div", "map-legend");
      d.innerHTML = Object.values(CATS).map(c =>
        `<div><i style="background:${c.color}"></i>${label(c)}</div>`).join("");
      L.DomEvent.disableClickPropagation(d);
      return d;
    };
    legend.addTo(map);

    // Toggle for the cities layer
    L.control.layers(null, { [`<span data-lang="es">Ciudades y pueblos</span><span data-lang="en">Cities and towns</span>`]: cityLayer },
      { collapsed: false, position: "topright" }).addTo(map);
  }

  function ensure() {
    if (panel.hidden) return;
    if (!map) build(); else map.invalidateSize();
  }

  function go(key, scroll = true) {
    const p = PLACES[key];
    if (!p) return;
    ensure();
    if (scroll) box.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      map.invalidateSize();
      map.flyTo(p.pt, p.zoom, { duration: 1.2 });
      map.once("moveend", () => markers[key].openPopup());
    }, 350);
  }

  // Short names for list chips where the map label is longer (otherwise the map label is used)
  const CHIP = {
    mexico: { es: "Península de Yucatán", en: "Yucatán Peninsula" },
    florida: { es: "Península de Florida", en: "Florida Peninsula" },
    amapa: { es: "Amapá", en: "Amapá" },
    wildcane: { es: "Wild Cane Cay", en: "Wild Cane Cay" },
    sabanacam: { es: "Jardines del Rey", en: "Jardines del Rey" },
    tortue: { es: "Isla de la Tortuga", en: "Tortuga Island" },
    kitts: { es: "San Cristóbal", en: "St. Kitts" },
    nevis: { es: "Nieves", en: "Nevis" },
    mariegalante: { es: "María Galante", en: "Marie-Galante" },
    sansalvador: { es: "San Salvador", en: "San Salvador" }
  };
  // Chip text in both languages (keeps bold, e.g. for the Corn Islands)
  function chipLabel(key, original) {
    const p = CHIP[key] || PLACES[key];
    const l = label(p);
    return /<strong>/.test(original) ? `<strong>${l}</strong>` : l;
  }

  // Turn list items (and island names in parentheses) into buttons that fly the map
  function makeBtn(text, key, scroll = true) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "place-link"; b.dataset.place = key;
    b.innerHTML = text;
    b.title = "Ver en el mapa / Show on map";
    b.addEventListener("click", () => go(key, scroll));
    return b;
  }

  // A list item written "Name (Island A, Island B)" shows only "Name"; clicking it flies the map
  // there and opens a row below with the individual islands, each also clickable.
  document.querySelectorAll("#caribe ul.aka > li").forEach(li => {
    // A trailing <span class="note"> (e.g. "(United States)") is kept as plain text after the name
    const note = li.querySelector(":scope > .note");
    if (note) note.remove();
    const html = li.innerHTML.trim();
    const m = html.match(/^(.*?)(\s*\((.*)\))?\s*$/s);
    const mainHtml = m[1];
    const mainKey = NAMES[norm(mainHtml.replace(/<[^>]+>/g, ""))];
    if (!mainKey) { if (note) li.append(" ", note); return; }
    const subs = m[3] ? m[3].split(/\s*,\s*/) : [];
    const isChain = subs.length && subs.every(s => NAMES[norm(s)]);
    li.innerHTML = "";
    const main = makeBtn(chipLabel(mainKey, mainHtml), mainKey, !isChain);   // a chain name opens its islands instead of jumping to the map
    li.appendChild(main);
    if (note) li.append(" ", note);
    if (m[3] && !isChain) {
      li.appendChild(document.createTextNode(" (" + m[3] + ")"));   // e.g. México (Yucatán)
      return;
    }
    if (!isChain) return;
    li.classList.add("has-subs");
    main.setAttribute("aria-expanded", "false");
    const row = document.createElement("li");
    row.className = "aka-subs"; row.hidden = true;
    subs.forEach(s => row.appendChild(makeBtn(chipLabel(NAMES[norm(s)], s), NAMES[norm(s)])));
    li.after(row);
    main.addEventListener("click", () => {
      const open = row.hidden;
      // close any other open row in this list
      li.parentElement.querySelectorAll(":scope > li.aka-subs").forEach(r => {
        r.hidden = true; r.previousElementSibling.querySelector("button").setAttribute("aria-expanded", "false");
        r.previousElementSibling.classList.remove("open");
      });
      row.hidden = !open; li.classList.toggle("open", open);
      main.setAttribute("aria-expanded", String(open));
    });
  });

  // Build when the tab is shown (the map cannot measure itself while hidden)
  new MutationObserver(ensure).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
  ensure();
})();
