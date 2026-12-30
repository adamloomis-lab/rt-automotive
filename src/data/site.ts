// All site content for R/T Automotive & Transmission. One source for the pages, the footer and the search data.

export const company = {
  name: 'R/T Automotive & Transmission',
  legalName: 'R/T Automotive & Transmission LLC',
  tagline: 'Honest Repairs. Precision Work. Wadsworth Strong.',
  blurb:
    'Family-owned transmission and auto repair on Main Street in Wadsworth, Ohio. We find what is really wrong, explain it in plain words and fix only that.',
  phone: '(330) 334-4227',
  phoneHref: 'tel:+13303344227',
  address: { street: '349 Main St', city: 'Wadsworth', state: 'OH', zip: '44281' },
  addressOneLine: '349 Main St, Wadsworth, OH 44281',
  geo: { lat: 41.0184956, lng: -81.7294407 },
  placeId: 'ChIJy3a79wPNMIgR3QNCWqJ3FEQ',
  mapsDir:
    'https://www.google.com/maps/dir/?api=1&destination=R%2FT+Automotive+%26+Transmission+349+Main+St+Wadsworth+OH+44281',
  mapsEmbed: 'https://www.google.com/maps?q=349+Main+St+Wadsworth+OH+44281&output=embed',
  google: 'https://maps.google.com/?cid=4905677433295995869',
  facebook: 'https://www.facebook.com/profile.php?id=100057230688756',
} as const

export const openingHours = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
]

// Google rating on December 30, 2026. The page refreshes it from Google when it can.
export const rating = { value: '4.7', count: 68 }

// ------------------------------------------------------------------ Symptoms
export type SymptomId = 'slipping' | 'hard' | 'stuck' | 'noise' | 'leak' | 'light'
export type Symptom = {
  id: SymptomId
  label: string
  title: string
  body: string
  // Only makes sense next to the moving gears, so it shows when they are running.
  watch?: string
  could: string[]
  quote: string
  by: string
  service: string
  message: string
}

export const symptoms: Symptom[] = [
  {
    id: 'slipping',
    label: 'Slipping',
    title: 'The engine revs. The wheels don’t keep up.',
    watch: 'See the outer ring creeping backward?',
    body: 'Something isn’t holding, so your power leaks away. Low fluid can do this too, and that’s a much smaller job.',
    could: ['Low or worn fluid', 'A leaking seal or line', 'A shift solenoid', 'Worn clutches or bands'],
    quote: 'You saved me thousands of dollars, by correctly pinpointing the Real issue.',
    by: 'Alex Spoerndle',
    service: 'Transmission Repair / Rebuild',
    message: 'It is slipping. ',
  },
  {
    id: 'hard',
    label: 'Shifting hard',
    title: 'The gear grabs all at once.',
    body: 'A good shift is a smooth hand-off. When the fluid pressure is off, the parts slam together and you feel the bang.',
    could: ['Old or low fluid', 'A sensor or solenoid', 'Worn engine or transmission mounts', 'Worn clutches'],
    quote: 'My car started shifting hard and I drove it right to RT at 4:30pm.',
    by: 'Heather, repaired the next day',
    service: 'Transmission Repair / Rebuild',
    message: 'It is shifting hard. ',
  },
  {
    id: 'stuck',
    label: 'Won’t move',
    title: 'The engine turns. Nothing reaches the wheels.',
    body: 'With nothing holding the ring, the gears just spin in place. But sometimes the gears are fine and something else is stopping the car.',
    could: ['Low fluid', 'A shift cable', 'A brake that won’t let go', 'Worn clutches'],
    quote: 'A dishonest mechanic could have taken me for a $3500 ride. Glad to find an honest shop.',
    by: 'Paul Prather, towed in',
    service: 'Transmission Repair / Rebuild',
    message: 'It will not move. ',
  },
  {
    id: 'noise',
    label: 'Making noise',
    title: 'It whines, hums or grinds.',
    body: 'Noise travels. It can sound like the transmission and come from a part next to it, so we track it down before we quote anything.',
    could: ['Low fluid', 'A wheel bearing', 'A worn mount or joint', 'A bearing inside the transmission'],
    quote: 'I couldn’t ask for better service.',
    by: 'Daniel Kocsis, came in about a noise',
    service: 'Other / Not Sure',
    message: 'It is making a noise. ',
  },
  {
    id: 'leak',
    label: 'Leaking',
    title: 'There are spots under the car.',
    body: 'Fresh transmission fluid is often red. Old fluid turns brown. Running low causes heat, slipping and wear, so this is the one to catch early.',
    could: ['A pan gasket', 'A cooler line', 'An axle seal', 'A front seal'],
    quote: 'Had them look over some leaks. Fixed no issues.',
    by: 'Doug Michel',
    service: 'Transmission Service / Fluid',
    message: 'It is leaking. ',
  },
  {
    id: 'light',
    label: 'Warning light',
    title: 'The light is on, or it’s stuck in one gear.',
    body: 'Many cars hold one gear to protect themselves when a sensor reads wrong. The code says where to look. Testing says what’s wrong.',
    could: ['A throttle sensor', 'A speed sensor', 'Wiring', 'The transmission itself'],
    quote: 'Could have taken me for a transmission but got right to the heart of the problem.',
    by: 'aymie burns',
    service: 'Engine Diagnostics / Check Engine Light',
    message: 'A warning light is on. ',
  },
]

// ------------------------------------------------------------------ Thought / was. All from public Google reviews.
export const cases = [
  {
    thought: 'A new transmission',
    was: 'A throttle sensor',
    quote: 'Transmission was fine, I just needed a throttle sensor. They were super honest.',
    by: 'aymie burns, Jeep',
  },
  {
    thought: 'A $6,800 transmission',
    was: 'One noise, fixed',
    quote: 'He found the issue that was making the noise and fixed it. I had the truck back the next day.',
    by: 'Daniel Kocsis, truck',
  },
  {
    thought: 'A tow and a bad transmission',
    was: 'The emergency brakes',
    quote: 'Turns out it was a problem with the emergency brakes. A dishonest mechanic could have taken me for a $3500 ride.',
    by: 'Paul Prather, truck',
  },
  {
    thought: '“Take it to the dealer”',
    was: 'A $250 computer fix',
    quote: 'It was a computer issue communicating with the crankshaft I think and they fixed it for $250.',
    by: 'Tyler Lull, engine misfires',
  },
  {
    thought: 'Transmission trouble',
    was: 'Nothing. No charge.',
    quote: 'They discovered no issues. They explained what to watch out for and didn’t charge us a dime.',
    by: 'Katie Tucker',
  },
]

export const ownerLine = 'We won’t sell or recommend work or parts you don’t need.'

export const realJobs = [
  { job: 'Turbo 350, rebuilt', quote: 'Built it the way I needed it.', by: 'Dave Jordan' },
  { job: '4L60E into a Chevy Colorado', quote: 'Did a excellent job installing my 4l60e transmission.', by: 'Joe M' },
  { job: 'Nissan CVT, replaced with a low-mileage used one', quote: 'The Dealer wanted thousands for a new one.', by: 'David Ebner' },
  { job: 'Wrangler transfer case', quote: 'They got the work done VERY reasonably.', by: 'John S' },
  { job: 'Clutch and master cylinder', quote: 'An awesome job changing my clutch and master cylinder.', by: 'Jeff' },
]

export const reviews = [
  { quote: 'They truly care about their customers, and make sure you’re made whole again without emptying your pocket. Highly recommend. Tony, certified good guy.', by: 'Jacob Machar' },
  { quote: 'Shop owner is incredibly personable, honest & puts intimidating car language into words everyone can understand!!', by: 'al m' },
  { quote: 'He was very kind, and made sure I was kept in the loop! He got my car back in top running shape in just a few days!', by: 'Heather Siders' },
  { quote: 'They do great work, are fair and honest and stick to their quote.', by: 'Gregory May' },
  { quote: 'Went here for a second opinion. They fixed my car in one afternoon.', by: 'Linda Gravelle' },
]

// ------------------------------------------------------------------ Services
export type Service = {
  slug: string
  title: string
  h1: string
  short: string
  lede: string
  signs: string[]
  work: string[]
  good: { q: string; a: string }
  quote: string
  by: string
  form: string
  image?: { src: string; alt: string; w: number; h: number }
  metaTitle: string
  metaDescription: string
}

export const services: Service[] = [
  {
    slug: 'transmission-repair',
    title: 'Transmission repair and rebuilds',
    h1: 'Transmission repair in Wadsworth',
    short: 'Automatic, manual and CVT. Repaired, rebuilt or replaced.',
    lede: 'We test it before we talk about a rebuild. If a smaller fix will do, you’ll hear that first.',
    signs: ['Slipping, or revving without speeding up', 'Hard or late shifts', 'A long wait before it goes into gear', 'Fluid on the driveway', 'It holds one gear and won’t leave it'],
    work: ['Road test and diagnosis', 'Full rebuilds', 'Transmission replacement, new or used', 'Transfer cases', 'Domestic and import vehicles'],
    good: { q: 'Rebuild, replace or repair?', a: 'It depends on what failed, what the vehicle is worth to you and what parts cost. We’ll lay out the choices and the price before any work starts.' },
    quote: 'I had my turbo 350 transmission rebuilt there. Reid did an excellent job on it and built it the way I needed it.',
    by: 'Dave Jordan',
    form: 'Transmission Repair / Rebuild',
    image: { src: 'lift', alt: 'A dark SUV up on the blue lift in the R/T shop, with a technician reaching for the front wheel', w: 1100, h: 1100 },
    metaTitle: 'Transmission Repair & Rebuilds in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Slipping, hard shifts or won’t move? R/T tests it before talking rebuild. Automatic, manual and CVT transmission repair at 349 Main St, Wadsworth. (330) 334-4227.',
  },
  {
    slug: 'transmission-service',
    title: 'Transmission fluid and service',
    h1: 'Transmission fluid service',
    short: 'Fluid, filter and a look for leaks before they cost you.',
    lede: 'Clean fluid keeps a transmission cool and shifting right. It’s the cheapest thing you can do for it.',
    signs: ['Fluid that’s brown or smells burnt', 'Red spots where you park', 'Shifts that feel lazy', 'You tow, haul or sit in traffic a lot', 'You can’t remember the last time'],
    work: ['Fluid exchange', 'Filter service', 'Leak inspection', 'A check of the lines, pan and seals'],
    good: { q: 'How often does it need it?', a: 'Every vehicle is different, so go by your owner’s manual. If you don’t have it, call us with the year, make and model.' },
    quote: 'Had them look over some leaks. Fixed no issues.',
    by: 'Doug Michel',
    form: 'Transmission Service / Fluid',
    metaTitle: 'Transmission Fluid Service in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Transmission fluid exchange, filter service and leak checks in Wadsworth, OH. Catch the small problem before it’s a big one. Call R/T at (330) 334-4227.',
  },
  {
    slug: 'engine-diagnostics',
    title: 'Check engine light and diagnostics',
    h1: 'Check engine light on?',
    short: 'We find the cause before we buy the part.',
    lede: 'A code tells us where to look. It doesn’t tell us what’s broken. So we test, then we quote.',
    signs: ['The check engine light is on or flashing', 'Rough idle or misfires', 'Stalling or hard starts', 'Poor gas mileage', 'Another shop couldn’t find it'],
    work: ['Computer scan and code analysis', 'Sensor and wiring tests', 'Misfires and drivability problems', 'Second opinions'],
    good: { q: 'Is it safe to drive?', a: 'If the light is flashing, or the car is shaking or losing power, stop and call us. If it’s steady and the car feels normal, get it looked at soon.' },
    quote: 'Had two other shops stumped on the correct fix. Then I took my Acura to R/T.',
    by: 'Dan Morris',
    form: 'Engine Diagnostics / Check Engine Light',
    metaTitle: 'Check Engine Light Diagnostics in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Check engine light on? R/T in Wadsworth, OH tests for the real cause before quoting parts. Misfires, sensors, wiring and second opinions. (330) 334-4227.',
  },
  {
    slug: 'brakes-suspension',
    title: 'Brakes and suspension',
    h1: 'Brakes and suspension',
    short: 'Pads, rotors, lines, struts and steering.',
    lede: 'Squealing, shaking or pulling to one side? Bring it in and we’ll show you what’s worn and what isn’t.',
    signs: ['Squealing or grinding', 'A pedal that’s soft or shakes', 'Pulling to one side', 'Clunks over bumps', 'Uneven tire wear'],
    work: ['Pads and rotors', 'Brake lines and fluid', 'Struts and shocks', 'Control arms and steering parts'],
    good: { q: 'Can I wait on brakes?', a: 'Grinding can mean the pad is gone, and that ruins the rotor. If you hear it, call before you drive much farther.' },
    quote: 'Did my front brakes for a good price at the last minute.',
    by: 'Sarah Combs',
    form: 'Brakes & Suspension',
    metaTitle: 'Brake Repair & Suspension in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Brake pads, rotors, lines, struts and steering repair on all makes and models at 349 Main St, Wadsworth, OH. Straight answers from R/T. (330) 334-4227.',
  },
  {
    slug: 'clutch-repair',
    title: 'Clutch repair and replacement',
    h1: 'Clutch repair',
    short: 'Clutches, flywheels and drivetrain work.',
    lede: 'If it slips, chatters or fights your foot, we’ll find out if it’s the clutch or something smaller.',
    signs: ['The engine revs but the car doesn’t pull', 'Shaking as you let the pedal out', 'A pedal that’s stiff or drops to the floor', 'Grinding going into gear', 'A burning smell'],
    work: ['Clutch replacement', 'Flywheel service', 'Clutch hydraulics', 'Drivetrain repair'],
    good: { q: 'Is it always the clutch?', a: 'No. A bad master cylinder can feel a lot like a bad clutch. We check the hydraulics first.' },
    quote: 'They did an awesome job changing my clutch and master cylinder for an excellent price.',
    by: 'Jeff',
    form: 'Clutch Repair',
    metaTitle: 'Clutch Repair & Replacement in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Slipping or chattering clutch? R/T repairs and replaces clutches, flywheels and hydraulics on all makes in Wadsworth, OH. Call (330) 334-4227.',
  },
  {
    slug: 'auto-repair',
    title: 'Auto repair and maintenance',
    h1: 'Auto repair in Wadsworth',
    short: 'Oil changes, A/C, tune-ups, batteries and the rest.',
    lede: 'All makes and models, from an oil change to the job you’ve been putting off.',
    signs: ['You’re due for an oil change', 'The A/C blows warm', 'It’s slow to start', 'A belt squeals', 'You’re about to take a long trip'],
    work: ['Oil and fluid changes', 'Heat and A/C service', 'Tune-ups, belts and batteries', 'Multi-point inspections'],
    good: { q: 'Can I bring my own part?', a: 'Call first. Tell us what you have and we’ll tell you if it’s the right one.' },
    quote: 'Did awesome work fixed my heat/ac and a few other things very impressed with service and price.',
    by: 'Game T',
    form: 'General Repair / Maintenance',
    image: { src: 'ac-sign', alt: 'The letter-board sign at R/T that reads: Don’t sweat it, we do AC service', w: 528, h: 660 },
    metaTitle: 'Auto Repair, Oil Changes & A/C in Wadsworth, OH | R/T Automotive',
    metaDescription: 'Family-owned auto repair in Wadsworth, OH. Oil changes, A/C, tune-ups, batteries and inspections on all makes and models. Call R/T at (330) 334-4227.',
  },
]

// The values the shop's request form has always sent. Keep them as they are.
export const formServices = [
  { value: 'Transmission Repair / Rebuild', label: 'Transmission' },
  { value: 'Transmission Service / Fluid', label: 'Fluid or leak' },
  { value: 'Engine Diagnostics / Check Engine Light', label: 'Warning light' },
  { value: 'Brakes & Suspension', label: 'Brakes' },
  { value: 'Clutch Repair', label: 'Clutch' },
  { value: 'General Repair / Maintenance', label: 'General repair' },
  { value: 'Other / Not Sure', label: 'Not sure' },
]

export const faqs = [
  { q: 'Will you give me a second opinion?', a: 'Yes. Plenty of our reviews are from people who came in for one. Bring the quote you were given and tell us what the car is doing.' },
  { q: 'Do you rebuild transmissions here?', a: 'Yes. We rebuild and repair automatic, manual and CVT transmissions, domestic and import. We find the real problem before we recommend a rebuild.' },
  { q: 'Do you work on all makes and models?', a: 'Yes. Daily drivers, trucks and performance vehicles, foreign and domestic.' },
  { q: 'How do I get a price?', a: 'Call (330) 334-4227 or send the request form. Tell us what the vehicle is doing. We confirm the price with you before we do the work.' },
  { q: 'When are you open?', a: 'Monday through Friday, 9 am to 5 pm. We’re closed Saturday and Sunday.' },
]
