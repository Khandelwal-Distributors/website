// Godrej ACs: every split, window, cassette and tower model on godrejenterprises.com on 24 December 2026,
// plus models on the current price list. `price` is our selling price.
// HIC 18J4 and HIC 18Z3 VA IOT have no specs here because Godrej's own pages show another model's figures.
export interface GodrejModel {
  id: string;
  model: string;
  group: string;
  ton: number;
  star: number;
  iseer?: number;
  /** Rated cooling capacity, W */
  watts?: number;
  /** BEE label: units a year at 1,600 hours */
  units?: number;
  /** Lowest indoor noise, dB(A) */
  quiet?: number;
  smart?: boolean;
  finish?: string;
  note?: string;
  mrp?: number;
  /** Our price, GST included */
  price?: number;
  /** File name in /img/godrej, without extension */
  image?: string;
}

export const GODREJ_MODELS: GodrejModel[] = [
  { id: "hic12a3thpaig4", model: "HIC 12A3TH PA IG 4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, finish: "Ivy beige", image: "hic12a3thpaig4" },
  { id: "hic12a3thpail4", model: "HIC 12A3TH PA IL 4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, finish: "Ivy blue", image: "hic12a3thpail4" },
  { id: "hic12a3thpawg4", model: "HIC 12A3TH PA WG 4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, finish: "Wave beige", image: "hic12a3thpawg4" },
  { id: "hic12a3thpawl4", model: "HIC 12A3TH PA WL 4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, finish: "Wave blue", image: "hic12a3thpawl4" },
  { id: "hic12a3thpaigiot4", model: "HIC 12A3TH PAIGIOT4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, finish: "Ivy beige", image: "hic12a3thpaigiot4" },
  { id: "hic12a3thpailiot4", model: "HIC 12A3TH PAILIOT4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, finish: "Ivy blue", image: "hic12a3thpailiot4" },
  { id: "hic12a3thpawgiot4", model: "HIC 12A3TH PAWGIOT4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, finish: "Wave beige", image: "hic12a3thpawgiot4" },
  { id: "hic12a3thpawliot4", model: "HIC 12A3TH PAWLIOT4", group: "art", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, finish: "Wave blue", image: "hic12a3thpawliot4" },
  { id: "hic12q3thwa", model: "HIC 12Q3TH WA", group: "q", ton: 1, star: 3, iseer: 4.35, watts: 3450, units: 614, quiet: 33, image: "hic12q3thwa" },
  { id: "hic12y3thcaiot4", model: "HIC 12Y3TH CA IOT4", group: "y", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, image: "hic12y3thcaiot4" },
  { id: "hic12y3thgaiot4", model: "HIC 12Y3TH GA IOT4", group: "y", ton: 1, star: 3, mrp: 42590, smart: true, price: 32785 },
  { id: "hic12y3thwa", model: "HIC 12Y3TH WA", group: "y", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, mrp: 41600, image: "hic12y3thwa", price: 31644 },
  { id: "hic12z3thgaal", model: "HIC 12Z3TH GA AL", group: "z", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, note: "Anti-Leak", finish: "White, gold strip", image: "hic12z3thgaal" },
  { id: "hic12z3thvaiot4", model: "HIC 12Z3TH VA IOT4", group: "z", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, smart: true, image: "hic12z3thvaiot4" },
  { id: "hic12z3thwa", model: "HIC 12Z3TH WA", group: "z", ton: 1, star: 3, iseer: 4.31, watts: 3380, units: 608, quiet: 35, image: "hic12z3thwa" },
  { id: "hic12j5tgwa", model: "HIC 12J5TG WA", group: "j", ton: 1, star: 5, iseer: 5.7, watts: 3450, units: 469, quiet: 40, mrp: 49090, image: "hic12j5tgwa", price: 36454 },
  { id: "hic12q5thwa", model: "HIC 12Q5TH WA", group: "q", ton: 1, star: 5, iseer: 5.66, watts: 3450, units: 472, quiet: 36, image: "hic12q5thwa" },
  { id: "hic15y3tsca", model: "HIC 15Y3TS CA", group: "turbo", ton: 1.2, star: 3, iseer: 4.31, watts: 4050, units: 728, quiet: 37, image: "hic15y3tsca" },
  { id: "hic15z3tswa", model: "HIC 15Z3TS WA", group: "turbo", ton: 1.2, star: 3, iseer: 4.31, watts: 4050, units: 728, quiet: 37, image: "hic15z3tswa" },
  { id: "hfc18r2thwa", model: "HFC 18R2TH WA", group: "fixed", ton: 1.5, star: 2, iseer: 3.84, watts: 5050, units: 1019, quiet: 34, mrp: 47150, image: "hfc18r2thwa", price: 39820 },
  { id: "wfc18f2thwa", model: "WFC 18F2TH WA", group: "window", ton: 1.5, star: 2, note: "Fixed speed", price: 31405 },
  { id: "cic18gtc31zp", model: "CIC 18GTC3 1ZP", group: "cas-oneway", ton: 1.5, star: 3, iseer: 4.39, watts: 5250, units: 926, quiet: 41, mrp: 95500, image: "cic18gtc31zp", price: 68310 },
  { id: "hic18a3tgpaig4", model: "HIC 18A3TG PA IG 4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, finish: "Ivy beige", image: "hic18a3tgpaig4" },
  { id: "hic18a3tgpail4", model: "HIC 18A3TG PA IL 4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, finish: "Ivy blue", image: "hic18a3tgpail4" },
  { id: "hic18a3tgpawg4", model: "HIC 18A3TG PA WG 4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, finish: "Wave beige", image: "hic18a3tgpawg4" },
  { id: "hic18a3tgpaigiot4", model: "HIC 18A3TG PAIGIOT4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Ivy beige", image: "hic18a3tgpaigiot4" },
  { id: "hic18a3tgpawgiot4", model: "HIC 18A3TG PAWGIOT4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Wave beige", image: "hic18a3tgpawgiot4" },
  { id: "hic18a3tgpawliot4", model: "HIC 18A3TG PAWLIOT4", group: "art", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Wave blue", image: "hic18a3tgpawliot4" },
  { id: "hic18n3thwa", model: "HIC 18N3TH WA", group: "n", ton: 1.5, star: 3, mrp: 47190, price: 34210 },
  { id: "hic18q3tgwa", model: "HIC 18Q3TG WA", group: "q", ton: 1.5, star: 3, iseer: 4.38, watts: 5000, units: 884, quiet: 38, image: "hic18q3tgwa" },
  { id: "hic18q3thwa", model: "HIC 18Q3TH WA", group: "q", ton: 1.5, star: 3, iseer: 4.39, watts: 4800, units: 846, quiet: 36, mrp: 45300, image: "hic18q3thwa", price: 33649 },
  { id: "hic18v3tgwatk4", model: "HIC 18V3TG WA TK 4", group: "vogue", ton: 1.5, star: 3, mrp: 48050, finish: "Teak", price: 35058 },
  { id: "hic18v3tgwacyiot4", model: "HIC 18V3TG WACYIOT4", group: "vogue", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Cypress", image: "hic18v3tgwacyiot4" },
  { id: "hic18v3tgwamgiot4", model: "HIC 18V3TG WAMGIOT4", group: "vogue", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Mahogany", image: "hic18v3tgwamgiot4" },
  { id: "hic18v3tgwamwiot4", model: "HIC 18V3TG WAMWIOT4", group: "vogue", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Marble white", image: "hic18v3tgwamwiot4" },
  { id: "hic18v3tgwatkiot4", model: "HIC 18V3TG WATKIOT4", group: "vogue", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, finish: "Teak", image: "hic18v3tgwatkiot4" },
  { id: "hic18x3tgca", model: "HIC 18X3TG CA", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, finish: "White, chrome strip", image: "hic18x3tgca" },
  { id: "hic18x3tgcaiot4", model: "HIC 18X3TG CA IOT4", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, smart: true, finish: "White, chrome strip", image: "hic18x3tgcaiot4" },
  { id: "hic18x3tgcaiot4d", model: "HIC 18X3TG CA IOT4D", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, smart: true, finish: "White, chrome strip", note: "Comfort Flow louvre", image: "hic18x3tgcaiot4d" },
  { id: "hic18x3tgga", model: "HIC 18X3TG GA", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, finish: "White, copper gold strip", image: "hic18x3tgga" },
  { id: "hic18x3tggaiot4", model: "HIC 18X3TG GA IOT4", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, smart: true, finish: "White, copper gold strip", image: "hic18x3tggaiot4" },
  { id: "hic18x3tggaiot4d", model: "HIC 18X3TG GA IOT4D", group: "regalis", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 37, smart: true, finish: "White, copper gold strip", note: "Comfort Flow louvre", image: "hic18x3tggaiot4d" },
  { id: "hic18y3tgwa", model: "HIC 18Y3TG WA", group: "y", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, mrp: 42300, image: "hic18y3tgwa", price: 34210 },
  { id: "hic18z3tggaal", model: "HIC 18Z3TG GA AL", group: "z", ton: 1.5, star: 3, mrp: 48990, note: "Anti-Leak", finish: "White, gold strip", price: 35893 },
  { id: "hic18z3tgvaiot4", model: "HIC 18Z3TG VA IOT4", group: "z", ton: 1.5, star: 3, smart: true, image: "hic18z3tgvaiot4" },
  { id: "hic18z3tgwa", model: "HIC 18Z3TG WA", group: "z", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, mrp: 46990, image: "hic18z3tgwa", price: 33649 },
  { id: "hic18z3tgwaiot4", model: "HIC 18Z3TG WA IOT4", group: "z", ton: 1.5, star: 3, iseer: 4.31, watts: 5000, units: 899, quiet: 38, smart: true, mrp: 47500, image: "hic18z3tgwaiot4", price: 35332 },
  { id: "sic18ttc3gwc", model: "SIC 18TTC3-GWC", group: "classic", ton: 1.5, star: 3, iseer: 3.9, units: 952, quiet: 42, image: "sic18ttc3gwc" },
  { id: "sic18ttc3wwa", model: "SIC 18TTC3-WWA", group: "classic", ton: 1.5, star: 3, iseer: 3.95, units: 980, quiet: 40, image: "sic18ttc3wwa" },
  { id: "sic18vtc3wybcyp", model: "SIC 18VTC3 WYB CYP", group: "vogue", ton: 1.5, star: 3, iseer: 3.95, units: 980, quiet: 40, finish: "Cypress", image: "sic18vtc3wybcyp" },
  { id: "sic18vtc3wybtk", model: "SIC 18VTC3 WYB TK", group: "vogue", ton: 1.5, star: 3, iseer: 3.95, units: 980, quiet: 40, finish: "Teak", image: "sic18vtc3wybtk" },
  { id: "sic18vtc3wzqmbbiot", model: "SIC 18VTC3 WZQ MBB IOT", group: "vogue", ton: 1.5, star: 3, iseer: 3.9, watts: 5050, units: 1004, quiet: 38, smart: true, finish: "Marble beige", image: "sic18vtc3wzqmbbiot" },
  { id: "sic18vtc3wzqmbwiot", model: "SIC 18VTC3 WZQ MBW IOT", group: "vogue", ton: 1.5, star: 3, iseer: 3.9, watts: 5050, units: 1004, quiet: 38, smart: true, finish: "Marble white", image: "sic18vtc3wzqmbwiot" },
  { id: "sih18itc3wwssplit", model: "SIH 18ITC3 WWS Split", group: "hot-cold", ton: 1.5, star: 3, iseer: 4.1, watts: 5050, units: 953, quiet: 38, image: "sih18itc3wwssplit" },
  { id: "wic18w3tgwa", model: "WIC 18W3TG WA", group: "window", ton: 1.5, star: 3, iseer: 3.31, watts: 5100, units: 1193, quiet: 52, mrp: 39990, image: "wic18w3tgwa", price: 31966 },
  { id: "hic18j4tgwa", model: "HIC 18J4TG WA", group: "j", ton: 1.5, star: 4, image: "hic18j4tgwa" },
  { id: "hic18j5tggaiot4", model: "HIC 18J5TG GA IOT4", group: "j", ton: 1.5, star: 5, iseer: 5.65, watts: 4800, units: 658, quiet: 38, smart: true, image: "hic18j5tggaiot4" },
  { id: "hic18j5tgwa", model: "HIC 18J5TG WA", group: "j", ton: 1.5, star: 5, iseer: 5.65, watts: 4800, units: 658, quiet: 38, mrp: 54690, image: "hic18j5tgwa", price: 41503 },
  { id: "hic18j5tgwaiot4", model: "HIC 18J5TG WA IOT4", group: "j", ton: 1.5, star: 5, iseer: 5.65, watts: 4800, units: 658, quiet: 38, smart: true, image: "hic18j5tgwaiot4" },
  { id: "hic18q5thwa", model: "HIC 18Q5TH WA", group: "q", ton: 1.5, star: 5, iseer: 5.65, watts: 4800, units: 657, quiet: 37, mrp: 54690, image: "hic18q5thwa", price: 41503 },
  { id: "hic19j5tgwa", model: "HIC 19J5TG WA", group: "j", ton: 1.5, star: 5, iseer: 5.8, watts: 5150, units: 688, quiet: 40, note: "Highest ISEER in the range", image: "hic19j5tgwa" },
  { id: "wic18f5tgwa", model: "WIC 18F5TG WA", group: "window", ton: 1.5, star: 5, iseer: 3.75, watts: 5100, units: 1052, quiet: 48, mrp: 50000, image: "wic18f5tgwa", price: 34771 },
  { id: "wic18t5tswa4", model: "WIC 18T5TS WA 4", group: "window", ton: 1.5, star: 5, iseer: 3.75, watts: 5100, units: 1052, quiet: 45, note: "Top throw", image: "wic18t5tswa4", price: 36454 },
  { id: "hic19m3tggaiot4", model: "HIC 19M3TG GA IOT4", group: "magnus", ton: 1.6, star: 3, iseer: 4.4, watts: 5300, units: 933, quiet: 40, smart: true, finish: "Champagne gold", image: "hic19m3tggaiot4" },
  { id: "hic19m3tgkmaiot4", model: "HIC 19M3TG KMA IOT4", group: "magnus", ton: 1.6, star: 3, iseer: 4.4, watts: 5300, units: 933, quiet: 40, smart: true, finish: "Onyx black mirror", image: "hic19m3tgkmaiot4" },
  { id: "hic19m3tgsaiot4", model: "HIC 19M3TG SA IOT4", group: "magnus", ton: 1.6, star: 3, iseer: 4.4, watts: 5300, units: 933, quiet: 40, smart: true, finish: "Silver", image: "hic19m3tgsaiot4" },
  { id: "hic19m3tgwaiot4", model: "HIC 19M3TG WA IOT4", group: "magnus", ton: 1.6, star: 3, iseer: 4.4, watts: 5300, units: 933, quiet: 40, smart: true, finish: "White", image: "hic19m3tgwaiot4" },
  { id: "hfc20r2thwa", model: "HFC 20R2TH WA", group: "fixed", ton: 1.7, star: 2, iseer: 3.94, watts: 5700, units: 1119, quiet: 38, mrp: 51790, image: "hfc20r2thwa", price: 41200 },
  { id: "ac-3-star-inverter-17tr", model: "1.7 TR 3 star inverter", group: "classic", ton: 1.7, star: 3, iseer: 3.95, units: 1201, quiet: 38, image: "ac-3-star-inverter-17tr" },
  { id: "hic20j3tgwatc4", model: "HIC 20J3TG WA TC4", group: "turbo", ton: 1.7, star: 3, iseer: 4.45, watts: 5700, units: 992, quiet: 40, image: "hic20j3tgwatc4" },
  { id: "hic20j5tgwatc4", model: "HIC 20J5TG WA TC4", group: "turbo", ton: 1.7, star: 5, iseer: 5.65, watts: 5700, units: 781, quiet: 38, image: "hic20j5tgwatc4" },
  { id: "cic21gtc31zp", model: "CIC 21GTC3 1ZP", group: "cas-oneway", ton: 1.8, star: 3, iseer: 4.37, watts: 6200, units: 1099, quiet: 42, mrp: 99500, image: "cic21gtc31zp", price: 72160 },
  { id: "cfc24d2tgwa4", model: "CFC 24D2TG WA 4", group: "cas-fixed", ton: 2, star: 2, iseer: 3.9, watts: 6200, units: 1232, quiet: 43, mrp: 125000, image: "cfc24d2tgwa4", price: 75460 },
  { id: "cfc24m2tgwa4", model: "CFC 24M2TG WA 4", group: "cas-fixed", ton: 2, star: 2, iseer: 3.9, watts: 6200, units: 1232, quiet: 43, mrp: 109000, image: "cfc24m2tgwa4", price: 75460 },
  { id: "cic24d2tgwa4", model: "CIC 24D2TG WA 4", group: "cas-inv", ton: 2, star: 2, iseer: 4.25, watts: 7000, units: 1276, quiet: 43, mrp: 121000, image: "cic24d2tgwa4", price: 73810 },
  { id: "cic24m2tgwa4", model: "CIC 24M2TG WA 4", group: "cas-inv", ton: 2, star: 2, iseer: 4.25, watts: 7000, units: 1276, quiet: 43, mrp: 109000, image: "cic24m2tgwa4", price: 73810 },
  { id: "hfc24k2tgwa", model: "HFC 24K2TG WA", group: "fixed", ton: 2, star: 2, mrp: 64150, price: 45633 },
  { id: "tic24m2tgga4", model: "TIC 24M2TG GA 4", group: "tower", ton: 2, star: 2, iseer: 4.1, watts: 7100, units: 1341, quiet: 39, mrp: 120000, image: "tic24m2tgga4", price: 88110 },
  { id: "cfc24ftc34ya", model: "CFC 24FTC3 4YA", group: "cas-fixed", ton: 2, star: 3, iseer: 3.9, watts: 6200, units: 1232, quiet: 43, image: "cfc24ftc34ya" },
  { id: "cic24ftc34ya", model: "CIC 24FTC3 4YA", group: "cas-inv", ton: 2, star: 3, iseer: 3.65, watts: 7000, units: 1232, quiet: 43, image: "cic24ftc34ya" },
  { id: "cic24gtc31zp", model: "CIC 24GTC3 1ZP", group: "cas-oneway", ton: 2, star: 3, iseer: 4.39, watts: 6800, units: 1198, quiet: 44, mrp: 105000, image: "cic24gtc31zp", price: 80960 },
  { id: "hic24j3tswa", model: "HIC 24J3TS WA", group: "j", ton: 2, star: 3, iseer: 4.39, watts: 6100, units: 1077, quiet: 40, mrp: 60290, image: "hic24j3tswa", price: 44169 },
  { id: "hic24q3thwa", model: "HIC 24Q3TH WA", group: "q", ton: 2, star: 3, iseer: 4.4, watts: 6100, units: 1074, quiet: 38, image: "hic24q3thwa" },
  { id: "hic30k3tgra4", model: "HIC 30K3TG RA 4", group: "large", ton: 2.5, star: 3, iseer: 4.33, watts: 7050, units: 1261, quiet: 38, finish: "White, rose gold strip", mrp: 66690, image: "hic30k3tgra4", price: 51040 },
  { id: "cfc36ftc24ya", model: "CFC 36FTC2 4YA", group: "cas-fixed", ton: 3, star: 2, iseer: 3.15, watts: 10600, units: 2609, quiet: 48, mrp: 133550, image: "cfc36ftc24ya", price: 101860 },
  { id: "cic36d3tgwa4", model: "CIC 36D3TG WA 4", group: "cas-inv", ton: 3, star: 3, iseer: 3.65, watts: 10600, units: 2251, quiet: 48, mrp: 155500, image: "cic36d3tgwa4", price: 101310 },
  { id: "cic36ftc34ya", model: "CIC 36FTC3 4YA", group: "cas-inv", ton: 3, star: 3, iseer: 3.65, watts: 10600, units: 2251, quiet: 48, mrp: 146550, image: "cic36ftc34ya", price: 101310 },
  { id: "cic36m3tgwa4", model: "CIC 36M3TG WA 4", group: "cas-inv", ton: 3, star: 3, iseer: 3.65, watts: 10600, units: 2251, quiet: 48, image: "cic36m3tgwa4" },
  { id: "hic36b3thwa4", model: "HIC 36B3TH WA 4", group: "large", ton: 3, star: 3, iseer: 4.31, watts: 8000, units: 1438, quiet: 40, image: "hic36b3thwa4" },
  { id: "tic36m3tgga4", model: "TIC 36M3TG GA 4", group: "tower", ton: 3, star: 3, iseer: 3.61, watts: 11000, units: 2362, quiet: 42, mrp: 142850, image: "tic36m3tgga4", price: 106260 },
  { id: "cic48d2tgwa4", model: "CIC 48D2TG WA 4", group: "cas-inv", ton: 4, star: 2, iseer: 3.55, watts: 13500, units: 2943, quiet: 48, mrp: 180500, image: "cic48d2tgwa4", price: 127160 },
  { id: "cic48m2tgwa4", model: "CIC 48M2TG WA 4", group: "cas-inv", ton: 4, star: 2, iseer: 3.55, watts: 13500, units: 2943, quiet: 48, mrp: 167000, image: "cic48m2tgwa4", price: 127160 },
  { id: "tic48m2tgga4", model: "TIC 48M2TG GA 4", group: "tower", ton: 4, star: 2, iseer: 3.51, watts: 13200, units: 2907, quiet: 44, mrp: 170000, image: "tic48m2tgga4", price: 138160 },
];
