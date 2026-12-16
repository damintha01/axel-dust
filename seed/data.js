// Content sourced from airfilters.lk (AXEL Industries (Pvt) Ltd)
const img = (f) => `/images/${f}`;

const dustCollectors = [
  {
    name: 'Pulse Jet Dust Collectors',
    slug: 'pulse-jet-dust-collectors',
    series: 'MAXXCLEAN ZM Series',
    tagline: 'A game-changer in dust management',
    image: img('maxxclen-zm-1.webp'),
    summary:
      'Fully automated pulse-jet dust extraction you control from a web or mobile app. Scalable, customizable and built for heavy dust loads.',
    description:
      'Introducing the MAXXCLEAN ZM Series Dust Extraction System – a game-changer in dust management. Our fully automated solution puts control at your fingertips with a user-friendly web application or mobile app. Scalable and customizable, it adapts effortlessly to your future needs, providing tailored solutions across industries.',
    benefits: [
      { title: 'Cost Savings', text: 'Invest in long-term savings with our efficient system.' },
      { title: 'Versatility', text: 'From fine particles to heavy debris, tackle any dust challenge effortlessly.' },
      { title: 'Powerful Performance', text: 'Filter large dust loads with ease for a clean, safe environment.' },
    ],
    features: [
      { title: 'Automated Jet Cleaning', text: 'Maintain peak performance with minimal effort.' },
      { title: 'Customizable Filters', text: 'Adapt the system to your specific needs with various filter options.' },
      { title: 'Industry Compatibility', text: 'Versatile enough for any industry, from manufacturing to woodworking.' },
      { title: 'High Capacity', text: 'Handle even the heaviest dust loads without compromising performance.' },
    ],
    applications: ['Manufacturing', 'Cement & minerals', 'Pharmaceutical', 'Woodworking', 'Food processing'],
    featured: true,
    order: 1,
  },
  {
    name: 'Cartridge Filter Dust Collectors',
    slug: 'cartridge-filter-dust-collectors',
    series: 'MAXXCLEAN XM Series',
    tagline: 'A compact powerhouse',
    image: img('maxxclean-xm.webp'),
    summary:
      'Compact cartridge-type dust extraction that captures particles down to 0.5 microns, with app control and an explosion vent panel.',
    description:
      'Introducing the MAXXCLEAN XM Series Cartridge Filter Dust Extraction System, a compact powerhouse revolutionizing industrial dust management. Its small size belies its robust capabilities, capturing dust particles as small as 0.5 microns to ensure a pristine and safe work environment.',
    benefits: [
      { title: 'Powerful Filtration', text: 'Effectively captures even the smallest dust particles, promoting optimal air quality and safeguarding employee health.' },
      { title: 'Effortless Control', text: 'Fully automated functionality accessible via web application or mobile app keeps operation and monitoring streamlined.' },
      { title: 'Flexibility & Space Savings', text: 'Easily expandable to meet evolving needs, optimizing space utilization and saving both money and floor space.' },
    ],
    features: [
      { title: 'Pulse Jet Automated Cleaning', text: 'Automatically cleans filters, minimizing maintenance downtime and maximizing productivity.' },
      { title: 'Cartridge-Type Design', text: 'Enhances filtration efficiency while reducing maintenance requirements.' },
      { title: 'Explosion Vent Panel', text: 'Enhances safety in demanding environments, offering peace of mind with unmatched reliability.' },
    ],
    specs: [{ label: 'Particle capture', value: 'Down to 0.5 µm' }],
    applications: ['Metal fabrication', 'Welding fumes', 'Powder handling', 'Pharmaceutical', 'Laser & plasma cutting'],
    featured: true,
    order: 2,
  },
  {
    name: 'Bag Filter Dust Collectors',
    slug: 'bag-filter-dust-collectors',
    series: 'MAXXCLEAN TR Series',
    tagline: 'Bag house extraction – powerful and affordable',
    image: img('maxxclen-tr.webp'),
    summary:
      'Cost-effective bag house dust extraction for wood, tea and related industries, with vibration or manual cleaning and open/closed house options.',
    description:
      'MAXXCLEAN TR Series Bag House Dust Extraction System, designed for efficient and cost-effective dust extraction in wood, tea, and related industries. With advanced features like vibration cleaning, manual options, and flexible configurations, it ensures powerful performance without compromising affordability.',
    benefits: [
      { title: 'Low-Cost Solution', text: 'Effective dust extraction without high costs, reducing maintenance expenses and downtime.' },
      { title: 'Powerful Extraction', text: 'Maintains a clean and safe working environment with superior air quality.' },
      { title: 'Versatile Application', text: 'Ideal for industries requiring reliable dust extraction, from woodworking to tea processing.' },
    ],
    features: [
      { title: 'Vibration Cleaning', text: 'Thorough and consistent filter cleaning, maximizing extraction efficiency and lifespan.' },
      { title: 'Manual Cleaning Options', text: 'Flexibility to customize cleaning processes according to specific needs.' },
      { title: 'Open & Closed House Systems', text: 'Choose the configuration that suits your facility for easy maintenance or enhanced containment.' },
    ],
    applications: ['Tea factories', 'Woodworking', 'Furniture', 'Agriculture', 'Packaging'],
    featured: true,
    order: 3,
  },
  {
    name: 'Portable Dust Collector',
    slug: 'portable-dust-collector',
    series: 'MAXXCLEAN PT Series',
    tagline: 'Powerful performance in a compact size',
    image: img('mini-dust-collector.webp'),
    summary:
      'Mobile dust collector filtering down to 0.5 microns, with a robust blower, marine-coated finish and single or double capture arms.',
    description:
      'The MAXXCLEAN PT Portable Dust Collector series is designed for powerful performance in a compact size. It efficiently filters particles as small as 0.5 microns, ensuring a cleaner environment. Featuring a robust air blower, it delivers strong suction power for effective dust collection. The marine-coated paint provides durability and resistance to harsh conditions, extending the unit\'s lifespan. With options for single or double source capturing arms, it offers versatile and precise dust capture solutions. Easy to use and maintain, the MAXXCLEAN PT series is ideal for workshops, manufacturing facilities, and any setting requiring efficient dust control.',
    features: [
      { title: '0.5 µm Filtration', text: 'Efficiently filters fine particles for a cleaner environment.' },
      { title: 'Robust Air Blower', text: 'Strong suction power for effective dust collection.' },
      { title: 'Marine-Coated Paint', text: 'Durable and resistant to harsh conditions.' },
      { title: 'Capture Arms', text: 'Single or double source capturing arms for precise extraction.' },
    ],
    specs: [{ label: 'Particle capture', value: 'Down to 0.5 µm' }, { label: 'Capture arms', value: 'Single or double' }],
    applications: ['Workshops', 'Welding stations', 'Grinding', 'Laboratories'],
    featured: true,
    order: 4,
  },
  {
    name: 'Woodworking Dust Collector',
    slug: 'woodworking-dust-collector',
    series: 'MAXXCLEAN WT Series',
    tagline: 'Built for the woodworking industry',
    image: img('maxxclean-wt.webp'),
    summary:
      'A robust, highly customizable collector with a powerful blower for dust and chip collection in woodworking shops and factories.',
    description:
      'The MAXXCLEAN WT Series Woodworking Dust Collector is a robust solution for the woodworking and related industries. It features a powerful air blower that ensures efficient dust and debris collection, keeping your workspace clean and safe. This dust collector is highly customizable, allowing you to tailor it to your specific needs easily. Ideal for workshops and industrial environments, the MAXXCLEAN WT Series combines superior performance with flexibility, enhancing productivity and maintaining a healthier work environment.',
    features: [
      { title: 'Powerful Air Blower', text: 'Efficient dust and debris collection keeps the workspace clean and safe.' },
      { title: 'Highly Customizable', text: 'Tailor the system to your machines and layout.' },
    ],
    applications: ['Sawmills', 'Furniture factories', 'Joinery workshops', 'Board manufacturing'],
    order: 5,
  },
  {
    name: 'Wet Scrubbers',
    slug: 'wet-scrubbers',
    series: 'MAXXCLEAN Wet Scrubber',
    tagline: 'Safest solution for flammable and explosive dusts',
    image: img('wet-scrubber.webp'),
    summary:
      'Modular wet scrubbers for explosive dusts, light-metal chips, fibres and sparks – for air volumes up to 50,000 m³/h.',
    description:
      'The wet scrubber is the ideal solution to handle explosive dusts and coarse particles like light metal chips, fibres, fluffs and sparks with high fire load, generated from mechanical surface treatment applications like polishing or grinding. Due to their modular design the MAXXCLEAN wet scrubbers can be used for air volumes up to 50,000 m³/h with light to medium dust loads.',
    features: [
      { title: 'Explosive Dust Removal', text: 'Safely handles combustible dusts, sparks and high fire-load particles.' },
      { title: 'Modular Design', text: 'Scales to air volumes up to 50,000 m³/h.' },
    ],
    specs: [{ label: 'Air volume', value: 'Up to 50,000 m³/h' }, { label: 'Dust load', value: 'Light to medium' }],
    applications: ['Polishing', 'Grinding', 'Aluminium & magnesium processing', 'Surface treatment'],
    featured: true,
    order: 6,
  },
].map((p) => ({ ...p, type: 'dust-collector', category: 'MAXXCLEAN Dust Collectors' }));

const f = (name, slug, category, image, summary, extra = {}) => ({
  name, slug, category, image, summary, description: summary, type: 'filter', ...extra,
});

const hepaDesc =
  'HEPA filters are essential for improving air quality by capturing and removing 99.97% of airborne particles as small as 0.3 microns, including dust, pollen, mold spores, bacteria, and viruses. They are widely used in homes, hospitals, laboratories, and industrial environments. In hospitals and laboratories, they are crucial for maintaining sterile conditions and preventing the spread of airborne contaminants. In industrial settings, HEPA filters enhance worker safety by reducing exposure to harmful particles, ensuring a healthier and safer workplace.';

const filters = [
  // Pre-Filters
  f('Washable Pre-Filter', 'washable-pre-filter', 'Pre-Filters', img('washable-pre-filters.webp'),
    'Reusable synthetic-media pre-filters that can be cleaned and reinstalled, protecting downstream filters and cutting running costs.',
    { applications: ['AHU & HVAC', 'Air conditioning', 'Industrial ventilation'], order: 1 }),
  f('Disposable Pre-Filter', 'disposable-pre-filters', 'Pre-Filters', img('disposable-pre-filters.webp'),
    'Economical first-stage panel filters that capture coarse dust and lint, extending the life of higher-grade filters.',
    { applications: ['HVAC', 'Commercial buildings', 'Clean room pre-filtration'], order: 2 }),
  f('Pleated Pre-Filter', 'pleated-pre-filters', 'Pre-Filters', img('pleated-pre-filters.webp'),
    'Pleated media gives more filtration area in the same frame, for higher dust holding capacity and lower pressure drop.',
    { applications: ['AHU', 'Hospitals', 'Offices'], order: 3 }),
  f('Deep Pre-Filters', 'deep-pre-filters', 'Pre-Filters', img('deep-pleat-pre-filters.webp'),
    'Deep-pleat pre-filters for high air volumes, offering long service life between changes.',
    { order: 4 }),
  f('High Efficiency Pre-Filters', 'high-efficiency-pre-filters', 'Pre-Filters', img('pre-filters.webp'),
    'Higher-efficiency pre-filtration stage for sensitive processes before fine and HEPA filters.',
    { order: 5 }),
  // Industrial & Commercial
  f('HEPA Filters', 'hepa-filters', 'Industrial & Commercial Filters', img('hepa-filters.webp'),
    'Capture 99.97% of airborne particles as small as 0.3 microns. Available in classes H13, H14 and H15.',
    { description: hepaDesc, specs: [{ label: 'Classes', value: 'H13, H14, H15' }, { label: 'Sizes', value: '300×300, 600×600 and many more' }, { label: 'Types', value: 'Deep HEPA & Mini HEPA, high temperature' }], applications: ['Hospitals', 'Laboratories', 'Clean rooms', 'Pharmaceutical'], featured: true, order: 10 }),
  f('Deep HEPA Filters', 'deep-hepa-filters', 'Industrial & Commercial Filters', img('Deep-HEPA-Filters.webp'),
    'Deep HEPA filters are designed to capture 99.97% of airborne particles as small as 0.3 microns, including dust, pollen, mold spores, bacteria, and viruses. Their extended depth increases filtration efficiency and longevity, making them ideal for critical environments such as cleanrooms, hospitals, laboratories, and industrial settings.',
    { applications: ['Clean rooms', 'Hospitals', 'Laboratories'], order: 11 }),
  f('Mini HEPA Filters', 'mini-hepa-filters', 'Industrial & Commercial Filters', img('Mini-HEPA-Filters.webp'),
    'Mini-pleat HEPA filters deliver H13–H14 efficiency in a slim, lightweight frame – ideal where space is limited.',
    { specs: [{ label: 'Classes', value: 'H13, H14' }], applications: ['Laminar flow units', 'FFUs', 'Clean rooms'], order: 12 }),
  f('ULPA Filters', 'ulpa-filters', 'Industrial & Commercial Filters', img('ulpa-filters.webp'),
    'Ultra-low penetration air filters for the most critical environments, capturing 99.999% of particles at 0.12 microns.',
    { specs: [{ label: 'Classes', value: 'U15, U16, U17' }], applications: ['Semiconductor', 'Pharmaceutical clean rooms'], order: 13 }),
  f('Activated Carbon Filters', 'activated-carbon-filters', 'Industrial & Commercial Filters', img('activated-carbon-filters.webp'),
    "Activated carbon filters are highly effective in removing odors, gases, and volatile organic compounds (VOCs) from the air. Utilizing activated carbon's large surface area and porous structure, these filters adsorb and trap contaminants, providing cleaner and fresher air.",
    { applications: ['Odor control', 'VOC removal', 'Air purification', 'Water treatment'], featured: true, order: 14 }),
  f('Pocket Filters', 'pocket-filters', 'Industrial & Commercial Filters', img('Pocket-Filters.webp'),
    'Multi-pocket bag filters (F5–F9) with large media area for high dust holding capacity in HVAC and AHU systems.',
    { specs: [{ label: 'Grades', value: 'F5 – F9 / ePM1 – ePM10' }], applications: ['AHU', 'HVAC', 'Paint shops'], featured: true, order: 15 }),
  f('High Temperature Filters', 'high-temperature-filters', 'Industrial & Commercial Filters', img('High-Temperature-Filters.webp'),
    'HEPA and fine filters built with heat-resistant frames and sealants for ovens, dryers and sterilisation tunnels.',
    { applications: ['Ovens', 'Sterilisation tunnels', 'Dryers'], order: 16 }),
  f('Box Filters', 'box-filters', 'Industrial & Commercial Filters', img('Box-Filters.webp'),
    'Rigid box-type fine filters for high airflow and humidity, resistant to turbulent conditions.',
    { order: 17 }),
  f('V Bank Filters', 'v-bank-filters', 'Industrial & Commercial Filters', img('V-Bank-Filters.webp'),
    'Compact V-shaped multi-bank filters offering large filter area, low pressure drop and long service life.',
    { applications: ['AHU', 'Gas turbines', 'Data centres'], featured: true, order: 18 }),
  f('Air Intake Filters', 'air-intake-filters', 'Industrial & Commercial Filters', img('all-kind-of-air-filters.webp'),
    'Intake filtration for compressors, turbines and fresh-air systems, protecting equipment from dust and debris.',
    { order: 19 }),
  f('Paint Booth Filters', 'paint-booth-filters', 'Industrial & Commercial Filters', img('paint-booth-filters.webp'),
    'Ceiling and floor filters for spray booths that trap overspray and ensure a dust-free finish.',
    { applications: ['Automotive paint booths', 'Powder coating'], order: 20 }),
  f('Fiberglass Filters', 'fiberglass-filters', 'Industrial & Commercial Filters', img('fiberglass-filter-material.webp'),
    'Progressive-density fiberglass media for paint arrest and general-purpose pre-filtration.',
    { order: 21 }),
  f('F8 Filters', 'f8-filters', 'Industrial & Commercial Filters', img('f8-f9-filter-7.webp'),
    'F8/F9 fine filters for hospitals, offices and production areas requiring high indoor air quality.',
    { order: 22 }),
  // Dust Collector Filters
  f('Bag Filters', 'bag-filters', 'Dust Collector Filters', img('dust-bag-filters.webp'),
    'Replacement dust bags for bag house collectors – polyester, PP, Nomex and PTFE media for cement, clinker, gypsum, lime and more. Fabricated in-house to your size.',
    { applications: ['Cement', 'Gypsum & lime', 'Tea', 'Wood'], featured: true, order: 30 }),
  f('Cartridge Filters', 'cartridge-filters', 'Dust Collector Filters', img('cartridge-filters.webp'),
    'Pleated cartridges for cartridge dust collectors, offering high surface area and easy replacement.',
    { applications: ['Welding fume', 'Powder coating', 'Metal working'], order: 31 }),
  f('Pleated Bag Filters', 'pleated-bag-filters', 'Dust Collector Filters', img('pleated-bag-filters.webp'),
    'Pleated bags replace standard bags to increase filter area, lower pressure drop and boost collector capacity.',
    { order: 32 }),
];

const posts = [
  {
    title: 'How to Select the Right Dust Collection System for Your Application',
    slug: 'how-to-select-the-right-dust-collection-system-for-your-application',
    image: '/images/axel-product-line.webp',
    excerpt:
      "Choosing the appropriate dust collection system is crucial for maintaining a clean, safe, and efficient work environment. Here's a comprehensive guide to help you make an informed decision.",
    sections: [
      { heading: '', body: "Choosing the appropriate dust collection system is crucial for maintaining a clean, safe, and efficient work environment. Whether you're in woodworking, metalworking, or any industry that generates dust and particulates, selecting the right system can significantly impact air quality, worker health, and operational efficiency. Here's a comprehensive guide to help you make an informed decision." },
      { heading: 'Analyze the Type of Dust', body: "The first step in selecting a dust collection system is to identify the type of dust you're dealing with. Consider the following:", list: ['Particle size and distribution', 'Dust composition (Is it combustible or explosive?)', 'Dust load and volume', 'Toxicity levels'] },
      { heading: 'Assess Your Application Requirements', body: 'Consider the specific needs of your application:', list: ['Frequency of use', 'Required airflow and static pressure', 'Temperature and moisture conditions', 'Space constraints', 'Compliance with industry regulations (OSHA, NFPA, etc.)'] },
      { heading: 'Pulse Jet Baghouse Dust Collectors', body: 'Pulse jet baghouse dust collectors are highly efficient systems designed for continuous operation in demanding industrial environments. They use compressed air pulses to clean the filter bags, allowing for extended filter life and consistent performance. They are particularly effective for high dust loads and fine particulates – ideal for cement production, mining, and pharmaceutical manufacturing.', list: ['High filtration efficiency, often exceeding 99.9%', 'Handles a wide range of dust types and particle sizes', 'Continuous operation with online cleaning', 'Lower maintenance requirements', 'Compact design for space-efficient installation'] },
      { heading: 'Baghouse Dust Collectors', body: "Ideal for heavy-duty applications with large dust volumes, baghouse collectors offer high-efficiency filtration and robust construction. They're suitable for industries like woodworking and agriculture." },
      { heading: 'Cartridge Dust Collectors', body: 'These compact units are excellent for fine and hazardous dusts. They offer easy filter replacement and are often the first choice for many applications due to their versatility.' },
      { heading: 'Cyclone Collectors', body: "Effective for pre-separating large dust particles, cyclone collectors can reduce the load on final filters. They're commonly used in woodworking shops and as pre-filters in larger systems." },
      { heading: 'Wet Scrubbers', body: 'Ideal for collecting fine particles and sticky dust, wet scrubbers excel in applications where fire risk is a concern.' },
      { heading: 'Key Factors to Consider', body: '', list: ['Filtration efficiency – look for filters that capture particles down to 0.3 microns or less. HEPA filters are certified to capture 99.97% of particles at 0.3 microns.', 'Air-to-cloth ratio – the amount of air flowing through each square foot of media. A proper ratio ensures optimal filtration and longevity.', 'Energy efficiency – consider variable frequency drives (VFDs) to reduce operating costs.', 'Ease of maintenance – choose easy filter replacement and automatic cleaning.', 'Explosion protection – for combustible dust, ensure NFPA compliance and proper explosion protection.'] },
      { heading: 'Making the Right Choice', body: 'To select the best dust collection system for your application:', list: ['Consult with experts – reach out to providers like AXEL for personalized advice.', 'Consider future needs – choose a system that can grow with your operations.', 'Evaluate total cost of ownership – look beyond the initial price.', 'Check for compliance with all relevant standards and regulations.'] },
      { heading: '', body: 'The right dust collection system not only improves air quality but also enhances productivity and safety. At AXEL, we offer a wide range of dust collection solutions tailored to various industries. Investing in a high-quality system from AXEL is an investment in the health of your employees, the longevity of your equipment, and the efficiency of your operations.' },
    ],
  },
];

module.exports = { products: [...dustCollectors, ...filters], posts };
