const ADDRESS = 'Plot No. 00, Industrial Area, Your City, State, India' // TODO: replace with client's office address
const MAPQ = encodeURIComponent(ADDRESS)
const slides = [
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/10/Kashmir-Gold-Granite-Countertop.webp',
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/02/Projects.jpg',
  'https://indiagranite.com/images/gallery/exterior.jpg',
  'https://www.regattagranitesindia.com/wp-content/uploads/2026/01/Projects-3.jpg',
]
const RGU = 'https://www.regattagranitesindia.com/wp-content/uploads/'
const projects = [
  ['Project in Canada', RGU + '2026/02/Sustainability-in-Stone-Why-Indian-Granite-Tiles-Are-Gaining-Ground-in-the-U.S.-Green-Building-Sector-1.webp'],
  ['Project in UAE', RGU + '2026/02/Projects.jpg'], ['Project in Spain', RGU + '2026/01/Projects-3.jpg'], ['Project in India', RGU + '2026/01/Projects-2.jpg'],
  ['Kashmir Gold Countertop', RGU + '2026/10/Kashmir-Gold-Granite-Countertop.webp'], ['Elegant Green Quartzite', RGU + '2026/11/Elegant-Green-Quartzite-Desktop-Banner.webp'],
  ['Fusion Gold Granite', RGU + '2026/06/Fusion-Gold-Granite-Feature-image.webp'], ['Custom Tailored Projects', RGU + '2026/02/Tailored-Projects.webp'],
]
const values = [['gem', 'Our Mission', 'To deliver consistent, export-grade Indian granite — on time, on spec and at honest prices — so every project we touch stands for decades.'], ['check', 'Our Vision', 'To be the most trusted granite partner for builders, designers and importers around the world.'], ['ship', 'Our Values', 'Trust, transparency, superior quality and a hands-on approach from quarry to container.']]
const journey = [['01', 'Quarry Sourcing', 'Blocks hand-picked for colour, grain and soundness.'], ['02', 'Cutting', 'Gangsaw, multi-wire and bridge cutters shape every slab.'], ['03', 'Finishing', 'Polished, honed, leathered or flamed to specification.'], ['04', 'Quality Control', 'Thickness, flatness and shade checked batch by batch.'], ['05', 'Export', 'Crated, containerised and shipped to your port.']]
const markets = ['USA', 'Canada', 'United Kingdom', 'Europe', 'UAE', 'Australia', 'Russia', 'China', 'Latin America', 'Africa']
const faqs = [['What is your minimum order quantity?', 'Export orders typically ship as a full container load. Tell us your quantity and destination and we will advise the best option.'], ['How do you pack slabs for sea freight?', 'Slabs are bundled in sturdy wooden A-frames or crates with protective sheets between polished faces, strapped and wedged inside the container.'], ['Can I get samples before ordering?', 'Yes — we can courier physical samples and share photographs or a live video inspection of the exact slabs before dispatch.'], ['Do you offer custom sizes and finishes?', 'Yes. Custom dimensions, edge profiles and finishes — polished, honed, leathered, flamed — are available across the colour range.']]
const steps = [['01','Selection','Choose colour, finish and size from our catalogue.'],['02','Inspection','Blocks and slabs checked at the yard and after polishing.'],['03','Packing','Crates, A-frames and euro pallets for safe transit.'],['04','Delivery','Container loading and dispatch to your site or port.']]
const counts = [[25,'+','Years of Legacy'],[100,'+','Granite Varieties'],[60,'+','Countries Served'],[500,'+','Projects Delivered']]
const interests = ['Granite','Marble','Sandstone','Quartzite Slabs','Dealer / Distribution Inquiry','Export / Import Partnership']

const quick = ['Home', 'About', 'Collection', 'Product Range', 'Infrastructure', 'Projects', 'Contact']
const trust = [['gem', 'Premium Indian Granite', '100+ varieties, hand-picked blocks'], ['check', 'Quality Inspected', 'Checked at yard & after polishing'], ['box', 'Export-Grade Packing', 'Crates, A-frames & euro pallets'], ['ship', 'Container Loading', 'Dispatch to your site or port']]
const socials = [['fb', 'Facebook'], ['ig', 'Instagram'], ['li', 'LinkedIn'], ['yt', 'YouTube']]
const finishes = ['Polished', 'Honed', 'Leathered', 'Flamed']
const SG = 'https://www.stonegalleria.in/admin/images/product/'
const IG = 'https://indiagranite.com/images/gallery/'
const RG = 'https://www.regattagranitesindia.com/wp-content/uploads/'

const stones = [
  { name: 'Black Galaxy', col: 'Black', note: 'Deep black with golden-copper sparkle', img: SG + 'black-galaxy-granite.webp' },
  { name: 'Absolute Black', col: 'Black', note: 'Uniform, jet-black solid surface', img: SG + 'absolute-black-granite-thumbnail-350-350-20260926172518.webp' },
  { name: 'Pearl Black', col: 'Black', note: 'Black base with pearl-grey flecks', img: SG + 'pearl-black-granite.webp' },
  { name: 'P White', col: 'White', note: 'Clean white with fine grey grain', img: SG + 'p-white-granite.jpg' },
  { name: 'Jirawal White', col: 'White', note: 'Bright white, soft mineral veining', img: SG + 'jirawal-white-granite.webp' },
  { name: 'Royal Cream', col: 'Cream', note: 'Warm cream with gentle movement', img: SG + 'royal-cream-granite.jpeg' },
  { name: 'Chima Pink', col: 'Pink', note: 'Rosy tones with dark speckle', img: SG + 'chima-pink-granite.webp' },
  { name: 'Apple Green', col: 'Green', note: 'Distinct green base, bold pattern', img: SG + 'apple-green-granite.webp' },
]
const cols = ['All', 'Black', 'White', 'Cream', 'Pink', 'Green']

const range = [
  ['Rough Blocks', 'blockyard.jpg'], ['Slabs', 'slabyard.png'], ['Tiles', 'tiless.webp'],
  ['Monuments', 'monumentss.webp'], ['Kerb Stones', 'kerbs.jpg'], ['Gangsaw Slabs', 'gangsaw.png'],
]
const machines = [
  ['Mono-Wire Machine', 'monowire.jpg'], ['Bridge Cutting Machine', 'bridge.jpg'], ['Multi-Wire Machine', 'multiwire.png'],
  ['Gangsaw Machine', 'gangsaw.png'], ['Resin Line', 'resin.jpg'], ['Polishing Line', 'polishing.png'],
]
const facilities = [
  ['Block Yard', 'blockyard.jpg'], ['Slab Processing Unit', 'slabunitt.webp'], ['Quality Inspection', 'qualityy.webp'],
  ['Tile Packing & Container Loading', 'tiless.webp'], ['Slab Yard', 'slabyard.png'], ['Factory Exterior', 'exterior.jpg'],
]
const strengths = [
  ['01', 'Granite Production', 'Advanced machinery, strict quality control and custom finishes.'],
  ['02', 'Global Export', 'International shipping, export documentation and market presence.'],
  ['03', 'Innovation', 'Modern cutting technology and a wide variety of granite.'],
  ['04', 'Customer Care', 'Timely delivery, quality assurance and personal service.'],
]
const MD = 'https://indiagranite.com/images/media/'
const units = {
  processing: { heading: 'Precision from raw block to finished slab', nav: 'Processing Unit', title: 'Processing Unit', em: 'cut with precision.', img: IG + 'slabunitt.webp',
    lead: 'From raw block to finished slab — modern wire, bridge and gangsaw cutting backed by resin and polishing lines.',
    intro: ['Our processing unit turns quarried blocks into slabs, tiles, kerbs and cut-to-size products. A well-stocked block yard lets us match colour and grain across large orders, while advanced machines keep thickness and finish consistent from the first slab to the last.', 'Every stage — cutting, resin treatment, polishing and slab handling — is planned to give you flawless finishes and minimum wastage.'],
    points: [['gem', 'Block Yard', 'A large stock of blocks to choose from, matched for colour and pattern.'], ['check', 'Wire & Gangsaw Cutting', 'Mono-wire, multi-wire, multicutter and gangsaw machines for slabs of every thickness.'], ['box', 'Resin & Polishing Lines', 'Resin treatment and polishing deliver a mirror finish, honed or leathered as required.'], ['ship', 'Bridge Cutting', 'Precise cut-to-size tiles, kerb stones and project-specific articles.']],
    gallery: [['Mono-Wire Machine', 'monowire.jpg'], ['Bridge Cutting Machine', 'bridge.jpg'], ['Multi-Wire Machine', 'multiwire.png'], ['Gangsaw Machine', 'gangsaw.png'], ['Multicutter Processing Machine', 'multicutter.png'], ['Multiwire Close-up', 'closeup.png'], ['Resin Line Machine', 'resin.jpg'], ['Polishing Machine', 'polishing.png'], ['Kerb Stone Production', 'kerbs.jpg']] },
  packing: { heading: 'Packed to arrive in perfect condition', nav: 'Packing Unit', title: 'Packing Unit', em: 'safe to the last mile.', img: MD + 'img_75.webp',
    process: [['Crate Setup', 'Seaworthy wooden crates are built from solid eucalyptus wood — strong, flexible and safe for the stone packed inside.', 'Crate-Setup-Thumbnail.webp'], ['Crate Preparation', 'The inside of the crate is lined on every side with polythene and foam sheets to protect the edges of the stone.', 'Crate-Preparation-for-stone-packaging-Thumbnail.webp'], ['Placing the Stone', 'Tiles and slabs are placed systematically so the available space in the crate is used to the full.', 'Placing-the-natural-stone-products-in-the-crate-Thumbnail.webp'], ['Filling the Crate', 'Once the pattern is fixed, pieces are packed tightly. Any gaps are filled with foam sheets to protect the surfaces.', 'Filling-the-crate-with-natural-stone-tiles-Thumbnail.webp'], ['Securing the Crate', 'A foam sheet and a polythene sheet go over the top. Crates are treated and fumigated before dispatch.', 'Securing-the-crate-Thumbnail.webp'], ['Sealing the Crate', 'The lid is nailed down, wrapped in an outer polythene layer against sun, water and cold, and strapped on all sides.', 'Sealing-the-crate-Thumbnail.webp']],
    types: [['Wooden Crate Packaging', ['Ideal for slabs and tiles.', 'Heavy-duty, fumigated crates with export-grade wood.', 'Reinforced for shock absorption during shipping.']], ['Palletized Packaging', ['Common for cut-to-size tiles and small slabs.', 'Packed in cartons, placed on pallets, shrink-wrapped.', 'Forklift-friendly for easy movement.']], ['Bundle Packaging (A-Frame / L-Frame)', ['Slabs bundled vertically using steel/wooden frames.', 'Perfect for full-container loads (FCL).']], ['Customized Project Packing', ['Tailored packing for CNC cutouts, countertops, or fragile pieces.', 'Includes foam inserts, edge protectors, and dual-layer crates.']]],
    lead: 'Robust export packing engineered to protect every slab, tile and monument until it reaches your site.',
    intro: ['Reliable packing for a safe transit. Granite is hard, but it can still be damaged during loading, unloading and long road and sea journeys. Every piece is inspected for defects, cracks or chips, then packed to survive rough routes and arrive untouched.', 'We pack to your instructions — crates, A-frames, bundles or pallets — and manage container loading so your shipment arrives in perfect condition.'],
    points: [['box', 'Slabs', 'Bundled in sturdy wooden A-frames or crates, with protective sheets between polished faces.'], ['gem', 'Tiles', 'Bundled and wrapped to avoid scratches, then packed in strong crates or pallets.'], ['check', 'Monuments', 'Packed on euro pallets with edge protection and strapping.'], ['ship', 'Container Loading', 'Steel strapping and wooden wedges hold every pack steady inside the container.']],
    gallery: [['Tiles Packing & Container Loading', 'tiless.webp'], ['Monuments on Euro Pallets', 'monumentss.webp'], ['Slab Yard', 'slabyard.png'], ['Robust Packaging', null, MD + 'img_75.webp']] },
  quality: { heading: 'Quality you can verify at every stage', nav: 'Quality Control', title: 'Quality Control', em: 'checked at every step.', img: IG + 'qualityy.webp',
    lead: 'Inspection at the block, the slab and the pack — so what you approve is exactly what you receive.',
    intro: ['Quality is checked at every stage: blocks are selected for soundness and colour, slabs are inspected after polishing, and finished packs are verified before loading.', 'On request we share batch photographs and live video inspections of your exact slabs before dispatch, so there are no surprises on arrival.'],
    points: [['gem', 'Block Selection', 'Blocks screened for colour, grain, cracks and soundness before cutting.'], ['check', 'Slab Inspection', 'Thickness, flatness, polish and shade checked on every slab.'], ['box', 'Pre-Packing Check', 'Each piece inspected for defects, cracks or chips before it is packed.'], ['ship', 'Pre-Dispatch Proof', 'Batch photos and live video inspection before the container leaves.']],
    gallery: [['Quality Inspection', 'qualityy.webp'], ['Multiwire Close-up', 'closeup.png'], ['Slab Processing Unit', 'slabunitt.webp'], ['World Class Machinery', null, MD + 'img_73.webp']] },
}
export {ADDRESS,MAPQ,slides,RGU,projects,values,journey,markets,faqs,steps,counts,interests,quick,trust,socials,finishes,SG,IG,RG,stones,cols,range,machines,facilities,strengths,MD,units}
