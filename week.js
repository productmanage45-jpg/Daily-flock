// The Daily Flock: weekly plan. Rewritten every Friday by the weekly planner.
// days      : which 7 prompts run on each date (New York time). Dates not listed use the normal rotation.
//             Prefer CLOSED categories (a full answer list exists): parsha, masechta, shevatim, makkos, months,
//             aleph-beis, mishkan, korbanos, mountains, waters, neviim, kings, tanach-books, israel-leaders...
// prompts   : new or replacement prompts (same text format as prompts.js; tier lines 1,6,2,3,4,G)
// tierFixes : move answers between rarity tiers ("Common","Crowd Pick","Uncommon","Rare","Deep Cut")
// remove    : answers that are wrong for their question
// retire    : extra prompt ids to keep out of the automatic rotation
var WEEK = {
  updated: '2026-12-03',
  days: {
    '2026-12-03': ['shabbos-food', 'north-america', 'rebbes', 'shuls', 'parsha', 'mitzvah', 'sefer'],
    '2026-12-04': ['chanukah', 'sweets', 'israel-city', 'shevatim', 'israel-leaders', 'mishkan', 'aleph-beis'],
    '2026-12-05': ['shabbos-food', 'mountains', 'neviim', 'makkos', 'parsha', 'brachos', 'masechta'],
    '2026-12-06': ['jewish-dish', 'waters', 'tannaim', 'months', 'korbanos', 'mefarshim', 'chassidus'],
    '2026-12-07': ['kosher-takeout', 'tanach-place', 'kings', 'yomim', 'melachos', 'tanach-books', 'yiddish'],
    '2026-12-08': ['sweets', 'israel-city', 'tanach-women', 'chanukah', 'objects', 'amoraim', 'aleph-beis'],
    '2026-12-09': ['jewish-dish', 'mountains', 'shevatim', 'parsha', 'tefillos', 'masechta', 'israel-leaders'],
    '2026-12-10': ['kosher-takeout', 'waters', 'kings', 'yomim', 'mishkan', 'mefarshim', 'tannaim'],
    '2026-12-11': ['shabbos-food', 'tanach-place', 'neviim', 'israel-leaders', 'brachos', 'chassidus', 'tanach-books']
  },
  prompts: [],
  tierFixes: {},
  remove: {
    'sefer': ['Sefer Yetzirah', 'Sifri', 'Sifra', 'Mechilta', 'Targum Onkelos', 'Targum Yonasan', "Avos d'Rabbi Nosson", 'Mesilas Yesharim', 'Kehillas Yaakov'],
    'pesach-food': ['Hard matzah vs soft matzah', 'Shmurah matzah with wine', 'Matzah brei sweet', 'Matzah brei savory'],
    'seder': ['Bedikas chametz', 'Biur chametz', 'Kol Chamira', 'Mechiras chametz', 'Kashering', 'Sefiras haomer', 'Maos chittim', 'Taanis Bechoros', 'Search for chametz', 'Sell chametz']
  },
  retire: []
};
