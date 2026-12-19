# Province list for the Earth map.
# Each province: name, countries (ISO A3 codes; a country listed in several provinces is split between
# them by nearest seed), seed (lon, lat) used for that split, cities, x = named sub-regions without a city
# (name, lon, lat), start.
# Cities: (name, lon, lat, size) with size 's' (small), 'l' (large) or 'c' (faction capital).
# start: faction index (0 Red, 1 Blue, 2 Green) for home provinces, else None.
# Every city and every x entry seeds its own sub-region.

P = [
  dict(n='Canada & Alaska', cc=['USA', 'CAN'], seed=[(-152, 63), (-118, 60)],
       cities=[('Vancouver', -123.1, 49.3, 'l')],
       x=[('Alaska', -152, 65), ('Northwest Territories', -118, 63)]),
  dict(n='Eastern Canada', cc=['CAN', 'SPM'], seed=(-78, 55),
       cities=[('Toronto', -79.4, 43.7, 's')],
       x=[('Quebec', -72, 52), ('Nunavut', -92, 65)], start=0),
  dict(n='Western US', cc=['USA'], seed=(-110, 41),
       cities=[('Los Angeles', -118.2, 34.1, 'l')],
       x=[('Pacific Northwest', -120, 46), ('Rockies', -106, 41)], start=0),
  dict(n='Eastern US', cc=['USA', 'BMU'], seed=(-85, 37),
       cities=[('New York', -74.0, 40.7, 'c')],
       x=[('Deep South', -88, 32), ('Midwest', -90, 42)], start=0),
  dict(n='Mexico & Caribbean', cc=['MEX', 'GTM', 'BLZ', 'SLV', 'HND', 'NIC', 'CRI', 'PAN', 'CUB', 'JAM', 'HTI', 'DOM', 'PRI', 'BHS'], seed=(-95, 20),
       cities=[('Mexico City', -99.1, 19.4, 'l')],
       x=[('Central America', -87, 14), ('Caribbean', -78, 21.5)]),
  dict(n='Andes', cc=['COL', 'VEN', 'ECU', 'GUY', 'SUR', 'TTO', 'PER', 'BOL'], seed=[(-70, 5), (-72, -12)],
       cities=[('Bogotá', -74.1, 4.7, 's')],
       x=[('Venezuela', -64, 7), ('Peru & Bolivia', -72, -13)]),
  dict(n='Brazil', cc=['BRA', 'GUF'], seed=(-50, -10),
       cities=[('São Paulo', -46.6, -23.5, 's')],
       x=[('Amazon', -58, -5)]),
  dict(n='Southern Cone', cc=['ARG', 'CHL', 'URY', 'PRY', 'FLK'], seed=(-65, -35),
       cities=[('Buenos Aires', -58.4, -34.6, 's')],
       x=[('Chile & Patagonia', -70, -40)]),
  dict(n='British Isles', cc=['GBR', 'IRL', 'IMN', 'GGY', 'JEY'], seed=(-3, 54),
       cities=[('London', -0.1, 51.5, 'l')],
       x=[('Ireland', -8, 53)], start=1),
  dict(n='Iberia', cc=['ESP', 'PRT', 'AND', 'GIB'], seed=(-4, 40),
       cities=[('Madrid', -3.7, 40.4, 's')],
       x=[('Portugal', -8.3, 39.5)]),
  dict(n='Western Europe', cc=['FRA', 'BEL', 'NLD', 'LUX', 'CHE', 'MCO', 'LIE'], seed=(3, 47),
       cities=[('Paris', 2.35, 48.85, 'c')],
       x=[('Low Countries', 5, 51.5), ('Southern France', 2, 44)], start=1),
  dict(n='Central Europe', cc=['DEU', 'POL', 'CZE', 'AUT', 'DNK', 'SVK', 'HUN'], seed=(15, 51),
       cities=[('Berlin', 13.4, 52.5, 's')],
       x=[('Poland', 20, 52), ('Danube', 17, 47.5)], start=1),
  dict(n='Mediterranean', cc=['ITA', 'SMR', 'VAT', 'MLT', 'SVN', 'HRV', 'BIH', 'SRB', 'MNE', 'KOS', 'ALB', 'MKD', 'GRC', 'BGR', 'ROU', 'MDA'], seed=[(12, 43), (22, 43)],
       cities=[('Rome', 12.5, 41.9, 'l')],
       x=[('Balkans', 19.5, 44.5), ('Greece', 22.5, 39.5)]),
  dict(n='Nordic', cc=['NOR', 'SWE', 'FIN', 'ISL', 'ALD', 'FRO', 'GRL'], seed=[(18, 63), (-42, 72)],
       cities=[('Stockholm', 18.07, 59.33, 'l')],
       x=[('Iceland', -18.5, 64.9), ('Greenland', -42, 72)]),
  dict(n='Russia', cc=['UKR', 'BLR', 'LTU', 'LVA', 'EST', 'RUS'], seed=[(28, 52), (42, 57)],
       cities=[('Moscow', 37.6, 55.75, 'l')],
       x=[('Ukraine', 31, 49), ('Urals', 58, 61)]),
  dict(n='North Africa', cc=['MAR', 'DZA', 'TUN', 'SAH', 'MRT', 'LBY', 'EGY'], seed=(10, 27),
       cities=[('Cairo', 31.25, 30.05, 'l')],
       x=[('Maghreb', 0, 31)]),
  dict(n='West Africa', cc=['SEN', 'GMB', 'GNB', 'GIN', 'SLE', 'LBR', 'CIV', 'GHA', 'TGO', 'BEN', 'NGA', 'BFA', 'MLI', 'NER', 'CPV'], seed=(-2, 13),
       cities=[('Lagos', 3.4, 6.45, 'l')],
       x=[('Senegal & Mali', -10, 14)]),
  dict(n='East Africa', cc=['SDN', 'SDS', 'ERI', 'DJI', 'ETH', 'SOM', 'SOL', 'KEN', 'UGA', 'RWA', 'BDI', 'TZA'], seed=(36, 5),
       cities=[('Nairobi', 36.8, -1.3, 's')],
       x=[('Ethiopia & Sudan', 36, 12)]),
  dict(n='Southern Africa', cc=['TCD', 'CAF', 'CMR', 'GNQ', 'GAB', 'COG', 'COD', 'AGO', 'STP', 'ZAF', 'NAM', 'BWA', 'ZWE', 'ZMB', 'MOZ', 'MWI', 'LSO', 'SWZ', 'MDG'], seed=[(20, 0), (27, -20)],
       cities=[('Johannesburg', 28.05, -26.2, 'l')],
       x=[('Congo', 20, -2), ('Madagascar', 46.5, -19)]),
  dict(n='Middle East', cc=['TUR', 'GEO', 'ARM', 'AZE', 'CYP', 'CYN', 'SYR', 'LBN', 'ISR', 'PSX', 'JOR', 'IRQ', 'KWT', 'SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'BHR'], seed=[(36, 40), (45, 25)],
       cities=[('Istanbul', 28.95, 41.0, 'l')],
       x=[('Mesopotamia', 42, 33), ('Arabia', 47, 21)]),
  dict(n='Persia & Central Asia', cc=['IRN', 'PAK', 'KAS', 'KAZ', 'UZB', 'TKM', 'KGZ', 'TJK', 'AFG'], seed=[(60, 30), (64, 44)],
       cities=[('Tehran', 51.4, 35.7, 'l')],
       x=[('Afghanistan & Pakistan', 68, 30), ('Kazakhstan', 67, 47)]),
  dict(n='Siberia', cc=['RUS'], seed=[(85, 60), (135, 62)],
       cities=[('Novosibirsk', 82.9, 55.0, 's')],
       x=[('Yakutia', 129.7, 62.0), ('Kamchatka', 163, 62)]),
  dict(n='Inner Asia', cc=['CHN', 'MNG'], seed=(88, 38),
       cities=[('Ulaanbaatar', 106.9, 47.9, 's')],
       x=[('Tibet', 90, 31), ('Xinjiang', 85, 42)]),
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
       x=[('Western Japan', 133, 34)]),
  dict(n='India', cc=['IND', 'NPL', 'BTN', 'BGD', 'LKA'], seed=[(82, 25), (77, 15)],
       cities=[('Delhi', 77.2, 28.6, 'l')],
       x=[('Bengal', 88, 23.5), ('South India', 77.5, 14)]),
  dict(n='Southeast Asia', cc=['MMR', 'THA', 'LAO', 'KHM', 'VNM', 'IDN', 'MYS', 'SGP', 'BRN', 'TLS', 'PHL', 'PNG'], seed=[(102, 16), (115, 0)],
       cities=[('Jakarta', 106.85, -6.2, 'l')],
       x=[('Indochina', 101, 17), ('New Guinea', 140, -5)]),
  dict(n='Australasia', cc=['AUS', 'NZL'], seed=(134, -25),
       cities=[('Sydney', 151.2, -33.85, 'l')],
       x=[('Western Australia', 121, -25)]),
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
