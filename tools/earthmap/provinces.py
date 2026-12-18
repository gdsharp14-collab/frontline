# Province list for the Earth map.
# Each province: name, countries (ISO A3 codes; a country listed in several provinces is split between
# them by nearest seed), seed (lon, lat) used for that split, cities, x = named sub-regions without a city
# (name, lon, lat), start.
# Cities: (name, lon, lat, size) with size 's' (small), 'l' (large) or 'c' (faction capital).
# start: faction index (0 Red, 1 Blue, 2 Green) for home provinces, else None.
# Every city and every x entry seeds its own sub-region.

P = [
  dict(n='Alaska', cc=['USA'], seed=(-152, 63),
       cities=[('Anchorage', -149.9, 61.2, 's')],
       x=[('North Slope', -152, 68.5)]),
  dict(n='Western Canada', cc=['CAN'], seed=(-118, 60),
       cities=[('Vancouver', -123.1, 49.3, 'l'), ('Edmonton', -113.5, 53.5, 's')],
       x=[('Northwest Territories', -118, 63)]),
  dict(n='Eastern Canada', cc=['CAN', 'SPM'], seed=(-78, 55),
       cities=[('Toronto', -79.4, 43.7, 's')],
       x=[('Quebec', -72, 52), ('Nunavut', -92, 65)], start=0),
  dict(n='Greenland', cc=['GRL'], seed=(-42, 72),
       cities=[('Nuuk', -51.7, 64.2, 's')],
       x=[('East Greenland', -35, 72)]),
  dict(n='Western US', cc=['USA'], seed=(-110, 41),
       cities=[('Los Angeles', -118.2, 34.1, 'l')],
       x=[('Pacific Northwest', -120, 46), ('Rockies', -106, 41)], start=0),
  dict(n='Eastern US', cc=['USA', 'BMU'], seed=(-85, 37),
       cities=[('New York', -74.0, 40.7, 'c')],
       x=[('Deep South', -88, 32), ('Midwest', -90, 42)], start=0),
  dict(n='Mexico & Caribbean', cc=['MEX', 'GTM', 'BLZ', 'SLV', 'HND', 'NIC', 'CRI', 'PAN', 'CUB', 'JAM', 'HTI', 'DOM', 'PRI', 'BHS'], seed=(-95, 20),
       cities=[('Mexico City', -99.1, 19.4, 'l'), ('Havana', -82.4, 23.1, 's'), ('Monterrey', -100.3, 25.7, 's'), ('Guatemala City', -90.5, 14.6, 's')],
       x=[]),
  dict(n='Gran Colombia', cc=['COL', 'VEN', 'ECU', 'GUY', 'SUR', 'TTO'], seed=(-70, 5),
       cities=[('Bogotá', -74.1, 4.7, 'l'), ('Caracas', -66.9, 10.5, 's')],
       x=[('Guianas', -57, 5)]),
  dict(n='Andes', cc=['PER', 'BOL'], seed=(-72, -12),
       cities=[('Lima', -77.0, -12.0, 'l'), ('La Paz', -68.15, -16.5, 's')],
       x=[]),
  dict(n='Brazil', cc=['BRA', 'GUF'], seed=(-50, -10),
       cities=[('São Paulo', -46.6, -23.5, 'l'), ('Recife', -34.9, -8.05, 's'), ('Manaus', -60.0, -3.1, 's'), ('Brasília', -47.9, -15.8, 's')],
       x=[]),
  dict(n='Southern Cone', cc=['ARG', 'CHL', 'URY', 'PRY', 'FLK'], seed=(-65, -35),
       cities=[('Buenos Aires', -58.4, -34.6, 'l'), ('Santiago', -70.7, -33.45, 's')],
       x=[('Patagonia', -69, -45)]),
  dict(n='British Isles', cc=['GBR', 'IRL', 'IMN', 'GGY', 'JEY'], seed=(-3, 54),
       cities=[('London', -0.1, 51.5, 'l')],
       x=[('Ireland', -8, 53)], start=1),
  dict(n='Iberia', cc=['ESP', 'PRT', 'AND', 'GIB'], seed=(-4, 40),
       cities=[('Madrid', -3.7, 40.4, 's'), ('Lisbon', -9.1, 38.7, 's')],
       x=[]),
  dict(n='Western Europe', cc=['FRA', 'BEL', 'NLD', 'LUX', 'CHE', 'MCO', 'LIE'], seed=(3, 47),
       cities=[('Paris', 2.35, 48.85, 'c')],
       x=[('Low Countries', 5, 51.5), ('Southern France', 2, 44)], start=1),
  dict(n='Central Europe', cc=['DEU', 'POL', 'CZE', 'AUT', 'DNK', 'SVK', 'HUN'], seed=(15, 51),
       cities=[('Berlin', 13.4, 52.5, 's')],
       x=[('Poland', 20, 52), ('Danube', 17, 47.5)], start=1),
  dict(n='Italy', cc=['ITA', 'SMR', 'VAT', 'MLT', 'SVN'], seed=(12, 43),
       cities=[('Rome', 12.5, 41.9, 'l')],
       x=[('Northern Italy', 10, 45.5)]),
  dict(n='Balkans', cc=['HRV', 'BIH', 'SRB', 'MNE', 'KOS', 'ALB', 'MKD', 'GRC', 'BGR', 'ROU', 'MDA'], seed=(22, 43),
       cities=[('Athens', 23.7, 38.0, 's'), ('Bucharest', 26.1, 44.4, 's')],
       x=[('Western Balkans', 18, 44)]),
  dict(n='Scandinavia', cc=['NOR', 'SWE', 'FIN', 'ISL', 'ALD', 'FRO'], seed=(18, 63),
       cities=[('Stockholm', 18.07, 59.33, 'l')],
       x=[('Norway', 9, 61), ('Finland', 26, 63), ('Iceland', -21.9, 64.15)]),
  dict(n='Eastern Europe', cc=['UKR', 'BLR', 'LTU', 'LVA', 'EST'], seed=(28, 52),
       cities=[('Kyiv', 30.5, 50.45, 's')],
       x=[('Baltics', 24, 57), ('Belarus', 27.55, 53.9)]),
  dict(n='Russia', cc=['RUS'], seed=(42, 57),
       cities=[('Moscow', 37.6, 55.75, 'l'), ('St Petersburg', 30.3, 59.95, 's')],
       x=[('Volga', 48, 53), ('Urals', 58, 61)]),
  dict(n='North Africa', cc=['MAR', 'DZA', 'TUN', 'SAH', 'MRT', 'LBY', 'EGY'], seed=(10, 27),
       cities=[('Cairo', 31.25, 30.05, 'l'), ('Algiers', 3.05, 36.75, 'l')],
       x=[('Libya', 13.2, 32.9), ('Morocco', -7.6, 33.6)]),
  dict(n='West Africa', cc=['SEN', 'GMB', 'GNB', 'GIN', 'SLE', 'LBR', 'CIV', 'GHA', 'TGO', 'BEN', 'NGA', 'BFA', 'MLI', 'NER', 'CPV'], seed=(-2, 13),
       cities=[('Lagos', 3.4, 6.45, 'l'), ('Dakar', -17.45, 14.7, 's')],
       x=[('Sahel', 2, 17)]),
  dict(n='Central Africa', cc=['TCD', 'CAF', 'CMR', 'GNQ', 'GAB', 'COG', 'COD', 'AGO', 'STP'], seed=(20, 0),
       cities=[('Kinshasa', 15.3, -4.3, 'l'), ('Luanda', 13.25, -8.8, 's')],
       x=[('Chad', 18, 12)]),
  dict(n='East Africa', cc=['SDN', 'SDS', 'ERI', 'DJI', 'ETH', 'SOM', 'SOL', 'KEN', 'UGA', 'RWA', 'BDI', 'TZA'], seed=(36, 5),
       cities=[('Nairobi', 36.8, -1.3, 'l'), ('Addis Ababa', 38.75, 9.0, 's'), ('Khartoum', 32.55, 15.6, 's')],
       x=[('Horn of Africa', 47, 7)]),
  dict(n='Southern Africa', cc=['ZAF', 'NAM', 'BWA', 'ZWE', 'ZMB', 'MOZ', 'MWI', 'LSO', 'SWZ', 'MDG'], seed=(27, -20),
       cities=[('Johannesburg', 28.05, -26.2, 'l'), ('Cape Town', 18.4, -33.9, 's')],
       x=[('Madagascar', 46.5, -19), ('Zambezi', 30, -15)]),
  dict(n='Anatolia', cc=['TUR', 'GEO', 'ARM', 'AZE', 'CYP', 'CYN'], seed=(36, 40),
       cities=[('Istanbul', 28.95, 41.0, 'l'), ('Ankara', 32.85, 39.9, 's')],
       x=[('Caucasus', 44, 41.5)]),
  dict(n='Arabia & Levant', cc=['SYR', 'LBN', 'ISR', 'PSX', 'JOR', 'IRQ', 'KWT', 'SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'BHR'], seed=(45, 25),
       cities=[('Baghdad', 44.4, 33.3, 'l'), ('Riyadh', 46.7, 24.7, 'l'), ('Damascus', 36.3, 33.5, 's'), ('Aden', 45.0, 12.8, 's')],
       x=[]),
  dict(n='Persia & Indus', cc=['IRN', 'PAK', 'KAS'], seed=(60, 30),
       cities=[('Tehran', 51.4, 35.7, 'l'), ('Karachi', 67.0, 24.85, 'l')],
       x=[('Khorasan', 58, 32), ('Punjab', 74.35, 31.55)]),
  dict(n='Central Asia', cc=['KAZ', 'UZB', 'TKM', 'KGZ', 'TJK', 'AFG'], seed=(64, 44),
       cities=[('Tashkent', 69.25, 41.3, 'l'), ('Kabul', 69.2, 34.55, 's')],
       x=[('Kazakh Steppe', 65, 50), ('Tian Shan', 76.9, 43.25)]),
  dict(n='Siberia', cc=['RUS'], seed=(85, 60),
       cities=[('Novosibirsk', 82.9, 55.0, 'l')],
       x=[('Arctic Siberia', 85, 69), ('Krasnoyarsk', 92.9, 56.0)]),
  dict(n='Russian Far East', cc=['RUS'], seed=(135, 62),
       cities=[('Vladivostok', 131.9, 43.1, 's')],
       x=[('Kamchatka', 163, 62), ('Yakutia', 129.7, 62.0)]),
  dict(n='Inner Asia', cc=['CHN', 'MNG'], seed=(88, 38),
       cities=[('Ulaanbaatar', 106.9, 47.9, 's')],
       x=[('Qinghai', 96, 36), ('Tibet', 91.1, 29.65), ('Xinjiang', 87.6, 43.8)]),
  dict(n='Northern China', cc=['CHN'], seed=(118, 42),
       cities=[('Beijing', 116.4, 39.9, 'c')],
       x=[('Manchuria', 126, 45), ('Central China', 110, 35)], start=2),
  dict(n='Southern China', cc=['CHN', 'TWN', 'HKG', 'MAC'], seed=(110, 27),
       cities=[('Shanghai', 121.5, 31.2, 'l')],
       x=[('Sichuan', 104, 29), ('Canton', 113, 23.5)], start=2),
  dict(n='Korea', cc=['KOR', 'PRK'], seed=(127.5, 37.5),
       cities=[('Seoul', 127.0, 37.55, 's')],
       x=[('North Korea', 127, 40)], start=2),
  dict(n='Japan', cc=['JPN'], seed=(138, 37),
       cities=[('Tokyo', 139.7, 35.7, 'l')],
       x=[('Kansai', 135.5, 34.7)]),
  dict(n='Northern India', cc=['IND', 'NPL', 'BTN', 'BGD'], seed=(82, 25),
       cities=[('Delhi', 77.2, 28.6, 'l'), ('Kolkata', 88.35, 22.55, 's')],
       x=[('Central India', 79, 23)]),
  dict(n='Southern India', cc=['IND', 'LKA'], seed=(77, 15),
       cities=[('Mumbai', 72.85, 19.05, 'l'), ('Chennai', 80.25, 13.05, 's')],
       x=[('Deccan', 77.5, 17)]),
  dict(n='Indochina', cc=['MMR', 'THA', 'LAO', 'KHM', 'VNM'], seed=(102, 16),
       cities=[('Bangkok', 100.5, 13.75, 'l'), ('Hanoi', 105.85, 21.0, 's')],
       x=[('Burma', 96, 21)]),
  dict(n='East Indies', cc=['IDN', 'MYS', 'SGP', 'BRN', 'TLS', 'PHL', 'PNG'], seed=(115, 0),
       cities=[('Jakarta', 106.85, -6.2, 'l'), ('Manila', 121.0, 14.6, 's')],
       x=[('New Guinea', 140, -5), ('Malaya', 103.85, 1.3)]),
  dict(n='Australasia', cc=['AUS', 'NZL'], seed=(134, -25),
       cities=[('Sydney', 151.2, -33.85, 'l'), ('Perth', 115.85, -31.95, 's'), ('Auckland', 174.75, -36.85, 's')],
       x=[('Northern Australia', 134, -21)]),
]

# Sea links that the automatic "short crossing" search won't find: (lon, lat) near each end.
LINKS = [
  ((-166, 65.5), (-174, 66.5)),    # Bering Strait (Alaska - Russian Far East), drawn across the map edge
  ((-60, 70), (-52, 70)),          # Baffin Island - Greenland
  ((-22, 65), (-30, 66)),          # Iceland - Greenland
  ((-15, 64.5), (-6, 58)),         # Iceland - Scotland
  ((-35, -7), (-17, 14.7)),        # Atlantic crossing: Recife - Dakar
  ((44, -17), (40, -16)),          # Madagascar - Mozambique
  ((129, 35), (130.5, 33.5)),      # Korea - Japan
  ((121, 18.5), (121, 22.5)),      # Luzon - Taiwan
  ((125, -9.5), (131, -12.5)),     # Timor - Darwin
  ((143, -9.5), (142.5, -11)),     # New Guinea - Cape York
  ((120, -3.5), (132, -1.5)),      # Sulawesi - New Guinea
  ((153, -28), (172.5, -35)),      # Australia - New Zealand
  ((5, 60), (8, 57)),              # Norway - Denmark
  ((141.8, 45.5), (142, 46.5)),    # Hokkaido - Sakhalin
]
# Countries dropped entirely (tiny, far away, or ice).
DROP = {'ATA', 'ATF', 'HMD', 'SGS', 'IOT', 'SHN', 'ASM', 'COK', 'FJI', 'FSM', 'GUM', 'KIR', 'MHL', 'MNP', 'NCL', 'NFK', 'NIU',
        'NRU', 'PCN', 'PLW', 'PYF', 'SLB', 'TON', 'TUV', 'VUT', 'WLF', 'WSM', 'MUS', 'SYC', 'COM', 'MDV', 'IOA', 'CPV', 'STP'}
