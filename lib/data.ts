export const PHONE = "865-585-7089";
export const TEL = "tel:+18655857089";
export const EMAIL = "knoxhomeremodeling@gmail.com";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Knox+Home+Remodeling+Knoxville+TN";
export const MAP_EMBED = "https://maps.google.com/maps?q=Knox%20Home%20Remodeling%2C%20Knoxville%2C%20TN&z=10&output=embed";

/** Path to a photo in public/img, including the base path GitHub Pages needs. */
export const img = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/img/${name}`;

export const nav = [
  ["#services", "Services"], ["#work", "Before & after"], ["#about", "About"],
  ["#reviews", "Reviews"], ["#blog", "Blog"], ["#estimate", "Contact"]];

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

// id, name, summary, alt text before, alt text after
export const projects: [string, string, string, string, string][] = [
  ['porch', 'Front porch', 'Wide new steps, boxed columns and crossed railings', 'a brick house with thin porch posts and overgrown hedges', 'the same porch with wide steps, white columns and railings'],
  ['kitchen', 'Kitchen backsplash', 'White subway tile, counter to cabinet', 'gray kitchen cabinets against bare drywall', 'the same kitchen with a white subway tile backsplash'],
  ['hearth', 'Living room paint', 'Green and yellow walls around the old fireplace', 'a beige room with the fireplace wrapped in plastic', 'the same room with green and yellow walls'],
  ['floor2', 'Living room floor', 'Worn carpet out, wood-look planks in', 'a room with worn beige carpet', 'the same room with dark wood-look flooring'],
  ['bridge', 'Garden bridge', 'Power washed back to clean wood', 'a garden bridge black with grime', 'the same bridge washed back to golden wood'],
  ['fence', 'Vinyl fence', 'A white privacy fence and gate for the side yard', 'an open side yard beside a gray house', 'the same yard with a white vinyl fence']];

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

export const photos: [string, string][] = [
  ['work-dark-kitchen', 'Kitchen with arabesque tile'], ['work-shed', 'Backyard shed'], ['work-bath', 'Bathroom remodel'], ['work-fireplace', 'Two-story stone fireplace'],
  ['work-patio-cover', 'Finished porch ceiling'], ['work-ceiling', 'Wood plank ceiling'], ['work-hardwood', 'Hardwood floor'], ['ba-entry-after', 'Stone entry and front door']];

// Lightly edited from the posts on the current site
export const posts = [
  { img: 'work-dark-kitchen', title: 'The kitchen: the room central to everyone’s home', date: 'March 21, 2021', min: 2,
    intro: 'It’s where the day starts, plans get made and guests end up. Is yours keeping up?',
    body: `<p>Where do you start the day after you roll out of bed? Where do you make plans together as a family? Where do people gather and talk when you have company? Where do you make dinner and hear about everyone’s day?</p><p>The answer is always the kitchen. Everything generates from there.</p><h3>Is it working for you?</h3><p>Is your kitchen efficient, functional, attractive and comfortable? Do the layout and appliances make cooking easier and more rewarding? If not, it may be time to remodel, upgrade or expand the room that feeds, entertains and organizes everyone in your home.</p><h3>Materials have moved on</h3><p>Countertops are not just Formica anymore, and cabinets are no longer painted boards with porcelain knobs. Floors have gone from linoleum squares to a myriad of materials, designs and colors that last.</p><p>What you need is someone familiar with all of it, who can create a space you can only imagine so far. We would be glad to explore the possibilities with you and design a kitchen that works and fits your budget.</p>` },
  { img: 'svc-bathroom', title: 'Four good reasons to renovate your bathroom', date: 'March 25, 2020', min: 1,
    intro: 'Better fixtures, more storage, lower bills and a home that is easier to sell.',
    body: `<p>Your bathroom should be a place you enjoy being in after a long day. A place where you can relax.</p><h3>Fix what’s faulty</h3><p>A good remodel makes sure all your fixtures and plumbing work properly and efficiently.</p><h3>Add to your home’s value</h3><p>Outdated bathrooms can stop potential buyers in their tracks. An updated one attracts them and enhances resale value.</p><h3>Gain space and storage</h3><p>Today’s cabinetry is smartly designed, so a renovation can increase your storage. Consider a wall cabinet and shelving. You can never have too much storage.</p><h3>Save on utilities</h3><p>Low-flow toilets, faucets, water-saving showers and efficient lighting all help bring down the next bill.</p>` },
  { img: 'gutter-before', title: 'An easy winter checklist for your home', date: 'October 30, 2019', min: 1,
    intro: 'Eight jobs to do before the cold arrives, starting with those gutters.',
    body: `<p>Your home is valuable, so protect it. Here is what to do before winter.</p><ul><li><b>Seal doors and windows.</b> Replace worn weather stripping and caulk any gaps. If a gap is wider than a nickel, reapply exterior caulk.</li><li><b>Test the deck.</b> Pour some water on it. If it beads up, your deck is good. If the wood absorbs it, the deck needs sealing.</li><li><b>Add storm doors and windows</b> to improve heating efficiency.</li><li><b>Check the roof.</b> Repair loose or missing shingles, and look at vents and flashing for holes or cracks.</li><li><b>Seal wood fences.</b></li><li><b>Insulate the attic,</b> and the basement too.</li><li><b>Replace damaged siding</b> and seal the gaps.</li><li><b>Clean the gutters.</b> Clogged gutters back up against the house and damage roofing, siding and trim.</li></ul>` }];
