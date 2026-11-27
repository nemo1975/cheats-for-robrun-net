import type { BlogPostFull } from './types';
import { CHECKOUT } from '../../config/checkout';

const storeCta = {
  type: 'cta' as const,
  title: 'Prices are on the store',
  text: 'Monthly is $35 for 30 days. Lifetime is $150 once. Both use the same feature list, and neither one promises a ban exemption.',
  href: CHECKOUT.robrun,
};

export const blogPosts: BlogPostFull[] = [
  {
    tag: 'Guides',
    title: 'ROB RUN cheats: what to review first',
    slug: 'cheats',
    image: '/images/gameplay/rob-run-storefront.png',
    desc: 'What to read on this site before you compare a plan: the city, the feature list, and the ban note.',
    date: 'Oct 12, 2026',
    readTime: '8 min read',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'ROB RUN is Kefir’s free-to-play crime sandbox on Steam. It opened in Early Access on 4 November 2026. The city you keep coming back to is Looty Bay, and the other people in it are the criminals and the police. If you are here for software, read the game first. A feature list is hard to judge if you do not know what a mask, a bag, and a wipe actually do.',
      },
      { type: 'h2', text: 'What the city asks of you' },
      {
        type: 'p',
        text: 'Put a mask on and you are a criminal until you leave the city. Police and other criminals can attack you. Die that way and the bag is gone. Kefir’s heist notes are practical: scout the building and the getaway, keep the staff from raising the alarm, and split the work if you have teammates. The [gameplay guide](/guide/) and the [roles note](/classes/) go further than this page should.',
      },
      { type: 'h2', text: 'What this site lists' },
      {
        type: 'p',
        text: 'The [features page](/features/) is the boundary. Player labels, chase markers, loot markers, world markers, radar, and optional soft aim. Farming bots are not on it. If a video shows a module that is not named there, it is not part of a purchase from this site. The [store](/store/) is where the two prices live.',
      },
      { type: 'h2', text: 'The ban note, before the price' },
      {
        type: 'p',
        text: 'ROB RUN uses Easy Anti-Cheat. Kefir’s help center says using cheats can result in a permanent ban. This site does not describe a bypass and does not sell ban protection. After a patch, the [status page](/status/) is the note that matters, not a comment from last month. [Compatibility](/compat/) is the longer version of that warning.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN player ESP for PC',
    slug: 'esp',
    image: '/images/gameplay/rob-run-street.png',
    desc: 'Why nearby players in Looty Bay are hard to read, and what this site means by player ESP.',
    date: 'Oct 11, 2026',
    readTime: '6 min read',
    body: [
      {
        type: 'p',
        text: 'In Looty Bay the person at the next corner can be a civilian, a masked criminal, or a cop who enlisted at the station. Civilians and criminals are not a class you pick in a menu. The mask is the switch, and you clear criminal status by leaving the city. That is the situation people mean when they search for ROB RUN ESP.',
      },
      { type: 'h2', text: 'What the listing means by it' },
      {
        type: 'p',
        text: 'Player ESP on this site is an information overlay for nearby players: side, distance, and whether they are on foot or in a vehicle, when the current build includes those labels. It does not aim, and it does not drive. The [features page](/features/) is the list. The [preview](/preview/) is only a look at the categories, not a promise that every old screenshot still matches the client.',
      },
      { type: 'h2', text: 'What it will not do' },
      {
        type: 'p',
        text: 'A crowded block is still a crowded block. Labels do not replace the scout Kefir tells you to do before a heist, and they do not change the rule that a dead criminal loses the bag. Pair this with [radar](/radar/) if you want a smaller picture, and with [world markers](/world/) if the question is the building rather than the person. Recheck [status](/status/) after a patch before you trust either.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN aimbot and soft aim',
    slug: 'aim',
    image: '/images/gameplay/rob-run-police.png',
    desc: 'People search for an aimbot. This listing names soft aim, and it does not promise a silent or undetectable one.',
    date: 'Oct 10, 2026',
    readTime: '5 min read',
    body: [
      {
        type: 'p',
        text: 'Search pages treat “ROB RUN aimbot” as the name of the product. On this site the combat option is called soft aim, and it is optional. You can read the rest of the listing and never turn it on. Silent aim and unattended automation are not described here, so they should not be assumed from a clip.',
      },
      { type: 'h2', text: 'Why this page stays short' },
      {
        type: 'p',
        text: 'Kefir’s help center says Easy Anti-Cheat protects the game from cheats, and that using them can result in a permanent ban. Writing a setup guide for combat assistance would pretend that warning is optional. It is not. The [status page](/status/) tells you whether a build is currently marked available. It does not cancel the ban rule. The [FAQ](/faq/) repeats the same limit.',
      },
      {
        type: 'p',
        text: 'If you only want to understand the city, the [player ESP](/esp/) and [gameplay](/guide/) pages are the useful ones. Soft aim is a separate decision, and this article is not a set of instructions for making it.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN chase markers for vehicle pursuits',
    slug: 'flight',
    image: '/images/gameplay/rob-run-bar.png',
    desc: 'Police chases and rented cars are part of ROB RUN. Chase markers are the vehicle group on this listing.',
    date: 'Oct 9, 2026',
    readTime: '6 min read',
    body: [
      {
        type: 'p',
        text: 'Almost every serious run in ROB RUN involves a car. Kefir’s pre-launch notes on Looty Bay described a rented car at the start, then the chance to buy and upgrade your own. Steam’s store page treats police chases as part of the everyday loop, next to bank robberies and raids on hideouts. The desert outside the city is a different problem. Dying out there costs the loot no matter which role you had in town.',
      },
      { type: 'h2', text: 'What chase markers are' },
      {
        type: 'p',
        text: 'On this listing, chase markers are the vehicle group. They sit beside [player ESP](/esp/) so a driver is not the same label as someone on the pavement. They are not a driving bot. [Radar](/radar/) is the smaller top-down view if the street is already too busy. The [gameplay guide](/guide/) is the better place to learn why the exit matters more than the vault.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN radar features',
    slug: 'radar',
    image: '/images/gameplay/rob-run-shop.png',
    desc: 'A smaller local picture of players, cars, and loot when a full overlay is too much.',
    date: 'Oct 8, 2026',
    readTime: '5 min read',
    body: [
      {
        type: 'p',
        text: 'Looty Bay is busy enough that a full set of labels can hide the thing you came to see. Radar, on this listing, is the compact 2D alternative: nearby players, vehicles, and loot, without covering the game’s own HUD.',
      },
      { type: 'h2', text: 'When it earns its space' },
      {
        type: 'p',
        text: 'Use it when [player ESP](/esp/) already answers who someone is and you still want a sense of the next corner. It is a poor substitute for scouting a heist. Kefir still expects you to look at the door, the staff, and the getaway before the mask goes on. [World markers](/world/) are the building layer. Radar is the people-and-cars layer, drawn smaller.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN loot marker ESP',
    slug: 'nodes',
    image: '/images/gameplay/rob-run-storefront.png',
    desc: 'What a bag is worth in Looty Bay, and what loot markers on this listing are for.',
    date: 'Oct 7, 2026',
    readTime: '5 min read',
    body: [
      {
        type: 'p',
        text: 'The bag is the run. Kefir’s heist article is blunt about it: die as a criminal and you lose what you are carrying. Surrender can be the cheaper exit, because the officer takes the bag and equipped gear can survive. Cash, safes, and contraband are why people take that risk. A hideout, once you have one, is where Steam says you store loot, vehicles, and the contents of a safe.',
      },
      { type: 'h2', text: 'Labels, not a second player' },
      {
        type: 'p',
        text: 'Loot markers on this listing point at that stuff. They do not crack a safe, drive to a fence, or keep playing after you alt-tab. Unattended automation is not a feature we sell. The weekly Federal Raid also deletes cash along with plots, bases, and weapons, which is covered in the [wipe note](/na/). A label does not change that calendar.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Features',
    title: 'ROB RUN world and heist markers',
    slug: 'world',
    image: '/images/gameplay/rob-run-street.png',
    desc: 'Stores, banks, hideouts, and the police station, and how a heist is supposed to be scouted.',
    date: 'Oct 6, 2026',
    readTime: '6 min read',
    body: [
      {
        type: 'p',
        text: 'A heist in Looty Bay starts before the mask. Kefir’s help article tells you to scout the building and the getaway, then keep the staff at gunpoint so they do not raise the alarm. With other players it is easier to split breaking in, carrying loot, and covering the door. You clear criminal status by leaving the city, and the next visit lets you choose a role again.',
      },
      { type: 'h2', text: 'The buildings that matter' },
      {
        type: 'ul',
        items: [
          'Stores and banks, the usual targets',
          'Hideouts, where a crew keeps vehicles and a safe',
          'The Looty Bay Police Station, where open slots become cops',
        ],
      },
      {
        type: 'p',
        text: 'World markers on this listing are labels for those places. They do not open a vault. Police enlistment, badge gear, and the paycheck from confiscations are game systems, explained in the [roles note](/classes/). [Player ESP](/esp/) is still the layer for the people outside the door.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Setup',
    title: 'ROB RUN cheats PC setup on Windows',
    slug: 'pc',
    image: '/images/listings/cloud-dma.jpg',
    desc: 'Windows 10 or 11, Steam, and the order to follow after you pay. Cloud DMA is a separate listing. No files are hosted here.',
    date: 'Oct 5, 2026',
    readTime: '7 min read',
    body: [
      {
        type: 'p',
        text: 'ROB RUN’s PC version is the Steam Early Access client on Windows 10 and 11. Install the game from Steam. This website does not host a cheat file, and a download link in a comment is not ours. Linux and consoles are outside the listing. Cloud DMA is a separate listing on the store. It does not need a DMA card on this PC. The overlay itself still runs on Windows 10 or 11 with Steam.',
      },
      { type: 'h2', text: 'Order that avoids the usual mess' },
      {
        type: 'ul',
        items: [
          'Read the [status page](/status/) after the latest ROB RUN patch',
          'Pay on the store and keep the order email',
          'Follow the notes checkout sends, on the machine that already runs the game',
          'Start with player labels and radar, and leave soft aim off until you have decided',
        ],
      },
      {
        type: 'p',
        text: 'If something fails, use the [support page](/support/). Send the order email, the Windows version, and the exact error. “It doesn’t open” is not enough to match a purchase. The [FAQ](/faq/) already answers the platform and download questions.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Updates',
    title: 'ROB RUN anti-cheat and compatibility notes',
    slug: 'compat',
    image: '/images/listings/hwid-spoofer.jpg',
    desc: 'ROB RUN uses Easy Anti-Cheat. HWID Spoofer is the separate listing for a hardware ban.',
    date: 'Oct 4, 2026',
    readTime: '6 min read',
    body: [
      {
        type: 'p',
        text: 'Kefir’s help center names the protection on ROB RUN: Easy Anti-Cheat. The same article says using cheats can result in a permanent ban. The studio’s ban policy also lists cheats, bots, scripts, and bypassing anti-cheat as reasons an account can be restricted. Bans in that policy can run from a day to several years, and they can land without a warning.',
      },
      { type: 'h2', text: 'What this site will and will not say' },
      {
        type: 'p',
        text: 'The [status page](/status/) is a compatibility note for the ROB RUN overlay. After a patch, treat it as unknown until that page is updated. A green week last month is not a green week today. Early Access is the reason. Kefir has said the game is playable and still being balanced. [HWID Spoofer](/hwid-spoofer/) is a separate listing for a hardware ban. It changes disk serials, MAC addresses, GPU IDs, and more, and it is listed for EAC, BattlEye, Vanguard, and other major anti-cheats. It is not part of the overlay, and this site does not host the file.',
      },
      {
        type: 'p',
        text: 'A weekly wipe is a separate event. It resets plots, bases, weapons, and cash. It does not reset the anti-cheat rule. The [wipe article](/na/) covers what you keep.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Guides',
    title: 'ROB RUN Cheats monthly vs lifetime plans',
    slug: 'plans',
    image: '/images/gameplay/rob-run-shop.png',
    desc: 'Monthly is $35 for 30 days. Lifetime is $150 once. Same features, different duration.',
    date: 'Oct 3, 2026',
    readTime: '4 min read',
    body: [
      {
        type: 'p',
        text: 'There are two prices on the [store](/store/), both in USD. Monthly is $35 and lasts 30 days. Lifetime is $150 and is paid once. The feature list does not get larger if you pay the higher number. You are buying time.',
      },
      {
        type: 'table',
        headers: ['Plan', 'Price', 'What changes'],
        rows: [
          ['Monthly', '$35', '30 days of the same list'],
          ['Lifetime', '$150', 'One payment, same list'],
        ],
      },
      {
        type: 'p',
        text: 'Monthly makes sense if you want to see whether the current Early Access build is even something you play. Lifetime makes sense only if you already know that. Neither price includes ban protection, and a game update can still make a build unavailable. Read [status](/status/) the day you pay. The [checklist](/reviews/) is there so you can judge the listing without fake reviews.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Guides',
    title: 'ROB RUN roles on the Steam PC build',
    slug: 'classes',
    image: '/images/gameplay/rob-run-storefront.png',
    desc: 'Civilian, criminal, and police are the three ways to walk through Looty Bay.',
    date: 'Oct 2, 2026',
    readTime: '6 min read',
    body: [
      {
        type: 'p',
        text: 'ROB RUN does not hand you a class at character creation. In Looty Bay the role is something you put on. No mask, and you are a civilian. A mask makes you a criminal until you leave the city. Police is a job you take at the Looty Bay Police Station when a slot is open.',
      },
      { type: 'h2', text: 'What each one changes' },
      {
        type: 'p',
        text: 'Criminals can be attacked by police and by other criminals. Die in the city with the mask on and the bag is gone. Kefir’s cop article says an open slot gets you standard gear and a patrol vehicle. Leveling the badge unlocks better equipment, and the paycheck comes from fighting crime and seizing contraband. When the department is thin, players get a backup call, upgraded gear, and a temporary pay bump.',
      },
      {
        type: 'p',
        text: 'Steam’s store page is where clans live: a crew, roles, raids, territory, and the chance that an ally turns. A clan is not a fourth character class. Outside the city the desert does not care about your badge. Dying there costs the loot either way. If you later look at [player ESP](/esp/), this is the cast those labels are trying to name.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Guides',
    title: 'ROB RUN gameplay guide',
    slug: 'guide',
    image: '/images/gameplay/rob-run-street.png',
    desc: 'Heists, patrols, hideouts, and why a bad exit costs the bag.',
    date: 'Oct 1, 2026',
    readTime: '7 min read',
    body: [
      {
        type: 'p',
        text: 'ROB RUN is an online crime sandbox from Kefir. The Steam page calls it brutal on purpose: bank robberies, hideout raids, police chases, and shootouts, with other players on every side of them. You can climb for a week and then the server takes the climb back. That reset has its own article. This one is the loop inside the week.',
      },
      { type: 'h2', text: 'A run, in the order that matters' },
      {
        type: 'p',
        text: 'Look at the building and the way out before you mask up. During the job, keep the staff from hitting an alarm. If friends are with you, someone breaks in, someone carries, someone watches the door. Then you leave the city. Criminal status clears on the way out, and the next entry lets you choose again. Vehicles are the transport. A hideout, once you can afford one, is where loot, cars, workbenches, and a safe are supposed to live. Steam is also clear that a rich base attracts people who want it.',
      },
      {
        type: 'p',
        text: 'None of that requires third-party software. If you are still comparing the listing, do it after this page, on [features](/features/) and [status](/status/). The [roles note](/classes/) is the civilian, criminal, and police split in more detail.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Guides',
    title: 'ROB RUN Early Access and Steam launch',
    slug: 'release',
    image: '/images/gameplay/rob-run-police.png',
    desc: 'ROB RUN opened in Steam Early Access on 4 November 2026. The game is still being built in public.',
    date: 'Sep 30, 2026',
    readTime: '5 min read',
    body: [
      {
        type: 'p',
        text: 'ROB RUN entered Steam Early Access on 4 November 2026. Kefir is the developer and the publisher. The store page says the online game is playable, and that balance, netcode, and extra content are still being tested with live players. The studio’s own estimate for Early Access is about 6 to 12 months, depending on how that feedback goes.',
      },
      {
        type: 'p',
        text: 'The full version, as Kefir described it on Steam, is meant to add maps, customization, progression, and cleaner matchmaking. That is a plan, not a patch that has already shipped. For anyone buying software against the current client, the practical result is simpler: a Tuesday update can change what worked on Monday. Use the [status page](/status/) against the Steam build you actually have installed. The [weekly wipe](/na/) is a game reset, not a client update, and the two are easy to mix up.',
      },
      storeCta,
    ],
  },
  {
    tag: 'Guides',
    title: 'ROB RUN weekly wipes and shared servers',
    slug: 'na',
    image: '/images/gameplay/rob-run-bar.png',
    desc: 'Every seven days the Federal Raid clears plots, bases, weapons, and cash. Cosmetics and your name stay.',
    date: 'Sep 29, 2026',
    readTime: '5 min read',
    body: [
      {
        type: 'p',
        text: 'Kefir calls the weekly reset a Federal Raid. Every seven days, plots, bases, weapons, and cash are wiped and converted into jail time and authority. Cosmetics, your player name, settings, tutorial progress, and jail time you have already accumulated carry over. The help article’s point is the obvious one: the board is level again, and the power struggle starts over.',
      },
      { type: 'h2', text: 'What a wipe is not' },
      {
        type: 'p',
        text: 'It is not a new Steam build, and it does not change Easy Anti-Cheat. If the client itself updates, that is a [status](/status/) question. If your base disappeared on schedule, that is the raid. Servers at launch are Kefir’s. There is no official offline mode and no private-server version of the same rules.',
      },
      {
        type: 'p',
        text: 'Steam’s line about the week is the other half of the design. You can go from nobody to the head of a large crew, and then you start again with the experience and the allies, not with the cash. Plan a purchase around that calendar if the only thing you wanted was a stocked hideout. The [Early Access note](/release/) covers the client timeline separately.',
      },
      storeCta,
    ],
  },
];
