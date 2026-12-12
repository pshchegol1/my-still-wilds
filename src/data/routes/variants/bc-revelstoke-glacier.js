// Варианты подъезда к Mount Revelstoke & Glacier из других городов BC.
// Блоки про сам парк (wildlifeSafety, culture, оформление) наследуются от
// kamloops-revelstoke-glacier через variantOf, см. getRouteDetail в ../index.js.
// Здесь — своя дорога и свои заметки «What Nobody Tells You».

import { KELOWNA_REVELSTOKE_GLACIER_EXPLORER } from '../explorer/kelowna-revelstoke-glacier.js';
import { VANCOUVER_REVELSTOKE_GLACIER_EXPLORER } from '../explorer/vancouver-revelstoke-glacier.js';

const BASE = 'kamloops-revelstoke-glacier';

const AVALANCHE = {
  icon: '💣',
  title: 'Avalanche Closures Can Last Hours',
  text: 'Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer. Check DriveBC before the last leg from Revelstoke, and do not stop below the slopes.',
};
const MEADOWS = {
  icon: '🏔️',
  title: 'The Meadows Road Opens Late',
  text: 'The lower Meadows in the Sky Parkway opens from late May and the summit area is usually snow-free from about mid-July to mid-October. Vehicles longer than 7.9 m and anything towing are not allowed on the road.',
};

export const KELOWNA_REVELSTOKE_GLACIER = {
  slug: 'kelowna-revelstoke-glacier',
  variantOf: BASE,
  name: 'Kelowna to Mount Revelstoke & Glacier',
  explorer: KELOWNA_REVELSTOKE_GLACIER_EXPLORER,
  seasonalNotes: [
    {
      icon: '🍇',
      title: 'Valley Driving, Then the Mountains',
      text: 'The first half follows the Okanagan Valley north to Vernon and then the Shuswap to Sicamous, easy driving with services in every town. The mountain highway starts after Sicamous, and Revelstoke is the last easy fuel stop.',
    },
    AVALANCHE,
    MEADOWS,
  ],
  description:
    'North through the Okanagan, over to the Shuswap and east on the Trans-Canada: 267 km from Kelowna to Rogers Pass, about four hours without stops. The valley half is easy. The second half is Revelstoke, two national parks and the avalanche-controlled pass.',
  badges: ['267 KM', '~4H DRIVE', 'OKANAGAN TO THE PASS', 'TWO NATIONAL PARKS'],
  headlineStats: [
    { value: '267', unit: 'km', label: 'Kelowna to Rogers Pass' },
    { value: '~4h', unit: '', label: 'Non-Stop Drive Time' },
    { value: '199', unit: 'km', label: 'To Revelstoke, the Last Easy Fuel' },
  ],
  passport: [
    { icon: 'distance', label: 'Distance', value: '267 km, Kelowna to Rogers Pass via Vernon, Sicamous and Revelstoke' },
    { icon: 'time', label: 'Drive Time', value: '~4h non-stop · a full day with Revelstoke and the Meadows in the Sky Parkway' },
    { icon: 'fuel', label: 'Fuel', value: 'Easy in Kelowna, Vernon, Sicamous and Revelstoke. Fill up in Revelstoke: we found no station mapped between there and Rogers Pass' },
    { icon: 'cell', label: 'Cell Service', value: 'Reliable along the Okanagan and Shuswap, then patchy through the pass' },
    { icon: 'road', label: 'Road Type', value: 'Hwy 97, Hwy 97A and Hwy 1 · paved. A Parks Canada pass is needed to stop in either park' },
    { icon: 'winter', label: 'Winter Driving', value: 'Winter tires or chains are required on BC highways from 1 October to 30 April. Avalanche-control closures last 2 to 8 hours or longer' },
  ],
  stops: [
    { name: 'Kelowna', km: 0, icon: '🍇', text: 'Starting point. North on Hwy 97 through the Okanagan Valley.' },
    { name: 'Vernon', km: 51, icon: '🚗', text: 'The northern end of the Okanagan, with full services before the road turns toward the Shuswap.' },
    { name: 'Sicamous', km: 126, icon: '🛥️', text: 'On the Shuswap, where Hwy 97A meets the Trans-Canada. From here the road is Hwy 1 east.' },
    { name: 'Revelstoke', km: 199, image: '/route-stops/revelstoke.jpg', icon: '⛽', text: 'The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open.' },
    { name: 'Rogers Pass — Glacier National Park', km: 267, image: '/bc/parks/Glacier National Park.png', text: 'The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints.' },
  ],
};

export const VANCOUVER_REVELSTOKE_GLACIER = {
  slug: 'vancouver-revelstoke-glacier',
  variantOf: BASE,
  name: 'Vancouver to Mount Revelstoke & Glacier',
  explorer: VANCOUVER_REVELSTOKE_GLACIER_EXPLORER,
  seasonalNotes: [
    {
      icon: '🌨️',
      title: 'The Coquihalla in Winter',
      text: 'The Coquihalla, Hwy 5 between Hope and Merritt, has winter tire or chain rules from 1 October to 30 April, and it can close in severe storms. Check DriveBC before you leave Vancouver, not at Hope.',
    },
    {
      icon: '🛏️',
      title: 'A Long Day or Two Short Ones',
      text: 'It is 645 km, about 8.5 hours without stops, and the hardest part is at the end, in the pass. Kamloops is the natural place to split it, with Salmon Arm and Revelstoke as the other overnight options.',
    },
    AVALANCHE,
  ],
  description:
    'Out of the Fraser Valley, over the Coquihalla and east on the Trans-Canada: 645 km from Vancouver to Rogers Pass. It is a very long day if you want any time in the parks, and a two-day trip with a night in Kamloops or Revelstoke if you do.',
  badges: ['645 KM', '~8H30M DRIVE', 'VIA THE COQUIHALLA', 'SPLIT AT KAMLOOPS'],
  headlineStats: [
    { value: '645', unit: 'km', label: 'Vancouver to Rogers Pass' },
    { value: '~8h30', unit: 'm', label: 'Non-Stop Drive Time' },
    { value: '363', unit: 'km', label: 'To Kamloops, the Natural Overnight' },
  ],
  passport: [
    { icon: 'distance', label: 'Distance', value: '645 km, Vancouver to Rogers Pass via Hope, Merritt, Kamloops and Revelstoke' },
    { icon: 'time', label: 'Drive Time', value: '~8h30m non-stop · a two-day trip if you want the parks as well' },
    { icon: 'fuel', label: 'Fuel', value: 'Services in Hope, Merritt, Kamloops, Salmon Arm and Revelstoke. Fill up in Revelstoke: we found no station mapped between there and Rogers Pass' },
    { icon: 'cell', label: 'Cell Service', value: 'Strong in the Fraser Valley and the corridor towns, approximate on the Coquihalla, patchy through the pass' },
    { icon: 'road', label: 'Road Type', value: 'Hwy 1, Hwy 5 (Coquihalla) and Hwy 1 · paved. A Parks Canada pass is needed to stop in either park' },
    { icon: 'winter', label: 'Winter Driving', value: 'Winter tires or chains are required on BC highways from 1 October to 30 April, including the Coquihalla. Avalanche-control closures at Rogers Pass last 2 to 8 hours or longer' },
  ],
  culture: {
    tag: 'Cultural & Historical Context',
    title: 'From Musqueam Land to the Last Spike',
    text: 'Vancouver sits on the unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations. Further along, Kamloops is Tk’emlúps te Secwépemc land and Revelstoke is the homeland of the Sinixt, within Secwépemc, Syilx and Ktunaxa territories. At Craigellachie, west of Revelstoke, the last spike of the Canadian Pacific Railway was driven on November 7, 1885.',
    nations: [
      'Musqueam, Squamish & Tsleil-Waututh Nations (Vancouver)',
      'Secwépemc Nation, including Tk’emlúps te Secwépemc',
      'Sinixt and Syilx Peoples',
      'Ktunaxa Nation',
    ],
    authenticStop: {
      name: 'The Last Spike, Craigellachie',
      text: 'A short stop beside Highway 1 where the transcontinental railway was completed. It is a story of nation-building, and of the Indigenous lands the railway was laid across.',
    },
    note: 'Most of the BC land on this drive was never ceded by treaty. The railway, and later the highway, were built across it anyway.',
  },
  stops: [
    { name: 'Vancouver', km: 0, image: '/Cities/Vancouver/Stanley Park.jpg', icon: '🌆', text: 'Starting point. East on Hwy 1 up the Fraser Valley.' },
    { name: 'Hope', km: 154, icon: '⛰️', text: 'Where the Fraser Valley ends and the Coquihalla begins. Fuel and a break before the mountain highway.' },
    { name: 'Merritt', km: 275, icon: '🚗', text: 'The far end of the Coquihalla, with services before the run to Kamloops.' },
    { name: 'Kamloops', km: 363, icon: '🏨', text: 'The natural overnight if you are splitting the drive, with the most hotels on the route.' },
    { name: 'Salmon Arm', km: 473, image: '/route-stops/salmon-arm.jpg', icon: '🌊', text: 'A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains.' },
    { name: 'Revelstoke', km: 577, image: '/route-stops/revelstoke.jpg', icon: '⛽', text: 'The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open.' },
    { name: 'Rogers Pass — Glacier National Park', km: 645, image: '/bc/parks/Glacier National Park.png', text: 'The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints.' },
  ],
};
