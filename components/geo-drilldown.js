// Drill-down hierarchy for the case-study GeoMap. Maps each marker
// label → the finer-grained places it "explodes" into as the user
// zooms in. Each child is [name, lon, lat]. Regions expand into real
// cities; cities expand into real neighbourhoods. Anything without an
// entry here falls back to procedurally-generated street addresses, so
// every bubble can be drilled all the way down to a street-level point
// — mirroring how TapScan resolves engagement down to the address.
window.TS_GEO_CHILDREN = {
  // ── US / North-America regions → cities ──────────────────────
  "Northeast":   [["New York",-74.0,40.71],["Boston",-71.06,42.36],["Philadelphia",-75.16,39.95],["Pittsburgh",-79.99,40.44],["Baltimore",-76.61,39.29],["Hartford",-72.68,41.76],["Providence",-71.41,41.82]],
  "Midwest":     [["Chicago",-87.63,41.88],["Detroit",-83.05,42.33],["Minneapolis",-93.27,44.98],["Columbus",-82.99,39.96],["Indianapolis",-86.16,39.77],["Milwaukee",-87.91,43.04],["Kansas City",-94.58,39.10],["St. Louis",-90.20,38.63]],
  "Southeast":   [["Atlanta",-84.39,33.75],["Charlotte",-80.84,35.23],["Miami",-80.19,25.76],["Nashville",-86.78,36.16],["Tampa",-82.46,27.95],["Raleigh",-78.64,35.78],["Jacksonville",-81.66,30.33],["New Orleans",-90.07,29.95]],
  "Southwest":   [["Phoenix",-112.07,33.45],["Las Vegas",-115.14,36.17],["Albuquerque",-106.61,35.08],["Tucson",-110.93,32.22],["El Paso",-106.49,31.76],["Oklahoma City",-97.52,35.47],["Dallas",-96.80,32.78],["Houston",-95.37,29.76],["San Antonio",-98.49,29.42],["Austin",-97.74,30.27]],
  "West":        [["Los Angeles",-118.24,34.05],["San Francisco",-122.42,37.77],["Sacramento",-121.49,38.58],["San Diego",-117.16,32.72],["Portland",-122.68,45.52],["Seattle",-122.33,47.61],["Salt Lake City",-111.89,40.76]],
  "Mountain":    [["Denver",-104.99,39.74],["Salt Lake City",-111.89,40.76],["Boise",-116.20,43.62],["Colorado Springs",-104.82,38.83],["Tucson",-110.93,32.22],["Albuquerque",-106.61,35.08],["Las Vegas",-115.14,36.17]],
  "South":       [["Dallas",-96.80,32.78],["Houston",-95.37,29.76],["San Antonio",-98.49,29.42],["Austin",-97.74,30.27],["Oklahoma City",-97.52,35.47],["New Orleans",-90.07,29.95],["Memphis",-90.05,35.15]],
  "Pacific NW":  [["Seattle",-122.33,47.61],["Portland",-122.68,45.52],["Vancouver",-123.12,49.28],["Spokane",-117.43,47.66],["Tacoma",-122.44,47.25],["Eugene",-123.09,44.05]],
  "California":  [["Los Angeles",-118.24,34.05],["San Francisco",-122.42,37.77],["San Diego",-117.16,32.72],["Sacramento",-121.49,38.58],["Fresno",-119.77,36.74],["San Jose",-121.89,37.34],["Oakland",-122.27,37.80]],
  "Texas":       [["Houston",-95.37,29.76],["Dallas",-96.80,32.78],["Austin",-97.74,30.27],["San Antonio",-98.49,29.42],["Fort Worth",-97.33,32.75],["El Paso",-106.49,31.76],["Corpus Christi",-97.40,27.80]],
  "Great Lakes": [["Chicago",-87.63,41.88],["Detroit",-83.05,42.33],["Cleveland",-81.69,41.50],["Toronto",-79.38,43.65],["Milwaukee",-87.91,43.04],["Indianapolis",-86.16,39.77],["Cincinnati",-84.51,39.10]],
  "Ontario / QC":[["Toronto",-79.38,43.65],["Montréal",-73.57,45.50],["Ottawa",-75.70,45.42],["Québec City",-71.21,46.81],["Hamilton",-79.87,43.26],["Mississauga",-79.65,43.59],["Laval",-73.75,45.57]],

  // ── UK regions → cities ──────────────────────────────────────
  "London / SE": [["London",-0.13,51.51],["Brighton",-0.14,50.82],["Croydon",-0.10,51.37],["Reading",-0.97,51.45]],
  "Midlands":    [["Birmingham",-1.90,52.48],["Nottingham",-1.15,52.95],["Leicester",-1.13,52.64],["Coventry",-1.51,52.41]],
  "North West":  [["Manchester",-2.24,53.48],["Liverpool",-2.99,53.41],["Preston",-2.70,53.76],["Bolton",-2.43,53.58]],
  "Yorkshire":   [["Leeds",-1.55,53.80],["Sheffield",-1.47,53.38],["Bradford",-1.75,53.79],["Hull",-0.34,53.74]],
  "Scotland":    [["Edinburgh",-3.19,55.95],["Glasgow",-4.25,55.86],["Aberdeen",-2.10,57.15],["Dundee",-2.97,56.46]],
  "South West":  [["Bristol",-2.59,51.45],["Exeter",-3.53,50.72],["Plymouth",-4.14,50.38],["Bath",-2.36,51.38]],
  "Wales":       [["Cardiff",-3.18,51.48],["Swansea",-3.94,51.62],["Newport",-3.00,51.59],["Wrexham",-3.00,53.05]],

  // ── Cities → neighbourhoods ──────────────────────────────────
  "New York":    [["Manhattan",-73.97,40.78],["Brooklyn",-73.95,40.65],["Queens",-73.79,40.73],["The Bronx",-73.87,40.84]],
  "Los Angeles": [["Downtown LA",-118.24,34.04],["Hollywood",-118.33,34.10],["Santa Monica",-118.49,34.02],["Pasadena",-118.13,34.15]],
  "London":      [["Westminster",-0.13,51.50],["Camden",-0.14,51.54],["Shoreditch",-0.08,51.53],["Greenwich",0.0,51.48]],
  "Berlin":      [["Mitte",13.40,52.52],["Kreuzberg",13.40,52.50],["Charlottenburg",13.30,52.51],["Prenzlauer Berg",13.42,52.54]],
  "Tokyo":       [["Shinjuku",139.70,35.69],["Shibuya",139.70,35.66],["Ginza",139.76,35.67],["Ueno",139.78,35.71]],
  "Sydney":      [["CBD",151.21,-33.87],["Bondi",151.27,-33.89],["Parramatta",151.00,-33.82],["Manly",151.29,-33.80]],
  "São Paulo":   [["Centro",-46.63,-23.55],["Pinheiros",-46.69,-23.56],["Vila Mariana",-46.63,-23.59],["Moema",-46.66,-23.60]],
  "Mumbai":      [["Colaba",72.83,18.91],["Bandra",72.84,19.06],["Andheri",72.85,19.12],["Dadar",72.84,19.02]],
  "Seattle":     [["Capitol Hill",-122.32,47.62],["Ballard",-122.38,47.67],["Downtown",-122.33,47.60],["Fremont",-122.35,47.65]],
  "Denver":      [["LoDo",-104.99,39.75],["Cherry Creek",-104.95,39.72],["Highlands",-105.01,39.76],["Capitol Hill",-104.97,39.73]],
  "Austin":      [["Downtown",-97.74,30.27],["South Congress",-97.75,30.25],["East Austin",-97.71,30.26],["The Domain",-97.72,30.40]],
  "Chicago":     [["The Loop",-87.63,41.88],["Lincoln Park",-87.65,41.92],["Wicker Park",-87.67,41.91],["Hyde Park",-87.59,41.79]],
  "Miami":       [["Brickell",-80.19,25.76],["Wynwood",-80.20,25.80],["South Beach",-80.13,25.78],["Coral Gables",-80.27,25.72]],
  "Boston":      [["Back Bay",-71.08,42.35],["Cambridge",-71.11,42.37],["Seaport",-71.04,42.35],["Fenway",-71.10,42.34]],
  "Charlotte":   [["Uptown",-80.84,35.23],["NoDa",-80.81,35.25],["South End",-80.86,35.21],["Ballantyne",-80.85,35.06]],
  "Toronto":     [["Downtown",-79.38,43.65],["Scarborough",-79.26,43.77],["North York",-79.41,43.77],["Etobicoke",-79.55,43.66]],
  "Montréal":    [["Ville-Marie",-73.57,45.50],["Le Plateau",-73.58,45.52],["Verdun",-73.57,45.46],["Laval",-73.75,45.57]],
  "Vancouver":   [["Downtown",-123.12,49.28],["Kitsilano",-123.16,49.27],["Burnaby",-122.98,49.25],["Richmond",-123.13,49.17]],
  "Calgary":     [["Downtown",-114.07,51.05],["Beltline",-114.07,51.04],["Kensington",-114.09,51.05],["Bridgeland",-114.04,51.06]],
  "Ottawa":      [["Centretown",-75.70,45.42],["ByWard",-75.69,45.43],["Kanata",-75.90,45.30],["Nepean",-75.74,45.35]],
  "Halifax":     [["Downtown",-63.58,44.65],["Dartmouth",-63.57,44.67],["Bedford",-63.66,44.73],["Clayton Park",-63.65,44.66]],
};

// When a map's source markers are CITY-level (e.g. the Global, Canada and
// some US maps), we synthesise a higher "region" tier above them for the
// overview, so level-0 is never an individual city. This maps each such
// source city → the region label it rolls up into. Region bubble position
// is the centroid of its child cities, so no coordinates are needed here.
window.TS_CITY_REGION = {
  // Global → country
  "New York": "United States", "Los Angeles": "United States",
  "London": "United Kingdom", "Berlin": "Germany", "Tokyo": "Japan",
  "Sydney": "Australia", "São Paulo": "Brazil", "Mumbai": "India",
  // Canada → province
  "Toronto": "Ontario", "Ottawa": "Ontario", "Montréal": "Québec",
  "Vancouver": "British Columbia", "Calgary": "Alberta", "Halifax": "Atlantic Canada",
  // US → region
  "Seattle": "Pacific Northwest", "Denver": "Mountain", "Austin": "South Central",
  "Chicago": "Midwest", "Miami": "Southeast", "Boston": "Northeast", "Charlotte": "Southeast",
};

