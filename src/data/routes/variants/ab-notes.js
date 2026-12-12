// Блок «What Nobody Tells You» для 22 альбертских вариантов маршрута.
// Каждый вариант получает свои заметки о дороге и о животных, а не заметки
// парка из базового маршрута. Источники фактов — страницы Parks Canada
// (Icefields Parkway, Waterton Lakes, Elk Island, Banff driving) и Alberta 511.
// Цены не указываются. Правила парков меняются: перед поездкой сверяйтесь с
// текущими бюллетенями Parks Canada.

// ── Блоки заметок о дороге ──────────────────────────────────────────────

const N = {
  qeii: {
    icon: '🌨️',
    title: 'Ground Blizzards on the QEII',
    text: 'Wind lifts loose snow off the open fields and can cut visibility to almost nothing on a clear day. Highway 2 is a divided four-lane road, but it still closes in whiteouts. Check Alberta 511 before you leave and again at your first fuel stop.',
  },
  chinook: {
    icon: '🌬️',
    title: 'Chinook Wind and Black Ice',
    text: 'The warm chinook wind can melt the road in the afternoon, and the water refreezes at dusk. In southern Alberta the same wind also pushes high-sided vehicles sideways. Slow down on exposed stretches and leave extra room for trucks.',
  },
  hwy1Fence: {
    icon: '🦌',
    title: 'The Fence Keeps Animals Off the Road',
    text: 'The Trans-Canada inside Banff National Park is fenced on both sides for about 82 km, with 44 wildlife crossings. On the fenced highway animals are kept off the pavement, but on town roads and outside the fenced section they are back on the road at dawn and dusk.',
  },
  parkLimits: {
    icon: '🚦',
    title: 'Park Speed Limits Are Enforced',
    text: 'Posted limits are lower inside the park gates and they are enforced. Speed is one of the main reasons animals are killed on park roads, so slow down early for wildlife on the shoulder instead of braking hard in the lane.',
  },
  parkPass: {
    icon: '🎟️',
    title: 'You Need a Park Pass Before You Stop',
    text: 'A valid Parks Canada pass is required to stop anywhere inside the park, including at a viewpoint or a roadside pullout. Buy it at the gate or online ahead of time so you are not holding up a queue of cars at the entrance.',
  },
  parkway: {
    icon: '🛞',
    title: 'Winter Tires or Chains on the Parkway',
    text: 'Parks Canada requires winter tires or chains on the Icefields Parkway in winter, from 1 November to 31 March. Some Parks Canada pages give 1 April as the last day, so check the current notice. Closures for avalanche control can happen with little warning.',
  },
  parkwayFuel: {
    icon: '⛽',
    title: 'No Reliable Fuel for 150 km',
    text: 'Between Lake Louise and Jasper the only fuel on the parkway is at Saskatchewan River Crossing, and it is seasonal. Fill the tank at Lake Louise or Jasper whatever the gauge says, and treat the Crossing as a bonus.',
  },
  parkwayCell: {
    icon: '📵',
    title: 'No Signal and No Passing Lanes',
    text: 'There is almost no mobile coverage on the parkway, and the road is two-lane with long stretches without passing lanes. Download your maps first and tell someone your timing.',
  },
  hwy16: {
    icon: '🛣️',
    title: 'The Yellowhead Is the Safer Winter Road',
    text: 'Highway 16 into Jasper crosses no high mountain pass and has no unserviced parkway. It is open year-round and is the usual alternative when the Icefields Parkway is closed. It is still a mountain highway past Hinton, so check conditions before you leave.',
  },
  hwy16Wildlife: {
    icon: '🦌',
    title: 'Dawn and Dusk on the Yellowhead',
    text: 'West of Hinton the highway runs through elk, deer and bighorn sheep country. They graze on the shoulders at first and last light and often step out without warning. Slow down in those hours and watch for the glint of eyes.',
  },
  hwy5: {
    icon: '🌾',
    title: 'Fill Up Before the Park',
    text: 'Highway 5 southwest of Lethbridge crosses open farmland to Cardston and on to Waterton. Lethbridge and Cardston have full services. Fuel in Waterton townsite is limited and seasonal, so fill the tank before you reach the park.',
  },
  wind5: {
    icon: '💨',
    title: 'The Windiest Corner of the Rockies',
    text: 'Highways 5 and 6 cross open country where crosswinds can be strong, and ground blizzards have closed them in past winters. Parks Canada notes that chinook winds clear much of the Waterton valley of snow, but the same wind makes driving harder.',
  },
  watertonRoads: {
    icon: '🚧',
    title: 'Two Scenic Roads Close for Winter',
    text: 'The Red Rock Parkway is closed to motor vehicles from November to May. In winter the Akamina Parkway is open only as far as Little Prairie Day Use Area, short of Cameron Lake. Parks Canada can also close either road on short notice for storms or flooding.',
  },
  bisonNight: {
    icon: '🌙',
    title: 'Bison Are Hard to See at Night',
    text: 'Bison are dark, large and stand on the road at night. Parks Canada says six bison have been struck and killed by vehicles in Elk Island since 2020. Slow down after dark and obey the posted limits (60 km/h on the park parkway, 40 km/h on secondary roads).',
  },
  hwy16Split: {
    icon: '🦬',
    title: 'Highway 16 Cuts Through the Park',
    text: 'The Yellowhead bisects Elk Island for 10 km. Plains bison are north of the highway and wood bison are south of it, and a fence keeps them off the road. Do not stop on the highway to look at them: use the park gate and drive in.',
  },
};

// ── Блоки правил о животных ──────────────────────────────────────────────

const W = {
  banff: {
    title: 'Elk, Sheep and Bears Beside the Trans-Canada',
    text: 'Banff has elk, bighorn sheep, black bears and grizzlies, and they use the road verges as much as the forest. Parks Canada’s rule is the same for every animal: keep your distance, never feed it, and never block traffic to take a picture.',
    rules: [
      'Stay at least 100 m from bears and 30 m from elk, deer and sheep, and use a zoom lens',
      'Never stop on the highway for wildlife. Use a pullout or drive on and come back',
      'Do not feed any animal, including ground squirrels. A fed animal is often a dead animal',
      'If a bear is beside the road, stay in the car. Do not stop in a traffic lane',
    ],
  },
  jasperParkway: {
    title: 'Sheep, Goats and Bears Along the Parkway',
    text: 'The Icefields Parkway is one of the best places in Canada to see bighorn sheep, mountain goats and bears from the car, and that is exactly why it is dangerous. Animals stand on the shoulders and drivers brake in the lane.',
    rules: [
      'Pull fully off the road before you stop, with hazard lights on, and never in a blind curve',
      'Stay in the car around bears. A bear beside the road is a reason to keep driving',
      'Stay 100 m from bears and 30 m from sheep, goats, elk and deer',
      'Never feed wildlife. Sheep that learn to beg at the roadside get hit by cars',
    ],
  },
  jasperHwy16: {
    title: 'Elk, Deer and Bears on the Yellowhead',
    text: 'On Highway 16 the animals are on the verge, not behind a fence. Elk and deer graze on the shoulder in the evening, and bears feed on the grass and berries beside the road in summer. In Jasper townsite itself elk are common, and cows with calves are protective.',
    rules: [
      'Slow down at dawn and dusk and scan both shoulders, not just the lane',
      'Stay at least 100 m from bears and 30 m from elk, deer and sheep',
      'If an animal is on the road, stop well back, turn on hazards and wait for it to move',
      'Never feed wildlife and never leave food in the car at a pullout',
    ],
  },
  waterton: {
    title: 'Bears, Cougars and Deer in a Small Park',
    text: 'Waterton is small and its animals are close to the roads. Grizzly and black bears feed beside the parkways, deer walk through the townsite, and cougars live in the park.',
    rules: [
      'Carry bear spray on every trail and know how to take it out of the holster fast',
      'Stay at least 100 m from bears and 30 m from deer, sheep and other large animals',
      'Do not stop in a traffic lane for wildlife on the parkways. Pull off and keep your distance',
      'Never feed wildlife, and keep food in the car or in a bear-proof locker',
    ],
  },
  elkIsland: {
    title: 'Bison on the Road, Moose at the Gate',
    text: 'Elk Island is fenced, but the animals inside it still stand on the roads. A bull bison can weigh close to a tonne and moves faster than you can run. Moose cross Highway 16 at the park boundary, particularly at dawn and dusk.',
    rules: [
      'Stay at least 100 m from bison, which is longer than a football field',
      'If bison are on the road, stay in the vehicle with the windows up and wait',
      'Do not walk between a cow and her calf, and leave any trail where bison are ahead',
      'Watch for moose on Highway 16 at the park boundary at first and last light',
    ],
  },
};

// ── Заметки по маршрутам (22 варианта) ───────────────────────────────────

export const ROUTE_NOTES = {
  // Banff & Lake Louise
  'edmonton-banff-lake-louise': { seasonalNotes: [N.qeii, N.hwy1Fence, N.parkPass], wildlifeSafety: W.banff },
  'jasper-banff-lake-louise': { seasonalNotes: [N.parkway, N.parkwayFuel, N.parkwayCell], wildlifeSafety: W.jasperParkway },
  'canmore-banff-lake-louise': { seasonalNotes: [N.hwy1Fence, N.parkLimits, N.parkPass], wildlifeSafety: W.banff },
  'lethbridge-banff-lake-louise': { seasonalNotes: [N.chinook, N.hwy1Fence, N.parkPass], wildlifeSafety: W.banff },
  'red-deer-banff-lake-louise': { seasonalNotes: [N.qeii, N.hwy1Fence, N.parkPass], wildlifeSafety: W.banff },

  // Jasper
  'edmonton-jasper': { seasonalNotes: [N.hwy16, N.hwy16Wildlife, N.parkPass], wildlifeSafety: W.jasperHwy16 },
  'calgary-jasper': { seasonalNotes: [N.parkway, N.parkwayFuel, N.parkwayCell], wildlifeSafety: W.jasperParkway },
  'canmore-jasper': { seasonalNotes: [N.parkway, N.parkwayFuel, N.parkwayCell], wildlifeSafety: W.jasperParkway },
  'lethbridge-jasper': { seasonalNotes: [N.chinook, N.parkway, N.parkwayFuel], wildlifeSafety: W.jasperParkway },
  'red-deer-jasper': { seasonalNotes: [N.qeii, N.hwy16, N.hwy16Wildlife], wildlifeSafety: W.jasperHwy16 },

  // Waterton Lakes
  'edmonton-waterton-lakes': { seasonalNotes: [N.qeii, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },
  'banff-waterton-lakes': { seasonalNotes: [N.hwy1Fence, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },
  'jasper-waterton-lakes': { seasonalNotes: [N.parkway, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },
  'canmore-waterton-lakes': { seasonalNotes: [N.chinook, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },
  'lethbridge-waterton-lakes': { seasonalNotes: [N.hwy5, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },
  'red-deer-waterton-lakes': { seasonalNotes: [N.qeii, N.wind5, N.watertonRoads], wildlifeSafety: W.waterton },

  // Elk Island
  'calgary-elk-island': { seasonalNotes: [N.qeii, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
  'banff-elk-island': { seasonalNotes: [N.qeii, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
  'jasper-elk-island': { seasonalNotes: [N.hwy16Wildlife, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
  'canmore-elk-island': { seasonalNotes: [N.qeii, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
  'lethbridge-elk-island': { seasonalNotes: [N.chinook, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
  'red-deer-elk-island': { seasonalNotes: [N.qeii, N.bisonNight, N.hwy16Split], wildlifeSafety: W.elkIsland },
};
