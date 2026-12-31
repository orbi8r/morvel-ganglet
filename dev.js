export const BOOK = {
  1: "Black Window", 2: "Gawkeye", 3: "Pocket Raccoon", 4: "Mistique", 5: "Bub",
  6: "Captain Hamerica", 7: "Black Panter", 8: "Grout", 9: "Aunt-Man", 10: "Quacksilver",
  11: "Spoderman", 12: "Woolverine", 13: "Deadcool", 14: "Ghost Cider", 15: "Vogue",
  16: "Chor", 17: "DrManner", 18: "Magnetoe", 19: "Professor Ex", 20: "Iron Pan",
  21: "Thonos", 22: "DrBoom", 23: "Gambet", 24: "Scarlet Twitch", 25: "Loko",
  "5b": "The Gentry", "17b": "Sulk",
};
export const label=(id,name,i)=>i==null&&BOOK[id]||name;
export const bond=key=>key.split("-").map(k=>BOOK[k]).join(" and ");
export const TERMS={};
