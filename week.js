// The Daily Flock: weekly plan. Rewritten every Friday by the weekly planner.
// days      : which 7 prompts run on each date (New York time). Dates not listed use the normal rotation.
// prompts   : new or replacement prompts (same text format as prompts.js; tier lines 1,6,2,3,4,G)
// tierFixes : move answers between rarity tiers ("Common","Crowd Pick","Uncommon","Rare","Deep Cut")
// remove    : answers that are wrong for their question
var WEEK = {
  updated: '2026-12-03',
  days: {
    '2026-12-03': ['shabbos-food', 'north-america', 'rebbes', 'shuls', 'parsha', 'mitzvah', 'sefer'],
    '2026-12-04': ['chanukah', 'kosher-takeout', 'israel-city', 'tannaim', 'yiddish', 'tanach-books', 'brachos']
  },
  prompts: [
    {group: 'calendar', id: 'chanukah', q: 'Name something connected to Chanukah.', options: {drop: ['the']}, text: `
1: Menorah~menora~chanukiah~chanukia~hanukkiah~chanukah menorah | Latkes~latke~potato latkes~levivot | Dreidel~dreidels~sevivon | Sufganiyot~sufganiyah~sufganiya~jelly donuts~jelly doughnuts~donuts~doughnuts~ponchkes | Maccabees~maccabim~the maccabees~macabees | Chanukah gelt~gelt~chocolate coins~chocolate gelt
6: Oil~jug of oil~pach shemen~cruse of oil~the oil~olive oil~shemen~flask of oil
2: Candles~chanukah candles~neiros~neros~lighting candles~lighting the menorah~hadlakas neiros | Shamash~shammash~shamos~shames | Maoz Tzur~maoz tsur~mooz tzur | Hallel | Al Hanissim~al hanisim | Yehuda HaMaccabi~yehuda hamaccabee~judah maccabee~judah the maccabee | Matisyahu~mattisyahu~mattathias~matityahu | Antiochus~antiochus epiphanes | Yevanim~greeks~the greeks~greek army~syrian greeks | Beis Hamikdash~the temple~temple~beis hamikdosh~second temple | Chashmonaim~chashmonayim~hasmoneans~chashmonai | Nes Gadol Haya Sham~nes gadol haya po~great miracle happened there | Eight nights~8 nights~eight days~8 days | Haneiros Halalu~haneros halalu | Kislev~25 kislev~chof hey kislev | Window~menorah in the window~lighting in the window | Presents~gifts~chanukah presents | Miracle of the oil~nes pach hashemen~the miracle
3: Yehudis~judith~yehudit | Elazar and the elephant~elazar~elazar avaran | Chana and her seven sons~chana and seven sons~hannah and her seven sons | Zos Chanukah~zot chanukah | Cheese~dairy foods~milchigs~eating dairy | Modiin~modi'in | Mehadrin min hamehadrin~mehadrin | Pirsumei nisa~pirsumei nissa~publicizing the miracle | Rosh Chodesh Teves~rosh chodesh tevet | Beis Shammai and Beis Hillel~beis hillel~adding a candle each night~mosif vehoilech | Shabbos Chanukah | Krias HaNesiim~nesiim~torah reading of the nesiim | Misyavnim~hellenists~hellenist jews | Kohen Gadol~kohen gadol's seal~seal of the kohen gadol~chosam shel kohen gadol | Below twenty amos~20 amos | Opposite the mezuzah~left side of the door~doorway | Chanukas Hamizbeach~rededication of the altar~rededication of the temple | Wicks~psilos~ptilos | Olive oil menorah~oil menorah | Bnei Chashmonai
4: Megillas Antiochus~megilat antiochus~scroll of antiochus | Nikanor~nicanor | Apollonius | Seron | Lysias | Bacchides | Yochanan Kohen Gadol~yochanan ben matisyahu | Shimon HaChashmonai~shimon the hasmonean | Yonasan HaChashmonai~jonathan apphus | Beis Zecharia~beit zechariah | Emmaus | Beis Choron~beit horon | Yemei shmonah~shemonas yemei chanukah
G: Yom Nikanor~yom nicanor~day of nikanor
`}
  ],
  tierFixes: {},
  remove: {
    'sefer': ['Sefer Yetzirah', 'Sifri', 'Sifra', 'Mechilta', 'Targum Onkelos', 'Targum Yonasan', "Avos d'Rabbi Nosson", 'Mesilas Yesharim', 'Kehillas Yaakov'],
    'pesach-food': ['Hard matzah vs soft matzah', 'Shmurah matzah with wine', 'Matzah brei sweet', 'Matzah brei savory'],
    'seder': ['Bedikas chametz', 'Biur chametz', 'Kol Chamira', 'Mechiras chametz', 'Kashering', 'Sefiras haomer', 'Maos chittim', 'Taanis Bechoros', 'Search for chametz', 'Sell chametz']
  }
};
