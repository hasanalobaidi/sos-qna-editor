import { CATEGORY as qatarCat,     ICONS as qatarIcons }     from './icons/qatar.js';
import { CATEGORY as clocksCat,    ICONS as clocksIcons }    from './icons/clocks.js';
import { CATEGORY as newsCat,      ICONS as newsIcons }      from './icons/news.js';
import { CATEGORY as peopleCat,    ICONS as peopleIcons }    from './icons/people.js';
import { CATEGORY as economyCat,   ICONS as economyIcons }   from './icons/economy.js';
import { CATEGORY as chartsCat,    ICONS as chartsIcons }    from './icons/charts.js';
import { CATEGORY as transportCat, ICONS as transportIcons } from './icons/transport.js';
import { CATEGORY as placesCat,    ICONS as placesIcons }    from './icons/places.js';
import { CATEGORY as weatherCat,   ICONS as weatherIcons }   from './icons/weather.js';
import { CATEGORY as healthCat,    ICONS as healthIcons }    from './icons/health.js';
import { CATEGORY as techCat,      ICONS as techIcons }      from './icons/tech.js';
import { CATEGORY as sportsCat,    ICONS as sportsIcons }    from './icons/sports.js';
import { CATEGORY as homeCat,      ICONS as homeIcons }      from './icons/home.js';
import { CATEGORY as animalsCat,   ICONS as animalsIcons }   from './icons/animals.js';
import { CATEGORY as natureCat,    ICONS as natureIcons }    from './icons/nature.js';
import { CATEGORY as foodCat,      ICONS as foodIcons }      from './icons/food.js';

// The full icon library, grouped into the categories a newsroom infographic needs.
//
// Each category is its own module so no single file holds all 500 icons, and the
// order here is the order shown in the picker — news and people first because they
// are what most posts reach for.
const CATEGORIES = [
  // Qatar first: it is the category this newsroom reaches for most, and the only
  // one whose artwork is original rather than from Lucide.
  { ...qatarCat,     icons: qatarIcons },
  { ...newsCat,      icons: newsIcons },
  { ...peopleCat,    icons: peopleIcons },
  { ...economyCat,   icons: economyIcons },
  { ...chartsCat,    icons: chartsIcons },
  { ...transportCat, icons: transportIcons },
  { ...placesCat,    icons: placesIcons },
  { ...weatherCat,   icons: weatherIcons },
  { ...healthCat,    icons: healthIcons },
  { ...techCat,      icons: techIcons },
  { ...sportsCat,    icons: sportsIcons },
  { ...homeCat,      icons: homeIcons },
  { ...animalsCat,   icons: animalsIcons },
  { ...natureCat,    icons: natureIcons },
  { ...foodCat,      icons: foodIcons },
  // Clocks last: 48 near-identical faces would dominate the picker if placed early,
  // and they are reached for deliberately rather than browsed.
  { ...clocksCat,    icons: clocksIcons }
];

export function getIconCategories() {
  return CATEGORIES;
}
