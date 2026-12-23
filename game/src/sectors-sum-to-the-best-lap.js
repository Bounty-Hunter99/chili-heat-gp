// sectors sum to the best lap
/* indicator data, all locked to the verb: sectors sum to best lap, harvest grows to +66 */
const SECTORS = [17.20, 18.44, 16.77];            // = 52.41 best lap
const HARVEST_LAPS = [42, 54, 66];                // = +162 total, final lap +66
/* podium order + suit colours lock to the race result board */
const PODIUM = [
  {place:2, name:'PIP',   medal:'SILVER', suit:'#7b3fa0', dark:'#4e2568', skin:'#f7c9a0', hair:'#3b1d4d', plate:'2', face:'bob-wink'},
  {place:1, name:'EMBER', medal:'GOLD',   suit:'#e8321e', dark:'#a31a0d', skin:'#f2b183', hair:'#5a2d12', plate:'7', face:'spiky-grin'},
  {place:3, name:'MAIZ',  medal:'BRONZE', suit:'#f5b921', dark:'#c07f0a', skin:'#8a5a3b', hair:'#17110b', plate:'3', face:'curly-glasses'}];
const TIRE_TELEMETRY = [                          // paddock, hot tires fitted
  {pos:'FL', bar:'1.42', temp:92}, {pos:'FR', bar:'1.44', temp:94},
  {pos:'RL', bar:'1.38', temp:90}, {pos:'RR', bar:'1.40', temp:91}];
const BRAKE_BIAS = 58;                            // 58/42 front/rear
const FOOTER = TRACKS.length+' TRACKS x '+WAYS.length+' WAYS x '+WEATHERS.length+' WEATHERS x '+
  KART_TYPES.length+' KARTS x '+TYRE_COMPOUNDS.length+' TYRES = '+RACES+' RACES · '+
  CORNERS.length+' NAMED CORNERS · '+MEDALS.length+' MEDALS';

