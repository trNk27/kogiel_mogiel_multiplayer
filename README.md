# Kogiel Mogiel · Couch Party

Jackbox-style party games for the sofa. A TV, laptop or the **Xbox Series S Edge browser** shows
the game, and 2–12 players join from their phones by scanning a QR code (up to 8 in action and co-op
games, up to 4 on TV in Maluch Rally). Nobody installs an app or
makes an account, and it runs entirely on the **free Cloudflare plan**.

The look borrows from a Polish kitchen. Players are little pierogi in Beetroot, Egg Yolk, Pickle,
Dill, Blueberry, Plum and other colours. The screens use folk paper-cut (*wycinanki*) rosettes and
are named after the brand: a glass of kogiel mogiel.

**Design language** (`client/src/styles/base.css`): cut paper on a kitchen table. Cream *paper*
cards with ink text carry what matters, flat dark *slate* panels the rest. Shadows are hard and
never blurred, buttons are chunky keys with an edge underneath, empty slots are dashed cut lines.
Headings, numbers and buttons use Fraunces (soft, heavy); the odd sentence uses Nunito. Yolk means
"do this", beet "careful", dill "good". Text is kept short: icons, colours and three-line
how-tos do the explaining. Phone buttons are at least 48 px, and safe areas (the iPhone home bar,
the notch) are added around controls, never taken out of them.

| Game | What happens | Players |
| --- | --- | --- |
| **Trails** | Curve Fever–style. Hold LEFT/RIGHT to steer your line, and avoid walls and trails. Random gaps let you slip through. Every crash gives each survivor +1. First to 10 × (players − 1) wins. Power-ups can be switched on in the lobby: 11 pickups that change speed, line width and gaps (green ones affect you, red ones everyone else, blue ones everyone). | 2–8 |
| **Quiz** | 10 questions from a pool of 200. You have 20 s per question, and a right answer scores 1000 points, dropping to 500 as the timer runs out. No question repeats within a session. | 1–12 |
| **Ballpark** | Everyone guesses a number, then bets on the guess closest to the answer **without going over**. Edge slots pay more. 7 questions per game from a pool of 140. | 1–12 |
| **Pierogi Panic** | Co-op cooking, Overcooked-style. Walk your chef with a joystick on your phone and do everything else with one big button. Roll dough, fold pierogi, boil them, plate up and serve the orders before their tickets run out. Then wash the dirty plates. Rolling, folding, boiling, frying and washing are quick minigames on your phone. Six levels in six kitchens: Babcia's Kitchen (potato & cheese only), The Village Inn (+ sauerkraut and meat), The Wedding Feast (+ blueberry and fried pierogi), The Milk Bar (a long serving counter splits the room, and the sink is at the far end from the hatch), The Mountain Hut (a big stove block in the middle of the room) and Wigilia (two rooms joined by two doors; no meat on Christmas Eve, but **kraut & mushroom** pierogi: take sauerkraut and the new mushrooms to the same folding board and they mix into one filling). Up to 3 stars per level. The VIP sets the difficulty (how fast orders arrive, from Relaxed up to Inferno) and the starting level in the lobby; the game plays from there to the last level. | 1–8 |
| **Malbork Castle** | Co-op castle defence on the red-brick walls of Malbork, in the arena games' low-poly 3D look: the camera stands behind the archers on the battlements and looks out over the meadow to the forest the monsters come from. Your phone is the bow: put your thumb down, **pull back to draw, aim by pulling to the side, let go to shoot**. Your aim line shows on the TV; a longer pull flies further and faster, and holding a full pull for a moment charges a golden arrow that goes through up to three monsters for double damage. Under the bow is the **Volley** button: once it has cooled down (20 s), tap it and your next 5 shots each fire three arrows in a row; the cooldown starts again after the fifth. Five waves: Biesy (little devils), zig-zagging wolves, Black Knights (3 arrows) and fluttering bats, then giants and Zmory that fade in and out (arrows go straight through them while they're faded), and finally **Smok** the dragon, who hovers over the field breathing fireballs at the wall (shoot them down). Monsters that reach the wall batter it, and if it falls the castle is lost. The wall is mended a little between waves; stars go by how much of it is left. The VIP picks the difficulty: Easy, Normal, Hard or Nightmare. | 1–8 |
| **Lodowa Wieża** | A single-screen 16-bit pixel-art Icy Tower climb (no camera scrolling — all 16 floors from the ground to the golden crown fit on one tall tower shaft). Run left and right on your phone joystick and tap **Jump!**: the faster you run, the higher you leap, and hitting the brick walls mid-air bounces you higher into a spinning somersault. Skip 2 or more floors at once to chain **Combos** (`GOOD!`, `SWEET!`, `GREAT!`, `SUPER!`, `NO WAY!`) across stone, slippery ice, spring pads, moving ice rafts, and crumbling snow ledges while rising frost creeps up behind you. Three rounds (*Frost Stone*, *Aurora Ice*, *Blizzard Peak*). | 1–8 |
| **Ogień i Lód** | A co-op platformer for up to 10, all on one screen: fire pierogi walk over lava but drown in icy water, ice pierogi the other way round, and green goo gets everyone. Your phone is a joystick with **Jump!** (and ↺ if you get stuck). Plates only work while someone stands on them, so people hold the doors, bridges and portals open for each other; heavy plates need several people, plates on lava or water only work for one team, and flame or icicle curtains let only one team through. A level ends when every pierogi has walked into its own team's door. 15 levels, gems for bonus points, up to 3 stars a level. | 2–10 |
| **Maluch Rally** | Split-screen 3D racing in little Fiat 126p “Maluch” cars, with a low-poly PS2 look. Your phone is a pad: hold your thumb on it, and how high or low it is sets gas or brake while left/right steers. Three races of three laps on randomly generated tracks. The VIP picks a mixed cup (different tracks, mostly hard ones; a tournament's single race is always on a hard track), a **hard cup** (hairpins, S-bends, narrow barriers) or all three races on one kind of track. **Brake while turning** (pull your thumb down) to drift round tight corners, and let go when the sparks show for a mini-turbo. Tracks have tunnels through hills and red steel bridges over a river. Drive through ? boxes for items and **lift your thumb for a moment** (or, without a TV, tap the item button) to use them: Kompot Boost, Butter Slick, Pickle Missile, Pot Lid, Thunderstorm, Maluch Rocket, Cabbage Bomb, Beet Splash, Babcia’s Ghost, Kiełbasa Lasso and Babcia’s Kapeć. The VIP can switch items off. 15/12/10/8 cup points per race. **Also plays without a TV** (see below): then every phone shows its own car in 3D with a minimap, you steer by tilting or swiping, and up to 8 can race. | 1–4 (TV) · 1–8 (no TV) |
| **To Ty!** | Our take on PlayLink’s *That’s You!* (“to ty” is Polish for “that’s you”). Everyone takes a selfie on their phone, or skips and plays as their pierogi. Then come 7 “Who’s most likely to…?” questions: vote for a player, and you score 100 if you agree with the room (the last question pays double). After questions 3 and 6, everyone doodles on the photo of the player the room picked (“Turn Kasia into a pirate”), and the TV replays the doodles stroke by stroke. Vote for your favourite by letter; each vote is worth 100. | 3–12 |
| **Bazgroły** | Our take on Jackbox’s *Drawful* (“bazgroły” is Polish for scribbles). Everyone gets a weird secret prompt (“A cat filing its taxes”, “Babcia on a motorbike”) and draws it on their phone. Then each drawing goes up on the TV, and everyone else makes up a fake title for it (or taps **Lie for me**). Pick the real title from the lies: finding it scores 1000 for you and 1000 for the artist, and every player who falls for your lie earns you 500. Two rounds with up to 4 players (the second pays double), one round with more. 200 prompts. | 3–12 |
| **Riposta** | Our take on Jackbox’s *Quiplash* (“riposta” is a witty comeback). Everyone answers two silly prompts on their phone (“The worst thing to find inside a pierogi”), and every prompt goes to two players (or tap **🎲 Answer for me**). The TV shows each matchup and everyone else votes for the funnier answer: 100 per vote, a **RIPOSTA!** bonus of +250 for taking every vote, nothing for a jinx (the same answer twice). Two rounds up to 8 players (one round from 9 up); in the final, *Ostatnia Riposta*, everyone answers one prompt and has three votes, each worth triple. 260 prompts. | 3–12 |
| **Upij Kubę** | Get Kuba drunk: Kuba doesn't drink, so everyone else tries to make him laugh. One player stays sober (Kuba if someone called Kuba is playing, otherwise it changes every round); everyone else gets a prompt on their phone (*"The real reason Kuba doesn't drink"*) and writes a joke, or taps 🎲 for a terrible dad joke. Each joke goes up on the TV and its author reads it out on the call in a voice the game picks (*like a babcia at Wigilia*, *like a sports commentator*). The sober one says on their phone if they laughed, everyone else says if they saw them crack, and then everyone rates it 1 to 5 haha. Every laugh is a shot, and so is getting caught lying about it; the sober pierogi on the TV gets rosier and wobblier with every shot. Rounds: jokes, finish the sentence, draw it, and one last loving roast. | 3–10 |
| **Szpieg** | A spy (*szpieg*) is hiding among you, like *The Chameleon*. Every phone shows the category and the secret word – except the spy’s, which shows only the category. Round a candlelit table everyone gives a one-word clue in turn, then votes. If the spy gets the most votes they get one guess at the word out of 16: right, and they steal the round. One round per player (up to 6), 32 categories. | 3–12 |
| **Zgodni** | “In agreement”, like *Herd Mentality*: everyone types an answer to an open question (“A Polish city”, “Something Babcia always says”), and on a 3D meadow the answers run to signposts, where similar spellings herd together (diacritics, plurals, number words and small typos don’t matter). The single biggest herd scores a point each; a tie scores nobody. Exactly one player on their own gets the **Różowa Krowa** (pink cow), which costs 2 points at the end. 10 questions from 261. | 3–12 |
| **Fala** | “The wave”, our take on *Wavelength*. One player is the Psychic and secretly sees a target on a spectrum (“Cold ↔ Hot”, “Babcia would approve ↔ Babcia would faint”). They type a clue; everyone else drags a needle on a half dial on their phone to where they think the target is. Within 4 scores 4, within 10 scores 3, within 17 scores 2, and the Psychic gets the average. Everyone is the Psychic once or twice (4–12 rounds). 160 spectra. | 2–12 |
| **Głuchy Telefon** | The whisper game (“deaf telephone”), like *Gartic Phone*. Everyone writes a silly sentence; it’s passed on and drawn, the next player describes the drawing, the next draws that, and so on (up to 8 steps), everyone working at once. Then the TV replays every chain step by step so you can watch it go wrong, and the room votes for its favourite entry in each: 100 per vote. 193 starter sentences for **🎲 Pick for me**. Optionally up to four **🤖 AI bots** (Claude Haiku) take seats too, though they're switched off for now (see *AI bots* below). The VIP sets the timers with a **⏱️ Time per step** slider: 75–180 s to draw (90 s by default), with writing, guessing and voting scaled the same way. | 3–12 |
| **Ankieta** | “The survey”, our take on *Guesspionage* – except the survey is the people in the room. Everyone secretly answers a yes/no question on their phone (“Have you ever eaten pierogi for breakfast?”). Then the **surveyor** guesses how many said yes, and everyone else bets: **more**, **exactly** or **fewer**? The answers flip over on the TV, anonymous, yes first. A spot-on guess is worth 1000 (less the further off, scaled to the size of the room); a right more/fewer bet 300, a right “exactly” 600. Everyone is the surveyor once (up to 6 rounds). 147 questions. | 3–12 |
| **Pół na Pół** | “Half and half”, our take on *Split the Room*. Everyone gets their own dilemma with a blank (“You can fly, but ___. Would you take the power?”) and fills it in. Then the dilemmas go up one by one and everyone else votes **yes or no**. The author scores for **how evenly the room splits**: a perfect half-and-half is worth 1000, everyone agreeing nothing. Two rounds up to 8 players (the second pays double), one round from 9 up. 112 dilemmas, and **🎲 Fill it for me** has 50 of Babcia's. | 3–12 |
| **Słownik** | “The dictionary”, our take on *Dictionarium*. A made-up word goes up (*Pierogrzmot, noun*). Everyone writes a **definition** and the room votes; the winner becomes official. Then everyone writes a **synonym** for it and votes, then uses the word **in a sentence** (any form of it counts, but it has to be there) and votes. 100 per vote, +200 for the best of each stage. Two words. 80 invented words. | 3–12 |
| **Plotki** | “Gossip”, our take on *Survive the Internet*. Everyone answers a harmless question about themselves (“What's on your bedside table?”). Then each answer goes to someone else, who puts it in a new setting to make it sound terrible: a **Gazeta Wiejska** headline, a **police report**, a **dating profile**, a **wedding speech**, what Pani Krysia asked at the village shop… The room votes for the best twist: 100 per vote and +200 for the best. Two rounds, the second pays double. 80 questions, 14 settings. | 3–12 |
| **Tour de Pierogi** | A button-mashing bike race. Your phone shows two pedals: tap LEFT, RIGHT, LEFT, RIGHT… as fast as you can. Only alternating taps count, so mashing one side gets you nowhere. 100 strokes to the finish line, three heats, 10/8/6/5/4/3/2/1 points per heat. | 1–8 |
| **Fork Fight** | A quick-draw duel. A plate on your phone: when a pierogi lands on it, tap to stab it. Socks, slippers and rubber ducks land too; stab one (or stab an empty plate) and you lose a point. The fastest three forks get 3/2/1. Eight rounds, with more fakes as you go. | 1–12 |
| **Pierogi Parade** | Pierogi of five colours march down a busy market street on the TV. Tap your phone once for every pierogi of the colour you're told to count (with a −1 button for slips). Lamp posts, trees, market stalls, barrels and trams hide them for a moment, some march in tight groups, and balloons, pierogi kites, pigeons, fireworks and the neighbours in the windows try to distract you. Exactly right is 10 points, 1 off 6, 2 off 3, 3 off 1. Three rounds, each longer, faster and busier. | 1–12 |
| **Podmianka** | “The swap”: eight things from a Polish kitchen stand on two shelves. Remember them, then a red curtain closes, and when it opens one of them has been swapped for something new. Tap the new one on your phone; right answers score 1000, dropping to 500 as the 15 s run out. Eight rounds: the look time shrinks from 9 to 5 s, from round 4 the shelves get rearranged too, and from round 5 the swap is a lookalike (jam for pickles, radishes for cabbage). 56 painted objects. | 1–12 |
| **Wesele** | A Polish village wedding in 3D, from 18:00 to 3:00, to a synthesized **disco polo** soundtrack: an LED dance floor flashing to the beat under a mirror ball and coloured beams, a disco polo band on stage, the bride and groom at the head table, Wujek Zbyszek at the bar and the pierogi guests at two round tables. **How to win: the most points at 3:00.** Five songs (two in a tournament). Each song opens with a **toast** to the couple: drink it for +150 and a shot, or play it safe with kompot. Then three **challenges** from a pool of six: **Taniec z Wujkiem** (draw circles to twirl; too few twirls drinks), **Oczepiny** (hold a button and let go with your partner on NOW!; out of sync, you both drink), **Gorzko! Gorzko!** (tap fastest while the couple kiss; the slowest drinks), **Nalewanie** (hold to pour vodka, let go at the line; spill it or be furthest off and you drink), **Kaczuchy** (watch Wujek's duck-dance moves on the TV, then tap them back; a slip drinks) and **Pociąg** (a conga line behind Wujek: tap on every beat of the music, in time with the kick drum; the worst rhythm drinks). Every challenge ends the same way: 🏆 the best +300, ✓ everyone else who made it +100, 🥃 the losers drink. Every shot fills your drunk meter and makes your phone harder to use: it sways, blurs, sees double, your taps land late, buttons wander and swap places, the bottle surges, each twirl counts for less. Drink with a full meter and you pass out under the table for the rest of the song. Halfway through, hot żurek sobers everyone up a little. +300 for surviving to 3:00 without ever passing out. | 2–8 |
| **Wybredna Baja** | “Picky Baja”, a team game: Baja, a very picky pomchi, sits on the sofa in her fleece blanket with a secret craving, and you all build **one plate together**. Each player owns one part (the **food**, how it's **served**, **how** she gets it, and with 4+ players a **trick** first) and picks it on their phone, with the team plate live on the TV. But your secret clues ("food: not cheese or ham") are always about **other people's parts**, so you have to talk, share and trade. Give Baja a **treat** (3 per game) and she whispers you a sure answer. She tastes the team plate and her reaction says how many parts were right (snub, lick, chew-and-spit, or *nom nom* and zoomies); three tries, and feeding her sooner scores more for everyone. From the second craving one of you is secretly **the neighbour's cat** 🐈, who gets real clues but wants her hungry: lie, pick wrong, don't get caught. After each cat craving everyone votes; find the cat for bonus points, or the cat scores for fooling you. Four cravings. | 2–8 |
| **Spacer z Bają** | *Exit 8*, Baja-style, for 1–12, in first-person 3D: you walk through Baja's sunlit, minimal L-shaped flat (paintings, a bookcase of real titles, a soft sofa, the kitchen) while Baja trots towards you with her green dragon toy, then step out onto a plain landing and into the same flat again. One player walks with the joystick (and can back up for a second look); everyone votes **↩ Go back** if anything is off, **➡ Keep going** if it's all normal. Like the real thing, the game decides each loop whether something's wrong. Eight right calls in a row reach Exit 8; one wrong call sends you back to Exit 0. 41 anomalies, from two Bajas or the dragon carrying Baja to creepy ones like a dark figure in the back wall or eyes in the bookcase, the sneaky ones saved for the last exits. | 1–12 |
| **Wo ist der Pieróg?** | Hide-and-seek at the Vienna Christmas market, at night under the Rathaus: wooden stalls (glühwein, maroni, Lebkuchen, punsch, baubles), the Ferris wheel, the Christmas tree, the heart tree, the ice rink, the carousel, curling and a mysterious tent, with crowds of pierogi between them. Each round one pierogi secretly picks a stall on their phone and everyone else has 45 seconds to find them, walking stall to stall (packed paths take longer) and **sniffing** for a hot/warm/cold clue only they see. The market spreads true rumours ("pierogi spotted near here!"), but the hider plays tricks: **fake sightings** that look exactly the same, the **watch seller** who blocks a seeker's screen until they tap *Nein, danke!* 8 times, or one **sneak** to the next stall. A glühwein makes you push through crowds faster, but wobbly. Walk into the tent and wake Krampus: everyone, hider included, skates laps of the ice rink while he attacks from the middle (a low birch switch, swinging chains, snowballs), and you tap **jump, duck or swerve** in time or fall on your bum. Finders score by how fast, the hider for every second hidden. Everyone hides once. Built for playing over a video call: everything is taps, and the dodges are timed on each phone. | 2–8 |
| **Czołgi** | Our take on Shell Shocked: little tanks in a farmyard: a shell that bounces once, a cabbage mortar that flies over walls, three armour. Last tank rolling wins. | 2–8 |
| **Grzybki** | Our take on Mushroom Mixup. Babcia calls a colour; run to the giant mushroom of that colour before the timer runs out, then everything else sinks into the pond. Shove rivals off, ride the spinning ring, and watch for colour swaps. Last one dry wins the round. **Also plays without a TV**: the pond is drawn on every phone, above the joystick. | 2–8 |
| **Pushy Pierogi** | Our take on Pushy Penguins: sumo on a frozen pond: glide, Shove and Brace to knock everyone into the water while the ice cracks and curling stones slide through. **Also plays without a TV**: the pond is drawn on every phone, above the joystick. | 2–8 |
| **Strzelnica** | Our take on Boo-ting Gallery: a fairground shooting gallery: steer a crosshair with the joystick, Fire corks and Reload. Ghosts 1, bats 2, golden ghost 5 – but shoot a babcia cut-out and you lose 3. | 1–8 |
| **Babcia’s Cookbook** | Our take on Booksquirm: a giant page slams down on the book: stand in one of the holes cut in it to survive, and shove rivals out of it. Holes get smaller and pages faster. | 1–8 |
| **Kafelki** | Inspired by Tiles and Tribulations: paint the kitchen floor your colour: walk, roll-dash and splat paint bombs while tiles crack and Babcia's mop sweeps. Most tiles wins. | 2–8 |
| **Skakanka** | Our take on Hot Rope Jump (“skakanka” is Polish for a skipping rope): two babcias in a village yard turn a long rope of kiełbasa over a row of pierogi. Tap **JUMP** as it sweeps the ground; it turns faster and faster, with the odd sneaky lull or burst. Trip and you're out. Last one jumping wins. | 1–8 |
| **Petarda** | Our take on Bowser's Big Blast: New Year's Eve in a snowy village square. A giant firecracker is wired to a row of plungers, one for each player, and only one is live. On your turn pick a plunger (◀ ▶) and **Push**: a dud fizzles, the live one blasts you over the rooftops. New plungers, one fewer, until one pierogi is left. | 2–8 |
| **Babcia Mówi** | Our take on Shy Guy Says (“Babcia says”): Babcia calls the Polish flags from the shore of a lake – “RED up!”, “WHITE up!”, later “DON'T raise red!” and “BOTH up!”. Raise what she **says** on your phone (white left, red right) before time runs out; her own flags sometimes lie. Wrong or slow, and your plank tips you into the lake. | 1–8 |
| **Gorący Ziemniak** | Hot potato (*gorący ziemniak*) on an autumn village square with a bonfire and hay bales. One player holds a steaming potato that glows redder and whistles faster as its hidden fuse (9–22 s) runs down. Touch someone to pass it (no passing straight back); the holder is a little faster, and everyone has a **Dash**. When it bursts the holder is mashed and out, and a new potato drops on a survivor. Last one standing wins. | 2–8 |
| **Kra** | Like *Hex-A-Gone*: *kra* is an ice floe. A frozen river at dusk with three stacked layers of hexagonal ice; a tile you touch cracks and drops half a second later, so keep moving. Fall through to the layer below, and off the bottom you’re in the water and out. **Jump** hops a gap. Last one dry wins (on your own: seconds survived), 90 s at most. | 1–8 |
| **Krzesła** | Musical chairs (*krzesła*) at a village wedding. Walk round the ring while the folk band plays its accordion polka (the game’s only music); when it stops, **Sit** at a free chair. Sitting too early trips you, and from the third stop the band fakes you out. One chair fewer each time, and whoever’s left standing is out. Last one seated wins. | 2–8 |
| **Kurnik** | The henhouse is open and the hens are loose in the farmyard. **Grab** hens (up to three ride on your head, slowing you down) and run them to your own coop: 1 point each, 3 for the golden hen. **Shove** a carrier and they drop the lot. Fresh hens keep coming, and the last 10 s are frantic. Two rounds of 60 s. | 1–8 |
| **Korona** | Keep the crown (*korona*) in the arcaded courtyard of Wawel. Touch it to wear it: a point a second, but you walk 15 % slower. **Dash** into the wearer to knock it off – it flies a few metres, the old wearer is dazed, the new one briefly immune. The last 10 s count double. Two rounds of 60 s. | 2–8 |
| **Grosze** | Groszy (pennies) rain on an old-town market square, each with a shadow that grows where it will land: copper 1, silver 2, a rare gold 5. Babcias lean out of the windows and drop flower pots and pans (a red mark on the cobbles): a hit stuns you and spills 30 % of your coins. **Dash** into someone and they drop 3. The last 10 s are the *Złoty deszcz* (golden rain). Two rounds of 45 s. | 1–8 |
| **Krety** | Moles (*krety*) are digging up Babcia’s vegetable garden. Walk to a molehill and **Whack!** with a wooden spoon: 1 point, 3 for a golden mole, but a hedgehog costs 2. Whack another pierogi and they’re stunned for a second. The moles get quicker. Two rounds of 45 s. | 1–8 |
| **Owieczki** | Little sheep (*owieczki*) on a Podhale meadow with the Tatras behind, and a pen in your colour by the fence. The flock runs away from you, so use that: steer sheep through your gate and they’re yours for good (white 1, black 3). **Whistle** scares every sheep within 5 m. New sheep wander in from the shepherd’s hut. Two rounds of 75 s. | 1–8 |
| **Minutnik** | The kitchen timer (*minutnik*): a giant tomato timer ticks on Babcia’s table for 2.5 s, then she throws a tea towel over it. Count in your head and press **STOP** when the target (5, 7, 10… 20 s) has passed. The towel lifts and a ruler shows everyone’s flag: within 0.10 s is *Idealnie!* (10 points), closer is better, and the three closest get 3/2/1 on top. Five rounds. | 1–8 |
| **Bule** | Boules (*bule*) on the village green, old men watching from the benches. Aim with the stick, hold **Throw** to charge and let go: the ball arcs, lands and rolls, knocking other balls and the little golden pierożek (the jack) about. After everyone’s two balls, the three closest to the jack score 3/2/1. Three ends; on your own you score by distance. | 1–8 |
| **Dzwonki** | Simon says with bells (*dzwonki*) in a Highlander belfry at dusk. Listen to the tune, then everyone rings it back at once on four coloured keys on their phone. A wrong bell or too slow and you’re out; the tune grows a note every turn and speeds up. Last one ringing wins; on your own you play for the longest tune. The bells are the only music. | 1–8 |
| **Maluch Rallye Premium** | Maluch Rally's big brother, a game of its own (the gold button at the top of the VIP's game list). It opens on a title screen where the camera flies over the tracks while four demo cars race and throw items. The VIP picks **Grand Prix** (Pierogi, Kompot, Barszcz or Babcia Cup: three named tracks in a row, 15/12/10/8 cup points per race) or **Tracks** (one race on any of the 12 named tracks, which are the same every time). Then everyone picks one of four cars, Mario Kart–style, each with its own **speed, acceleration, handling and off-road** stats, and says they're ready. The races play like Maluch Rally (same thumb pad, drifts and items). Never part of a tournament. | 1–4 (TV) |
| **Krówki** | “Little cows” (also a classic Polish fudge). A meadow on a farm, in the arena games' low-poly 3D look, with a pen in every player's colour along its edges and a herd in the middle: six cows for each player, with patches and a bell in their owner's colour, all mixed up. Walk up to one of yours, **face it and tap LASSO** (a ring under the cow shows which one you'd catch), then drag it home on a rope that stretches a little: the cow digs in, so you walk slower. Lead it through your own gate and it's penned (other pens' gates stay shut to it); tap again (**Let go**) to drop it. **Nobody can walk through someone else's rope**, and neither can loose cows, so a rope is a moving fence for blocking rivals. The first to pen all six ends the round and gets +3; otherwise it's the cows penned when the 90 s run out. Two rounds. | 1–8 |
| **Śladami Babci** | “In Babcia’s footsteps”, our take on LEGO Party’s *Snailed It*. A snowy clearing in front of Babcia’s cottage, in the arena games' low-poly 3D look. Everyone waits on a straw mat while **Babcia walks a shape** across the snow (a triangle, a heart, a star, a spiral…) and drops a red rowan berry every step, so her trail shows up behind her. Then it’s your turn: walk the same trail with the joystick, and your own footprints show as a line in your colour. Her berries stay for a few seconds while you get going, then **snow falls and covers them**, and you finish from memory. Tap **Done** when you’re finished (when everyone has, the round ends early). Her trail comes back and everyone’s accuracy shows: 100 % for a perfect copy, less the further you strayed or the more you left out. Three trails, easy to hard, each scoring its accuracy in points. | 1–8 |
| **Przystań** | “The marina”: park your boat. Everyone starts on open water at the near side of a little Baltic harbour (gabled Gdańsk houses on the quay, wooden pontoons, moored yachts, buoys) and steers a motorboat with a pierogi at the wheel to their own berth, painted on the water in their colour with a flag. Stick up is ahead, down is astern (your brake), left/right is the rudder: the boat glides, carves and only steers well with water over the rudder, but a burst of throttle with the rudder over swings the stern round even when you're still. It counts as parked when the whole hull is inside your lines and you've stopped for a moment. Berths are shuffled so routes cross. First to park scores most (10/8/6/5/4/3/2/1), plus up to 2 each for parking centred and straight and 2 for a clean round; every hard bump costs a point. Three marinas, each tighter, with turn-in berths beside a jetty and then a crosswind. | 1–8 |
| **Fajki** | Polish slang for smokes. In a smoky karczma (a country inn, in the arena games' low-poly 3D look, top view), a tray of cigarettes in everyone's colours spins in the middle of the table. Tap **GRAB** when yours passes in front of you, then smoke it: pull down on your phone at the right pace (follow the ghost ring), hold, let go – *Too fast!* or *Too slow!* puffs smoke less. Grab someone else's colour, or hold too long, and you cough for 3 s. The room fills with smoke as the minute goes on, so the colours get harder to tell apart. Then the pierogi fall one by one into a tower and say cheese: a crown hovers from grin to grin before it drops on the yellowest teeth. | 1–8 |

The arena games – Czołgi, Grzybki, Pushy Pierogi, Strzelnica, Babcia’s Cookbook, Kafelki, Skakanka, Petarda, Babcia Mówi, Gorący Ziemniak, Kra, Krzesła, Kurnik, Korona, Grosze, Krety, Owieczki, Minutnik, Bule, Krówki, Śladami Babci and Przystań – are inspired by Mario Party and LEGO Party minigames: the whole arena is on the TV in Maluch Rally's low-poly look, and every phone becomes the same pad, a joystick and one or two buttons. Dzwonki has the same 3D look but four bell keys on the phone. Riposta, Szpieg, Zgodni, Fala, Głuchy Telefon, Ankieta, Pół na Pół, Słownik and Plotki are Jackbox-style: you type, slide, draw and vote on one shared phone screen (`client/src/phone/ask.tsx`), and the TV runs the show. Grzybki and Pushy Pierogi also play without a TV (see below); the others need a TV for now.

The VIP can also start a **Tournament**: five random games in a row by default, or in **party mode** five games the players vote for one by one (see below).

## How a party works

1. On the TV, open the site and tap the **Kogiel Mogiel logo** to host a party. That's the only time anyone touches the TV.
2. Phones scan the QR code, or go to `/join` and type the 4-letter code. Then they enter a name and pick a pierogi colour.
3. The **first player to join is the VIP**. The VIP picks the game, toggles options, starts rounds,
   ends a game early (⋯ menu) and can remove players, all from their phone.
   (For testing: a player called **Mani** is VIP of the first round instead, whenever they join;
   after that game the VIP passes on from Mani as usual.)
4. After each game the TV shows a podium and the **party standings** (3/2/1 points for the top three
   places; in the co-op games, Pierogi Panic and Malbork Castle, everyone gets 1 point per star, averaged over the levels played in Pierogi Panic). After a few
   seconds the podium gives way to a **standings screen**: the table starts as it stood before the game, the bars
   grow by what everyone just earned, the rows slide into their new places (▲▼ shows who moved), and a line chart
   shows everyone's total game by game (the last 10 games). The VIP chooses **Play again** or another game.

### Tournament

Pick **Tournament** at the top of the game list. The VIP's phone then shows the tournament settings:

- **Games**: how many games to play, 2 to 10 (default 5). If fewer switched-on games suit the room, the
  tournament plays as many as there are.
- **Party mode**: off by default. Instead of a random line-up, the players vote for every game (see
  *Party mode* below).
- **Short versions**: on by default; switch it off to play every game in full.
- **Games in the draw**: tap a game to switch it on or off (All on / All off). Games that don't suit the
  current number of players are faded. A tournament needs at least two games it can play.

The TV draws that many different games at random from
the competitive ones that suit the room (never Pierogi Panic or Malbork Castle, which are co-op, or Maluch Rallye Premium, a game of its own; Maluch Rally only with
up to 4 players; To Ty! and Bazgroły only with 3 or more) and switched on, and shows the line-up. Each game
is played in its **short version** unless the VIP switched that off:

| Game | Full game | In a tournament |
| --- | --- | --- |
| Trails | first to 10 × (players − 1) | first to 5 × (players − 1) |
| Quiz | 10 questions | 5 questions |
| Ballpark | 7 questions | 3 questions |
| Maluch Rally | 3 races | 1 race |
| To Ty! | 7 questions, 2 doodle rounds, 75 s for selfies | 4 questions, 1 doodle round, 45 s for selfies |
| Bazgroły | 2 rounds (1 with 5+ players) | 1 round |
| Tour de Pierogi | 3 heats | 1 heat |
| Fork Fight | 8 rounds | 4 rounds (starting with more fakes) |
| Pierogi Parade | 3 rounds | 1 medium round |
| Czołgi | 3 rounds of 90 s | 1 round |
| Wesele | 5 songs | 2 songs |
| Wybredna Baja | 4 cravings | 2 cravings |
| Spacer z Bają | reach Exit 8 (22 loops max) | reach Exit 4 (10 loops max) |
| Wo ist der Pieróg? | everyone hides once | 2 rounds |
| Grzybki | 3 rounds | 1 round |
| Pushy Pierogi | 3 rounds | 1 round |
| Strzelnica | 3 rounds of 30 s | 1 round of 40 s, everything mixed |
| Babcia’s Cookbook | 3 rounds | 1 round |
| Kafelki | 2 rounds of 60 s, tiles added up | 1 round of 45 s |
| Skakanka | 3 rounds | 1 round |
| Petarda | 2 rounds | 1 round |
| Babcia Mówi | 2 rounds | 1 round |
| Fajki | 60 s | 40 s |
| Gorący Ziemniak | 3 rounds | 1 round |
| Kra | 3 rounds | 1 round |
| Krzesła | 2 rounds | 1 round |
| Kurnik | 2 rounds of 60 s | 1 round |
| Korona | 2 rounds of 60 s | 1 round |
| Grosze | 2 rounds of 45 s | 1 round |
| Krety | 2 rounds of 45 s | 1 round |
| Owieczki | 2 rounds of 75 s | 1 round |
| Minutnik | 5 rounds | 3 rounds |
| Bule | 3 ends | 1 end |
| Dzwonki | 2 rounds | 1 round |
| Riposta | 2 rounds (1 with 9+) + the final | 1 round + the final |
| Upij Kubę | 4 rounds (jokes, finish the sentence, draw it, the last shot) | 1 round of jokes |
| Szpieg | 1 round per player (up to 6) | 3 rounds |
| Zgodni | 10 questions | 6 questions |
| Fala | everyone the Psychic once or twice (4–12 rounds) | up to 4 rounds |
| Głuchy Telefon | chains of up to 8 steps | up to 4 steps |
| Ankieta | one round per player, up to 6 | up to 3 rounds |
| Pół na Pół | 2 rounds (1 with 9+) | 1 round |
| Słownik | 2 words | 1 word |
| Plotki | 2 rounds (the 2nd ×2) | 1 round |
| Krówki | 2 rounds of 90 s | 1 round of 75 s |
| Śladami Babci | 3 trails (easy, medium, hard) | 1 medium trail |
| Przystań | 3 marinas (calm, busy, windy) | 1 round on the busy marina |
| Lodowa Wieża | 3 towers (Frost Stone, Aurora Ice, Blizzard Peak) | 1 tower (Aurora Ice) |

After every game the TV shows that game's podium and the tournament table: **10/7/5/3/2/1 tournament
points** for 1st to 6th place (ties share a place). Then the standings screen animates the tournament
table (with what each player just earned) next to a chart of everyone's tournament points game by game.
The VIP presses **Next game** on their phone to go on, or ends the tournament. After the last game the TV
crowns the champion, shows the whole tournament as a chart, and the tournament counts as one game in the
party standings (3/2/1). If the room changes mid-tournament so that the
next game can't start (say a fifth player joins before Maluch Rally), another game takes its place.
Tournaments need a TV.

#### Party mode

With **Party mode** on, nothing is drawn up front: the line-up on the TV is a row of question marks.
Before every game the TV shows a little 3D village square (the arena games' look) with a market stall
for each of **three games** that suit the room, and every phone becomes the arena pad. Walk your pierogi
onto a stall's mat to vote for that game; you can change your mind until the 15 s are up (once everybody
stands on a mat, it's cut to 2.5 s). Then comes the draw, as in Ultimate Chicken Horse: **every vote is a
ticket**, a light hops from ticket to ticket, slows down and stops on one, and that game is played. Three
votes for Kafelki and one for Quiz give Kafelki a 3 in 4 chance, not a sure win. If nobody votes, each game
gets one ticket. The three games on offer are ones not played yet in this tournament, as long as there
are any; if only two games can be played, the vote is between two, and with one there's no vote.
After each game the VIP's button reads **Vote for the next game**. The vote's rules and timings are in
`client/src/host/vote/logic.ts`, the draw (`drawVote`) and the choice of games (`partyChoices`) in
`client/src/host/tournament.ts`.

### No TV? Play on phones only

On the join page, enter your name and tap **Play without a TV**. Your phone starts the party: it
runs the host in the background (the same code the TV would run) and joins as the first player, so
you're the VIP. Your lobby shows the room code (tap it for a QR code), and friends join at `/join`
as usual. Only games that don't need a shared screen are offered. So far that's **Grzybki** and
**Pushy Pierogi**, where every phone shows the whole arena in 3D above its joystick and buttons (with
the countdown, the call, the clock and the splashes), and **Maluch Rally**, where every phone renders
the race itself:

- **Your phone is the screen.** A full-screen 3D chase view of your own car, with your position,
  lap, speed and a **minimap** (with the river, bridges and tunnel) in the corner.
- **Steering made for a phone you're looking at.** The car speeds up by itself, and BRAKE · DRIFT
  sits under your right thumb (or your left thumb when tilting). Choose during the
  countdown, or any time from the ⚙ menu (top right; ⋯ for the VIP, who can also end the game there): **tilt** (hold the phone like a steering wheel and turn it; works in portrait and
  landscape) or **drag** (put a thumb anywhere on the steering pad and slide it sideways; a wheel
  under your thumb shows how far you're turning). BRAKE slows you down or reverses, and the item
  button fires your item. The speed sits on the right, out of the way of the road.
- **Full screen**: the ⛶ button (top right, or in the countdown) hides the browser bars. iPhones
  don't allow that for web pages, so there the countdown suggests Share → Add to Home Screen.
- Keep the host phone's page open: if it locks or loses signal, the game pauses for everyone until
  it's back (it resumes the room after a reload, like the TV does).

Phones can lock, refresh or drop off Wi-Fi. The player's id lives in `localStorage`, and the TV
keeps their slot and score for **60 seconds**, so reopening the page puts them straight back where
they were. If the TV reloads, it resumes the same room. During games, phones keep the screen awake
(Wake Lock API) and vibrate on events where the phone supports it.

### Two rooms, one party: second screens

Two groups far apart can play in the same room. A **second screen** (another TV, laptop or
tablet) shows exactly what the host TV shows, sound included, and players there join on their
phones with the same room code, just as they would in the host's room. Up to 12 players in total (up to 8 in action and co-op games), as
always.

1. On the second screen, open `/screen` (or **Show another room's party on this screen** on the
   landing page) and type the room code. That's all: the host doesn't have to do anything, and
   any browser can be either side (the Xbox browser included).
2. Players by the second screen scan the QR code on it, or go to `/join`.

The host's **📡** button (top right) lists the second screens and how each is connected.

**It's not a video.** The host TV sends the second screen its *state*: the room, the players and
the running game, copied object by object (`client/src/lib/replica`). Each frame carries only
what changed, typically a few hundred bytes. It also carries the calls the TV made to draw (its 3D
scenes, the Trails and Pierogi Panic canvases) and the sounds it played. The second screen runs the
very same TV interface on that copy and replays the calls on its own scenes, so it draws the TV
itself at its own resolution and frame rate. Compared with streaming the tab, nothing has to be
captured, encoded or decoded, it needs tens of kbit/s instead of megabits, the picture is never
blurry, and the host's CPU barely notices (well under a millisecond per frame to work out what
changed). Details in [`docs/second-screen-state-sync.md`](docs/second-screen-state-sync.md).

Frames go through the Durable Object at first, then straight from TV to TV over a WebRTC data
channel as soon as one connects (the Durable Object relays the signalling on a third socket role,
`screen`). If the direct connection fails, frames keep coming through the server, so a second
screen always works. The screen plays frames back a little behind the host, on the host's clock,
with a buffer that adapts to the network (at most 150 ms; on a good connection a few ms), so a late
frame still comes on time. Second screens reconnect by themselves after a reload or a network blip,
and follow the host if it reloads. A screen that joins mid-game gets the whole state at once. The
ids phones connect with never reach a second screen: it sees aliases.

**How far behind is it?** Press **📊** on the second screen (or open `/screen?stats`) for its
numbers: half the round trip to the host (direct connections), the playback buffer, frames per
second and the data rate. The host's **📡** panel shows the data rate and round trip per screen and
how long the host takes to build a frame.

**If frames always go through the server**: a direct connection needs a route between the two
networks. STUN (always on) is enough for most home networks; behind stricter NATs (some mobile
hotspots, office networks) add a Cloudflare TURN server (the first 1,000 GB a month are free): in
the dashboard open **Realtime → TURN Server**, create a key, then set the Worker secrets
`TURN_KEY_ID` and `TURN_KEY_API_TOKEN` (`npx wrangler secret put TURN_KEY_ID`, …). `/api/ice` then
hands out short-lived TURN credentials. Without it, the second screen still works, a little further
behind.

## Architecture

```
 phone ──┐                               ┌── phone
 phone ──┼── WebSocket ── RoomDO (relay) ─┼── phone
         │                 one Durable    │
         └──────────────── Object / room ─┴── TV  (host: runs all game logic)
```

- **Host-authoritative.** All game logic runs in the TV's browser (`client/src/host`, `client/src/games`).
  The Durable Object (`worker/room.ts`) is a thin relay. It tells the host when phones connect or
  disconnect, forwards phone messages tagged with the sender's id, and delivers host messages to
  one, several or all phones.
- **WebSocket Hibernation API** with a SQLite-backed Durable Object class (`new_sqlite_classes`),
  which the free plan requires. Routing data lives in socket tags and attachments, so the object
  can sleep between messages. Keep-alive `ping`s are answered by the runtime's auto-response and
  don't wake the object.
- **Low message volume.** Phones send input only when it changes (for example `steer {l, r}` on
  press or release). The host sends each phone a small "view" describing what to show, only when
  it changes (views are deduplicated per phone), and never game state every frame.
- **One shared typed protocol** in [`shared/protocol.ts`](shared/protocol.ts) is used by the host,
  the phones and the Worker.
- **No database.** The Durable Object stores only the room's code, the host key and a
  last-activity timestamp. An alarm deletes rooms after **30 minutes of inactivity**.
- **Frontend:** Preact + Vite with four pages: `/` (TV), `/join` (phone), `/screen` (second screen) and `/dev` (test bench).
  Trails renders on a Canvas 2D at a fixed 60 Hz timestep with an occupancy grid for collisions.
  Sound effects are synthesized with WebAudio, so there are no audio files, and there's a mute
  toggle on the TV and in the VIP's lobby options. The music is synthesized too: tracks written out
  note by note in `client/src/lib/tracks.ts` (with accents, ghost notes, grace notes, trills and slides) and
  played by a small scheduler (`client/src/lib/music.ts`) through a little mixing desk: every part has its own
  place left to right and sends to a room reverb and a tempo echo, the kick pumps the other parts in the fast
  tracks, a compressor glues it all together, and the music dips a little under each sound effect.
  The waiting room has its own tune (a lazy accordion mazurka), and games that feel alike share a track:
  *Thinking Cap* (Quiz, Ballpark, Podmianka, To Ty!, Bazgroły, Riposta, Szpieg, Zgodni, Fala, Głuchy Telefon, Ankieta, Pół na Pół, Słownik, Plotki),
  *Polka Pierogi* (Tour de Pierogi, Fork Fight, Pierogi Parade, Pierogi Panic), *Barnyard Brawl* (the arena games
  and Malbork Castle), *Maluch Turbo* (Maluch Rally, Maluch Rallye Premium, Trails) and *Smoke Rings* (Fajki).
  Krzesła and Dzwonki have no track: the wedding band's polka (it has to stop dead) and the bells are the music.
- The TV is a fixed **1920×1080 stage with a 5 % safe-area margin**, scaled to fit any screen.
- **Art styles & Resource Management ([`client/src/lib/assets/README.md`](client/src/lib/assets/README.md)):** Every game uses one of three standardized visual styles — `'cartoon'` (normal 2D cartoon look: painted WebP sprites in `kitchen`/`swap` packs + SVG/cut-paper UI), `'3d'` (`0.45×` low-poly Three.js scenes via `client/src/games/arena/kit.ts`), or `'pixel'` (`640×360` crisp 3× integer-scaled pixel art). All 2D image packs and declarative pixel sprites/animations/3-slice tiles load and draw through `resources` (`client/src/lib/assets/manager.ts`) and can be browsed at `/styles`.

```
shared/protocol.ts          typed messages, colours, constants
worker/index.ts             HTTP routes: POST /api/rooms, GET /api/rooms/:code, GET /api/ice, /ws/:code
worker/room.ts              RoomDO – the relay Durable Object
client/index.html           TV (host) entry   → client/src/host
client/join.html            phone entry       → client/src/phone
client/dev.html             /dev test bench   → client/src/dev
client/screen.html          second screen     → client/src/screen (receiver.ts: frames in; replica.ts: the copy of the TV)
client/src/host/caster.ts   second screens, host side: what changed each frame, and the draw and sound calls to replay
client/src/host/mirror.ts   second screens, host side: who's connected, data channels, the relay fallback
client/src/lib/replica/*    object-graph replication (codec.ts) and the shared class registry (classes.ts)
client/src/games/*          quiz, trails, ballpark, kitchen (pure logic + TV views)
client/src/phone/kitchen.tsx  Pierogi Panic joystick, action button and minigames
client/src/games/rally/*    Maluch Rally: track generator, car physics, three.js renderer, no-TV race client
client/src/phone/rally.tsx  Maluch Rally thumb pad (with a TV)
client/src/phone/rallyDrive.tsx  Maluch Rally on the phone (no TV): 3D view, tilt/drag steering, minimap
client/src/games/premium/*  Maluch Rallye Premium: menus, title flyover and car select (PremiumGame.tsx), car art, showroom
client/src/phone/premium.tsx     Maluch Rallye Premium menus and car select on the phone
client/src/phone/notvHost.ts     a phone hosting a party without a TV
client/src/phone/arenaScreen.tsx Grzybki and Pushy Pierogi on the phone (no TV): the arena above the pad
client/src/phone/toty.tsx   To Ty! selfie camera and voting
client/src/phone/doodlePad.tsx  the drawing canvas (To Ty! and Bazgroły)
client/src/games/bazgroly/* Bazgroły: prompts, lies, scoring (logic.ts) and the TV views
client/src/phone/bazgroly.tsx  Bazgroły drawing, fake titles and guessing on the phone
client/src/games/pedal|fork|parade/*  Tour de Pierogi, Fork Fight, Pierogi Parade (pure logic + TV views)
client/src/phone/minigames.tsx   their phone controllers (pedals, the plate, the tap counter)
client/src/phone/arenaPad.tsx    the arena games' phone pad: a joystick and up to two buttons
client/src/games/arena/*    the arena games' shared low-poly 3D kit (kit.ts), Babcia (babcia.ts), particles (puffs.ts), last-one-standing scoring (elimination.ts), pad input (input.ts) and no-TV snapshot playback (net.ts, mirror.ts)
client/src/games/tanks|mushroom|pushy|gallery|cookbook|tiles/*  Czołgi, Grzybki, Pushy Pierogi, Strzelnica,
                            Babcia’s Cookbook, Kafelki (pure logic.ts, three.js scene.ts, TV view)
client/src/games/rope|blast|flags/*  Skakanka, Petarda, Babcia Mówi (pure logic.ts, three.js scene.ts, TV view)
client/src/games/potato|floes|chairs|chickens|crown|coins|moles|sheep|clock|boules|bells/*
                            Gorący Ziemniak, Kra, Krzesła (+ music.ts, the band's polka), Kurnik, Korona, Grosze,
                            Krety, Owieczki, Minutnik, Bule, Dzwonki (pure logic.ts, three.js scene.ts, TV view)
client/src/games/quip|spy|herd|wave|telephone/*  Riposta, Szpieg, Zgodni (with a 3D meadow), Fala, Głuchy Telefon
                            (pure logic.ts, TV views)
client/src/games/wordkit/*  the newer word games' common frame (WordGame.tsx: phases, phone keys, title card, writing
                            screen, a grid of entries to vote on, scores) and shared rules (logic.ts: clean-up, vote scoring)
client/src/games/survey|split|dictionary|gossip/*  Ankieta, Pół na Pół, Słownik, Plotki (pure logic.ts, TV view on WordGame)
client/src/phone/ask.tsx    the word games' (and Dzwonki's) phone screen: type, pick, slide, keys or draw (AskView)
client/src/games/smoke/*     Fajki: tray, puff scoring and teeth (logic.ts), the 3D table and tower (scene.ts), TV view (SmokeGame.tsx)
client/src/phone/smoke.tsx   Fajki on the phone: GRAB and the pull-down puff
client/src/games/footsteps/* Śladami Babci: shapes, Babcia's walk, the fading trail and accuracy (logic.ts), the snowy clearing, berries and footprints (scene.ts), TV view (FootstepsGame.tsx)
client/src/games/cows/*      Krówki: pens, the herd, the lasso and ropes that fence (logic.ts), the 3D farm, cows and ropes (scene.ts), TV view (CowsGame.tsx)
client/src/games/marina/*    Przystań: boat handling, marina layouts, docking, scoring and an autopilot (logic.ts), the 3D harbour, boats and wakes (scene.ts), TV view (MarinaGame.tsx)
client/src/games/castle/*    Malbork Castle: waves, monsters, arrows and the volley skill (logic.ts), the 3D field, wall and monsters (scene.ts), TV view (CastleGame.tsx)
client/src/phone/castle.tsx  Malbork Castle on the phone: the bow (pull back, aim, let go) and the Volley button
client/src/host/tournament.ts    picking the tournament's games and its points table, party mode's choices and draw
client/src/host/vote/*      party mode's vote: walking onto a game (logic.ts), the village square (scene.ts), TV view (VoteRoom.tsx)
shared/svgStrokes.ts        SVG ⇄ doodle strokes (the AI bot reads and draws SVG)
worker/ai.ts                the AI bot: /api/ai tasks and the Claude prompts (key in ANTHROPIC_API_KEY)
data/trivia.json            200 quiz questions
data/ballpark.json          140 estimation questions
data/toty.json              162 "who's most likely to…" questions (66 with a doodle prompt)
data/bazgroly.json          200 Bazgroły drawing prompts
data/quip.json              260 Riposta prompts and 62 “answer for me” lines
data/kuba.json              Upij Kubę prompts per round, read-aloud voices and backup dad jokes
data/spy.json               32 Szpieg categories of 16 words
data/herd.json              261 Zgodni questions
data/wave.json              160 Fala spectra
data/telephone.json         193 Głuchy Telefon starter sentences
data/survey.json            147 Ankieta yes/no questions
data/split.json             112 Pół na Pół dilemmas and 50 of Babcia's fills
data/dictionary.json        80 Słownik made-up words, with Babcia's definitions, synonyms and sentences
data/gossip.json            80 Plotki questions, 14 gossip settings and Babcia's answers
test/*.test.ts              Vitest unit tests (scoring, Trails collisions, data checks)
```

## Local development

Requirements: Node.js 22+.

```bash
npm install
npm run dev          # builds the frontend (in watch mode) and runs `wrangler dev` on http://localhost:8787
```

- TV: <http://localhost:8787/>
- Phone: <http://localhost:8787/join>
- **Test bench:** <http://localhost:8787/dev?n=4> opens the host and 4 simulated phones in iframes.
  The phones join automatically. Click a phone and use ← → (or A / D) to steer in Trails or pedal in
  Tour de Pierogi, and Space to stab in Fork Fight or count in Pierogi Parade (↓ / Backspace takes one off).
  In the arena games, arrows / WASD are the joystick and Space and Shift the two buttons.
- **No-TV test bench:** <http://localhost:8787/dev?notv&n=3>: the first phone starts a party
  without a TV and the others join it. In a race, ← → steer, ↓ brakes and Space fires the item.
  `/join?debug` exposes a phone's race as `window.rally` (`rally.autodrive = true` drives for you).

To try it with real phones on your Wi-Fi, run `npx wrangler dev --ip 0.0.0.0` and open
`http://<your-computer-ip>:8787` on the TV. The QR code uses whatever address the TV is on.

```bash
npm test             # unit tests
npm run typecheck    # TypeScript for client + worker
```

## Deploying from a phone (no computer needed)

Cloudflare can build and deploy straight from this GitHub repo, all from a phone browser:

1. Sign up at <https://dash.cloudflare.com/sign-up> (free, no card).
2. In the dashboard open **Workers & Pages → Create → Import a repository**, connect GitHub,
   and pick `kogiel_mogiel_multiplayer`.
3. Settings:
   - **Project / Worker name:** `couch-party` (must match `name` in `wrangler.jsonc`)
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Branch:** the branch holding this code
4. Deploy. You get a URL like `https://couch-party.<your-subdomain>.workers.dev`, and every
   push to that branch redeploys automatically.

### One link for everyone

Share that single URL:

- **Laptop, TV or tablet** → the host screen. Tap the **logo** to host a party.
- **Phone** → automatically sent to `/join` (the controller). Scan the QR code on the laptop,
  or type the 4-letter code. To host on a phone anyway, use `/?host`.

### AI bots in Głuchy Telefon

> **Switched off for now.** `AI_BOTS_ON` in `worker/ai.ts` is `false`, so the lobby doesn't offer
> the bots and `POST /api/ai` answers 503, even with a key. Set it back to `true` to bring them back.

Up to four AI bots (Zenek, Halinka, Mietek and Grażynka 🤖), played by Claude Haiku 5.5, can play Głuchy Telefon with you:
each writes a starting sentence, draws the sentences it is handed and guesses what the drawings show,
and each gets its own chain. They don't vote, and the votes they get show on the final scores just
for fun (they don't count towards the party standings). Bots wear the colours nobody has picked, and
only take empty seats: players and bots together never go past 12, so a room of 10 gets at most 2.

To switch it on, give the Worker a Claude API key (<https://platform.claude.com/settings/keys>):

```bash
npx wrangler secret put ANTHROPIC_API_KEY    # locally: put ANTHROPIC_API_KEY=sk-ant-… in .dev.vars
```

The VIP's phone then shows **🤖 AI bots: Off · 1 · 2 · 3 · 4** in the lobby when Głuchy
Telefon is selected (it isn't offered without a key). Bots count towards the 3-player minimum, as long as at least one person plays. An optional `ANTHROPIC_MODEL` variable picks another
Claude model (default `claude-haiku-5-5`). The bots also know Baja (from *Wybredna Baja*), an orange pomchi: she may turn up in
their sentences now and then, and they'll recognise her in a drawing.

How it works: the TV posts each task to `POST /api/ai` with its room code and secret host key; the
Worker checks the key with the room (at most 300 calls per room an hour; a game with four bots uses up to 24) and calls Claude, so the
API key never reaches a browser. To *look at* a drawing, the TV turns it into a small PNG/JPEG and
the bot sends Claude that picture. If the TV couldn't make one, the bot reads the drawing as SVG text
instead (every stroke a polyline with its pen colour), which works much less well. It *draws* by answering with an SVG doodle, which
`shared/svgStrokes.ts` turns into the game's pen strokes (paths, curves, circles, rects… mapped onto
the eight pens and three widths; filled shapes are coloured in with rows of thick pen, like a player would). If Claude is slow or fails, the bot hands in nothing for that
step (or rolls the dice for its first sentence), like a player whose time ran out.

## Deploying from a computer (free plan, no credit card)

1. Create a free Cloudflare account at <https://dash.cloudflare.com/sign-up>.
2. Log in from the terminal and deploy:

   ```bash
   npx wrangler login
   npm run deploy     # = vite build && wrangler deploy
   ```

3. Wrangler prints your URL, e.g. `https://couch-party.<your-subdomain>.workers.dev`. On first
   deploy it may ask you to pick a `workers.dev` subdomain.
4. Open that URL on the TV (Xbox: Microsoft Edge), tap the **logo** to host a party, and scan the QR code
   with a phone.

The free plan covers this comfortably. The Durable Object uses the SQLite backend, which the free
tier requires. A phone's WebSocket messages count as 1/20 of a request each, and idle rooms
hibernate.

## Tuning

Trails' feel is set in `TUNING` in [`client/src/games/trails/sim.ts`](client/src/games/trails/sim.ts):

| Setting | Default | Meaning |
| --- | --- | --- |
| `speed` | 88 units/s | the arena is 800 × 480 units, so crossing it takes about 9 s |
| `turnRate` | 3.4 rad/s | a full circle takes about 1.9 s (turn radius ≈ 26 units) |
| `radius` | 2.5 units | half the line width |
| `gapMin`/`gapMax` | 0.9–1.9 s | time between gaps |
| `gapLength` | 15 units | wide enough for one line to slip through |
| `ghostTime` | 0.55 s | invulnerable, trail-less start after "GO" |

Trails power-ups live in `POWER_KINDS` / `POWER_SECONDS` / `POWER_TUNING` in the same file. Up to
6 are on the arena at once, and a new one appears every 2–4 s:

| Pickup | Ring | Effect | Time |
| --- | --- | --- | --- |
| Faster | green | you move 1.6× faster | 4 s |
| Slower | green | you move 0.6× slower, for tight steering | 5 s |
| Others faster | red | everyone else moves 1.6× faster | 4 s |
| Others slower | red | everyone else moves 0.6× slower | 4 s |
| Thin line | green | your line is half as wide | 6 s |
| Others fat | red | everyone else's line is 2.2× as wide | 5 s |
| Big gaps | green | your gaps are 2.4× longer and come every 0.35–0.75 s | 6 s |
| Others no gaps | red | everyone else leaves a solid line | 6 s |
| Jump | green | you leave no trail and hop over lines (walls still count) | 1.6 s |
| Through walls | green | you wrap around the edges | 6 s |
| Clear arena | blue | wipes every trail | – |

Speed effects multiply; thin/fat and big gaps/no gaps cancel each other. The TV announces each
pickup ("Kasia makes everyone else fat!"). `/?debug` on the TV exposes the running game as
`window.trails`, for testing.

Quiz and Ballpark timings are constants at the top of their `logic.ts` / game files, and so are the
lengths of the tournament's short versions (`QUIZ_ROUND_LENGTH_SHORT`, `BP_QUESTIONS_SHORT`, `RACES_SHORT`,
`TY_SHORT`, …). The tournament's size and points table are `TOURNAMENT_GAMES` and `TOURNAMENT_POINTS` in
`shared/protocol.ts`.

### Pierogi Panic

The six levels live in `LEVELS` in
[`client/src/games/kitchen/logic.ts`](client/src/games/kitchen/logic.ts). Each level has a name, the
fillings that can be ordered, the share of fried orders, a round length and a 16 × 9 layout. Each
character of the layout is one tile:

| Tile | Meaning | Tile | Meaning |
| --- | --- | --- | --- |
| `.` | floor | `X` | wall |
| `#` | counter (storage) | `F` | flour sack |
| `1`–`5` | crate: potato, sauerkraut, meat, blueberry, mushrooms | `R` | rolling board |
| `P` | pierogi (folding) board | `S` | stove with a pot |
| `G` | frying pan | `W` | sink |
| `K` | plate rack | `H` | serving hatch |
| `D` | dirty-dish return | `T` | bin |

Edit a layout and the TV redraws the kitchen. Spawn points are picked automatically. The unit tests
check every layout: closed, connected floor, every station reachable, a crate for each ingredient the
level's menu needs, and pans only where fried orders exist.

Some fillings are mixed rather than taken from a crate: `FILLINGS` in `shared/protocol.ts` gives kraut &
mushroom a `from` pair (sauerkraut and mushrooms), and the folding board turns those two into it.
Mushrooms are `mixOnly`, so they can't be folded on their own. To add another mixed dish, give it a
`from` pair, put it on a level's menu and put crates for both ingredients in that level's layout.

`KTUNING` in the same file holds the walking speed (4.2 tiles/s), the ticket time (80 s), how long
cooked pierogi wait before they turn to mush or burn (25 s), and the points (fried pierogi earn 30
extra). The lobby difficulty (`DIFFICULTIES` in `shared/protocol.ts`: Relaxed, Easy, Normal, Hard,
Chaos, Inferno) scales how often orders arrive and how long tickets last; Inferno sends orders twice
as often as Normal with three-quarter-length tickets and lets one more ticket onto the rail at a time. Star targets follow the number of
orders a team can expect, so they scale with team size and difficulty.

The item and station sprites in `client/public/sprites/kitchen/` were painted with FLUX.2 [pro]
(Black Forest Labs), cut out of their white backgrounds and saved as 192 px WebP (about 750 KB in
total). The chefs were painted the same way: one base chef, back and side views made with FLUX.2
image editing, then the dough recoloured into each player colour so every chef is the same
character. Floors, counter tops and walls are FLUX.2 textures too, with a different floor for each of
the first three levels; the last three reuse them under a colour wash (`THEMES` in `draw.ts`). The
mushroom sprites are hand-drawn SVG laid over the painted blueberry bowl and crate and the sauerkraut
bowl, so they match. The scripts are in [`tools/sprites`](tools/sprites).

### Malbork Castle

The waves live in `WAVES` and the monsters in `MONSTERS` in
[`client/src/games/castle/logic.ts`](client/src/games/castle/logic.ts). Each wave lists how many of
each monster one archer faces on Normal and how long they take to come out; bigger crews get more
(`crowd`: a little more than one share per extra archer, since a crowd covers the wall better than
a lone archer). The difficulty modes are `SIEGE_MODES` in `shared/protocol.ts`:

| Mode | Monsters | Health | Speed | Wall damage | Wall mended between waves |
| --- | --- | --- | --- | --- | --- |
| Easy | ×0.7 | ×1 | ×0.8 | ×0.6 | 15 % |
| Normal | ×1 | ×1 | ×1 | ×1 | 10 % |
| Hard | ×1.25 | ×1.2 | ×1.1 | ×1.2 | 6 % |
| Nightmare | ×1.5 | ×1.35 | ×1.22 | ×1.4 | – |

Bows: an arrow flies 260–1020 px depending on the pull (`RANGE_MIN`/`RANGE_MAX`), the next one is
nocked after 0.35 s (`COOLDOWN_S`), and a full pull held for 0.6 s charges it (on the phone, in
`client/src/phone/castle.tsx`). Monsters are 20 % bigger than they first were (`MONSTER_SCALE`, which
sets both how big they're drawn and how big a target they are). The volley skill (`SKILL_COOLDOWN_S`,
`VOLLEY_SHOTS`, `VOLLEY_ARROWS`) is ready 20 s into the game and 20 s after each volley is used up;
the phone's button sends `act`, and the arrows of one volley shot leave 0.09 s apart along the same
line, carrying the shot's charge. Stars: 3 with 70 % of the wall left, 2 with 35 %, 1 if it's still
standing. The numbers were tuned with simulated archers: a crew that shoots about once every
1.4 s with a few degrees of error wins Easy and Normal, needs a few players for Hard and loses
Nightmare; sharp shooters can win them all. `/?debug` on the TV exposes the game as `window.castle`.

The TV draws it with the arena kit (`client/src/games/castle/scene.ts`): the sim's 1920×1080 plan
lies flat on the ground at 40 px to the metre, with the foot of the wall on z = 0. Flyers hover over
their spot on the plan, and arrows dip from the bow to monster height. Each kind of monster is built
once from a few scaled unit shapes, its parts that don't move on their own are merged into one mesh,
and every monster on the field is a clone of that, so a full field stays at a few draw calls each.
Merlons fall off the wall as it wears down and come back as it's mended.

Podmianka's 36 extra objects (`client/public/sprites/swap/`) were made the same way with
`tools/sprites/swap.py`, which reuses the kitchen style prompt, and `process.py … raw-swap`.

Phones send the joystick 20 times a second at most, quantised to 32 directions and two speeds, and
only when it changes. The button and the minigame results are single messages. The TV runs the
simulation at 60 Hz and sends each phone its button label ("Take flour", "Serve!") whenever it
changes.

### Maluch Rally

- **Tracks** (`client/src/games/rally/track.ts`): six shape families. Each one makes control
  points that are joined by a closed Catmull-Rom spline, scaled to a 1.0–1.35 km lap and resampled
  every 2 m:

  | Shape | How it's made |
  | --- | --- |
  | Forest Ring | random radii around a squashed circle |
  | Kidney Bend | a circle with a deep dent on one side |
  | Clover Hills | three or four lobes (`r = R(0.7 + 0.3 cos nθ)`) |
  | Figure Eight | a lemniscate that crosses itself once; one road goes over the other on an 8 m bridge |
  | Town Circuit | a rectangle, L, U or notched block outline with rounded 90° corners, lined with houses |
  | Speedway | a long stadium oval with an S-bend on one straight |

  A candidate is rejected if a corner is tighter than an 18 m radius, or if two parts of the track
  come within 36 m of each other (except at the figure eight's single crossing, which must be at
  50° or more). Every race in a cup uses a different shape.
- **Hard tracks**: Tatra Pass (switchbacks: rows of road up a mountain joined by hairpins), Vistula
  Snake (an oval whose straights are S-bend after S-bend) and Babcia’s Crown (five or six deep
  lobes). They're built the same way but allow corners down to a 12 m radius (normal tracks: 18 m)
  and parts of the road down to 28 m apart, so the barriers sit 10 m from the centre line instead
  of 13. A pass that smooths out any kink tighter than that keeps them valid. In the lobby:
  `cup` (three different normal shapes), `hard` (the three hard shapes) or one shape for all three
  races (`RALLY_TRACKS` in `shared/protocol.ts`).
- **Drifting** (`sim.ts`, `DRIFT`): the brake doubles as drift. Hold it while steering at more than
  14 m/s and the car drifts instead of braking (and keeps the power on); braking in a straight line
  or slowly still brakes. The car
  turns 0.35–1.3× harder than full lock (steering into or out of the drift), points its nose
  0.42 rad into the corner while it travels along its old line, and loses 16 % speed per second.
  0.8 s of drifting (sooner when steering into it) gives blue sparks and a 0.6 s mini-turbo when you
  let go; 1.9 s gives orange sparks and a 1.15 s super turbo. Spinning out loses the drift. With a
  TV the host sends your drift level in your view so the brake button glows; without one, the drift
  state rides along in the car report so other phones see your sparks.
- **Tunnels and bridges**: most tracks also get a **river**, a straight line across the map that
  the road crosses two (sometimes four) times at 55° or more, well away from the start. Each
  crossing gets a humpback deck with red bow-string arches, and the terrain is carved into a
  channel under it. Most tracks also get a **tunnel**: a 120–160 m stretch where nothing else comes
  close is buried under a grassy hill, with stone portals, ceiling lamps and darker lighting inside.
  The barriers close in smoothly (13 m → 9 m on bridges, 8.6 m in tunnels; `track.wall`). The race starts on the straightest
  stretch, away from the bridge. Physics only ever looks for the road near where the car was last
  frame, so a car on the bridge never jumps to the road below. Cars, butter and pickles only touch
  when they're on the same level.
- **Town** (`town3d.ts`): every track gets a stretch of town (the town circuit gets the whole
  lap). It has houses with gable roofs, a few PRL apartment blocks, a church with a spire, a SKLEP
  corner shop and street lamps. Everything is instanced and flat-shaded.
- **Items** (`sim.ts`, `ITUNING`): three rows of four ? boxes per lap, which come back 3 s after
  being taken. You hold one item at a time. Lifting your thumb off the pad (without a TV: tapping the item button) sends `act`, which fires
  it (Space does the same on the dev bench). Leaders are more likely to get defence items, and the
  back of the field gets catch-up items: no Rocket, Thunderstorm, Lasso or Kapeć for the leader.

  | Item | Effect |
  | --- | --- |
  Every item does one thing no other item does:

  | Item | Effect |
  | --- | --- |
  | Kompot Boost | 2.2 s at up to 56 m/s, **at full speed even on the grass**, and it washes barszcz off your windscreen and shakes off a storm |
  | Butter Slick | the one trap: dropped behind you; whoever drives over it spins out for 1.1 s |
  | Pickle Missile | follows the road, homes in on the car directly ahead and **knocks its item out of its hands** |
  | Pot Lid | a shield that blocks the next hit (10 s), or **ram somebody with it** to spin them (the lid is spent) |
  | Thunderstorm | everyone ahead of you is slowed to 55 % for 3 s **and drops their item** |
  | Maluch Rocket | 3.5 s of autopilot at 62 m/s, immune to everything, shoving cars aside |
  | Cabbage Bomb | lobbed down the road; after 0.8 s it goes off and spins everyone within 8 m (you too) |
  | Beet Splash | barszcz on the windscreen of everyone ahead: their view is blotted for 4 s |
  | Babcia’s Ghost | 4.5 s see-through and untouchable (no bumps, no hits), and you steal the item of the nearest car ahead |
  | Kiełbasa Lasso | ropes the nearest car up to 140 m ahead with a sausage: for up to 2.6 s it tows you along its line (it's slowed to 68 %), and when you're reeled in close (or time's up) you let go with a slingshot boost. Nobody in reach: a quick tug forward |
  | Babcia’s Kapeć | Babcia's slipper flies high over everyone, straight for the leader, and whacks them (1.7 s spin, down to 12 m/s) and anyone within 7 m of them. Only for the back half of the field |

  The Hay Bale (a second dropped trap, like the butter) and the Barszcz Sprayer (a second way of
  blinding people, like the beet) are gone; the Lasso and the Kapeć took their places.
- **Physics** (`sim.ts`, `RTUNING`): top speed 42 m/s (≈150 km/h), 20 on the grass verge
  (each car's numbers live in its `spec`; Maluch Rallye Premium's cars change them, see below).
  Steering needs some speed and calms down near top speed. Barriers 13 m from the centre line slow
  you down and let you slide along them. Cars bump each other. **Rubber-banding** (`RUBBER`): cars
  behind the leader get a steady boost to top speed and acceleration, nothing for the first 15 m,
  then +1.1 % per 10 m back, up to +16 % (about 135 m back), so the back of the field can catch up.
  Rockets and finished cars don't get it. Progress is measured along the track,
  so driving backwards over the line never counts as a lap.
- **Rendering** (`render3d.ts`): one three.js canvas with a viewport per player (1 full screen, 2
  stacked, 3–4 in a 2×2 grid; with 3 players the spare slot shows the map and standings). The game
  takes at most 4 players: with more people in the room, the VIP can’t start it. It renders at 45 %
  of 1080p and is scaled up with nearest-neighbour filtering. Flat-shaded low-poly meshes, 4–32 px
  textures, blob shadows and fog give it the PS2 feel.
- With a TV the phone is a thumb pad: left/right steers, up is gas, down brakes (and drifts once
  you pull past halfway while turning; the brake half glows with the sparks). It sends the stick
  (−100…100 on both axes, in steps of 5) at most 20 times a second, only when it changes, and zero
  when the thumb lifts, which also fires your item.
- **Tilt with a TV** (Maluch Rally and Maluch Rallye Premium): during the countdown, or any time
  from the 📱/👆 chip in the phone's top bar, a player can switch from the thumb pad to tilting.
  Hold the phone like a steering wheel (portrait or landscape) and turn it; the gas is always on,
  BRAKE · DRIFT brakes or drifts (and glows with the sparks), and the item button fires your item.
  It sends the same `stick` messages as the pad, and the choice is remembered on the phone. On
  iPhones the tap on the chip asks for motion access; with no sensor (or no readings) it falls back
  to the pad.
- `/?debug&shape=figure8` on the TV forces the first track shape and exposes the running game as
  `window.rally`, for testing.
- **Without a TV** (`client.ts`), each phone runs the car physics for its **own** car (so steering
  has no network lag) and reports its position ~15 times a second (`car`). The host phone referees
  with the same simulation, where every car is "remote" and is moved by those reports (dead-reckoned
  for up to 0.25 s). It counts laps, hands out items, moves missiles and cabbages, and decides
  who's hit. It sends each phone what happened to its car (`rfx`), and everyone a snapshot of all
  cars and items ~15 times a second (`rs`, about 300 bytes for 4 cars). Phones draw the other cars
  120 ms in the past, interpolated between snapshots. Every phone builds the same track from the
  seed in its view. A 3-race cup with 4 phones is about 1,500 billed Durable Object requests, well
  within the free plan.

### Maluch Rallye Premium

`client/src/games/premium/` (TV), `client/src/phone/premium.tsx` (phone). A game of its own in the
game list (`standalone` in `GAMES`, so tournaments never draw it), for 1–4 players with a TV.

- **Flow** (`PremiumGame.tsx`): title → (VIP) Grand Prix or Tracks → (VIP) which cup or track →
  (everyone) car select → the races. The menus are driven with `prem` messages; only the VIP's count
  (if the VIP isn't racing, the first player who is). The VIP highlights an entry with one tap
  (the TV follows) and races it with a second tap or the big button, can go back from any menu, and
  can start the car select without waiting for stragglers. Once everyone is ready the race starts
  1.6 s later. The races are Maluch Rally's own `RallyGame`, given a `RaceConfig`: the named
  courses in order, everyone's car, and what the cup is called. It always uses the original look.
- **Title flyover**: `RallyScene.renderFly` swaps the chase cameras for one camera that cuts
  between three 7 s shots (a drone sweeping down the road, a high orbit with thinner fog, a swoop
  past a car) while four demo cars, one of each kind, race on autopilot and use items. The title
  shows a new track every 21 s; the Grand Prix menu flies over the highlighted cup's three tracks,
  the track menu over the highlighted track. Tracks are built once and cached (a few a second in the
  background, so the menus' little maps are ready).
- **Tracks and cups** (`PREMIUM_TRACKS`, `PREMIUM_CUPS` in `shared/protocol.ts`): 12 named tracks,
  each a seed plus a shape, so the layout is the same every time; four Grand Prix of three, getting
  harder from the Pierogi Cup to the Babcia Cup (Tatra Pass, Babcia’s Crown, Nowa Huta Eight).
- **Cars** (`KARTS` in `shared/protocol.ts`, `kartSpec` in `sim.ts`, models in `rally/karts3d.ts`,
  phone/TV art in `premium/karts.tsx`, the TV's turntables in `premium/showroom.ts`). Stats run 1–5
  and add up to 13:

  | Car | Speed | Accel | Handling | Off-road | |
  | --- | --- | --- | --- | --- | --- |
  | Maluch 126p | 4 | 3 | 3 | 3 | the all-rounder |
  | Syrenka 105 | 2 | 5 | 5 | 1 | light, quick off the line, turns tightest |
  | Polonez Caro | 5 | 2 | 3 | 3 | heavy, slow to wind up, fastest flat out |
  | Tarpan 4×4 | 3 | 3 | 2 | 5 | barely slows on the grass, heavy in a bump |

  Speed sets the top speed (37 + 2 × stat m/s, so 41–47), acceleration the pull (13 + 2.6 × stat),
  handling the turn rate at full lock (1.85 + 0.16 × stat rad/s), off-road the top speed on the
  grass (12 + 3.6 × stat m/s: the Syrenka crawls at 16, the Tarpan does 30). Heavier cars (speed and
  off-road add weight, acceleration takes it away) shove lighter ones aside in a bump. Boosts add the
  same amount on top of each car's own top speed.

### To Ty!

Selfies are taken in the phone browser (camera via `getUserMedia`, or a photo upload where the
camera isn't available, e.g. on plain `http://` LAN addresses). The phone crops each one to a
320 × 320 JPEG of at most ~56 KB and sends it over the WebSocket. The TV keeps the photos in memory
only, so "Play again" can reuse them, and relays them to the phones once. Views carry just a photo
version number, and a phone that reloads asks for the photos it's missing. Nothing is stored on
Cloudflare: the Durable Object only passes the messages through. Doodles are sent as compact vector
strokes (at most 2,500 points), which the TV draws as SVG.

The relay allows phone messages up to 64 KB (other messages stay tiny) and host messages up to
96 KB. Photos add a few dozen WebSocket messages per game, well within the free plan.

### Bazgroły

A round goes like this (timings at the top of
[`client/src/games/bazgroly/logic.ts`](client/src/games/bazgroly/logic.ts)):

1. **Draw** (80 s): every player gets a different prompt from `data/bazgroly.json` and draws it
   on a blank page with the same canvas as To Ty!. Drawings are vector strokes, like doodles.
2. For each drawing, in random order:
   - **Lie** (45 s): the TV replays the drawing stroke by stroke, and everyone but the artist types
     a fake title (up to 40 characters). A title that matches the real one is turned down
     (“That’s the real title!”). Titles are compared without case, accents, punctuation or
     “a/an/the”, so “The haunted toaster!” matches “A haunted toaster”. **Lie for me** picks another
     prompt from the pool. Identical lies are merged into one option, and every author scores.
   - **Guess** (20 s): the real title and the lies, shuffled. You can’t pick your own lie. If
     there are fewer than three options, prompts from the pool are added as decoys.
   - **Reveal**: the lies that fooled somebody, least popular first, with who wrote them and who
     fell for them, and then the truth. Phones only show their result once the truth is out.
3. Scores: 1000 for finding the truth, 1000 to the artist per player who found it, and 500 per
   player fooled by your lie. With up to 4 players there are two rounds and the second pays
   double; with 5 or more there's one round (everyone's drawing gets shown once).

### Tour de Pierogi, Fork Fight and Pierogi Parade

- **Tour de Pierogi** (`games/pedal/logic.ts`): the phone counts alternating taps itself and sends
  the running total (`pedal {h, n}`) at most every 90 ms. The TV trusts it only up to
  `PEDAL_MAX_RATE` (16 strokes a second since the start, plus a little slack), so an auto-clicker
  can't win. A heat ends 8 s after the first rider finishes, as soon as everyone still connected is
  in, or after 45 s.
- **Fork Fight** (`games/fork/logic.ts`): a round is a list of things that land on the plate and
  when. The phone gets the list ahead of time and shows it on its own clock, then measures your
  reaction from the frame the pierogi is drawn in. Only the result goes to the TV
  (`fork {r, ms}`, or −1 for a stab at an empty plate and −2 for a fake), so Wi-Fi lag doesn't
  decide who's fastest. For the same reason the TV doesn't show the plate during a round ("Eyes on
  your phone!") and reveals what landed afterwards. The pierogi stays 1.5 s; fakes 0.9 s.
- **Pierogi Parade** (`games/parade/logic.ts`): each round is generated up front: the target
  colour, how many of it march (the answer) and the decoys, each with a lane, start time, speed and
  hop. Later rounds cut the marchers into tight groups of up to four (mixing colours), so you have to
  pick the right ones out of a bunch. Pierogi in one lane never catch up with each other, and with
  traffic both ways odd lanes walk right to left. The round also plans its **scene**
  (`scene.tsx` draws it): props standing in front of a lane (lamp posts, trees, market stalls,
  barrels) that hide pierogi walking behind them for a moment, trams that rattle across in front of
  a lane, and things that don't count: balloons in the parade colours, pierogi-shaped kites in the
  sky, pigeons, fireworks and neighbours watching from the windows. Props stay away from the edges,
  so every pierogi is seen walking on and off, and trams are faster than any pierogi, so they never
  hide one for its whole walk. Round 1 has a couple of lamp posts and a few balloons; round 3 has up
  to six props, two or three trams, kites, fireworks and 14–20 targets among 28–38 decoys. The TV
  animates everything with CSS only. Phones keep the count and send it as it changes
  (`count {r, n}`, at most every 150 ms); counting closes 2.5 s after the last pierogi has left.

### Arena games

Czołgi, Grzybki, Pushy Pierogi, Strzelnica, Babcia’s Cookbook, Kafelki, Skakanka, Petarda and Babcia Mówi share one phone controller
(`client/src/phone/arenaPad.tsx`): a floating joystick that fills most of the screen and up to two
buttons under it. The host sends a `pad` view naming the buttons, with a cooldown deadline (`readyAt`)
the phone animates itself, so cooldowns cost no extra messages. Phones send the stick as `stick {x, y}`
(32 directions × 3 speeds, at most 20 times a second and only when it changes) and buttons as
`btn {b, on}` on press and release. The TV runs each game's simulation at a fixed 60 Hz in a pure,
unit-tested `logic.ts` and draws it with the shared kit in `client/src/games/arena/kit.ts`: one
three.js camera over the whole arena, rendered at 45 % of 1080p and scaled up pixelated, flat-shaded
low-poly meshes, pixel textures, blob shadows and low-poly pierogi characters, like Maluch Rally.
`/?debug` on the TV exposes the running game as `window.tanks`, `window.mushroom` and so on.

**Without a TV** (Grzybki and Pushy Pierogi), the host phone runs the same game on a 16 ms timer and,
~15 times a second, sends every player a snapshot of the arena (`as`: a flat list of numbers laid out
in the game's `net.ts`, about 250 bytes for 4 players and 350 for 8, plus the game's events since the last one).
The `pad` view carries what a phone needs to build the arena itself (`net`: the players, the round's
seed and the countdown). Each phone builds the game's own 3D scene (`mirror.ts`) on a 16:9 canvas
above the pad and plays the snapshots back 120 ms behind the host clock, interpolating between them
and firing each snapshot's events (splashes, shoves, calls, with sounds and a line of text) when
playback reaches it. Pushy Pierogi's floe is cut from the round's seed and cracks on a fixed
schedule, so phones crack and sink the ice by themselves as the clock passes. `/join?debug` exposes
the phone's arena as `window.arena`, and the host phone's game as `window.mushroomHost` /
`window.pushyHost`.

### Czołgi
Little toy tanks in a walled farmyard (44 × 26 m) with stone walls, hay stacks, wells, a shed and wooden crates. The whole arena is on the TV; each phone is a joystick plus two buttons. Push the stick to drive and aim at once: the hull turns towards it (it turns on the spot first if you point more than about 100° away) and the turret snaps to it. Let go and the tank stops, with the turret left where it was.

- **Shell** flies at 22 m/s, ricochets once off walls and obstacles and pops on the second contact. One damage. At most two of your shells at a time, half a second between shots. Your own shell can hit you after it has bounced. Two shells that meet both pop.
- **Mortar** (green button) lobs a cabbage over everything to a point 11 m ahead of the turret, landing after one second. A red ring shows where. Everything within 3 m takes a hit (you too), crates are destroyed and tanks are knocked back. Four seconds to reload.
- **Armour** is three hits. At one heart the tank smokes; at zero it explodes into a wreck that stays as an obstacle and the driver pops out. Crates break after two shell hits or one mortar blast. New spawns get two seconds of shield.
- **Rounds** last 90 seconds or until one tank is left. In the last 20 seconds it is sudden death and every hit takes all remaining armour. Each round: +1 for every tank you knock out, plus one for every tank that went out before you, plus 2 for the last tank rolling. Three rounds (a different layout each time); one round in a tournament.
- Layouts come from five templates with random, point-symmetric crates; a flood fill makes sure every spawn can reach every open area. Spawns are evenly spread round the edge, facing the centre.

The simulation is in `client/src/games/tanks/logic.ts` (`TUNING`, pure, 60 Hz), the 3D scene in `scene.ts` and the HUD in `TanksGame.tsx`.

### Grzybki
A forest pond at golden hour. Everyone starts on a tree stump ringed by 6–8 giant mushrooms (6 for 2–4 players, 7 for 5–6, 8 for 7–8). Babcia, on her boat, holds up a colour (also a big banner on the TV and the title on your phone). Run to a mushroom of that colour before the ring runs out! Then the stump and every other mushroom sink, and anyone whose centre isn't on a cap of the called colour falls in the pond and swims to the bank, out for the round.
- **Controls:** the joystick walks (5.5 m/s, a little inertia). **Shove** is a short dash (1.2 s cooldown) that knocks back anyone you bump, so shove rivals off the cap. Walking alone can't take you over an edge; shoves and crowds can.
- **Calls:** 4.5 s for the first, 12 % shorter each time, down to 1.6 s. From call 3 the ring turns and carries you. Now and then the mushrooms swap colours as the colour is called (with 0.45 s extra), and from call 5 two mushrooms may share the called colour. The target can always be reached from where every survivor stands; if not, the call gets longer.
- **Scoring:** a player scores the number of players who fell in before them, and the last one dry gets +2. If everyone left falls in the same call it's a tie with no bonus; a round also ends after 30 calls. 3 rounds, 1 in a tournament. Tuning is in `client/src/games/mushroom/logic.ts`.

### Pushy Pierogi
A sumo brawl on a frozen pond at dusk. The TV shows a round ice floe (10 m radius) in a snowy village with pine trees, a lit wooden hut and falling snow. Everyone is a skating pierogi with a little knitted hat. The stick pushes rather than steers, so you glide and drift, topping out at 7 m/s.
- **Shove** is a dash in the stick direction with a 1.6 s cooldown. A pierogi hit mid-dash goes flying. **Brace** (blue button) plants your feet for 0.8 s: you become very heavy and almost stop, and anyone pushing into you bounces off. It has a 3 s cooldown.
- A pierogi whose centre leaves the ice falls in with a splash and is out for the round.
- After 15 s the outer chunks of the floe crack and flash. 2 s later they break off and sink, outer ring first, until only a small centre disc is left around the 73 s mark.
- Every 9–13 s a curling stone slides across the pond. An arrow on the bank and a red lane on the ice warn you 1.2 s before.
- A round ends when one pierogi is left, or at 90 s, when everyone still standing shares the win. Round points are the number of players who fell in before you, and the winner gets +2. Three rounds; one in a tournament. Tuning is in `client/src/games/pushy/logic.ts`.

### Strzelnica
A night-time fairground shooting gallery seen straight on. Each player steers a crosshair in their colour with the joystick: full deflection crosses the screen in about 2.2 s and gentle pushes are much slower for fine aim. **Fire** shoots a cork (6 per magazine, at most about 7 shots a second); **Reload** takes 0.9 s and is never automatic.
- The TV decides every hit when it processes the shot. It projects each target's visible bounds to screen pixels, so a ghost half hidden behind a hedge only counts above the hedge, and picks the nearest target under the crosshair. If two players hit the same target in the same frame, both score.
- Ghosts are 1 point, bats 2 and the rare golden ghost 5, but shooting a babcia cut-out costs 3 and earns an "Ojej!". Targets glide on two rails, pop up behind hedges, gravestones and waves, or peek out of the haunted cottage's windows, door and attic.
- Three rounds of 30 s, each with its own pattern: gliding ghosts, then pop-ups, windows and bats, then everything faster with more babcias. A round is a seeded list of spawns (`makeSchedule(seed, round, short, players)` in `client/src/games/gallery/logic.ts`); more players mean a denser round (up to 2.4×). In a tournament it is one 40 s round that mixes everything.

### Babcia’s Cookbook
A giant old cookbook lies open on Babcia’s kitchen table and everyone stands on the right-hand page (16 × 11 m). Every few seconds the left-hand page lifts, swings over the spine and slams down. It has holes cut in it (circles, rectangles, a pierogi, a star, a heart), and light shining through them marks lit patches on the page below. A pierogi whose centre is inside a hole when the page lands survives; everyone else is squashed flat and leaves a sticker.
- Controls: joystick walks (6 m/s, a little inertia); **Dash** is a short burst (about 3 m, 1.5 s cooldown) that shoves anyone it touches. Players are soft circles, so a full hole pushes people out.
- First pages: 3–4 big holes, 2.8 s from lift to landing. The swing shortens by 0.085 s a page down to 1.7 s; holes shrink from about 2.2 m to 0.55 m and drop to 1–2 per page; from page 6 a hole sometimes slides while the page swings. Every hole is reachable from every corner of the page within the swing time.
- Points: one per player squashed before you, plus 2 for the last one standing (a tie shares the win). Alone you score the pages you survived. 3 rounds, 1 in a tournament. Logic in `client/src/games/cookbook/logic.ts`.

### Kafelki
A tile-claiming brawl on a big old kitchen floor. Everyone is a pierogi in their colour; walk over a tile to paint it, including tiles somebody else painted. Most tiles at the end of the round wins. The floor is 12×8 tiles for 2–3 players, 16×10 for 4–5 and 20×12 for 6–8.
- **Controls:** the joystick walks (6 m/s). **Roll** is a 0.5 s rolling-pin dash that paints a 3-wide streak and bowls over anyone it hits for 1 s (cooldown 3 s). **Splat** lobs a paint bomb 6 m ahead that lands after 0.7 s and paints a 3×3 blob, stunning anyone on it (cooldown 6 s). Stunned players can't paint.
- **Tribulations:** in the second half of the round a few tiles crack, then crumble into holes for 4 s before coming back as fresh, unclaimed tiles. Walk onto a hole and you fall in and respawn at the edge after 2 s. Babcia's mop sweeps two rows now and then, wiping them to white; it is announced with a striped warning band 1.8 s ahead.
- **Rounds:** 2 rounds of 60 s, tile counts added up. The TV shows a live tile count per player, then a tally where the bars grow from last place to first.
- Tuning is in `client/src/games/tiles/logic.ts` (speeds, cooldowns, stun, crack/hole times, round lengths).

### Skakanka
A village yard on a summer afternoon: a whitewashed cottage, a well, sunflowers along the fence. Two babcias turn a long string of kiełbasa links over a row of pierogi, who stand side by side. The phone is one big **JUMP** button (no joystick).
- The rope starts at the top, comes down in front of the pierogi and sweeps along the ground under them. Whoever's feet are lower than 0.32 m at that moment trips and is out for the round; the rope's shadow darkens as it nears the ground, as a cue.
- A jump lasts 0.47 s and clears the rope for about 0.31 s of it. You can't jump again in mid-air, but a press up to 0.1 s before landing jumps as soon as you touch down.
- The first turn takes 1.9 s, then 1.55 s, each one 4.5 % quicker down to 0.66 s. From jump 8, about one turn in five is a surprise: a slow lull (×1.45, to catch out anyone who jumps on the beat) or a sudden burst (×0.8, never under 0.56 s; the TV shouts “Szybciej!”).
- Points: one per player who tripped before you, plus 2 for the last one jumping (a tie shares it). Alone you score the jumps you cleared. The babcias stop after 45 jumps. 3 rounds, 1 in a tournament. Logic in `client/src/games/rope/logic.ts`.

### Petarda
New Year's Eve (Sylwester) in a snowy village square, with fireworks going off over the rooftops. A giant firecracker stands on a crate, wired to a row of detonator plungers: as many plungers as players still in, and exactly one of them is live.
- Players take turns, starting with a random player (later, with the one after whoever was blasted last). On your turn your phone shows the joystick and a **Push!** button: lean ◀ ▶ to move along the free plungers (holding moves on every 0.32 s), then push. You have 6 s, or a plunger is pushed for you (1.2 s if your phone isn't connected).
- A spark runs along the wire for 1.4 s. A dud fizzles out half-way (“Phew!”); the live one reaches the firecracker – BUM! – and blasts whoever pushed it high over the square, to land sooty beside the crate. Then a new firecracker drops in and the plungers are set up again, one fewer.
- Everybody pushes once per set, so everybody has the same chance. If someone leaves mid-set, a dud is taken away so that stays true.
- Points: one per player blasted before you, plus 2 for the survivor. 2 rounds, 1 in a tournament. Logic in `client/src/games/blast/logic.ts`.

### Babcia Mówi
A wooden jetty on a lake at sunset. Every pierogi stands on its own plank holding a white flag (on the TV's left) and a red one (on the right); Babcia stands on a crate on the shore with her own pair, and a big Polish flag flies behind her. The phone has two buttons, **White** (left) and **Red** (right).
- Babcia calls a flag in a speech bubble (in English, with her Polish underneath). Calls 1–3 are “WHITE up!” or “RED up!”; from call 4 she also says “DON'T raise WHITE!” (raise red) and “DON'T raise RED!” (raise white); from call 9, now and then, “BOTH up!”.
- Only her words count. On a “DON'T…” call she raises the flag she named, and from call 6 she sometimes raises the wrong flag on a plain call too.
- You have 2.3 s for the first call, 6 % less each time, down to 0.9 s (BOTH gets 0.35 s extra). Raise a flag she didn't ask for, or not all of them in time, and your plank tips you into the lake. Presses between calls don't count. A call ends early once everybody has answered.
- Points: one per player who fell in before you, plus 2 for the last one dry (a tie shares it). Alone you score the calls you got right. After 35 calls Babcia has lost her voice and the round ends. 2 rounds, 1 in a tournament. Logic in `client/src/games/flags/logic.ts`.

`/?debug` on the TV exposes the room as `window.host`; `host.finish({...})` ends the current game
with made-up scores, which is handy for walking through a tournament.

### Śladami Babci
A round clearing of snow 13 m across (radius), with Babcia's cottage at the top. Three thick rings of ice (mint, lilac and blue, at 3.2–4.3, 6.6–7.8 and 10–11.2 m) and a frozen puddle in the middle give you landmarks for walking from memory. Tuning is at the top of `client/src/games/footsteps/logic.ts`.

- **Shapes** (`SHAPES`): easy (triangle, square, circle, zigzag), medium (house, heart, snake, lightning, diamond) and hard (star, spiral, figure eight, pierogi, letter M). Each is rotated a little, maybe mirrored, started at a random corner (closed shapes) or end (open ones), scaled to a path of 38 / 46 / 54 m (`TARGET_LEN`) as long as it stays within 9.5 m of the middle, and nudged off-centre. A game never repeats a shape.
- **Babcia's walk**: she waits 1.2 s, walks at 5 / 5.6 / 6.2 m/s dropping a berry every 0.3 m, and stands for 0.8 s at the end. Nobody can move meanwhile. Then she steps off to the edge of the clearing to watch.
- **Your walk**: 6 m/s. Your trail starts where you stood when you first moved and records a footprint every 0.3 m. Players walk through each other. Her berries stay for 3.5 / 2.6 / 1.8 s (`HOLD_S`), then sink under falling snow over 1.5 s. You have the trail's length at your walking speed × 1.35, plus 5 s; **Done** stops your trail (it needs at least one step).
- **Accuracy**: both trails are resampled every 0.25 m. *d* is the root-mean-square distance from your steps to her trail (wandering off costs) plus the same from her trail to your steps (leaving bits out costs), and accuracy is 100 / (1 + (*d* / 2 m)²): about 92 % for staying 0.3 m off all the way round, 50 % at 1 m off, and near 0 for walking somewhere else. Walking it backwards counts the same. Points per round are the accuracy; three rounds add up.

### Przystań
A Baltic marina seen from above the breakwater: the quay with its gabled houses at the top of the TV, open water at the bottom where the boats start in a row. The harbour is 62 × 30 m, the boats 4.2 × 1.8 m; everything is in `client/src/games/marina/logic.ts` (`TUNING`, `LEVELS`, pure, 60 Hz with two collision substeps).

- **Handling.** Stick up/down is the throttle (ahead / astern), left/right the rudder, both relative to the boat; the engine and rudder follow the stick in about ¼ s. Thrust 3.9 m/s² ahead, 2.5 astern; drag along the keel is low (0.4/s + 0.06/m), so the boat glides at speed, plus a "harbour" drag that only matters when crawling (up to 1.2/s, fading out by about 1 m/s), so a coarse phone stick can creep into the box and the boat settles when you let go; sideways it's high (2.4/s + 1.4/m) and a "keel" turns sideways drift back into forward motion, so it carves but slides a little in hard turns. Top speed ≈ 5.3 m/s (the harbour in about 5 s), full astern stops it from top speed in about 1.5 s.
- **Steering** is yaw acceleration 0.6 rad/s² per m/s of water over the rudder: that's the boat's own speed (going astern it works backwards and at 45 %) plus **prop wash** (up to 3.2 m/s at full throttle ahead, fading out by 4 m/s), so a drifting boat hardly turns but a burst of throttle with the rudder over swings the stern even from a standstill. Yaw damping 2.3/s gives a little overshoot when you centre the stick. The rudder's side force also kicks the stern out.
- **Wind** (last marina): 0.24 m/s² across the harbour, stronger broadside on, down to 30 % in the lee of the quay. Flags and streaks on the water show it, and the TV says which way.
- **Collisions:** boats are rectangles against the quay, jetty, pontoon fingers, moored yachts and harbour walls (separating-axis test), buoys are circles; contacts push out fully and bounce softly (restitution 0.25, friction 0.3) with a spin from where they hit. Boats push each other; a parked boat is solid. A knock over 0.5 m/s costs the clean bonus, over 1.5 m/s is a hard bump (−1, at most −3); only the boat that drove into it is blamed.
- **Parked:** all four corners of the hull inside your berth's lines, slower than 0.3 m/s and turning slower than 0.3 rad/s, held for 0.9 s (the lines fill in as you hold, and a ring fills where the berth's name was). Once the hold has started it allows up to 1.4× those speeds, and a slip drains it at 3× rather than wiping it, so it doesn't flicker at the threshold. Near the berth, discs on the hull's corners show green inside the lines and red outside. Then a line goes over to the bollard and the boat is moored.
- **Scoring per round:** 10/8/6/5/4/3/2/1 by the order you parked (on your own: by time), plus 0–2 for centred, 0–2 for straight and 2 for clean, minus hard bumps; at least 1 if you parked. Not parked when time runs out: 3/2/1 for being within 4/9/16 m of your berth. The round ends when everybody has parked or the clock runs out (60/70/75 s); once only one boat is still out, it gets 20 s.
- **Marinas:** seeded layouts. 1: wide berths (3.9 m apart) straight in from the quay; 2: tighter (3.3 m), a jetty down the middle with turn-in berths on both sides, more moored boats and buoys; 3: 3.2 m apart with the wind. Berths are shuffled over the slots so routes cross but are about the same length (it's a race), at least two on the jetty. Each berth has a solid outline, posts on its finger tips and a flag in the player's colour, and its name on a label; before the start a dashed line runs from each boat to its berth. Three rounds; a tournament plays one on the second marina.
- **Dropped phones:** a boat whose phone disconnects idles as a see-through ghost that other boats sail through, and the round doesn't wait for it once somebody has parked; it turns solid again (once clear of other boats) when the phone comes back.
- `Autopilot` in `logic.ts` parks a boat by itself (pure pursuit along a path, then the berth's centre line, with prop-wash nudges and a back-off when wedged); the tests use it to prove every berth of every marina can be reached, and `/?debug` exposes the game as `window.marina` with `marina.bot(i)` to let it drive boat `i` (or `marina.bot()` for all).

## Adding questions

- `data/trivia.json`: `{ id, category, difficulty, question, options[4], answerIndex }`.
  Options are shuffled when shown.
- `data/toty.json`: `{ id, question, draw? }`. `draw` is the doodle prompt for the player the room
  picked, with `{name}` standing in for their name. Questions 3 and 6 of each game always have one.
- `data/bazgroly.json`: `{ id, prompt }`. Prompts can be things, scenes or feelings (“Brain freeze”),
  up to 40 characters, without a full stop. They double as decoys and as “Lie for me” titles.
- `data/ballpark.json`: `{ id, question, answer, unit }`. Use `"unit": "year"` for years, so they
  display without thousands separators and with no decimal key.

Keep questions timeless (no "current" anything). `npm test` checks the files' shape.
