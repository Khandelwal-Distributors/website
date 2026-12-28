// Buying guides for the hot water, solar, central water and pump pages.
// Figures come from the same data files as the product pages (brochure sources are noted there), so the
// posts and the pages always agree. Anything we calculated or assumed says so in the text.
// Kept free of React and of imported images so src/seo/blogs.ts can prerender it.
//
// Markdown extras understood by src/components/blog/BlogMarkdown.tsx:
// - an image's title is shown as its caption
// - a ```chart block holds a BlogChart as JSON and is drawn as a bar chart (a table when prerendered)
import { COMMERCIAL_SERIES, RACOLD_DOMESTIC, STELLAR_DOMESTIC, UHA_AMBIENT, UHA_MODELS, UHA_PERFORMANCE } from "@/data/heat-pump";
import { ETC_SIZES } from "@/data/solar-water-heater";
import { CHILL_MARGIN, KW_PER_TR, sizeWater } from "@/data/water-plant";
import { pumpById } from "@/data/pumps";

export interface BlogAuthor {
  name: string;
  profiles: { label: string; handle: string; url: string }[];
}

export const ISHAN: BlogAuthor = {
  name: "Ishan Khandelwal",
  profiles: [
    { label: "LinkedIn", handle: "ishan-khandelwal-apk", url: "https://www.linkedin.com/in/ishan-khandelwal-apk" },
    { label: "Instagram", handle: "@ishan.apk", url: "https://www.instagram.com/ishan.apk" },
    { label: "X", handle: "@_ishawn_", url: "https://x.com/_ishawn_" },
  ],
};

export interface Blog {
  id: string;
  slug: string;
  title: string;
  /** Shorter title for search results, when the headline is over 60 characters. */
  seoTitle?: string;
  excerpt: string;
  content: string;
  author: string;
  /** Set when a person wrote the post; otherwise the company is the author. */
  person?: BlogAuthor;
  date: string;
  readTime: string;
  category: string;
  image: string;
  imageAlt?: string;
  tags: string[];
  featured: boolean;
  /** Shown under the article and published as FAQPage data. */
  faqs?: { q: string; a: string }[];
}

export interface BlogChart {
  title: string;
  unit: string;
  /** One or two series; rows hold one value for each. */
  series: string[];
  rows: { label: string; values: number[] }[];
  source: string;
}

const chart = (c: BlogChart) => "```chart\n" + JSON.stringify(c) + "\n```";
const table = (head: string[], rows: (string | number)[][]) =>
  [head, head.map(() => "---"), ...rows].map((r) => `| ${r.join(" | ").replace(/(\d) (L|L\/h|m|m³\/h|ft|hours|ton|°C|mg\/L)(?= |$)/g, "$1\u00a0$2")} |`).join("\n");
const n = (v: number) => Math.round(v).toLocaleString("en-IN");
const rupees = (v?: number) => (v ? `₹${n(v)}` : "Ask us");

/** Units (kWh) to heat water by 40 °C, 15 to 55 °C. */
const heatKwh = (litres: number) => (litres * 4.186 * 40) / 3600;
const HOME_COP = 4.1;
const one = (v: number) => Math.round(v * 10) / 10;

/* ── 1. Homes ─────────────────────────────────────────────────────────────── */

const home = `
A heat pump water heater uses about a quarter of the electricity of a geyser for the same hot water. For most families of four, a 200 litre tank is the right size. The rest of this guide covers how to check that for your own house, and what to ask before you pay.

## How a heat pump heats water

A geyser turns electricity into heat. One unit of electricity gives at most one unit of heat.

A heat pump works like a fridge in reverse. A fan pulls outside air over a cold coil, the refrigerant picks up warmth from that air, and a compressor squeezes it until it is hot enough to heat your water. The electricity only runs the compressor and the fan.

![Diagram of a heat pump cycle: a fan and evaporator take heat from outside air, a compressor raises its temperature, and a condenser passes it to the water](/img/blog/heat-pump-cycle.webp "How an air source heat pump works. Diagram: Sun Stellar brochure")

The ratio of heat out to electricity in is called the COP. Sun Stellar's 5 kW home units are rated at 4.1 to 4.2, so one unit of electricity moves about four units of heat into the tank.

## What that means on your bill

This chart shows the electricity needed to heat one full tank from 15 to 55 °C.

${chart({
  title: "Electricity to heat one full tank",
  unit: "units (kWh)",
  series: ["Electric geyser", "Heat pump"],
  rows: [100, 200, 300, 500].map((l) => ({ label: `${l} L`, values: [one(heatKwh(l)), one(heatKwh(l) / HOME_COP)] })),
  source: `Our calculation: water from 15 to 55 °C, geyser COP 1, heat pump COP ${HOME_COP}. Tank heat loss is not included.`,
})}

A family that empties a 200 litre tank every day would use about ${n(heatKwh(200) * 30)} units a month with a geyser and about ${n((heatKwh(200) * 30) / HOME_COP)} with a heat pump. Multiply the difference by your own rate per unit to see the monthly saving.

Two things change this figure:

- **Cold weather.** A heat pump has less warmth to collect on a January morning, so its COP falls. Expect a smaller saving in winter than in October.
- **How much you use.** If two people take short showers, the saving is small and a geyser may be good enough.

## Pick the tank size first

${table(
  ["Family", "Tank", "Racold price, incl. GST"],
  RACOLD_DOMESTIC.map((t) => [t.family, `${t.litres} L`, rupees(t.price)]),
)}

Go one size up if you have a bathtub, rain showers, or guests most weekends.

## Then check how fast it refills

Tank size tells you how much hot water is ready at 7 am. Litres per hour tells you how long the next person waits.

${table(
  ["Sun Stellar model", "Tank", "Hot water per hour", "Full tank in about", "Also chills"],
  STELLAR_DOMESTIC.map((m) => [m.model, `${m.litres} L`, `${m.lph} L`, `${one(m.litres / parseFloat(m.lph))} hours`, m.chills ? "Yes" : "No"]),
)}

The refill time is the tank size divided by the lower printed output. It will be longer in winter.

If everyone in the house bathes between 7 and 8 am, a bigger tank helps more than a bigger machine. If use is spread through the day, a smaller tank with a faster unit works well.

## Hot in winter, cool in summer

By May, water in a rooftop tank can be too hot to bathe in. The models marked "also chills" run in reverse and cool the water, down to about 10 °C. If your overhead tank sits in full sun, this is worth paying for.

![Sun Stellar home heat pump: a white insulated tank beside its outdoor unit](/img/heat-pump/stellar-hot-cold.webp "A Sun Stellar hot and cold unit with its tank")

## Where it goes

The outdoor unit is about the size of a split AC outdoor unit and needs the same thing: open air around it. A balcony, a terrace or a side passage works. A closed store room does not, because the unit cools the air around it and then has no warmth left to collect.

Keep the tank close to the bathrooms. Long pipes hold cold water that you run off before the hot water arrives.

## Check your water

Hard water leaves scale inside any heater. Daikin asks for total hardness under 200 mg/L in its heat pumps, and that is a sensible limit for any brand. Groundwater in and around Bareilly is often harder than that, so test first. If yours is hard, fit a softener before the heat pump.

## Five questions to ask before you buy

1. What is the COP, and at what outdoor temperature was it measured?
2. How many litres an hour will it make in January?
3. What is the tank lined with, and does that suit my water?
4. How long is the warranty on the compressor, the tank and the rest?
5. Is there an electric backup for the coldest days?

We answer all five in writing on our quotations. See the models on our [residential water heating page](/products/heat-pump#residential), or read our guide to [solar water heaters](/blogs/solar-water-heater-hard-water-guide) if you have a clear south-facing roof.
`;

/* ── 2. Commercial ────────────────────────────────────────────────────────── */

const UHA = "UHA100B5";
const uha = UHA_MODELS.find((m) => m.model === UHA)!;
const uhaRow = (t: number) => {
  const i = UHA_AMBIENT.indexOf(t);
  return { lph: UHA_PERFORMANCE[UHA].m3h[i] * 1000, cop: UHA_PERFORMANCE[UHA].cop[i] };
};
const evi = COMMERCIAL_SERIES.find((s) => s.id === "evi")!;
const HOTEL = { beds: 100, litres: 140, hours: 12 };
const hotelDay = HOTEL.beds * HOTEL.litres;
// From litres at 60 °C to litres stored at 55 °C, with 15 °C tap water.
const hotelStored = (hotelDay * 45) / 40;
const hotelLph = hotelStored / HOTEL.hours;
const hotelUnits = Math.ceil(hotelLph / uhaRow(7).lph);
const hotelMade = hotelUnits * uhaRow(7).lph;
const hotelMorning = hotelStored * 0.4;

const commercial = `
A 100-bed hotel in Bareilly needs about ${n(hotelStored)} litres of hot water a day, and ${hotelUnits === 2 ? "two" : hotelUnits} Daikin ${UHA} heat pumps can make it in ${HOTEL.hours} hours in January. This guide shows how we reach that number, so you can repeat it for your own hotel, hospital or hostel.

If you are still deciding whether a heat pump makes sense, start with [heat pumps for hotels and industries](/blogs/heat-pumps-water-heating-india).

## Step 1: Add up a day's hot water

Daikin's selection guide gives these daily quantities, measured at 60 °C.

${table(
  ["Building", "Counted by", "Litres a day, each"],
  [
    ["Hotel", "Guest bed", "120 to 160"],
    ["Hospital with attached baths", "Bed", "110 to 200"],
    ["Nursing home", "Bed", "100 to 160"],
    ["Hostel", "Resident", "40 to 60"],
    ["Apartments", "Resident", "60 to 100"],
  ],
)}

For our hotel: ${HOTEL.beds} beds × ${HOTEL.litres} litres = ${n(hotelDay)} litres at 60 °C.

Most heat pumps store water at 55 °C, so you need slightly more of it. With tap water at 15 °C, multiply by 45 and divide by 40. That gives **${n(hotelStored)} litres a day**.

Kitchens and laundries are extra. Add them from the machine data sheets.

## Step 2: Size for January, not for the brochure

Catalogues print output at 20 °C outside. On a winter night your plant makes less. This is Daikin's own data for the ${UHA}, a 40 kW unit.

${chart({
  title: `Hot water from one ${UHA}, by outdoor temperature`,
  unit: "litres an hour",
  series: ["Output"],
  rows: [-10, 0, 7, 20, 30, 40].map((t) => ({ label: `${t} °C`.replace("-", "−"), values: [Math.round(uhaRow(t).lph)] })),
  source: "Daikin engineering data ED-UHA-B5, water heated from 15 to 55 °C.",
})}

At 7 °C it makes ${n(uhaRow(7).lph)} litres an hour, against ${n(uhaRow(20).lph)} at 20 °C. The COP falls too, from ${uhaRow(20).cop} to ${uhaRow(7).cop}. A plant sized on the 20 °C figure would run short in the coldest weeks, when guests use the most hot water.

## Step 3: Choose the running hours

Daikin sizes plants to run 10 to 14 hours a day. That leaves time for defrosting, servicing and a busy weekend.

${n(hotelStored)} litres ÷ ${HOTEL.hours} hours = ${n(hotelLph)} litres an hour.

${hotelUnits} units × ${n(uhaRow(7).lph)} litres = ${n(hotelMade)} litres an hour at 7 °C. That is enough.

We list the ${UHA} at ${rupees(uha.price)} each including GST. The tank, pumps, piping and installation are quoted after a site visit.

Two units are also safer than one large one. If one is being serviced, the other keeps half the hot water running.

## Step 4: Size the tank for the morning rush

Suppose 40% of the day's water is used between 6 and 8 am. That is our assumption for a business hotel, so check it against your own.

- Needed in two hours: ${n(hotelMorning)} litres
- Made in those two hours: ${n(hotelMade * 2)} litres
- The tank must cover the rest: **${n(hotelMorning - hotelMade * 2)} litres**

We would fit a 5,000 litre insulated tank here, because incoming cold water mixes with the stored water and cools part of it.

## Which range suits which building

${table(
  ["Range", "Outdoor limit", "Hot water", "Suits"],
  [
    ["Daikin UHA, 30 to 80 kW", "−10 to 43 °C", "55 °C rated", "Hotels and hospitals, up to 16 units on one controller"],
    ["Racold, 7.5 to 48 kW", "−15 to 43 °C", "Up to 60 or 70 °C", "Hostels, gyms, small hotels"],
    ["Sun Stellar, 12 to 102 kW", "−7 to 45 °C", "55 °C rated, 60 °C maximum", "Sites that also want chilled water"],
    ["Inter Solar, 19 to 70 kW", "−5 to 43 °C", "60 °C maximum", "Hostels, hotels, solar and heat pump systems"],
    ["Sun Stellar EVI, 11 to 110 kW", "−30 to 45 °C", "55 °C rated", "Hill stations"],
    ["Sun Stellar high temperature, 10 to 90 kW", "−15 to 43 °C", "75 °C rated", "Food, pharma, textile and laundry lines"],
  ],
)}

## Do you need an EVI heat pump?

In Bareilly, no. In the hills, often yes.

EVI stands for enhanced vapour injection. It lets the compressor keep working in air far below freezing. Sun Stellar's EVI units run down to −30 °C, where a standard unit stops at −7 to −15 °C.

![White Sun Stellar EVI heat pumps in front of a snow-covered hill resort](/img/blog/evi-heat-pumps.webp "Sun Stellar's EVI range for cold regions. Image: Sun Stellar brochure")

Output still drops in the cold, so size an EVI plant on the winter figure as well.

${chart({
  title: "Sun Stellar EVI output, mild weather and winter",
  unit: "litres an hour",
  series: ["At 20 °C", "At 0 to 7 °C"],
  rows: evi.models.slice(1).map((m) => ({ label: m.model.replace("ST-HP-", ""), values: [m.lph!, parseInt(m.chips[0].replace(/,/g, ""), 10)] })),
  source: "Sun Stellar master brochure, lower figure of each printed range.",
})}

## Can it replace a boiler?

Up to about 75 °C, yes. Sun Stellar's R134a units deliver 75 °C water with a COP of about 2.5 to 3.6. Hotter water costs more electricity, so don't store at 75 °C if 55 °C will do the job. For steam you still need a boiler, and a heat pump can preheat its feed water.

## What to send us for a quote

1. Number of beds or residents, and how full you usually are
2. Kitchen and laundry hot water, if any
3. What heats your water now, and last month's diesel, LPG or electricity bill
4. Your water hardness, or a sample
5. A photo of the roof or the place where the units would stand

There is a sizing tool and full model tables on our [commercial heat pumps page](/products/heat-pump#commercial).
`;

/* ── 3. Solar ─────────────────────────────────────────────────────────────── */

const FAMILY: Record<number, string> = { 100: "2 people", 150: "3 people", 200: "4 people", 250: "5 people", 300: "6 people" };
const homeEtc = ETC_SIZES.filter((s) => s.litres <= 300);

const solar = `
For a home in Bareilly, three things decide which solar water heater to buy: how many people use it, how much clear roof you have, and how hard your water is. Most buyers check the first two. The third decides how long the tank lasts.

![Sun Stellar evacuated tube solar water heater on a rooftop](/img/solar/etc-roof.webp "An evacuated tube system. Image: Sun Stellar brochure")

## Step 1: Size it by people

Allow about 50 litres a person each day. That is our rule of thumb for bucket baths and normal showers.

${table(
  ["Family", "System", "Tubes", "Roof space"],
  homeEtc.map((s) => [FAMILY[s.litres], `${s.litres} L`, s.tubes, `${s.roof[0]} × ${s.roof[1]} ft`]),
)}

Go one size up for bathtubs, long showers or a joint family kitchen.

## Step 2: Measure the roof

${chart({
  title: "Roof area by system size",
  unit: "sq ft",
  series: ["Area"],
  rows: homeEtc.map((s) => ({ label: `${s.litres} L`, values: [s.roof[0] * s.roof[1]] })),
  source: "Sun Stellar master brochure, evacuated tube systems.",
})}

The space must face south and stay clear of shade from mid-morning to afternoon. Check it in winter if you can, because the sun is lower and a neighbour's wall throws a longer shadow.

Leave room to walk around it as well. Somebody has to wipe the dust off the tubes.

## Step 3: Test your water, then choose the tank

Drinking water standards in India (IS 10500) call hardness acceptable up to 200 mg/L. A lot of the groundwater in our area is above that. Hard water leaves scale, and the welded joints of a steel tank are where trouble usually starts.

Sun Stellar builds three tanks for this reason.

${table(
  ["Your water", "Series", "How the tank is built"],
  [
    ["Soft", "Stellar Prime", "SS 304 food-grade steel, welded, with a sacrificial anode"],
    ["Hard", "Stellar Magic", "Non-welded circular joints, with an assistant tank that takes the pressure"],
    ["Very hard", "Stellar Shield", "Galvanised iron with a marine-grade epoxy lining"],
  ],
)}

Stainless steel sounds like the premium choice, but Sun Stellar recommends its steel tank for soft water. If your water is very hard, the epoxy-lined one is the better match.

## Tubes or flat plates?

**Evacuated tubes (ETC)** are double-walled glass tubes with a vacuum between the walls. The vacuum keeps heat in on cold mornings. They suit most homes with an overhead tank.

**Flat plate collectors (FPC)** are metal absorbers under toughened glass. They come in versions that take up to 6 bar, so choose them if your bathrooms run on a pressure pump.

![Cutaway of a flat plate solar collector showing toughened glass, selective absorber, copper header and insulation](/img/blog/flat-plate-section.webp "Inside a flat plate collector. Diagram: Sun Stellar brochure")

${table(
  ["", "Evacuated tube", "Flat plate"],
  [
    ["Home sizes", "100 to 500 L", "100 to 500 L"],
    ["Collector", "58 mm glass vacuum tubes", "2.17 m² panel, 4 mm toughened glass"],
    ["Pressure pump", "Ask for the right model", "Yes, up to 6 bar"],
    ["If something breaks", "Replace one tube", "Replace the glass or panel"],
    ["Best for", "Homes and hostels with an overhead tank", "Villas and hotels with pressure pumps"],
  ],
)}

## What happens in fog?

A solar heater makes little hot water in fog, and Bareilly has foggy weeks in December and January. Plan the backup on the day you buy.

- **Electric element in the tank.** Cheapest to fit. It uses as much electricity as a geyser on the days it runs.
- **Your existing geyser.** Feed it from the solar tank. On sunny days it hardly switches on.
- **A heat pump.** Costs more at first and uses about a quarter of the electricity of an element. This makes sense for hotels, hostels and large homes.

![A solar collector, a heat pump and an insulated tank connected as one hybrid system](/img/solar/hybrid.webp "Solar and a heat pump on one tank. Image: Sun Stellar brochure")

## Solar or heat pump?

${table(
  ["", "Solar", "Heat pump"],
  [
    ["Running cost", "Almost nothing on sunny days", "About a quarter of a geyser"],
    ["Works at night and in fog", "Only from stored water or backup", "Yes"],
    ["Roof needed", "36 sq ft for 200 L", "Space for one outdoor unit"],
    ["Shaded roof or a flat", "Not suitable", "Suitable"],
  ],
)}

If you own a sunny roof, solar gives the cheapest hot water. If you live in a flat or your roof is shaded, read our [home heat pump guide](/blogs/heat-pump-water-heater-home-guide).

## Before the installer arrives

1. Check that the overhead tank is high enough to feed the solar tank by gravity. If it isn't, you need a stand or a pressure model.
2. Plan the shortest hot water pipe to the bathrooms, and insulate it.
3. Ask for the warranty in writing. Sun Stellar gives 5 or 7 years, depending on the specification.
4. Ask who will descale it and when.

You can match a system to your family and water on our [solar water heater page](/products/solar-water-heater).
`;

/* ── 4. Central water ─────────────────────────────────────────────────────── */

const SITES = [
  { label: "Office", people: 200, litres: 2, hours: 9 },
  { label: "School", people: 1500, litres: 1.5, hours: 7 },
  { label: "Hostel", people: 500, litres: 5, hours: 16 },
  { label: "Hospital", people: 750, litres: 4, hours: 20 },
  { label: "Factory", people: 1000, litres: 4, hours: 16 },
];
const chillTr = (lph: number, inC: number) => (lph * (4.186 / 3600) * (inC - 12) * CHILL_MARGIN) / KW_PER_TR;
const school = sizeWater({ ...SITES[1], inC: 32, outC: 12 });

const water = `
A central plant filters and chills drinking water in one place, then pumps it to taps on every floor. A school with 1,500 students needs about ${n(school.daily)} litres a day, which a ${n(school.ro!.lph)} litre an hour RO plant and a ${school.chiller!.tr} ton chiller can supply.

Here is how the system works, how to size it, and when separate coolers are still the better buy.

## What is in the plant

1. **Sand and carbon filters** remove mud, chlorine and smell.
2. **A softener**, if the water is hard. Without it, scale blocks the RO membranes.
3. **The RO unit** pushes water through membranes that hold back dissolved salts.
4. **An insulated steel tank** stores the treated water.
5. **A chiller** cools it, usually to 10 to 15 °C.
6. **A constant-pressure pump** circulates it to every tap and back, so the first glass is cold too.

![CP System RO plant with two blue filter vessels, cartridge filters and a vertical pump on a steel frame](/img/water-plant/ro-twin.webp "A CP System RO plant on its skid")

## Do you need RO at all?

Test the water before you decide. The Indian drinking water standard, IS 10500, calls these levels acceptable:

${table(
  ["Test", "Acceptable", "Allowed if there is no other source"],
  [
    ["TDS", "500 mg/L", "2,000 mg/L"],
    ["Total hardness", "200 mg/L", "600 mg/L"],
  ],
)}

If the TDS is comfortably under 500 and the lab finds nothing else wrong, filtration and UV may be enough, and you avoid the reject water. If the TDS is high, or the test shows fluoride, nitrate or arsenic, RO is the usual answer.

## How big should it be?

Multiply people by litres each, then divide by the hours the plant runs.

${table(
  ["Site", "Needs", "RO plant", "Chiller"],
  SITES.map((s) => {
    const r = sizeWater({ ...s, inC: 32, outC: 12 });
    return [`**${s.label}**, ${n(s.people)} people × ${s.litres} L over ${s.hours} hours`, `${n(r.perHour)} L/h`, `${n(r.ro!.lph)} L/h`, `${r.chiller!.tr} ton`];
  }),
)}

The people, litres and hours are our planning assumptions. The chiller cools water from 32 to 12 °C, with 15% added for heat picked up in the pipes and tank. Models are from CP System's range, and we are a CP System dealer.

Put your own numbers into the [calculator on our cold water and RO page](/products/central-cold-water-ro#size).

## Summer decides the chiller size

The same plant needs a much larger chiller in June than in February, because the water arrives warmer.

${chart({
  title: "Chiller size for 1,000 litres an hour, cooled to 12 °C",
  unit: "tons (TR)",
  series: ["Load"],
  rows: [20, 25, 30, 35].map((t) => ({ label: `Water at ${t} °C`, values: [one(chillTr(1000, t))] })),
  source: "Our calculation, with 15% added for heat gained in pipes and tank.",
})}

Water at 35 °C needs almost three times the cooling of water at 20 °C. This is why shading or insulating the overhead tank is money well spent. It usually costs less than a larger chiller.

**Watch the flow figures in brochures.** CP System lists its 10 ton chiller at 2,000 to 2,200 litres an hour. By our calculation, that matches a drop of about 14 °C. If you need water from 35 to 12 °C, the drop is 23 °C and the same chiller handles far less water. Always ask what inlet temperature a flow figure is based on.

![CP System twin-fan water chiller with control panel, gauges and pump](/img/water-plant/chiller-twin.webp "A CP System water chiller with its control panel and pump")

## Choosing the pump

The pump runs all day, so it matters as much as the RO. We use LEO pumps here, and we are an authorised LEO dealer.

${table(
  ["Job", "LEO model", "Why"],
  [
    ["Pressure to every floor", "BP-LVR(S) set", "Changes speed to hold constant pressure, stops if water runs out"],
    ["Feed and circulation", "ECH / ECHS", "Stainless steel, 0.37 to 4 kW"],
    ["RO high pressure", "WTR / WTS", "Stainless steel, listed for RO systems, head up to 232 m"],
  ],
)}

Our [guide to choosing a pump](/blogs/how-to-choose-water-pump-leo) explains how to work out flow and head.

## Central plant or separate coolers?

${table(
  ["", "Central plant", "Separate coolers"],
  [
    ["Maintenance", "One plant room", "A filter and compressor at every point"],
    ["Water quality", "One test covers every tap", "Test each cooler"],
    ["If it breaks", "All floors are affected, so plan a standby pump", "One point is affected"],
    ["Pipes", "Needs insulated supply and return lines", "Only a tap connection"],
    ["Best for", "Several floors and hundreds of people", "One or two floors, rented buildings"],
  ],
)}

For a small office on one floor, buy a good cooler with a purifier. A central plant starts to make sense when you are looking after five or six coolers.

It is easiest to add during construction, while the shafts are open. SRMS Institute of Medical Sciences and Rohilkhand Medical College in Bareilly both have central RO among the systems we have installed. You can see them on our [projects page](/projects).

## Plan for the reject water

An RO plant sends part of the incoming water out as salty concentrate. Collect it in a separate tank and use it for flushing and floor washing. Ask for the expected recovery percentage in writing, because it depends on your TDS.

## What to send us

1. A water test report with TDS and hardness, or ask us to take a sample
2. How many people, and the hours the building is open
3. Number of floors and taps
4. Where the plant room and overhead tank are

The site survey is free.
`;

/* ── 5. Pumps ─────────────────────────────────────────────────────────────── */

const pump = (id: string) => pumpById(id)!;
const JOBS: [string, string][] = [
  ["Hot water return in a home", "commercial-lrp"],
  ["Pressure for a villa or small building", "commercial-bp-ech-bp-edh-bp-emh"],
  ["Constant pressure in a tall building, or RO", "commercial-bp-lvr-s"],
  ["Chilled water in a plant room", "commercial-lpp"],
  ["Condenser and general transfer", "commercial-xst"],
  ["High-rise supply, boiler feed, fire systems", "commercial-lvs-lvr"],
  ["Sewage and basement sump", "commercial-wq"],
];

const pumps = `
To choose a pump you need two numbers: the flow, in cubic metres an hour, and the head, in metres. Horsepower comes last. A pump bought on horsepower alone is often too big, and it wastes electricity every hour it runs.

## Flow: how much water

Flow is the most water you need at one time. For a building, count the taps and showers likely to be open together. For a chiller, it follows from the tonnage: at a 5 °C rise, each ton needs about 0.6 m³/h. A 100 ton chiller needs about 60 m³/h.

## Head: how hard the pump must push

Head has three parts when you supply water to taps:

1. **Height** from the water level to the highest tap
2. **Pressure** you want at that tap. 1 bar is about 10 metres.
3. **Friction** in the pipes, bends and valves

### Example: an eight-storey building

${table(
  ["Part", "Metres"],
  [
    ["Height, 8 floors × 3 m", 24],
    ["2 bar at the top shower", 20],
    ["Pipe friction, our estimate", 6],
    ["**Total head**", "**50**"],
  ],
)}

### A closed loop is different

In a chilled water loop, the water going up is balanced by the water coming down. The height of the building cancels out, and the pump only has to beat friction.

This is a common and costly mistake. For a 100 ton chiller on a ten-storey building, the pump doesn't need 30 metres for the height. If the chiller, pipes, valves and coils together lose 20 metres, the pump needs 60 m³/h at 20 metres. That is about 5 kW at the shaft, assuming the pump is 65% efficient.

## Match the pump to the job

${table(
  ["Job", "LEO model", "Maximum flow", "Maximum head"],
  JOBS.map(([job, id]) => [job, pump(id).name.split(" / BP-")[0], `${n(pump(id).flow!)} m³/h`, `${pump(id).head} m`]),
)}

![LEO variable speed constant pressure pump set with vertical stainless steel pumps](/img/pumps/bp-lvr.jpg "LEO BP-LVR(S), a constant-pressure set. Photo: LEO catalogue")

${chart({
  title: "Maximum head by LEO pump family",
  unit: "metres",
  series: ["Head"],
  rows: ["commercial-lrp", "commercial-lp-m", "commercial-ech-echs", "commercial-lpp", "commercial-xst", "commercial-evp", "commercial-lvs-lvr"].map((id) => ({
    label: pump(id).name,
    values: [pump(id).head!],
  })),
  source: "LEO general catalogue 2026. Highest figure across all sizes in each family.",
})}

## Don't buy on the maximum figures

A nameplate that says "30 m³/h, 60 m" does not mean the pump gives 30 m³/h at 60 metres. At maximum head the flow is zero. At maximum flow the head is at its lowest.

What you need is the pump curve. Mark your flow and head on it. The point should fall near the middle of the curve, where the pump is most efficient. Ask for the curve with every quotation, including ours.

## When a variable speed pump pays

A fixed speed pump runs flat out even when one tap is open. A variable speed set slows down.

The saving is large because power falls with the cube of speed. In a loop where friction is most of the load, a pump at 80% speed uses about half the power (0.8 × 0.8 × 0.8 = 0.51).

- **Worth it:** hotels, hospitals, apartments and chilled water loops, where demand changes through the day
- **Not worth it:** filling an overhead tank, where the pump runs at one steady flow and stops

## Details that decide how long it lasts

${table(
  ["Check", "Why it matters"],
  [
    ["Dry-run protection", "A pump running without water overheats and can ruin its seal"],
    ["Protection rating", "IPX4 resists splashes, IP55 resists dust and water jets, IP68 can stay under water"],
    ["Body material", "Stainless steel for drinking water, cast iron for closed loops"],
    ["Liquid temperature", "Hot water needs seals made for it"],
    ["Standby pump", "Hospitals and hotels should have two pumps that take turns"],
  ],
)}

![LEO LPP vertical in-line pump](/img/pumps/lpp.jpg "LEO LPP, an in-line pump for plant rooms. Photo: LEO catalogue")

## Replacing an old pump?

Send us a photo of its nameplate and tell us what is wrong. If it was always noisy or tripped often, it was probably the wrong size, so don't buy the same one again. We will check the flow and head first.

We are an authorised LEO dealer in Bareilly. The [LEO pumps page](/products/pumps) has 108 models and a finder that takes your flow and head.
`;

/* ── Registry ─────────────────────────────────────────────────────────────── */

const readTime = (md: string) => `${Math.max(3, Math.round(md.replace(/```chart[\s\S]*?```/g, "").split(/\s+/).length / 200))} min read`;

const post = (p: Omit<Blog, "author" | "person" | "date" | "readTime">): Blog => ({
  ...p,
  author: ISHAN.name,
  person: ISHAN,
  date: "2026-12-23",
  readTime: readTime(p.content),
});

export const NEW_POSTS: Blog[] = [
  post({
    id: "7",
    slug: "central-cold-water-ro-plant-guide",
    title: "Central Cold Water and RO Plant: Sizing Guide for Schools and Hospitals",
    seoTitle: "Central Cold Water and RO Plant Sizing Guide",
    excerpt: "How to size an RO plant and water chiller for a school, hospital, hostel or factory, with a table by building type and advice on when separate coolers are better.",
    category: "Water Purification",
    image: "/og/water-plant.jpg",
    imageAlt: "RO plant and twin-fan water chiller from CP System",
    tags: ["RO Plant", "Water Chiller", "Schools", "Hospitals"],
    featured: true,
    content: water,
    faqs: [
      {
        q: "What size RO plant does a school of 1,500 students need?",
        a: `At 1.5 litres each over a 7 hour day, about ${n(school.daily)} litres a day or ${n(school.perHour)} litres an hour. A ${n(school.ro!.lph)} litre an hour plant covers it.`,
      },
      {
        q: "How cold should the drinking water be?",
        a: "Most sites are comfortable at 10 to 15 °C at the tap. Every extra degree of cooling adds to the chiller size and the electricity bill.",
      },
      {
        q: "Can we keep our existing water coolers?",
        a: "Yes. You can install a central RO first and feed the existing coolers with treated water, then add the central chiller later. Leave space for it in the plant room.",
      },
    ],
  }),
  post({
    id: "8",
    slug: "heat-pump-water-heater-home-guide",
    title: "Heat Pump Water Heater for Home: What Size and What It Saves",
    excerpt: "A heat pump uses about a quarter of a geyser's electricity. How to pick 200, 300 or 500 litres for your family, with electricity figures, refill times and prices.",
    category: "Energy Solutions",
    image: "/og/blog-home-heat-pump.jpg",
    imageAlt: "Sun Stellar home heat pump and tank in a bathroom, controlled from a phone",
    tags: ["Heat Pump", "Home", "Geyser", "Water Heating"],
    featured: true,
    content: home,
    faqs: [
      {
        q: "Does a heat pump work in a Bareilly winter?",
        a: "Yes. Sun Stellar's home units are listed for −7 to 45 °C outdoors. They heat more slowly and use more electricity per litre on cold mornings, so size the tank for winter.",
      },
      {
        q: "Can I use my existing geyser with it?",
        a: "Yes. Many homes keep a geyser in a far bathroom as a backup and run the main bathrooms from the heat pump tank.",
      },
      {
        q: "Is it noisy?",
        a: "It sounds like a split AC outdoor unit. Inter Solar lists its smaller home model at 55 dB(A). Keep it away from bedroom windows.",
      },
    ],
  }),
  post({
    id: "9",
    slug: "commercial-heat-pump-sizing-hotel-hospital",
    title: "Commercial Heat Pump Sizing: Worked Example for a 100-Bed Hotel",
    seoTitle: "Commercial Heat Pump Sizing for a 100-Bed Hotel",
    excerpt: "Size a commercial heat pump for a hotel, hospital or hostel in four steps: daily litres, winter output, running hours and tank. With Daikin winter data and EVI figures.",
    category: "Energy Solutions",
    image: "/og/blog-commercial-heat-pump.jpg",
    imageAlt: "Sun Stellar commercial heat pump with a Copeland scroll compressor",
    tags: ["Heat Pump", "Hotels", "Hospitals", "Sizing"],
    featured: true,
    content: commercial,
    faqs: [
      {
        q: "How much hot water does a hotel need per room?",
        a: "Daikin's guide uses 120 to 160 litres a day for each guest bed at 60 °C, so 240 to 320 litres for a double room. Kitchen and laundry are extra.",
      },
      {
        q: "Should I buy one large heat pump or several small ones?",
        a: "Several, in most cases. If one unit is being serviced, the others keep running. Daikin's UHA range links up to 16 units on one controller.",
      },
      {
        q: "Can we keep the old boiler?",
        a: "Yes, as a standby. The heat pump does the daily work and the boiler covers breakdowns and unusual peaks.",
      },
    ],
  }),
  post({
    id: "10",
    slug: "solar-water-heater-hard-water-guide",
    title: "Solar Water Heater Guide: Size, Roof Space and Hard Water",
    excerpt: "Choose a solar water heater by family size, roof space and water hardness. Includes a size table, tubes compared with flat plates, and what to do in foggy weeks.",
    category: "Energy Solutions",
    image: "/og/solar.jpg",
    imageAlt: "Row of Sun Stellar evacuated tube solar water heaters",
    tags: ["Solar Water Heater", "Hard Water", "ETC", "FPC"],
    featured: true,
    content: solar,
    faqs: [
      {
        q: "Which solar water heater is best for hard water?",
        a: "Choose by the tank. Sun Stellar recommends its Magic series, with non-welded joints, for hard water and its epoxy-lined Shield series for very hard water.",
      },
      {
        q: "How much roof does a 200 litre system need?",
        a: "About 6 × 6 feet of clear, south-facing roof, plus space to walk around it for cleaning.",
      },
      {
        q: "Can I fit one if I live in a flat?",
        a: "Only if the society gives you roof space and a pipe route. Otherwise a heat pump on the balcony is the practical choice.",
      },
    ],
  }),
  post({
    id: "11",
    slug: "how-to-choose-water-pump-leo",
    title: "How to Choose a Water Pump: Flow, Head and the Right LEO Model",
    seoTitle: "How to Choose a Water Pump: Flow, Head and LEO Models",
    excerpt: "Work out flow and head for a building or a chilled water loop, avoid the common oversizing mistake, and match the job to a LEO pump. With worked examples.",
    category: "Pumps & Water Supply",
    image: "/og/blog-pumps.jpg",
    imageAlt: "Six LEO pumps: booster set, in-line, end-suction, circulation, vertical multistage and sewage",
    tags: ["LEO Pumps", "Pressure Booster", "Chilled Water", "Sizing"],
    featured: false,
    content: pumps,
    faqs: [
      {
        q: "How many metres of head is 1 bar?",
        a: "About 10 metres of water. A shower that needs 2 bar needs about 20 metres of head on top of the height and the pipe friction.",
      },
      {
        q: "Is a higher HP pump better?",
        a: "No. An oversized pump uses more electricity, makes more noise and wears out its seals sooner. Match the flow and head, then take the motor that comes with that size.",
      },
      {
        q: "Are you an authorised LEO dealer?",
        a: "Yes. Khandelwal Distributors is an authorised LEO dealer in Bareilly.",
      },
    ],
  }),
];
