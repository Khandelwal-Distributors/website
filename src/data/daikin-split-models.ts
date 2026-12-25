// Daikin wall splits, 2026 star-label series (XV16). MRP: Daikin price sheet, November-December 2026.
// `price` is our selling price for the indoor and outdoor unit, GST included.
// Specs and photos: mydaikinstore.com product pages, 24 December 2026. A model with no specs is not on that store.
export interface DaikinSplit {
  id: string;
  /** Indoor unit */
  model: string;
  /** Outdoor unit */
  odu: string;
  group: string;
  /** Nominal size on the price sheet; `watts` is the rated capacity */
  ton: number;
  star: number;
  mrp: number;
  price?: number;
  watts?: number;
  iseer?: number;
  /** Units a year, Daikin's rated figure */
  units?: number;
  /** Indoor sound, dB: lowest and highest fan speed */
  quiet?: number;
  loud?: number;
  /** Air throw, m */
  throw?: number;
  /** Airflow, m³/min */
  airflow?: number;
  /** Highest outdoor temperature for cooling, °C */
  maxC?: number;
  amps?: number;
  mcb?: number;
  volts?: string;
  /** H x W x D, mm */
  idu?: string;
  iduKg?: number;
  oduDim?: string;
  oduKg?: number;
  compressor?: string;
  /** Longest pipe run / height, m */
  pipe?: string;
  /** Suffix on Daikin's store, where it differs from the price sheet */
  storeModel?: string;
  /** File in /img/daikin/label-*.webp */
  label?: string;
}

export const DAIKIN_SPLITS: DaikinSplit[] = [
  { id: "ftkf35xv16maa", model: "FTKF35XV16MAA", odu: "RKF35XV16MAA", group: "ftkf", ton: 1, star: 5, mrp: 66900, price: 49228, watts: 3520, iseer: 6.75, units: 413, quiet: 30, loud: 44, throw: 20, airflow: 17.2, maxC: 55, amps: 3.06, mcb: 20, volts: "130 to 285", idu: "325 x 1060 x 278", iduKg: 16, oduDim: "595 x 845 x 300", oduKg: 32.5, compressor: "Swing", pipe: "20/16", label: "ftkf35xv16maa" },
  { id: "ftkf50xv16maa", model: "FTKF50XV16MAA", odu: "RKF50XV16MAA", group: "ftkf", ton: 1.5, star: 5, mrp: 89800, price: 68872, watts: 5000, iseer: 6.3, units: 615, quiet: 31, loud: 47, throw: 22, airflow: 19, maxC: 55, amps: 4.91, mcb: 20, volts: "130 to 285", idu: "325 x 1060 x 278", iduKg: 16, oduDim: "695 x 930 x 350", oduKg: 45.5, compressor: "Swing", pipe: "25/20", label: "ftkf50xv16maa" },
  { id: "ftkf60xv16laa", model: "FTKF60XV16LAA", odu: "RKF60XV16LAA", group: "ftkf", ton: 1.8, star: 5, mrp: 110700, price: 87910, watts: 6000, iseer: 6, units: 774, quiet: 37, loud: 49, throw: 25, airflow: 23, maxC: 55, amps: 5.92, mcb: 20, volts: "130 to 285", idu: "325 x 1220 x 278", iduKg: 19.5, oduDim: "695 x 930 x 350", oduKg: 47.5, compressor: "Swing", pipe: "25/20", label: "ftkf60xv16laa" },
  { id: "jtkj35xv16vaa", model: "JTKJ35XV16VAA", odu: "RKJ35XV16VAA", group: "jtkj", ton: 1, star: 5, mrp: 62400, price: 46126, watts: 3500, iseer: 5.7, units: 475, quiet: 31, loud: 46, throw: 16, airflow: 14.8, maxC: 55, amps: 3.8, mcb: 15, volts: "130 to 285", idu: "298 x 892 x 231", iduKg: 11, oduDim: "550 x 675 x 284", oduKg: 24.5, compressor: "Swing", pipe: "15/12", label: "jtkj35xv16vaa" },
  { id: "jtkj53xv16maa", model: "JTKJ53XV16MAA", odu: "RKJ53XV16MAA", group: "jtkj", ton: 1.5, star: 5, mrp: 77200, price: 58084, watts: 5280, iseer: 5.7, units: 717, quiet: 31, loud: 48, throw: 22, airflow: 20.2, maxC: 55, amps: 5.93, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "595 x 845 x 300", oduKg: 32.4, compressor: "Swing", pipe: "20/16", label: "jtkj53xv16maa" },
  { id: "jtkj60xv16maa", model: "JTKJ60XV16MAA", odu: "RKJ60XV16MAA", group: "jtkj", ton: 1.8, star: 5, mrp: 96300, price: 74483, watts: 6000, iseer: 5.7, units: 814, quiet: 31, loud: 49, throw: 22, airflow: 21.3, maxC: 55, amps: 6.54, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "695 x 930 x 350", oduKg: 45.5, compressor: "Swing", pipe: "25/20", label: "jtkj60xv16maa" },
  { id: "ftkr35xv16vaa", model: "FTKR35XV16VAA", odu: "RKR35XV16VAA", group: "ftkr", ton: 1, star: 5, mrp: 58500, price: 42558, watts: 3500, iseer: 5.7, units: 475, quiet: 31, loud: 46, throw: 16, airflow: 14.8, maxC: 55, amps: 3.8, mcb: 15, volts: "130 to 285", idu: "298 x 892 x 231", iduKg: 10.5, oduDim: "550 x 675 x 284", oduKg: 24.5, compressor: "Swing", pipe: "15/12", label: "ftkr35xv16vaa" },
  { id: "ftkr50xv16mka", model: "FTKR50XV16MKA", odu: "RKR50XV16MKA", group: "ftkr", ton: 1.5, star: 5, mrp: 71000, price: 53843, watts: 5000, iseer: 5.7, units: 679, quiet: 31, loud: 48, throw: 22, airflow: 19.4, maxC: 55, amps: 5.51, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "595 x 845 x 300", oduKg: 32.4, compressor: "Swing", pipe: "20/16", label: "ftkr50xv16mka" },
  { id: "ftkr60xv16maa", model: "FTKR60XV16MAA", odu: "RKR60XV16MAA", group: "ftkr", ton: 1.8, star: 5, mrp: 94200, price: 72794, watts: 6000, iseer: 5.7, units: 814, quiet: 31, loud: 49, throw: 22, airflow: 21.3, maxC: 55, amps: 6.54, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "695 x 930 x 350", oduKg: 45.5, compressor: "Swing", pipe: "25/20", label: "ftkr60xv16maa" },
  { id: "ftkm35xv16vaa", model: "FTKM35XV16VAA", odu: "RKM35XV16VAA", group: "ftkm", ton: 1, star: 5, mrp: 55900, price: 41280, watts: 3500, iseer: 5.7, units: 475, quiet: 31, loud: 46, throw: 16, airflow: 14.8, maxC: 55, amps: 3.8, mcb: 15, volts: "130 to 285", idu: "298 x 892 x 231", iduKg: 11, oduDim: "550 x 675 x 284", oduKg: 24.5, compressor: "Swing", pipe: "15/12", label: "ftkm35xv16vaa" },
  { id: "ftkm50xv16mla", model: "FTKM50XV16MLA", odu: "RKM50XV16MLA", group: "ftkm", ton: 1.5, star: 5, mrp: 68200, price: 51563, watts: 5000, iseer: 5.7, units: 679, quiet: 31, loud: 48, throw: 22, airflow: 19.4, maxC: 55, amps: 5.51, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "595 x 845 x 300", oduKg: 30.5, compressor: "Swing", pipe: "20/16", storeModel: "FTKM50XV16MKA", label: "ftkm50xv16mka" },
  { id: "ftkm53xv16mba", model: "FTKM53XV16MBA", odu: "RKM53XV16MBA", group: "ftkm", ton: 1.5, star: 5, mrp: 71600, price: 53609 },
  { id: "ftkm60xv16mab", model: "FTKM60XV16MAB", odu: "RKM60XV16MAA", group: "ftkm", ton: 1.8, star: 5, mrp: 91300, price: 70514, watts: 6000, iseer: 5.7, units: 814, quiet: 31, loud: 49, throw: 22, airflow: 21.3, maxC: 55, amps: 6.54, mcb: 20, volts: "130 to 285", idu: "325 x 1065 x 280", iduKg: 16, oduDim: "695 x 930 x 350", oduKg: 45.5, compressor: "Swing", pipe: "25/20", storeModel: "FTKM60XV16MAA", label: "ftkm60xv16maa" },
  { id: "ftku35xv16vaa", model: "FTKU35XV16VAA", odu: "RKU35XV16VAA", group: "ftku", ton: 1, star: 5, mrp: 53900, price: 40092, watts: 3500, iseer: 5.7, units: 475, quiet: 31, loud: 46, throw: 16, airflow: 14.8, maxC: 55, amps: 3.8, mcb: 15, volts: "130 to 285", idu: "298 x 885 x 239", iduKg: 11, oduDim: "550 x 675 x 284", oduKg: 24.5, compressor: "Swing", pipe: "15/12", label: "ftku35xv16vaa" },
  { id: "ftku42xv16uka", model: "FTKU42XV16UKA", odu: "RKU42XV16UKA", group: "ftku", ton: 1.2, star: 5, mrp: 59000, price: 43477 },
  { id: "ftku50xv16mla", model: "FTKU50XV16MLA", odu: "RKU50XV16MLA", group: "ftku", ton: 1.5, star: 5, mrp: 65800, price: 48986, watts: 5000, iseer: 5.7, units: 679, quiet: 31, loud: 48, throw: 22, airflow: 19.4, maxC: 55, amps: 5.51, mcb: 20, volts: "130 to 285", idu: "325 x 1060 x 284", iduKg: 15.5, oduDim: "595 x 845 x 300", oduKg: 29.5, compressor: "Swing", pipe: "20/16", storeModel: "FTKU50XV16MKA", label: "ftku50xv16mka" },
  { id: "ftkp50xv16vka", model: "FTKP50XV16VKA", odu: "RKP50XV16VKA", group: "ftkp", ton: 1.5, star: 4, mrp: 60000, price: 42272 },
  { id: "ftxf50xv16vaa", model: "FTXF50XV16VAA", odu: "RXF50XV16VAA", group: "ftxf", ton: 1.5, star: 4, mrp: 85600, price: 65715, watts: 5000, iseer: 5.2, units: 744, quiet: 32, loud: 47, throw: 22, airflow: 14.9, maxC: 54, amps: 5.63, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 239", iduKg: 10.5, oduDim: "595 x 845 x 300", oduKg: 39.5, compressor: "Swing", pipe: "30/16", label: "ftxf50xv16vaa" },
  { id: "ftht35xv16waa", model: "FTHT35XV16WAA", odu: "RHT35XV16WAA", group: "ftht", ton: 1, star: 3, mrp: 51500, price: 37244, watts: 3520, iseer: 4.4, units: 619, quiet: 27, loud: 42, throw: 14.5, airflow: 11.1, maxC: 54, amps: 5.03, mcb: 15, volts: "130 to 285", idu: "298 x 800 x 239", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 22, compressor: "Swing", pipe: "15/12", label: "ftht35xv16waa" },
  { id: "ftht50xv16vaa", model: "FTHT50XV16VAA", odu: "RHT50XV16VAA", group: "ftht", ton: 1.5, star: 3, mrp: 61600, price: 43487, watts: 5000, iseer: 4.4, units: 880, quiet: 32, loud: 46, throw: 16, airflow: 14.9, maxC: 54, amps: 7.17, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 239", iduKg: 10.5, oduDim: "595 x 845 x 300", oduKg: 27.5, compressor: "Swing", pipe: "20/16", label: "ftht50xv16vaa" },
  { id: "ftht60xv16uaa", model: "FTHT60XV16UAA", odu: "RHT60XV16UAA", group: "ftht", ton: 1.8, star: 3, mrp: 72200, price: 55488, watts: 6000, iseer: 4.4, units: 1055, quiet: 32, loud: 48, throw: 16, airflow: 15.3, maxC: 54, amps: 8.29, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 239", iduKg: 11, oduDim: "595 x 845 x 300", oduKg: 33, compressor: "Swing", pipe: "25/20", label: "ftht60xv16uaa" },
  { id: "ftkn35xv16waa", model: "FTKN35XV16WAA", odu: "RKL35XV16WAA", group: "ftkn", ton: 1, star: 3, mrp: 51100, price: 36446, watts: 3520, iseer: 4.4, units: 619, quiet: 27, loud: 44, throw: 15.2, airflow: 12.6, maxC: 52, amps: 4.95, mcb: 15, volts: "130 to 285", idu: "298 x 800 x 239", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 21.5, compressor: "Swing", pipe: "15/12", label: "ftkn35xv16waa" },
  { id: "ftkn50xv16vka", model: "FTKN50XV16VKA", odu: "RKL50XV16VAA", group: "ftkn", ton: 1.5, star: 3, mrp: 58200, price: 40649, watts: 5000, iseer: 4.4, units: 880, quiet: 32, loud: 48, throw: 16, airflow: 15.6, maxC: 52, amps: 7.17, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 239", iduKg: 10.5, oduDim: "595 x 845 x 300", oduKg: 27, compressor: "Swing", pipe: "25/20", label: "ftkn50xv16vka" },
  { id: "ftkl35xv16waa", model: "FTKL35XV16WAA", odu: "RKL35XV16WAA", group: "ftkl", ton: 1, star: 3, mrp: 48500, price: 34808, watts: 3520, iseer: 4.4, units: 619, quiet: 27, loud: 44, throw: 15.2, airflow: 12.6, maxC: 52, amps: 4.95, mcb: 15, volts: "130 to 285", idu: "298 x 821 x 235", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 21.5, compressor: "Swing", pipe: "15/12", storeModel: "ATKL35XV16WAA", label: "atkl35xv16waa" },
  { id: "ftkl50xv16vaa", model: "FTKL50XV16VAA", odu: "RKL50XV16VAA", group: "ftkl", ton: 1.5, star: 3, mrp: 56100, price: 39045, watts: 5000, iseer: 4.4, units: 880, quiet: 32, loud: 48, throw: 16, airflow: 15.6, maxC: 52, amps: 7.17, mcb: 20, volts: "130 to 285", idu: "298 x 906 x 235", iduKg: 10.5, oduDim: "595 x 845 x 300", oduKg: 27, compressor: "Swing", pipe: "20/16", storeModel: "ATKL50XV16VKA", label: "atkl50xv16vka" },
  { id: "ftkl60xv16vaa", model: "FTKL60XV16VAA", odu: "RKL60XV16VAA", group: "ftkl", ton: 1.8, star: 3, mrp: 68700, price: 51991, watts: 6000, iseer: 4.4, units: 1055, quiet: 32, loud: 49, throw: 16, airflow: 16.9, maxC: 52, amps: 8.29, mcb: 20, volts: "130 to 285", idu: "298 x 906 x 235", iduKg: 11, oduDim: "595 x 845 x 300", oduKg: 33.5, compressor: "Swing", pipe: "25/20", storeModel: "ATKL60XV16VAA", label: "atkl60xv16vaa" },
  { id: "ftkl71xv16maa", model: "FTKL71XV16MAA", odu: "RKL71XV16MAA", group: "ftkl", ton: 2, star: 3, mrp: 82500, price: 61821, watts: 7030, iseer: 4.4, units: 1238, quiet: 32, loud: 49, throw: 22, airflow: 21, maxC: 52, amps: 10.01, mcb: 20, volts: "130 to 285", idu: "325 x 1060 x 278", iduKg: 14, oduDim: "595 x 845 x 300", oduKg: 34.5, compressor: "Swing", pipe: "30/20", label: "ftkl71xv16maa" },
  { id: "ftkl90xv16laa", model: "FTKL90XV16LAA", odu: "RKL90XV16LAA", group: "ftkl", ton: 2.5, star: 3, mrp: 121000, price: 87805, watts: 9150, iseer: 4.8, units: 1476, quiet: 37, loud: 51, throw: 25, airflow: 23, maxC: 52, amps: 11.8, mcb: 20, volts: "130 to 285", idu: "325 x 1220 x 278", iduKg: 19.5, oduDim: "695 x 930 x 350", oduKg: 47.5, compressor: "Swing", pipe: "25/20", label: "ftkl90xv16laa" },
  { id: "ftkc35xv16waa", model: "FTKC35XV16WAA", odu: "RKC35XV16WAA", group: "ftkc", ton: 1, star: 3, mrp: 47800, price: 34082, watts: 3520, iseer: 4.4, units: 619, quiet: 27, loud: 44, throw: 15, airflow: 12.6, maxC: 52, amps: 4.95, mcb: 15, volts: "130 to 285", idu: "298 x 800 x 229", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 21.5, compressor: "Rotary", pipe: "15/12", storeModel: "FTKC35XV16WDA", label: "ftkc35xv16wda" },
  { id: "ftkc48xv16vka", model: "FTKC48XV16VKA", odu: "RKC48XV16VKA", group: "ftkc", ton: 1.4, star: 3, mrp: 53600, watts: 4800, iseer: 4.4, units: 845, quiet: 32, loud: 48, throw: 16, airflow: 15.5, maxC: 52, amps: 6.95, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 229", iduKg: 11, oduDim: "595 x 845 x 300", oduKg: 27, compressor: "Swing", pipe: "20/16", label: "ftkc48xv16vka" },
  { id: "ftkc50xv16vka", model: "FTKC50XV16VKA", odu: "RKC50XV16VKA", group: "ftkc", ton: 1.5, star: 3, mrp: 54400, price: 37983, watts: 5000, iseer: 4.4, units: 880, quiet: 32, loud: 48, throw: 16, airflow: 15.6, maxC: 52, amps: 7.17, mcb: 20, volts: "130 to 285", idu: "298 x 885 x 229", iduKg: 11, oduDim: "595 x 845 x 300", oduKg: 26.5, compressor: "Rotary", pipe: "20/16", storeModel: "FTKC50XV16VNA", label: "ftkc50xv16vna" },
  { id: "ftq28xv16wba", model: "FTQ28XV16WBA", odu: "RQ28XV16WBA", group: "ftq", ton: 0.8, star: 2, mrp: 36000, price: 29924, watts: 2800, iseer: 3.9, units: 556, quiet: 32, loud: 43, throw: 14.5, airflow: 11.9, maxC: 50, amps: 3.22, mcb: 15, volts: "160 to 264", idu: "298 x 800 x 229", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 26.5, compressor: "Rotary", pipe: "20/10", label: "ftq28xv16wba" },
  { id: "ftq30xv16vba", model: "FTQ30XV16VBA", odu: "RQ30XV16VBA", group: "ftq", ton: 0.9, star: 2, mrp: 36600, price: 31185 },
  { id: "ftq35xv16wba", model: "FTQ35XV16WBA", odu: "RQ35XV16WBA", group: "ftq", ton: 1, star: 2, mrp: 45400, price: 33877, watts: 3350, iseer: 3.9, units: 665, quiet: 35, loud: 45, throw: 14.5, airflow: 11.9, maxC: 50, amps: 3.85, mcb: 15, volts: "160 to 264", idu: "298 x 800 x 229", iduKg: 9.5, oduDim: "550 x 675 x 284", oduKg: 28.5, compressor: "Rotary", pipe: "20/10", label: "ftq35xv16wba" },
  { id: "ftb50xv16vga", model: "FTB50XV16VGA", odu: "RB50XV16VGA", group: "ftq", ton: 1.5, star: 2, mrp: 55900, price: 39116 },
  { id: "ftq50xv16uca", model: "FTQ50XV16UCA", odu: "RQ50XV16UCA", group: "ftq", ton: 1.5, star: 2, mrp: 55900, price: 41569, watts: 5050, iseer: 3.9, units: 1002, quiet: 38, loud: 48, throw: 16, airflow: 14.8, maxC: 50, amps: 5.8, mcb: 15, volts: "160 to 264", idu: "298 x 885 x 229", iduKg: 10.5, oduDim: "595 x 845 x 300", oduKg: 40.5, compressor: "Rotary", pipe: "20/10", storeModel: "FTQ50XV16VCA", label: "ftq50xv16vca" },
  { id: "fta60xv16uha", model: "FTA60XV16UHA", odu: "RA60XV16UHA", group: "ftq", ton: 1.8, star: 1, mrp: 60700, price: 47810 },
  { id: "gtkm35xv16vaa", model: "GTKM35XV16VAA", odu: "RKMG35XV16VAA", group: "builder", ton: 1, star: 5, mrp: 54100, price: 39625 },
  { id: "gtku35xv16vaa", model: "GTKU35XV16VAA", odu: "RKUG35XV16VAA", group: "builder", ton: 1, star: 5, mrp: 52200, price: 38605 },
  { id: "gtku42xv16uka", model: "GTKU42XV16UKA", odu: "RKUG42XV16UKA", group: "builder", ton: 1.2, star: 5, mrp: 57800, price: 41848 },
  { id: "gtkm50xv16mla", model: "GTKM50XV16MLA", odu: "RKMG50XV16MLA", group: "builder", ton: 1.5, star: 5, mrp: 66500, price: 49972 },
  { id: "gtkm53xv16mba", model: "GTKM53XV16MBA", odu: "RKMG53XV16MBA", group: "builder", ton: 1.5, star: 5, mrp: 69700, price: 52005 },
  { id: "gtku50xv16mla", model: "GTKU50XV16MLA", odu: "RKUG50XV16MLA", group: "builder", ton: 1.5, star: 5, mrp: 63500, price: 47333 },
  { id: "gtkm60xv16mab", model: "GTKM60XV16MAB", odu: "RKMG60XV16MAA", group: "builder", ton: 1.8, star: 5, mrp: 89400, price: 68839 },
  { id: "gtht35xv16waa", model: "GTHT35XV16WAA", odu: "RHTG35XV16WAA", group: "builder", ton: 1, star: 3, mrp: 50100, price: 35990 },
  { id: "gtkc35xv16waa", model: "GTKC35XV16WAA", odu: "RKCG35XV16WAA", group: "builder", ton: 1, star: 3, mrp: 46000, price: 32646 },
  { id: "gtkl35xv16waa", model: "GTKL35XV16WAA", odu: "RKLG35XV16WAA", group: "builder", ton: 1, star: 3, mrp: 46700, price: 33322 },
  { id: "gtht50xv16vaa", model: "GTHT50XV16VAA", odu: "RHTG50XV16VAA", group: "builder", ton: 1.5, star: 3, mrp: 59800, price: 42136 },
  { id: "gtkc50xv16vka", model: "GTKC50XV16VKA", odu: "RKCG50XV16VKA", group: "builder", ton: 1.5, star: 3, mrp: 52800, price: 36681 },
  { id: "gtkl50xv16vaa", model: "GTKL50XV16VAA", odu: "RKLG50XV16VAA", group: "builder", ton: 1.5, star: 3, mrp: 54500, price: 36662 },
  { id: "gtht60xv16uaa", model: "GTHT60XV16UAA", odu: "RHTG60XV16UAA", group: "builder", ton: 1.8, star: 3, mrp: 70200, price: 53728 },
  { id: "gtkl60xv16vaa", model: "GTKL60XV16VAA", odu: "RKLG60XV16VAA", group: "builder", ton: 1.8, star: 3, mrp: 66900, price: 50315 },
  { id: "gtkl71xv16maa", model: "GTKL71XV16MAA", odu: "RKLG71XV16MAA", group: "builder", ton: 2, star: 3, mrp: 80900, price: 59954 },
  { id: "gtq28xv16wba", model: "GTQ28XV16WBA", odu: "RQG28XV16WBA", group: "builder", ton: 0.8, star: 2, mrp: 34400, price: 28373 },
  { id: "gtq30xv16vba", model: "GTQ30XV16VBA", odu: "RQG30XV16VBA", group: "builder", ton: 0.9, star: 2, mrp: 35100, price: 29855 },
  { id: "gtq35xv16wba", model: "GTQ35XV16WBA", odu: "RQG35XV16WBA", group: "builder", ton: 1, star: 2, mrp: 43700, price: 32501 },
  { id: "gtb50xv16vga", model: "GTB50XV16VGA", odu: "RGB50XV16VGA", group: "builder", ton: 1.5, star: 2, mrp: 54200, price: 37827 },
  { id: "gtq50xv16uca", model: "GTQ50XV16UCA", odu: "RQG50XV16UCA", group: "builder", ton: 1.5, star: 2, mrp: 54200, price: 39953 },
  { id: "gta60xv16uha", model: "GTA60XV16UHA", odu: "RAG60XV16UHA", group: "builder", ton: 1.8, star: 1, mrp: 59000, price: 45419 },
];
