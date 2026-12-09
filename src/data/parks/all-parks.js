export const PARK_REGIONS = {
  mustVisit: {
    label: 'Must Visit',
    tag: "Canada's Most Iconic Parks",
    parks: [
      { name: 'Banff National Park', province: 'Alberta', area: '6,641 km²', established: '1885', rating: '4.9', seasons: ['Summer', 'Winter', 'Fall'], image: '/parks/banff.jpg', slug: 'banff' },
      { name: 'Jasper National Park', province: 'Alberta', area: '10,878 km²', established: '1907', rating: '4.8', seasons: ['Summer', 'Winter', 'Fall'], image: '/parks/jasper.jpg', imagePosition: 'top', slug: 'jasper' },
      { name: 'Gros Morne National Park', province: 'Newfoundland', area: '1,805 km²', established: '1973', rating: '4.9', seasons: ['Summer', 'Spring', 'Fall'], image: '/nl/parks/gros-morne.jpg', imagePosition: 'center', slug: 'gros-morne' },
      { name: 'Pacific Rim National Park', province: 'British Columbia', area: '511 km²', established: '1970', rating: '4.8', seasons: ['Summer', 'Winter'], image: '/bc/parks/pacific-rim.jpg', slug: 'pacific-rim' },
      { name: 'Kluane National Park', province: 'Yukon', area: '22,013 km²', established: '1972', rating: '4.7', seasons: ['Summer'], image: '/yt/parks/kluane.jpg', slug: 'kluane' },
      { name: 'Cape Breton Highlands', slug: 'cape-breton-highlands', province: 'Nova Scotia', area: '949 km²', established: '1936', rating: '4.8', seasons: ['Summer', 'Fall'], image: '/ns/parks/cape-breton-highlands.jpg' },
    ],
  },
  britishColumbia: {
    label: 'British Columbia',
    parks: [
      { name: 'Yoho National Park', province: 'British Columbia', area: '1,313 km²', established: '1886', rating: '4.7', seasons: ['Summer', 'Fall'], image: '/parks/yoho.jpg', slug: 'yoho' },
      { name: 'Kootenay National Park', province: 'British Columbia', area: '1,406 km²', established: '1920', rating: '4.6', seasons: ['Summer', 'Winter'], image: '/bc/parks/kootenay.jpg', slug: 'kootenay' },
      { name: 'Glacier National Park', province: 'British Columbia', area: '1,349 km²', established: '1886', rating: '4.7', seasons: ['Summer', 'Winter'], image: '/bc/parks/glacier.jpg', slug: 'glacier' },
      { name: 'Gwaii Haanas', province: 'British Columbia', area: '1,470 km²', established: '1988', rating: '4.8', seasons: ['Summer'], image: '/bc/parks/gwaii-haanas.jpg', slug: 'gwaii-haanas' },
      { name: 'Mount Revelstoke', province: 'British Columbia', area: '260 km²', established: '1914', rating: '4.6', seasons: ['Summer', 'Winter'], image: '/bc/parks/mount-revelstoke.jpg', slug: 'mount-revelstoke' },
      { name: 'Gulf Islands', province: 'British Columbia', area: '36 km²', established: '2003', rating: '4.5', seasons: ['Summer', 'Spring'], image: '/bc/parks/gulf-islands.jpg', slug: 'gulf-islands' },
      { name: 'Pacific Rim', province: 'British Columbia', area: '511 km²', established: '1970', rating: '4.8', seasons: ['Summer', 'Winter'], image: '/bc/parks/pacific-rim.jpg', slug: 'pacific-rim' },
    ],
  },
  alberta: {
    label: 'Alberta',
    parks: [
      { name: 'Banff National Park', province: 'Alberta', area: '6,641 km²', established: '1885', rating: '4.9', seasons: ['Summer', 'Winter', 'Fall'], image: '/ab/parks/banff.png', slug: 'banff' },
      { name: 'Jasper National Park', province: 'Alberta', area: '10,878 km²', established: '1907', rating: '4.8', seasons: ['Summer', 'Winter', 'Fall'], image: '/ab/parks/jasper.png', slug: 'jasper' },
      { name: 'Waterton Lakes', province: 'Alberta', area: '505 km²', established: '1895', rating: '4.7', seasons: ['Summer', 'Fall'], image: '/ab/parks/waterton-lakes.jpg', slug: 'waterton-lakes' },
      { name: 'Elk Island National Park', province: 'Alberta', area: '194 km²', established: '1906', rating: '4.5', seasons: ['Summer', 'Winter'], image: '/ab/parks/Elk Island National Park.png', slug: 'elk-island' },
      { name: 'Wood Buffalo', province: 'Alberta', area: '44,741 km²', established: '1922', rating: '4.6', seasons: ['Summer'], image: '/ab/parks/wood-buffalo.jpg', slug: 'wood-buffalo' },
    ],
  },
  ontario: {
    label: 'Ontario',
    parks: [
      { name: 'Georgian Bay Islands', province: 'Ontario', area: '14 km²', established: '1929', rating: '4.5', seasons: ['Summer'], image: '/on/parks/georgian-bay-islands.jpg', slug: 'georgian-bay-islands' },
      { name: 'Bruce Peninsula', province: 'Ontario', area: '156 km²', established: '1987', rating: '4.7', seasons: ['Summer', 'Fall'], image: '/on/parks/bruce-peninsula.jpg', slug: 'bruce-peninsula' },
      { name: 'Thousand Islands', province: 'Ontario', area: '24 km²', established: '1904', rating: '4.6', seasons: ['Summer', 'Fall'], image: '/on/parks/thousand-islands.jpg', slug: 'thousand-islands' },
      { name: 'Point Pelee', province: 'Ontario', area: '15 km²', established: '1918', rating: '4.5', seasons: ['Spring', 'Fall'], image: '/on/parks/point-pelee.jpg', slug: 'point-pelee' },
      { name: 'Pukaskwa National Park', slug: 'pukaskwa', province: 'Ontario', area: '1,878 km²', established: '1978', rating: '4.6', seasons: ['Summer'], image: '/on/parks/pukaskwa.jpg' },
      { name: 'Rouge National Urban Park', slug: 'rouge', province: 'Ontario', area: '~79 km²', established: '2015', rating: 'New', seasons: ['Summer', 'Fall'], image: '/on/parks/rouge.jpg' },
    ],
  },
  quebec: {
    label: 'Quebec',
    parks: [
      { name: 'Forillon National Park', slug: 'forillon', province: 'Quebec', area: '244 km²', established: '1970', rating: '4.7', seasons: ['Summer', 'Fall'], image: '/qc/parks/forillon.jpg' },
      { name: 'La Mauricie National Park', slug: 'la-mauricie', province: 'Quebec', area: '536 km²', established: '1970', rating: '4.6', seasons: ['Summer', 'Fall'], image: '/qc/parks/la-mauricie.jpg' },
      { name: 'Mingan Archipelago', slug: 'mingan-archipelago', province: 'Quebec', area: '151 km²', established: '1984', rating: '4.7', seasons: ['Summer'], image: '/qc/parks/mingan-archipelago.jpg' },
    ],
  },
  atlanticCanada: {
    label: 'Atlantic Canada',
    parks: [
      { name: 'Fundy National Park', slug: 'fundy', province: 'New Brunswick', area: '207 km²', established: '1948', rating: '4.6', seasons: ['Summer', 'Fall'], image: '/nb/parks/fundy.jpg' },
      { name: 'Cape Breton Highlands', slug: 'cape-breton-highlands', province: 'Nova Scotia', area: '949 km²', established: '1936', rating: '4.8', seasons: ['Summer', 'Fall'], image: '/ns/parks/cape-breton-highlands.jpg' },
      { name: 'Kejimkujik National Park', slug: 'kejimkujik', province: 'Nova Scotia', area: '404 km²', established: '1974', rating: '4.6', seasons: ['Summer', 'Fall'], image: '/ns/parks/kejimkujik.jpg' },
      { name: 'Sable Island National Park Reserve', slug: 'sable-island', province: 'Nova Scotia', area: '~30 km²', established: '2013', rating: 'New', seasons: ['Summer'], image: '/ns/parks/sable-island.jpg' },
      { name: 'Gros Morne National Park', province: 'Newfoundland', area: '1,805 km²', established: '1973', rating: '4.9', seasons: ['Summer', 'Spring', 'Fall'], image: '/nl/parks/gros-morne.jpg', imagePosition: 'center', slug: 'gros-morne' },
      { name: 'Terra Nova National Park', slug: 'terra-nova', province: 'Newfoundland', area: '399 km²', established: '1957', rating: '4.5', seasons: ['Summer', 'Fall'], image: '/nl/parks/Terra Nova.png' },
      { name: 'Mealy Mountains National Park Reserve', slug: 'mealy-mountains', province: 'Newfoundland', area: '10,700 km²', established: '2015', rating: 'New', seasons: ['Summer', 'Winter'], image: '/nl/parks/mealy-mountains.jpg' },
      { name: 'Kouchibouguac', slug: 'kouchibouguac', province: 'New Brunswick', area: '238 km²', established: '1969', rating: '4.5', seasons: ['Summer'], image: '/nb/parks/kouchibouguac.jpg' },
      { name: 'Prince Edward Island National Park', slug: 'prince-edward-island', province: 'Prince Edward Island', area: '27 km²', established: '1937', rating: '4.6', seasons: ['Summer'], image: '/pe/parks/pei-national-park.jpg' },
      { name: 'Pituamkek National Park Reserve', slug: 'pituamkek', province: 'Prince Edward Island', area: '~30 km²', established: '2024', rating: 'New', seasons: [], image: '/pe/parks/pituamkek.jpg' },
    ],
  },
  prairieProvinces: {
    label: 'Prairie Provinces',
    parks: [
      { name: 'Prince Albert National Park', slug: 'prince-albert', province: 'Saskatchewan', area: '3,874 km²', established: '1927', rating: '4.6', seasons: ['Summer', 'Winter'], image: '/sk/parks/prince-albert.jpg' },
      { name: 'Grasslands National Park', slug: 'grasslands', province: 'Saskatchewan', area: '907 km²', established: '1981', rating: '4.5', seasons: ['Summer', 'Fall'], image: '/sk/parks/grasslands.jpg' },
      { name: 'Riding Mountain', slug: 'riding-mountain', province: 'Manitoba', area: '2,969 km²', established: '1933', rating: '4.6', seasons: ['Summer', 'Winter'], image: '/mb/parks/riding-mountain.jpg' },
      { name: 'Wapusk National Park', slug: 'wapusk', province: 'Manitoba', area: '11,475 km²', established: '1996', rating: '4.7', seasons: ['Fall', 'Winter'], image: '/mb/parks/wapusk.jpg' },
      { name: 'Elk Island', province: 'Alberta', area: '194 km²', established: '1906', rating: '4.5', seasons: ['Summer', 'Winter'], image: '/ab/parks/Elk Island National Park.png', slug: 'elk-island' },
    ],
  },
  northernCanada: {
    label: 'Northern Canada',
    parks: [
      { name: 'Kluane National Park', province: 'Yukon', area: '22,013 km²', established: '1972', rating: '4.7', seasons: ['Summer'], image: '/yt/parks/kluane.jpg', slug: 'kluane' },
      { name: 'Ivvavik National Park', slug: 'ivvavik', province: 'Yukon', area: '10,168 km²', established: '1984', rating: '4.6', seasons: ['Summer'], image: '/yt/parks/ivvavik.jpg' },
      { name: 'Vuntut National Park', slug: 'vuntut', province: 'Yukon', area: '4,345 km²', established: '1995', rating: '4.5', seasons: ['Summer'], image: '/yt/parks/vuntut.jpg' },
      { name: 'Nahanni National Park', slug: 'nahanni', province: 'Northwest Territories', area: '30,050 km²', established: '1972', rating: '4.8', seasons: ['Summer'], image: '/nt/parks/nahanni.jpg' },
      { name: 'Aulavik National Park', slug: 'aulavik', province: 'Northwest Territories', area: '12,274 km²', established: '1992', rating: '4.5', seasons: ['Summer'], image: '/nt/parks/aulavik.jpg' },
      { name: 'Tuktut Nogait', slug: 'tuktut-nogait', province: 'Northwest Territories', area: '18,890 km²', established: '1998', rating: '4.4', seasons: ['Summer'], image: '/nt/parks/tuktut-nogait.jpg' },
      { name: 'Auyuittuq National Park', slug: 'auyuittuq', province: 'Nunavut', area: '19,089 km²', established: '1972', rating: '4.6', seasons: ['Summer'], image: '/nu/parks/auyuittuq.jpg' },
      { name: 'Sirmilik National Park', slug: 'sirmilik', province: 'Nunavut', area: '22,200 km²', established: '2001', rating: '4.5', seasons: ['Summer'], image: '/nu/parks/sirmilik.jpg' },
      { name: 'Quttinirpaaq', slug: 'quttinirpaaq', province: 'Nunavut', area: '37,775 km²', established: '1988', rating: '4.6', seasons: ['Summer'], image: '/nu/parks/quttirpaaq.png' },
      { name: 'Qausuittuq National Park', slug: 'qausuittuq', province: 'Nunavut', area: '~11,000 km²', established: '2015', rating: 'New', seasons: ['Summer'], image: '/nu/parks/qausuittuq.jpg' },
      { name: 'Ukkusiksalik National Park', slug: 'ukkusiksalik', province: 'Nunavut', area: '20,885 km²', established: '2003', rating: 'New', seasons: ['Summer'], image: '/nu/parks/ukkusiksalik.jpg' },
      { name: 'Torngat Mountains', slug: 'torngat-mountains', province: 'Newfoundland', area: '9,700 km²', established: '2005', rating: '4.7', seasons: ['Summer'], image: '/nl/parks/torngat-mountains.jpg' },
      { name: 'Wood Buffalo National Park', province: 'Northwest Territories', area: '44,741 km²', established: '1922', rating: '4.6', seasons: ['Summer'], image: '/nt/parks/wood-buffalo.png', slug: 'wood-buffalo' },
      { name: "Naats'ihch'oh", slug: 'naatsihchoh', province: 'Northwest Territories', area: '4,895 km²', established: '2014', rating: '4.7', seasons: ['Summer'], image: '/nt/parks/naatsihchoh.jpg' },
      { name: 'Thaıdene Nëné National Park Reserve', slug: 'thaidene-nene', province: 'Northwest Territories', area: '14,070 km²', established: '2019', rating: 'New', seasons: ['Summer'], image: '/nt/parks/thaidene-nene.jpg' },
    ],
  },
};

export const PARK_STATS = {
  totalParks: '48',
  provinces: '13',
  protectedArea: '343K',
  visitors: '4.1M',
  oldestYear: '1885',
};

export default PARK_REGIONS;
