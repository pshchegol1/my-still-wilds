// Kamloops → Mount Revelstoke & Glacier National Parks — данные страницы
// /route/kamloops-revelstoke-glacier
// Базовый маршрут к парку «Mount Revelstoke & Glacier». Варианты из Kelowna и
// Vancouver лежат в variants/bc-revelstoke-glacier.js и наследуют отсюда блоки
// про сам парк (см. getRouteDetail в index.js).
// Факты о парках — страницы Parks Canada (Glacier NP, Mount Revelstoke NP):
// 135 лавинных путей на 43 км трассы, закрытия на 2–8 часов и дольше, Meadows
// in the Sky Parkway: нижняя дорога с конца мая, вершина примерно с середины
// июля по середину октября, машины длиннее 7,9 м и прицепы не допускаются.

import { KAMLOOPS_REVELSTOKE_GLACIER_EXPLORER } from './explorer/kamloops-revelstoke-glacier.js';

export const KAMLOOPS_REVELSTOKE_GLACIER = {
  slug: 'kamloops-revelstoke-glacier',
  name: 'Kamloops to Mount Revelstoke & Glacier',
  region: 'British Columbia · Interior Mountains',
  tag: 'Trans-Canada Highway · Two National Parks',
  accentLevel: 'danger',
  backLabel: 'Back to British Columbia',
  backHref: '/province/bc',
  heroImage: '/bc/parks/mount-revelstoke.jpg',

  // Интерактивная карта + вкладки (RouteExplorer)
  explorer: KAMLOOPS_REVELSTOKE_GLACIER_EXPLORER,
  description:
    'Four hours on the Trans-Canada from Kamloops to Rogers Pass, through two national parks side by side. Mount Revelstoke has the meadows at the top of a switchback road; Glacier has the pass itself, where Parks Canada counts 135 avalanche paths in 43 km of highway. Mountain driving starts at Revelstoke, and so does the last easy fuel.',

  badges: ['282 KM', '~3H55M DRIVE', 'TWO NATIONAL PARKS', '135 AVALANCHE PATHS'],

  headlineStats: [
    { value: '282', unit: 'km', label: 'Kamloops to Rogers Pass' },
    { value: '~3h55', unit: 'm', label: 'Non-Stop Drive Time' },
    { value: '135', unit: '', label: 'Avalanche Paths in 43 km' },
  ],

  passport: [
    { icon: 'distance', label: 'Distance', value: '282 km, Kamloops to Rogers Pass via Salmon Arm and Revelstoke on Hwy 1' },
    { icon: 'time', label: 'Drive Time', value: '~3h55m non-stop · plan a full day with Revelstoke and the Meadows in the Sky Parkway' },
    { icon: 'fuel', label: 'Fuel', value: 'Easy in Kamloops, Salmon Arm and Revelstoke. Fill up in Revelstoke: we found no station mapped between there and Rogers Pass' },
    { icon: 'cell', label: 'Cell Service', value: 'Reliable to Revelstoke, then patchy through the pass' },
    { icon: 'road', label: 'Road Type', value: 'Hwy 1, the Trans-Canada · paved, with mountain grades. A Parks Canada pass is needed to stop in either park' },
    { icon: 'winter', label: 'Winter Driving', value: 'Winter tires or chains are required on BC highways from 1 October to 30 April. Avalanche-control closures last 2 to 8 hours or longer' },
  ],

  seasonalNotes: [
    {
      icon: '💣',
      title: 'Avalanche Closures Can Last Hours',
      text: 'Parks Canada counts 135 avalanche paths in 43 km of the Trans-Canada through Glacier National Park. When control work is needed the highway closes for 2 to 8 hours or longer, depending on hazard, weather and traffic. Sections below the paths are marked no stopping.',
    },
    {
      icon: '🏔️',
      title: 'The Meadows Road Opens Late',
      text: 'The lower Meadows in the Sky Parkway in Mount Revelstoke National Park opens from late May. The summit area is usually snow-free from about mid-July to mid-October. Vehicles longer than 7.9 m and anything towing are not allowed on the road because of the switchbacks and limited parking at the top.',
    },
    {
      icon: '🚪',
      title: 'Services Close for the Winter',
      text: 'Parks Canada says many visitor facilities in Glacier close from October to May because of snow and avalanche risk. The Rogers Pass Centre is open year-round according to Parks Canada, but it has had temporary closures and is being rehabilitated, so check the park bulletin before you plan around it.',
    },
  ],

  wildlifeSafety: {
    title: 'Bears Beside the Highway, No Stopping on the Slopes',
    text: 'Both parks are bear country, with black bears and grizzlies. In Glacier the bigger danger for most drivers is stopping in the wrong place. Parks Canada marks sections of Hwy 1 below avalanche paths as no stopping, and in winter overnight parking is limited to designated areas.',
    rules: [
      'Stay at least 100 m from bears and 30 m from other large wildlife',
      'Never stop on Hwy 1 below an avalanche path, and obey the no-stopping signs',
      'Pull into a marked viewpoint rather than stopping in the lane for wildlife',
      'In winter park overnight only in the designated areas: Rogers Pass Centre, Illecillewaet Valley, Beaver and Bostock',
    ],
  },

  culture: {
    tag: 'Cultural & Historical Context',
    title: 'The Road the Railway Built',
    text: 'Highway 1 follows the line of the Canadian Pacific Railway, and at Craigellachie, west of Revelstoke, the last spike was driven on November 7, 1885. The land is far older than the railway. Kamloops is Tk’emlúps te Secwépemc land, and Revelstoke is the homeland of the Sinixt and within Secwépemc, Syilx and Ktunaxa territories.',
    nations: [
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
    { name: 'Kamloops', km: 0, icon: '🚗', text: 'Starting point. Hwy 1 east along the Thompson and Shuswap valleys, with easy services all the way to Revelstoke.' },
    { name: 'Salmon Arm', km: 110, image: '/route-stops/salmon-arm.jpg', icon: '🌊', text: 'A quick waterfront stop on Shuswap Lake before the highway climbs into the mountains.' },
    { name: 'Craigellachie — CPR Last Spike', km: 166, image: '/route-stops/craigellachie-last-spike.jpg', icon: '🚂', text: 'A short pull-off marking where the Canadian Pacific Railway’s transcontinental line was completed in 1885.' },
    { name: 'Revelstoke', km: 214, image: '/route-stops/revelstoke.jpg', icon: '⛽', text: 'The last full-service town before Glacier. Top off here, and give the Meadows in the Sky Parkway a few hours if it is open.' },
    { name: 'Rogers Pass — Glacier National Park', km: 282, image: '/bc/parks/Glacier National Park.png', text: 'The summit, and the heart of Canada’s avalanche-control program. Check closures before you leave Revelstoke, and stop only at marked viewpoints.' },
  ],
};

export default KAMLOOPS_REVELSTOKE_GLACIER;
