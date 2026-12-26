export const PHONE = "865-585-7089";
export const TEL = "tel:+18655857089";
export const EMAIL = "knoxhomeremodeling@gmail.com";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Knox+Home+Remodeling+Knoxville+TN";
export const MAP_EMBED = "https://maps.google.com/maps?q=Knox%20Home%20Remodeling%2C%20Knoxville%2C%20TN&z=10&output=embed";

/** Path to a photo in public/img, including the base path GitHub Pages needs. */
export const img = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/${name}`;

export const nav: [href: string, label: string][] = [
  ["/services/", "Services"], ["/work/", "Our work"], ["/about/", "About"],
  ["/reviews/", "Reviews"], ["/blog/", "Blog"], ["/contact/", "Contact"]];

// id, name, text, what's included
export type Service = [id: string, name: string, text: string, included: string];
export const interior: Service[] = [
  ['kitchen', 'Kitchen', 'Cabinets and countertops placed right, with the tile, sink and flooring to match.', 'Countertops, backsplashes, cabinets, sinks and faucets, disposals, hardware'],
  ['bathroom', 'Bathroom', 'From the smallest repair to a full remodel, every bathroom is treated as top priority.', 'Vanities, countertops, vents, plumbing, lights, tile, flooring'],
  ['flooring', 'Flooring', 'Premium-quality installation of laminate, tile or vinyl, stairs included.', 'Laminate, tile, vinyl'],
  ['tiling', 'Tiling', 'Years of experience with every type of tile. Ask about a walk-in shower.', 'Kitchens, baths, backsplashes, walls, grout'],
  ['carpentry', 'Carpentry', 'Built-ins, closets, shelving and trim, made to fit your house.', 'Closets, doors, shelving, fixtures, vanity installation, cabinet repairs'],
  ['drywall', 'Drywall', 'Clean walls and ceilings, whether it is one patch or a whole room.', 'Installation, repair, patching, hanging, taping'],
  ['plumbing', 'Plumbing', 'Leaks stopped and fixtures replaced, with the area left better than we found it.', 'Leaks, faucets, toilets, shut-off valves'],
  ['windows-doors', 'Windows & doors', 'A door or window has to sit perfectly in its frame. That takes an experienced hand.', 'Installation and replacement']];
export const exterior: Service[] = [
  ['deck', 'Decks', 'We design and build the deck you have in mind, or repair the one you have.', 'Cedar, composite, pressure treated, hardwood, pool and spa surrounds'],
  ['patio-cover', 'Patio covers', 'Shade that turns the backyard into another room.', 'Installation, removal, repairs'],
  ['painting', 'Painting & staining', 'Exceptional-quality work, inside and outside the house.', 'Interior, exterior, garage doors, doors, decks, fences'],
  ['fencing', 'Fencing', 'New fences installed, tired ones restored.', 'Wood, vinyl, sagging posts, loose boards, rot'],
  ['power-washing', 'Power washing', 'Mold, dirt and mildew off your roof, siding and driveway.', 'Concrete, buildings, roofs'],
  ['gutters', 'Gutter cleaning', 'Clogged gutters harm the house and the landscape. We find the clog and fix it.', 'Unclogging, downspouts, hangers, supports'],
  ['repairs', 'Repairs', 'Chimneys, roofs, rotted trim and the damage water leaves behind.', 'Roof patches, chimneys, door frames, siding'],
  ['odd-jobs', 'Odd jobs', 'Hand over the honey-do list. Yes, we install dog doors.', 'Blinds, appliance hook-ups, assembly, weather stripping']];
export const services = [...interior, ...exterior];

// Before and after pairs: files are ba-<id>-before.webp and ba-<id>-after.webp
export type Pair = { id: string; service: string; name: string; text: string; before: string; after: string };
const pair = (id: string, service: string, name: string, text: string, before: string, after: string): Pair => ({ id, service, name, text, before, after });
export const pairs: Pair[] = [
  pair('porch', 'deck', 'Front porch', 'Wide new steps, boxed columns and crossed railings', 'a brick house with thin porch posts and overgrown hedges', 'the same porch with wide steps, white columns and railings'),
  pair('kitchen', 'kitchen', 'Kitchen backsplash', 'White subway tile, counter to cabinet', 'gray kitchen cabinets against bare drywall', 'the same kitchen with a white subway tile backsplash'),
  pair('hearth', 'painting', 'Living room paint', 'Green and yellow walls around the old fireplace', 'a beige room with the fireplace wrapped in plastic', 'the same room with green and yellow walls'),
  pair('floor2', 'flooring', 'Living room floor', 'Worn carpet out, wood-look planks in', 'a room with worn beige carpet', 'the same room with dark wood-look flooring'),
  pair('bridge', 'power-washing', 'Garden bridge', 'Power washed back to clean wood', 'a garden bridge black with grime', 'the same bridge washed back to golden wood'),
  pair('fence', 'fencing', 'Vinyl fence', 'A white privacy fence and gate for the side yard', 'an open side yard beside a gray house', 'the same yard with a white vinyl fence'),
  pair('bath', 'bathroom', 'Hall bathroom', 'New vanity, counter, tile floor and paint', 'a dated bathroom with a brown vanity and vinyl floor', 'the same bathroom with a white vanity, stone counter and gray tile'),
  pair('fdoor', 'windows-doors', 'Craftsman front door', 'Six-panel door out, half-glass door in', 'a dark six-panel front door', 'a white craftsman door with glass panes in the same frame'),
  pair('patio', 'patio-cover', 'Porch ceiling', 'Open rafters covered with white beadboard', 'a porch roof with bare rafters', 'the same porch with a white ceiling and fan'),
  pair('livingroom', 'flooring', 'Carpet to hardwood', 'A bright wood floor under the old carpet’s footprint', 'a living room with gray carpet', 'the same living room with a warm wood floor'),
  pair('drywall', 'drywall', 'Ceiling repair', 'Hole patched, stains gone, room repainted', 'a ceiling with a hole and water stains', 'the same ceiling smooth and white'),
  pair('blue-house', 'painting', 'House exterior', 'Gray siding to bright blue', 'a house with faded gray siding', 'the same house painted bright blue'),
  pair('stone', 'tiling', 'Stacked stone fireplace', 'Painted wall to floor-to-ceiling stone', 'a plain fireplace with a white mantel', 'the same fireplace in stacked stone with a wood mantel'),
  pair('mudroom', 'carpentry', 'Mudroom built-ins', 'An empty wall turned into lockers and a bench', 'an empty beige wall with tools on the floor', 'the same wall with white built-in lockers, hooks and a bench'),
  pair('shower', 'plumbing', 'Shower', 'New fixtures and tile, top to bottom', 'an old tiled shower with a worn fixture', 'the same shower with brown tile and a rain head'),
  pair('stones', 'power-washing', 'Stone path', 'Years of grime washed off', 'a stone path dark with moss and dirt', 'the same path clean and pale'),
  pair('rdoor', 'windows-doors', 'Wood-tone front door', 'A glass panel lets the light in', 'a plain red metal door', 'a wood-tone craftsman door with a glass panel'),
  pair('blue-room', 'painting', 'Living room in blue', 'Fresh walls and a cleaned-up floor', 'a beige room with worn floor edges', 'the same room with blue walls'),
  pair('gutter', 'gutters', 'Clogged gutter', 'Cleared down to the metal', 'a gutter packed with leaves', 'the same gutter empty and clean'),
  pair('fireplace', 'repairs', 'Fireplace', 'Broken brick edge covered by a new surround', 'a fireplace opening with broken brick', 'the same fireplace with a black glass-door surround'),
  pair('yellow-room', 'painting', 'Living room in yellow', 'Drop cloths up, color on', 'a beige room in the middle of work', 'the same room with yellow walls and a clean floor'),
  pair('skylight', 'kitchen', 'Kitchen skylight', 'Daylight over the stove', 'a dark kitchen', 'the same kitchen lit by a round skylight'),
  pair('drain', 'odd-jobs', 'Patio drain', 'A channel drain set into the stone', 'a wet stone patio', 'the same patio with a metal channel drain')];
export const projects = pairs.slice(0, 6);

// Extra copy for each service page: heading, second paragraph, before/after ids, whose review to show
type Detail = { title: string; more: string; pairs: string[]; review: string; list?: string[] };
export const details: Record<string, Detail> = {
  kitchen: { title: 'Kitchen remodeling', more: 'The kitchen is where everyone ends up, so it has to work as well as it looks. We help with the placement of new cabinets and countertops, then finish the tile, plumbing and floor around them.', pairs: ['kitchen', 'skylight'], review: 'Chris Alison' },
  bathroom: { title: 'Bathroom remodeling', more: 'Swap a tired vanity, retile the shower or start the whole room again. One crew handles the plumbing, tile, lights and floor, so nothing waits on another contractor.', pairs: ['bath', 'shower'], review: 'Amanda Wolfe' },
  flooring: { title: 'Flooring installation', more: 'Old carpet comes out, the new floor goes in, and the trim is put back so the edges look finished. Stairs are part of the job.', pairs: ['floor2', 'livingroom'], review: 'Amanda Wolfe' },
  tiling: { title: 'Tile installation', more: 'Tile stands up to boots, water and busy mornings, and it wipes clean. We set it on floors, showers, backsplashes and fireplaces, and take pride in every finished line.', pairs: ['stone', 'shower', 'kitchen'], review: 'Amanda Wolfe' },
  carpentry: { title: 'Carpentry and built-ins', more: 'A blank wall can hold lockers, a bench or a pantry. We also build stairs, railings, sheds and handmade gates.', pairs: ['mudroom'], review: 'Adam Beal' },
  drywall: { title: 'Drywall installation and repair', more: 'Leaks and doorknobs leave their marks. We cut out the damage, patch it and blend the finish so you can’t find where it was.', pairs: ['drywall'], review: 'Virginia DeFoor' },
  plumbing: { title: 'Plumbing repairs', more: 'We work closely with you to give the value you want and the service you deserve, from a running toilet to a new shower.', pairs: ['shower'], review: 'Lara Marler' },
  'windows-doors': { title: 'Windows and doors', more: 'We take the old one out, set the new one square and finish the trim on both sides.', pairs: ['fdoor', 'rdoor', 'entry'], review: 'Dane Hill', list: ['Entry doors', 'French doors', 'Barn doors', 'Storm doors', 'Windows', 'Dog doors'] },
  deck: { title: 'Deck building and repair', more: 'There are many ways to lay out a deck, and we will help you find the one that suits your yard. Loose rails and worn steps can often be repaired instead of replaced.', pairs: ['porch'], review: 'Dennis Bowman' },
  'patio-cover': { title: 'Patio covers', more: 'Sit outside in July without the glare, or in the rain without getting wet. We finish the ceiling and add fans and shades too.', pairs: ['patio'], review: 'Rusty Rolen' },
  painting: { title: 'Painting and staining', more: 'When you hire us you can be confident that we care about your total satisfaction. Pick any color you like. Our customers certainly do.', pairs: ['hearth', 'blue-house', 'blue-room', 'yellow-room'], review: 'Julie Lo' },
  fencing: { title: 'Fence installation and repair', more: 'Every fence needs an inspection now and then. If yours is leaning, loose or rotting, we can restore it or build a new one.', pairs: ['fence'], review: 'Alexis Flores' },
  'power-washing': { title: 'Power washing', more: 'House washing and driveway restoration make the biggest difference for the least disruption. Wood, stone and concrete all come back.', pairs: ['bridge', 'stones'], review: 'Cheryl McLoud' },
  gutters: { title: 'Gutter cleaning', more: 'We clear the leaves, check the downspout, dislodge the clog and fix loose hangers while we are up there. Plan on twice a year if trees surround your house.', pairs: ['gutter'], review: 'Julie Lo' },
  repairs: { title: 'Home repairs', more: 'Small damage gets expensive when water finds it. We patch the roof, rebuild the chimney chase and replace the rotted trim before it spreads.', pairs: ['fireplace'], review: 'Lara Marler' },
  'odd-jobs': { title: 'Odd jobs', more: 'If you need help with a small install or repair, we are the right call. No job is too small to do properly.', pairs: ['drain'], review: 'Teri Pearson' } };
export const entryPair = pair('entry', 'windows-doors', 'Stone entry', 'Bare framing to an arched wood door', 'an unfinished brick archway with bare sheathing', 'the same archway finished with stone veneer and an arched wood entry door');
export const findPair = (id: string) => [...pairs, entryPair].find((p) => p.id === id)!;

// Quotes are excerpts, in the customers' own words, from the reviews on knoxhomeremodeling.com
export const reviews: [string, string, string, string][] = [
  ['Price was exactly as quoted.', 'I’m so happy I took a chance. Alex arrived in time, worked quickly and efficiently. He completed the project perfectly. Communication with Alex was always quick and easy.', 'Elena Owen', 'Facebook'],
  ['He did it all in one day, in the rain.', 'He took out a window in our dining room and put a door in its place. EXCELLENT WORK! Looks fantastic!', 'Dane Hill', 'Facebook'],
  ['If you want it done right and the results matter, choose Knox Home Remodeling!', 'I am a Realtor in Knoxville Tennessee & I use Alex for repairs on a regular basis.', 'Mathew Peters', 'Facebook'],
  ['They showed up on time for the estimate and did not try to over sell on extra stuff.', 'They were able to start the job within a week and cleaned up ever[y] day.', 'Rusty Rolen', 'Google'],
  ['He recently transformed our den from boring, to a room we can’t wait to show off.', 'Alex has done several projects for us now and we are very happy with his work. He has great ideas, is fair and trustworthy.', 'Chris Alison', 'Google'],
  ['It’s such an improvement over what I had before.', 'I got new flooring, new tile, a new vanity, new shower door and new trim. Alex was great to work with, always polite and professional.', 'Amanda Wolfe', 'Facebook'],
  ['He let us know when he was arriving, leaving for lunch and finished for the day.', 'What a great job he did for us installing two windows and during very cold weather!', 'Arnold Beal', 'Google'],
  ['Both look AMAZING!', 'Alex and his partner did a white vinyl fence and paver patio for us. He got our fairly large projects done in just 4 days, and I couldn’t be happier.', 'Blair Eckin', 'Facebook']];

export const homePhotos: [string, string][] = [
  ['work-dark-kitchen', 'Kitchen with arabesque tile'], ['work-shed', 'Backyard shed'], ['work-bath', 'Bathroom remodel'], ['work-fireplace', 'Two-story stone fireplace'],
  ['work-patio-cover', 'Finished porch ceiling'], ['work-ceiling', 'Wood plank ceiling'], ['work-hardwood', 'Hardwood floor'], ['ba-entry-after', 'Stone entry and front door']];

// Lightly edited from the posts on the current site
export type Post = { slug: string; iso: string; img: string; title: string; date: string; min: number; intro: string; body: string };
export const posts: Post[] = [
  { slug: 'kitchen-central-to-everyones-home', iso: '2021-03-21', img: 'work-dark-kitchen', title: 'The kitchen: the room central to everyone’s home', date: 'March 21, 2021', min: 2,
    intro: 'It’s where the day starts, plans get made and guests end up. Is yours keeping up?',
    body: `<p>Where do you start the day after you roll out of bed? Where do you make plans together as a family? Where do people gather and talk when you have company? Where do you make dinner and hear about everyone’s day?</p><p>The answer is always the kitchen. Everything generates from there.</p><h3>Is it working for you?</h3><p>Is your kitchen efficient, functional, attractive and comfortable? Do the layout and appliances make cooking easier and more rewarding? If not, it may be time to remodel, upgrade or expand the room that feeds, entertains and organizes everyone in your home.</p><h3>Materials have moved on</h3><p>Countertops are not just Formica anymore, and cabinets are no longer painted boards with porcelain knobs. Floors have gone from linoleum squares to a myriad of materials, designs and colors that last.</p><p>What you need is someone familiar with all of it, who can create a space you can only imagine so far. We would be glad to explore the possibilities with you and design a kitchen that works and fits your budget.</p>` },
  { slug: 'four-reasons-to-renovate-your-bathroom', iso: '2020-03-25', img: 'svc-bathroom', title: 'Four good reasons to renovate your bathroom', date: 'March 25, 2020', min: 1,
    intro: 'Better fixtures, more storage, lower bills and a home that is easier to sell.',
    body: `<p>Your bathroom should be a place you enjoy being in after a long day. A place where you can relax.</p><h3>Fix what’s faulty</h3><p>A good remodel makes sure all your fixtures and plumbing work properly and efficiently.</p><h3>Add to your home’s value</h3><p>Outdated bathrooms can stop potential buyers in their tracks. An updated one attracts them and enhances resale value.</p><h3>Gain space and storage</h3><p>Today’s cabinetry is smartly designed, so a renovation can increase your storage. Consider a wall cabinet and shelving. You can never have too much storage.</p><h3>Save on utilities</h3><p>Low-flow toilets, faucets, water-saving showers and efficient lighting all help bring down the next bill.</p>` },
  { slug: 'winter-checklist', iso: '2019-10-30', img: 'gutter-before', title: 'An easy winter checklist for your home', date: 'October 30, 2019', min: 1,
    intro: 'Eight jobs to do before the cold arrives, starting with those gutters.',
    body: `<p>Your home is valuable, so protect it. Here is what to do before winter.</p><ul><li><b>Seal doors and windows.</b> Replace worn weather stripping and caulk any gaps. If a gap is wider than a nickel, reapply exterior caulk.</li><li><b>Test the deck.</b> Pour some water on it. If it beads up, your deck is good. If the wood absorbs it, the deck needs sealing.</li><li><b>Add storm doors and windows</b> to improve heating efficiency.</li><li><b>Check the roof.</b> Repair loose or missing shingles, and look at vents and flashing for holes or cracks.</li><li><b>Seal wood fences.</b></li><li><b>Insulate the attic,</b> and the basement too.</li><li><b>Replace damaged siding</b> and seal the gaps.</li><li><b>Clean the gutters.</b> Clogged gutters back up against the house and damage roofing, siding and trim.</li></ul>` },
  { slug: 'a-cooler-home-in-summer', iso: '2021-06-30', img: 'p-218', title: 'Three ways to keep your home cooler this summer', date: 'June 30, 2021', min: 2,
    intro: 'Tile underfoot, a window in the right place and a basement worth sitting in.',
    body: `<p>For the fifth day in a row, you have switched on the air conditioner to make your living space tolerable. It is sweltering, the kids are getting cranky and everyone’s temper is short. What can you do to escape it?</p><h3>Put tile under your feet</h3><p>There is nothing like cool floor tile that holds the night’s temperature through the day. Install radiant heat beneath it and it feels warm in the colder months too.</p><h3>Let the air through</h3><p>A new window can create cross ventilation and a better flow of air. It may be hot, but a gentle breeze sure feels great.</p><h3>Go downstairs</h3><p>There is always the option of a living space in the basement. Below ground the air stays comfortable and the floor stays cool. There is potential for a game room or a full TV room.</p><p>Let’s explore these options together and find one that meets your needs, within a budget you can manage. We help with design and material choices too.</p>` },
  { slug: 'why-not-consider-tile', iso: '2020-08-02', img: 'p-261', title: 'Why not consider tile?', date: 'August 2, 2020', min: 1,
    intro: 'For the entry that collects every boot, shoe and clump of mud.',
    body: `<p>In and out. In and out. Mudrooms and entrances are constantly filled with piles of boots, shoes and sneakers, and with loads of sand, mud and debris. It is a constant chore to maintain.</p><h3>Easier than carpet or wood</h3><p>Tile comes in an expansive array of colors, sizes and textures, with durable surfaces that withstand wear and tear. It is easier to clean than carpet, rugs and wood floors, and it handles the traffic with ease.</p><h3>Worth doing right</h3><p>Tile is appealing and makes cleaning an easier task. But do you really want to take on this project yourself? Call someone who can do the job right.</p>` },
  { slug: 'kitchen-and-bathroom-diy-or-expert', iso: '2020-07-01', img: 'p-196', title: 'Kitchen and bathroom: DIY, or have an expert do it?', date: 'July 1, 2020', min: 2,
    intro: 'The two hardest-working rooms in the house are also the hardest to get right.',
    body: `<p>You walk into your kitchen after a day on the job. Is it warm and inviting? Or is it lacking something? How about the floors? Are they too worn?</p><p>You splash some water on your face and look around. Is your bathroom a pleasant place to be, or does it simply serve a function?</p><h3>Why these rooms wear out first</h3><p>Both are high-traffic areas, and both deal directly with water. You want functionality, appeal and durability, with surfaces that are easy to keep clean.</p><h3>What doing it yourself takes</h3><p>DIY is an option, but it could take a month of weekends or more. There are decisions on color, design, cabinets, counters and floor material, and then the installation itself. Ask yourself two things:</p><ul><li>Am I truly capable?</li><li>Do I really have the time?</li></ul><p>There is always the danger of flaws and mistakes without sound advice and expert installation by people who do it daily. That’s what we do. Take the fear out of the next step and contact us.</p>` },
  { slug: 'spring-home-maintenance-checklist', iso: '2020-03-15', img: 'ba-porch-after', title: 'Spring home maintenance checklist', date: 'March 15, 2020', min: 2,
    intro: 'Five places to look now, so small damage doesn’t turn into a big repair.',
    body: `<p>Whether you’re getting your home ready for the market or just giving it some love, these tips will get it into top shape for the warmer months and save you money on future repairs.</p><h3>Clean decks and fences</h3><p>Inspect them for damage first, then pressure wash and seal. A good coat of paint protects against the elements. Give your deck regular maintenance even if the wood is pressure treated.</p><h3>Repair windows, doors and screens</h3><p>Replace damaged screens so you can enjoy the breeze without the bugs. To save on both cooling and heating, re-caulk your windows and check them for water damage or rot.</p><h3>Repair roof damage</h3><p>Replace shingles that are cracked, buckled, loose or missing granules, and have the flashing around the chimney inspected.</p><h3>Check the gutters</h3><p>Look for leaks and sagging. Gutters should be clean and firmly attached, and downspouts should drain away from the foundation.</p><h3>Inspect the basement and attic</h3><p>Look for water stains and mold. If you see any, take care of them right away.</p>` },
  { slug: 'when-and-why-to-clean-your-gutters', iso: '2019-09-19', img: 'ba-gutter-after', title: 'When and why to clean your gutters', date: 'September 19, 2019', min: 1,
    intro: 'The best time is right after the last leaves come down.',
    body: `<p>The best time to clean your gutters is after all the leaves have fallen, typically as autumn turns to winter. With the leaves gone, water flows easily.</p><h3>How often</h3><p>Clean your gutters at least once every six months. If trees surround your house, twice a year is the minimum.</p><h3>What happens if you don’t</h3><ul><li>Leaks, and more expensive repairs like roof leaks that damage your ceiling or fascia board.</li><li>Water that floods your foundation.</li><li>Mosquitoes and other pests, which like stagnant water.</li><li>Gutters that sag when the trapped water freezes.</li></ul><p>Need help? Call us and we will arrange a time to inspect your gutters and show you cost-effective repairs before winter.</p>` }];
export const byDate = [...posts].sort((a, b) => b.iso.localeCompare(a.iso));
