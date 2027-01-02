// Spitball puzzles, one per day, keyed by date (YYYY-MM-DD).
// To add a day: copy an entry, change the date key, and fill it in. See README.md for the writing rules.
window.SPITBALL_PUZZLES = {
  "2026-10-06": {
    rebus: {
      tiles: [{ e: "💰" }, { e: "🥷" }],
      alt: "Rebus: a bag of money, plus a masked thief",
      answers: ["moneyheist", "heist", "moneyrobbery", "moneyrobber", "moneythief", "moneyheists", "cashheist", "robbery", "trainrobbery", "bankrobbery", "bankrobber", "bankheist"],
      display: "Money Heist",
      hint: "Two words, and also the name of a hit TV show. The first is what is in the bag. The second is a big, planned robbery."
    },
    theme: "Trains",
    hype: ["Right on track!", "Full steam ahead!", "A first-class guess."],
    oof: ["That one went off the rails.", "Wrong platform.", "You missed the train."],
    snippet: "On this day, the <strong>Reno Gang</strong> pulled off a famous money heist. They boarded a train as it pulled out of Seymour, Indiana, broke open one safe and shoved a second off the moving cars. It was the first peacetime train robbery in U.S. history. So today is all about trains.",
    questions: [
      { level: "Easy", q: "What number is painted on the side of Thomas the Tank Engine?", a: 1, type: "ratio", spread: 40, unit: "",
        fact: "Number 1. His friends Edward, Henry, Gordon and James are numbers 2 through 5. 🚂" },
      { level: "Easy-medium", q: "How fast do Japan's fastest bullet trains run in regular service, in miles per hour?", a: 200, type: "ratio", spread: 40, unit: "mph",
        fact: "About 200 miles per hour (320 km/h), on the line running north from Tokyo. 🚄" },
      { level: "Medium", q: "In what year did the first U.S. train robbery take place?", a: 1866, type: "year", spread: 35, unit: "year",
        fact: "October 6, 1866, a year and a half after the Civil War ended. The case made the Pinkerton detectives famous. 🤠" },
      { level: "Medium-hard", q: "How many stations does the New York City subway have?", a: 472, type: "ratio", spread: 80, unit: "stations",
        fact: "472 by the MTA's count, more than any other subway system in the world. 🚇" },
      { level: "Hard", q: "The longest train ever run was a record-setting freight train in Australia. How many cars did it have?", a: 682, type: "ratio", spread: 90, unit: "cars",
        fact: "682 cars of iron ore, pulled by eight locomotives. End to end, it stretched about four and a half miles. 🚃" }
    ]
  },
  "2026-10-07": {
    rebus: {
      tiles: [{ e: "🌙" }, { e: "🥃" }],
      alt: "Rebus: a crescent moon, plus a small glass of liquor",
      answers: ["moonshot", "moonshots", "moonshine", "moonshooter", "lunarshot"],
      display: "Moon Shot",
      hint: "Two words. The first is up in the night sky. The second is a small drink you knock back in one go."
    },
    theme: "The Moon",
    hype: ["Over the moon!", "One giant leap!", "Houston, we have a winner."],
    oof: ["Houston, we have a problem.", "Lost in space.", "Failure to launch."],
    snippet: "On this day, the Soviet probe <strong>Luna 3</strong> pulled off a true moon shot. It swung around behind the Moon and snapped the first photos ever taken of its far side, a view no human had seen before. So today is all about the Moon.",
    questions: [
      { level: "Easy", q: "How many people have walked on the Moon?", a: 12, type: "ratio", spread: 40, unit: "people",
        fact: "Twelve, all between 1969 and 1972. Nobody has been back since. 👨‍🚀" },
      { level: "Easy-medium", q: "How many days does the Moon take to circle the Earth once?", a: 27, type: "ratio", spread: 40, unit: "days",
        fact: "About 27 days. Full moon to full moon takes closer to 29, because the Earth is moving too. 🌕" },
      { level: "Medium", q: "In what year were the first photos of the far side of the Moon taken?", a: 1959, type: "year", spread: 35, unit: "year",
        fact: "October 7, 1959. Luna 3 developed its own film on board, then scanned the pictures and radioed them home. 📸" },
      { level: "Medium-hard", q: "On average, how far away is the Moon, in miles?", a: 238855, type: "ratio", spread: 100, unit: "miles",
        fact: "About 238,855 miles. You could line up 30 Earths in the gap. 🌍" },
      { level: "Hard", q: "Earth has one moon. How many does Saturn have?", a: 293, type: "ratio", by: "distance", spread: 68, unit: "moons",
        fact: "293 confirmed, more than every other planet combined. Astronomers keep finding more, so the count keeps climbing. 🪐" }
    ]
  },
  "2026-10-08": {
    rebus: {
      tiles: [{ e: "💨" }, { e: "🚤" }],
      alt: "Rebus: a puff of rushing air, plus a small boat",
      answers: ["speedboat", "speedboats", "fastboat", "motorboat", "powerboat", "jetboat"],
      display: "Speedboat",
      hint: "One word. The puff of air means going fast. The second half floats."
    },
    theme: "Speed",
    hype: ["Blazing fast!", "Pedal to the metal!", "Photo finish!"],
    oof: ["Stuck in first gear.", "Flat tire.", "Stalled at the start."],
    snippet: "On this day in 1978, <strong>Ken Warby</strong> drove a speedboat he built in his backyard to 317 miles per hour on a lake in Australia. Nobody has gone faster on water since. So today is all about speed.",
    questions: [
      { level: "Easy", q: "What was Usain Bolt's top speed, in miles per hour?", a: 28, type: "ratio", unit: "mph",
        fact: "About 28 miles per hour, clocked partway through his world record 100 meters in 2009. 🏃" },
      { level: "Easy-medium", q: "What is the highest posted speed limit in the United States, in miles per hour?", a: 85, type: "ratio", unit: "mph",
        fact: "85, on a stretch of toll road outside Austin, Texas. 🤠" },
      { level: "Medium", q: "How fast is the world's fastest roller coaster, in miles per hour?", a: 155, type: "ratio", unit: "mph",
        fact: "155 miles per hour. Falcons Flight in Saudi Arabia took the record when it opened at the end of 2025. 🎢" },
      { level: "Medium-hard", q: "How fast does sound travel through the air, in miles per hour?", a: 767, type: "ratio", unit: "mph",
        fact: "About 767 miles per hour on a mild day. Sound slows down as the air gets colder. 🔊" },
      { level: "Hard", q: "What is the fastest anyone has gone on a bicycle, in miles per hour?", a: 184, type: "ratio", unit: "mph",
        fact: "184 miles per hour. Denise Mueller-Korenek did it in 2018, tucked in behind a race car on Utah's salt flats. 🚴" }
    ]
  },
  "2026-10-09": {
    rebus: {
      tiles: [{ e: "💍" }, { e: "🎵" }],
      alt: "Rebus: a diamond ring, plus musical notes",
      answers: ["ringtone", "ringtones", "ringtune", "ringsong"],
      display: "Ringtone",
      hint: "One word, and your phone plays one when someone calls. The first part goes on a finger."
    },
    theme: "Phones",
    hype: ["Loud and clear!", "Full bars!", "You're on the line!"],
    oof: ["Dropped call.", "Wrong number.", "No signal."],
    snippet: "On this day in 1876, <strong>Alexander Graham Bell</strong> and his assistant Thomas Watson held the first two-way phone conversation over outdoor wires. One was in Boston and the other in Cambridge. So today is all about phones.",
    questions: [
      { level: "Easy", q: "How many digits are in a US phone number, including the area code?", a: 10, type: "ratio", unit: "digits",
        fact: "Ten: a three-digit area code, then seven more. 📞" },
      { level: "Easy-medium", q: "How much did the first iPhone cost when it came out in 2007, in dollars?", a: 499, type: "ratio", unit: "dollars",
        fact: "$499 for the smaller model and $599 for the bigger one, with a two-year contract. Ten weeks later, Apple cut the price by $200. 📱" },
      { level: "Medium", q: "How many miles apart were Bell and Watson on that first two-way call?", a: 2, type: "ratio", unit: "miles",
        fact: "About two miles. They talked for around three hours, and both sides were written down and published. ☎️" },
      { level: "Medium-hard", q: "The first handheld cell phone came out in the 1980s. How many minutes could you talk before its battery died?", a: 30, type: "ratio", unit: "minutes",
        fact: "About 30 minutes, and then it needed roughly 10 hours to recharge. 🔋" },
      { level: "Hard", q: "How much did that first handheld cell phone cost when it went on sale, in dollars?", a: 3995, type: "ratio", unit: "dollars",
        fact: "$3,995 in 1984, which is more than $12,000 in today's money. It was 10 inches long and earned the nickname \"the brick.\" 🧱" }
    ]
  },
  "2026-10-10": {
    rebus: {
      tiles: [{ e: "🌍" }, { e: "💿" }],
      alt: "Rebus: the globe, plus a disc",
      answers: ["worldrecord", "worldrecords", "globalrecord", "earthrecord"],
      display: "World Record",
      hint: "Two words. Every Olympian dreams of breaking one. The first picture is the whole planet."
    },
    theme: "The Olympics",
    hype: ["Going for gold!", "On the podium!", "Gold medal guess!"],
    oof: ["False start.", "Disqualified!", "Didn't make the podium."],
    snippet: "On this day in 1964, the <strong>Tokyo Olympics</strong> opened, the first Games ever held in Asia. The runner who lit the cauldron was a 19-year-old born in Hiroshima on the day the atomic bomb fell. So today is all about the Olympics.",
    questions: [
      { level: "Easy", q: "How long is a marathon, in miles?", a: 26.2, type: "ratio", unit: "miles",
        fact: "26.2 miles. The odd length comes from the 1908 London Olympics, where the course ran from Windsor Castle to finish in front of the royal box. 🏃" },
      { level: "Easy-medium", q: "How many Olympic medals has Michael Phelps won in total?", a: 28, type: "ratio", unit: "medals",
        fact: "28, including 23 golds. Both are the most of any Olympian ever. 🏊" },
      { level: "Medium", q: "How many steps did Usain Bolt take to run his 100 meter world record?", a: 41, type: "ratio", unit: "steps",
        fact: "41 steps, in 9.58 seconds, in Berlin in 2009. 👟" },
      { level: "Medium-hard", q: "How old was the oldest person ever to win an Olympic medal?", a: 72, type: "ratio", unit: "years old",
        fact: "72. Oscar Swahn of Sweden won a silver medal in shooting at the 1920 Games. 🎯" },
      { level: "Hard", q: "Jesse Owens' 1936 gold medal is the most expensive Olympic medal ever sold at auction. How much did it go for, in dollars?", a: 1466574, type: "ratio", unit: "dollars",
        fact: "$1,466,574 in 2013, the most ever paid for any piece of Olympic memorabilia. Owens won four golds in Berlin. 🥇" }
    ]
  },
  "2026-10-11": {
    rebus: {
      tiles: [{ e: "🛋️" }, { e: "🥔" }],
      alt: "Rebus: a couch, plus a potato",
      answers: ["couchpotato", "couchpotatoes", "couchpotatos", "sofapotato"],
      display: "Couch Potato",
      hint: "Two words for someone who watches TV all day. Where you sit, plus a vegetable."
    },
    theme: "TV",
    hype: ["Must-see TV!", "Instant classic!", "Renewed for another season!"],
    oof: ["Cue the laugh track.", "Change the channel.", "Canceled after one episode."],
    snippet: "On this day in 1975, <strong>Saturday Night Live</strong> aired for the first time, with George Carlin as host. So today is all about TV.",
    questions: [
      { level: "Easy", q: "How many seasons of Friends were there?", a: 10, type: "ratio", unit: "seasons",
        fact: "10 seasons and 236 episodes, from 1994 to 2004. ☕" },
      { level: "Easy-medium", q: "How old was the youngest person ever to host Saturday Night Live?", a: 7, type: "ratio", unit: "years old",
        fact: "7. Drew Barrymore hosted in 1982, months after E.T. came out, and still holds the record. 🎬" },
      { level: "Medium", q: "How many Jeopardy! games in a row did Ken Jennings win?", a: 74, type: "ratio", unit: "games",
        fact: "74 wins in a row in 2004, worth $2,520,700. Today he hosts the show. 🧠" },
      { level: "Medium-hard", q: "NBC begged Jerry Seinfeld to make one more season of Seinfeld, and he said no. How much did they offer him per episode, in millions of dollars?", a: 5, type: "ratio", unit: "million dollars",
        fact: "$5 million an episode, and he walked away anyway. The show ended in 1998 while it was the top-rated show on TV. 💸" },
      { level: "Hard", q: "In what year did the first official TV commercial air?", a: 1941, type: "year", unit: "year",
        fact: "1941. A Bulova watch ad aired in New York before a baseball game, and it cost $9. ⌚" }
    ]
  },
  "2026-10-12": {
    rebus: {
      tiles: [{ e: "⚪" }, { e: "🏠" }],
      alt: "Rebus: a white circle, plus a house",
      answers: ["whitehouse", "whitehouses", "whitehome"],
      display: "White House",
      hint: "Two words. The most famous address in America. A color, plus where you live."
    },
    theme: "Homes",
    hype: ["Right at home!", "Move-in ready!", "Home run!"],
    oof: ["Wrong address.", "Needs a fixer-upper.", "Back to the drawing board."],
    snippet: "On this day in 1901, <strong>Theodore Roosevelt</strong> made it official: the president's house would be called the White House. Before that, most people called it the Executive Mansion. So today is all about homes.",
    questions: [
      { level: "Easy", q: "How many years long is a standard US home mortgage?", a: 30, type: "ratio", unit: "years",
        fact: "30 years, though 15-year loans are popular too. 🏡" },
      { level: "Easy-medium", q: "How many bathrooms are in the White House?", a: 35, type: "ratio", unit: "bathrooms",
        fact: "35 bathrooms, spread over six floors. 🛁" },
      { level: "Medium", q: "How many hotels does Disney own and run at Walt Disney World in Florida?", a: 31, type: "ratio", unit: "hotels",
        fact: "31 Disney hotels, with about 23,000 rooms between them. The whole resort is bigger than Manhattan. 🏰" },
      { level: "Medium-hard", q: "How many rooms are in the White House?", a: 132, type: "ratio", unit: "rooms",
        fact: "132 rooms, plus 412 doors, 147 windows and 28 fireplaces. 🇺🇸" },
      { level: "Hard", q: "How many trees are in the gardens of Versailles?", a: 200000, type: "ratio", unit: "trees",
        fact: "About 200,000 trees, spread across roughly 2,000 acres of gardens. 🌳" }
    ]
  },
  "2026-10-13": {
    rebus: {
      tiles: [{ e: "⏰" }, { e: "🦉" }],
      alt: "Rebus: an alarm clock, plus an owl",
      answers: ["clockwise", "clockwize", "clockwyse"],
      display: "Clockwise",
      hint: "One word for the direction a clock's hands turn. The second picture is a very wise bird."
    },
    theme: "Time",
    hype: ["Right on time!", "Like clockwork!", "Perfect timing!"],
    oof: ["Fashionably late.", "Wrong time zone.", "Time to try again."],
    snippet: "On this day in 1884, countries meeting in Washington voted to make <strong>Greenwich, England</strong> the starting line for the world's clocks. So today is all about time.",
    questions: [
      { level: "Easy", q: "How many hours ahead of New York is London?", a: 5, type: "ratio", unit: "hours",
        fact: "5 hours for most of the year. For a few weeks each spring and about a week each fall it's 4, because the US and UK change their clocks on different dates. 🇬🇧" },
      { level: "Easy-medium", q: "How many time zones do the 50 US states cover?", a: 6, type: "ratio", unit: "time zones",
        fact: "6: Eastern, Central, Mountain, Pacific, Alaska and Hawaii-Aleutian. Count the US territories too and it's 9. 🗺️" },
      { level: "Medium", q: "How many US states skip daylight saving time and never change their clocks?", a: 2, type: "ratio", unit: "states",
        fact: "2: Hawaii and Arizona. Inside Arizona, though, the Navajo Nation does change its clocks. ☀️" },
      { level: "Medium-hard", q: "How many times a day do the hour and minute hands on a clock line up exactly?", a: 22, type: "ratio", unit: "times",
        fact: "22. They meet about every 65 minutes, so it happens 11 times every 12 hours, not 12. 🕰️" },
      { level: "Hard", q: "The world's earliest and latest time zones are far apart. At any moment, how many hours apart can two places on Earth be?", a: 26, type: "ratio", unit: "hours",
        fact: "26. Kiribati's Line Islands run 14 hours ahead of Greenwich, while tiny, empty Baker Island sits 12 hours behind. 🌐" }
    ]
  },
  "2026-10-14": {
    rebus: {
      tiles: [{ e: "📦" }, { e: "🏢" }],
      alt: "Rebus: a cardboard box, plus an office building",
      answers: ["boxoffice", "boxoffices", "boxofice"],
      display: "Box Office",
      hint: "Two words. Where a movie's ticket sales get counted. A cardboard container, plus a work building."
    },
    theme: "The Movies",
    hype: ["Oscar-worthy!", "That's a wrap!", "Blockbuster guess!"],
    oof: ["Straight to DVD.", "Cut from the final edit.", "Box office flop."],
    snippet: "On this day in 1888, <strong>Louis Le Prince</strong> filmed a few people strolling around a garden in Leeds, England. It lasts about two seconds, and it is the oldest film that still survives. So today is all about the movies.",
    questions: [
      { level: "Easy", q: "How many Harry Potter movies are there?", a: 8, type: "ratio", unit: "movies",
        fact: "8 movies, from 2001 to 2011. The last book was split into two films. ⚡" },
      { level: "Easy-medium", q: "How many movies are in the main Star Wars \"Skywalker saga\"?", a: 9, type: "ratio", unit: "movies",
        fact: "9, from the first film in 1977 to The Rise of Skywalker in 2019. 🌌" },
      { level: "Medium", q: "Meryl Streep holds the record for the most Oscar nominations by any actor. How many has she had?", a: 21, type: "ratio", unit: "nominations",
        fact: "21 nominations, and she won 3 of them. 🏆" },
      { level: "Medium-hard", q: "How many official James Bond movies have been made?", a: 25, type: "ratio", unit: "movies",
        fact: "25 official films, from Dr. No in 1962 to No Time to Die in 2021. 🍸" },
      { level: "Hard", q: "The movie Titanic cost more to make than the real ship did back in 1912. How much did the movie cost, in millions of dollars?", a: 200, type: "ratio", unit: "million dollars",
        fact: "$200 million, the most expensive movie ever made at the time. The real ship cost about $7.5 million to build. 🚢" }
    ]
  },
  "2026-10-15": {
    rebus: {
      tiles: [{ e: "☀️" }, { e: "💡" }],
      alt: "Rebus: a shining sun, plus a light bulb",
      answers: ["brightidea", "brightideas", "sunlight", "brightlight"],
      display: "Bright Idea",
      hint: "Two words for a clever thought. Something very shiny, plus what a light bulb means over someone's head."
    },
    theme: "Light",
    hype: ["Bright idea!", "Lit!", "Shining bright!"],
    oof: ["Lights out.", "Total blackout.", "Blown fuse."],
    snippet: "On this day in 1878, <strong>Thomas Edison</strong> started the Edison Electric Light Company to bring electric light into people's homes. So today is all about light.",
    questions: [
      { level: "Easy", q: "How many colors are in a rainbow?", a: 7, type: "ratio", unit: "colors",
        fact: "7: red, orange, yellow, green, blue, indigo and violet. Isaac Newton picked seven to match the notes of a musical scale. 🌈" },
      { level: "Easy-medium", q: "How many minutes does sunlight take to reach Earth?", a: 8, type: "ratio", unit: "minutes",
        fact: "About 8 minutes, plus a few seconds. The sunshine on your face left the sun before you started this puzzle. ☀️" },
      { level: "Medium", q: "Every night, the Eiffel Tower sparkles for five minutes at the top of each hour. How many light bulbs make it sparkle?", a: 20000, type: "ratio", unit: "bulbs",
        fact: "20,000 bulbs. The sparkle first lit up at midnight on New Year's Eve 1999. ✨" },
      { level: "Medium-hard", q: "How fast does light travel, in miles per second?", a: 186282, type: "ratio", unit: "miles per second",
        fact: "About 186,282 miles per second. That's fast enough to circle the Earth more than 7 times in one second. ⚡" },
      { level: "Hard", q: "Lightning strikes somewhere on Earth constantly. About how many times per second?", a: 44, type: "ratio", unit: "strikes per second",
        fact: "About 44 times a second, or roughly 1.4 billion flashes a year. The stormiest spot on Earth is a lake in Venezuela. 🌩️" }
    ]
  },
  "2026-10-16": {
    rebus: {
      tiles: [{ e: "🚗" }, { e: "🎵" }],
      alt: "Rebus: a car, plus musical notes",
      answers: ["cartoon", "cartoons", "cartune", "cartunes"],
      display: "Cartoon",
      hint: "One word for an animated show. Say a car and a tune together, fast."
    },
    theme: "Cartoons",
    hype: ["That's all, folks!", "Animated genius!", "Toon-tastic!"],
    oof: ["Back to the drawing board.", "Cartoon logic.", "Sufferin' succotash!"],
    snippet: "On this day in 1923, brothers <strong>Walt and Roy Disney</strong> started a little cartoon studio in Los Angeles. You might have heard of it. So today is all about cartoons.",
    questions: [
      { level: "Easy", q: "How many members are in Scooby-Doo's Mystery Inc. gang, counting Scooby?", a: 5, type: "ratio", unit: "members",
        fact: "5: Fred, Daphne, Velma, Shaggy and Scooby. 🐶" },
      { level: "Easy-medium", q: "How many Disney theme parks are there around the world?", a: 12, type: "ratio", unit: "parks",
        fact: "12 parks across six resorts: Florida, California, Tokyo, Paris, Hong Kong and Shanghai. 🏰" },
      { level: "Medium", q: "How old was Walt Disney when Mickey Mouse made his big screen debut in 1928?", a: 26, type: "ratio", unit: "years old",
        fact: "26. Walt also did Mickey's voice himself until 1947. 🐭" },
      { level: "Medium-hard", q: "Lightning McQueen's race number in Cars is a secret nod to the year Toy Story came out. What number is painted on his car?", a: 95, type: "ratio", unit: "",
        fact: "95, for 1995, the year Toy Story came out. It was almost 57, the birth year of director John Lasseter. 🏎️" },
      { level: "Hard", q: "Toy Story 3 was the first animated movie ever to pass a big box office milestone. How much did it make worldwide, in millions of dollars?", a: 1067, type: "ratio", unit: "million dollars",
        fact: "About $1,067 million, just over a billion dollars. It was the first animated movie to pass the billion-dollar mark. 🤠" }
    ]
  },
  "2026-10-17": {
    rebus: {
      tiles: [{ e: "🧠" }, { e: "⛈️" }],
      alt: "Rebus: a brain, plus a thunderstorm",
      answers: ["brainstorm", "brainstorms", "brainstorming"],
      display: "Brainstorm",
      hint: "One word for coming up with lots of ideas. A thinking organ, plus wild weather."
    },
    theme: "The Human Body",
    hype: ["Big brain energy!", "Genius!", "Nailed it, Einstein!"],
    oof: ["Brain freeze.", "Funny bone.", "Skipped a beat."],
    snippet: "On this day in 1933, <strong>Albert Einstein</strong> arrived in America to start a new life. His brain was so famous that after he died, a doctor kept it to study. So today is all about the human body.",
    questions: [
      { level: "Easy", q: "How many teeth does an adult have, counting wisdom teeth?", a: 32, type: "ratio", unit: "teeth",
        fact: "32, including 4 wisdom teeth. Kids have just 20 baby teeth. 🦷" },
      { level: "Easy-medium", q: "How many bones are in the adult human body?", a: 206, type: "ratio", unit: "bones",
        fact: "206. Babies are born with about 270, and some fuse together as they grow. 🦴" },
      { level: "Medium", q: "About how many pounds does an adult human brain weigh?", a: 3, type: "ratio", unit: "pounds",
        fact: "About 3 pounds. Einstein's weighed about 2.7, a little under average. 🧠" },
      { level: "Medium-hard", q: "The oldest person ever recorded was a French woman named Jeanne Calment. How old did she live to be?", a: 122, type: "ratio", unit: "years old",
        fact: "122 years and 164 days. She kept riding her bicycle until she turned 100. 🚲" },
      { level: "Hard", q: "About how many times does your heart beat in one day?", a: 100000, type: "ratio", unit: "beats",
        fact: "About 100,000 beats a day, or around 3 billion over a lifetime. ❤️" }
    ]
  },
  "2026-10-18": {
    rebus: {
      tiles: [{ e: "🧊" }, { e: "📦" }],
      alt: "Rebus: an ice cube, plus a cardboard box",
      answers: ["icebox", "iceboxes", "icechest"],
      display: "Icebox",
      hint: "One word: an old name for a fridge, and what critics called Alaska. Frozen water, plus a container."
    },
    theme: "The 50 States",
    hype: ["Coast to coast!", "State champion!", "All-American!"],
    oof: ["Lost on the map.", "Wrong turn at Albuquerque.", "Missed the exit."],
    snippet: "On this day in 1867, the US officially took over <strong>Alaska</strong>, bought from Russia. Critics called it a frozen waste of money. So today is all about the 50 states.",
    questions: [
      { level: "Easy", q: "How many US states touch the Pacific Ocean?", a: 5, type: "ratio", unit: "states",
        fact: "5: Washington, Oregon, California, Alaska and Hawaii. 🌊" },
      { level: "Easy-medium", q: "How many US states share a border with Canada?", a: 13, type: "ratio", unit: "states",
        fact: "13, from Alaska and Washington all the way to Maine. 🍁" },
      { level: "Medium", q: "How much did the US pay Russia for Alaska, in millions of dollars?", a: 7.2, type: "ratio", unit: "million dollars",
        fact: "$7.2 million, which works out to about 2 cents an acre. 💰" },
      { level: "Medium-hard", q: "Alaska is the biggest state by far. About how many times bigger is it than Texas?", a: 2.5, type: "ratio", unit: "times bigger",
        fact: "About 2.5 times: roughly 665,000 square miles to Texas's 269,000. 🐻" },
      { level: "Hard", q: "How many national parks does the United States have?", a: 63, type: "ratio", unit: "national parks",
        fact: "63, and California has the most with 9. 🏞️" }
    ]
  },
  "2026-10-19": {
    rebus: {
      tiles: [{ e: "🐂" }, { e: "🛒" }],
      alt: "Rebus: a bull, plus a shopping cart",
      answers: ["bullmarket", "bullmarkets"],
      display: "Bull Market",
      hint: "Two words for when stocks keep going up. A big horned animal, plus where you shop for groceries."
    },
    theme: "Money",
    hype: ["Cha-ching!", "Money in the bank!", "Jackpot!"],
    oof: ["Bankrupt.", "Overdrawn.", "Two cents short."],
    snippet: "On this day in 1987, the stock market had its worst day ever, a crash known as <strong>Black Monday</strong>. So today is all about money.",
    questions: [
      { level: "Easy", q: "In Monopoly, how much money do you collect when you pass Go?", a: 200, type: "ratio", unit: "dollars",
        fact: "$200 every time. Each player starts the game with $1,500. 🎩" },
      { level: "Easy-medium", q: "How many quarters come in a standard bank roll?", a: 40, type: "ratio", unit: "quarters",
        fact: "40 quarters, so a roll is worth $10. 🪙" },
      { level: "Medium", q: "Counting old bills that are no longer made, how many different dollar amounts has the US ever printed bills in, from $1 up?", a: 12, type: "ratio", unit: "amounts",
        fact: "12, from $1 all the way to $100,000. The big bills were last printed in 1945, and the $100,000 one was only ever used between banks. 💵" },
      { level: "Medium-hard", q: "How many European countries use the euro as their money?", a: 21, type: "ratio", unit: "countries",
        fact: "21. Bulgaria became the newest member in January 2026. 💶" },
      { level: "Hard", q: "In 2010, a programmer made the first known purchase with bitcoin: two pizzas. How many bitcoins did he pay?", a: 10000, type: "ratio", unit: "bitcoins",
        fact: "10,000 bitcoins, on May 22, 2010. Fans now celebrate it every year as Bitcoin Pizza Day. 🍕" }
    ]
  },
  "2026-10-20": {
    rebus: {
      tiles: [{ e: "📖" }, { e: "🪱" }],
      alt: "Rebus: an open book, plus a worm",
      answers: ["bookworm", "bookworms", "bookwurm"],
      display: "Bookworm",
      hint: "One word for someone who loves to read. Something you read, plus a wiggly creature."
    },
    theme: "Books",
    hype: ["Page turner!", "By the book!", "A real bookworm!"],
    oof: ["Lost the plot.", "Back to the library.", "Plot twist."],
    snippet: "On this day in 1955, <strong>The Return of the King</strong> was published, finishing The Lord of the Rings. So today is all about books.",
    questions: [
      { level: "Easy", q: "How many books are in The Chronicles of Narnia?", a: 7, type: "ratio", unit: "books",
        fact: "7, starting with The Lion, the Witch and the Wardrobe in 1950. 🦁" },
      { level: "Easy-medium", q: "Dr. Seuss wrote Green Eggs and Ham on a bet that he couldn't write a book using only a small number of different words. How many words?", a: 50, type: "ratio", unit: "words",
        fact: "50 words, on a $50 bet with his editor. Seuss won. 🥚" },
      { level: "Medium", q: "In The Hobbit, Bilbo sets off on an adventure with a band of dwarves. How many dwarves?", a: 13, type: "ratio", unit: "dwarves",
        fact: "13 dwarves, led by Thorin Oakenshield. Not to be confused with Snow White's seven. ⛏️" },
      { level: "Medium-hard", q: "Agatha Christie is the best-selling novelist of all time. How many detective novels did she write?", a: 66, type: "ratio", unit: "novels",
        fact: "66 detective novels, plus 14 collections of short stories. Her books have sold more than two billion copies. 🔍" },
      { level: "Hard", q: "The most overdue library book ever was finally returned to a college in England. How many years late was it?", a: 288, type: "ratio", unit: "years",
        fact: "288 years. It was borrowed around 1667 and returned in the 1950s, and the college charged no late fee. 📚" }
    ]
  },
  "2026-10-21": {
    rebus: {
      tiles: [{ e: "⭐" }, { e: "🌃" }],
      alt: "Rebus: a star, plus a city at night",
      answers: ["starrynight", "thestarrynight", "starrynights", "starnight", "starrysky", "starrynite"],
      display: "The Starry Night",
      hint: "A famous Van Gogh painting. What twinkles in the sky, plus when you can see them."
    },
    theme: "Art",
    hype: ["Masterpiece!", "Picture perfect!", "Frame that one!"],
    oof: ["Back to the drawing board.", "Smudged it.", "Paint by wrong numbers."],
    snippet: "On this day in 1959, the <strong>Guggenheim Museum</strong> opened in New York: a giant white spiral where you walk up a ramp to see the art. So today is all about art.",
    questions: [
      { level: "Easy", q: "The very first box of Crayola crayons came out in 1903. How many crayons were in it?", a: 8, type: "ratio", unit: "crayons",
        fact: "8: red, orange, yellow, green, blue, violet, brown and black. The box cost a nickel. 🖍️" },
      { level: "Easy-medium", q: "The Mona Lisa is famously small in person. How tall is it, in inches?", a: 30, type: "ratio", unit: "inches",
        fact: "About 30 inches tall and 21 wide, smaller than most TVs. She hangs behind bulletproof glass at the Louvre. 🖼️" },
      { level: "Medium", q: "Vincent van Gogh couldn't afford models, so he often painted himself. How many self-portraits did he paint?", a: 35, type: "ratio", unit: "self-portraits",
        fact: "35 painted self-portraits survive, and 27 of them were made in just two years in Paris. 🪞" },
      { level: "Medium-hard", q: "Michelangelo spent years painting the Sistine Chapel ceiling. How many years did it take?", a: 4, type: "ratio", unit: "years",
        fact: "4 years, from 1508 to 1512. He painted standing on scaffolding with his head tilted back, not lying down like the legend says. 🎨" },
      { level: "Hard", q: "The Louvre is the biggest art museum in the world. How many works of art does it have on display?", a: 35000, type: "ratio", unit: "works of art",
        fact: "Roughly 35,000, and that's only a small slice of its collection of more than 380,000 objects. 🏛️" }
    ]
  },
  "2026-10-22": {
    rebus: {
      tiles: [{ e: "🪨" }, { e: "🌟" }],
      alt: "Rebus: a rock, plus a shining star",
      answers: ["rockstar", "rockstars", "rocknroll", "rockandroll"],
      display: "Rock Star",
      hint: "A famous musician. A big stone, plus something that twinkles."
    },
    theme: "Music",
    hype: ["Encore!", "Pitch perfect!", "Rock on!"],
    oof: ["Off key.", "Wrong note.", "Tone deaf."],
    snippet: "On this day in 1883, the <strong>Metropolitan Opera</strong> opened in New York with a performance of Faust. So today is all about music.",
    questions: [
      { level: "Easy", q: "How many keys are on a standard piano?", a: 88, type: "ratio", unit: "keys",
        fact: "88: 52 white and 36 black, covering just over seven octaves. 🎹" },
      { level: "Easy-medium", q: "Mozart wrote music that's still famous more than 200 years later, but he died young. How old was he?", a: 35, type: "ratio", unit: "years old",
        fact: "35. He was born in 1756 and died in 1791, after writing more than 600 pieces of music. 🎼" },
      { level: "Medium", q: "The Beatles hold the record for the most #1 hits on the Billboard Hot 100. How many #1 hits did they have?", a: 20, type: "ratio", unit: "#1 hits",
        fact: "20, from I Want to Hold Your Hand in 1964 to The Long and Winding Road in 1970. Mariah Carey is right behind with 19. 🪲" },
      { level: "Medium-hard", q: "Taylor Swift holds the record for the most Album of the Year wins at the Grammys. How many has she won?", a: 4, type: "ratio", unit: "wins",
        fact: "4: Fearless, 1989, Folklore and Midnights. No other artist has won more than three. 🏆" },
      { level: "Hard", q: "Today's opera house at Lincoln Center is one of the biggest in the world. How many seats does it have?", a: 3794, type: "ratio", unit: "seats",
        fact: "3,794 seats, plus about 245 spots for people standing. Its crystal chandeliers rise up to the ceiling just before every show. 🎭" }
    ]
  },
  "2026-10-23": {
    rebus: {
      tiles: [{ e: "🎩" }, { e: "🪄" }],
      alt: "Rebus: a top hat, plus a magic wand",
      answers: ["hattrick", "hattricks", "hattrik"],
      display: "Hat Trick",
      hint: "Three goals in one game. Something you wear on your head, plus what a magician does."
    },
    theme: "Soccer",
    hype: ["GOAL!", "Top corner!", "Hat trick hero!"],
    oof: ["Red card.", "Own goal.", "Wide of the post."],
    snippet: "On this day in 1940, <strong>Pelé</strong> was born in Brazil. He grew up to be one of the greatest soccer players ever. So today is all about soccer.",
    questions: [
      { level: "Easy", q: "How many players does each team have on the field in a soccer game?", a: 11, type: "ratio", unit: "players",
        fact: "11, including the goalkeeper. 🧤" },
      { level: "Easy-medium", q: "This summer's World Cup in North America was the biggest ever. How many teams played in it?", a: 48, type: "ratio", unit: "teams",
        fact: "48 teams, up from 32, playing 104 matches across the US, Canada and Mexico. 🌎" },
      { level: "Medium", q: "Pelé is the only player ever to win a certain number of World Cups. How many did he win?", a: 3, type: "ratio", unit: "World Cups",
        fact: "3: in 1958, 1962 and 1970. He was just 17 at his first one. 🏆" },
      { level: "Medium-hard", q: "The Ballon d'Or is the award for the best soccer player in the world. Lionel Messi has won it a record number of times. How many?", a: 8, type: "ratio", unit: "wins",
        fact: "8, from 2009 to 2023. Cristiano Ronaldo is next with 5. 🐐" },
      { level: "Hard", q: "When David Beckham moved to the LA Galaxy in 2007, his five-year deal was billed as the biggest in sports history. How much was it worth, in millions of dollars?", a: 250, type: "ratio", unit: "million dollars",
        fact: "About $250 million, counting his salary and sponsorships. The MLS rule that lets teams sign big stars is still nicknamed the Beckham Rule. ⭐" }
    ]
  },
  "2026-10-25": {
    rebus: {
      tiles: [{ e: "🔴" }, { e: "👁️" }],
      alt: "Rebus: a red circle, plus an eye",
      answers: ["redeye", "redeyes", "redeyeflight", "redi"],
      display: "Red-Eye",
      hint: "An overnight flight. A color, plus what you see with."
    },
    theme: "Flying",
    hype: ["Smooth landing!", "Cleared for takeoff!", "First class!"],
    oof: ["Turbulence.", "Flight delayed.", "Lost luggage."],
    snippet: "On this day in 2007, the <strong>Airbus A380</strong>, the biggest passenger plane ever built, carried its first passengers, from Singapore to Sydney. So today is all about flying.",
    questions: [
      { level: "Easy", q: "How many engines does a Boeing 747 jumbo jet have?", a: 4, type: "ratio", unit: "engines",
        fact: "4 engines. Newer long-haul jets like the Boeing 787 fly just as far with only 2. 🛫" },
      { level: "Easy-medium", q: "The Wright brothers made the first airplane flight in 1903. How many seconds did it last?", a: 12, type: "ratio", unit: "seconds",
        fact: "12 seconds, covering 120 feet. That's shorter than the wingspan of a Boeing 747. 🛩️" },
      { level: "Medium", q: "The longest nonstop flight in the world goes from New York to Singapore. How many hours does it take?", a: 19, type: "ratio", unit: "hours",
        fact: "About 19 hours (18 hours and 40 minutes on a typical day), covering roughly 9,500 miles. 🌏" },
      { level: "Medium-hard", q: "The Airbus A380 is the biggest passenger plane in the world. How many passengers is it allowed to carry, at most?", a: 853, type: "ratio", unit: "passengers",
        fact: "853 is the safety limit. Most airlines fit about 500 seats, and some even put showers on board. 🚿" },
      { level: "Hard", q: "In the 1980s, American Airlines' boss found a sneaky way to save money: take one olive out of every salad served to passengers. Nobody noticed. How much did it save the airline each year, in dollars?", a: 40000, type: "ratio", unit: "dollars",
        fact: "$40,000 a year. The boss, Bob Crandall, was famous for hunting down savings like this. 🫒" }
    ]
  },
  "2026-10-26": {
    rebus: {
      tiles: [{ e: "🐄" }, { e: "👦" }],
      alt: "Rebus: a cow, plus a boy",
      answers: ["cowboy", "cowboys", "cowkid", "cowgirl"],
      display: "Cowboy",
      hint: "A rancher on horseback. A farm animal, plus a kid."
    },
    theme: "The Wild West",
    hype: ["Yeehaw!", "Fastest draw in the West!", "Bullseye, partner!"],
    oof: ["Bit the dust.", "Back to the ranch.", "Missed by a mile, partner."],
    snippet: "On this day in 1881, Wyatt Earp and Doc Holliday faced off against a gang of outlaws at the <strong>O.K. Corral</strong> in Tombstone, Arizona. So today is all about the Wild West.",
    questions: [
      { level: "Easy", q: "Cowboys wore a famous big hat named after how much it could supposedly hold. How many gallons?", a: 10, type: "ratio", unit: "gallons",
        fact: "10 gallons, supposedly. It really holds less than one, and the name may come from a Spanish word for the braid around the hat. 🤠" },
      { level: "Easy-medium", q: "The Gunfight at the O.K. Corral is the most famous shootout in history, but it was over fast. How many seconds did it last?", a: 30, type: "ratio", unit: "seconds",
        fact: "About 30 seconds, with about 30 shots fired. 🔫" },
      { level: "Medium", q: "Before the telegraph, the Pony Express raced mail across the country on horseback. How many days did a letter take from Missouri to California?", a: 10, type: "ratio", unit: "days",
        fact: "About 10 days. The Pony Express shut down on October 26, 1861, exactly 20 years before the O.K. Corral. 🐎" },
      { level: "Medium-hard", q: "Pioneers walked the Oregon Trail beside their covered wagons. How long was it, in miles?", a: 2170, type: "ratio", unit: "miles",
        fact: "About 2,170 miles, from Missouri to Oregon. The trip took four to six months. 🐂" },
      { level: "Hard", q: "Wyatt Earp survived the O.K. Corral and lived a long life. How old was he when he died?", a: 80, type: "ratio", unit: "years old",
        fact: "80. He lived until 1929 and died in Los Angeles, just as Hollywood was making movies about the Wild West. 🎬" }
    ]
  },
  "2026-10-27": {
    rebus: {
      tiles: [{ e: "🎮" }, { e: "🌙" }],
      alt: "Rebus: a game controller, plus the moon at night",
      answers: ["gamenight", "gamenights", "gamingnight", "videogamenight", "gamesnight"],
      display: "Game Night",
      hint: "When friends get together to play. Something you play, plus when the sun goes down."
    },
    theme: "Toys and Games",
    hype: ["Toy-rrific!", "Game on!", "You win!"],
    oof: ["Game over.", "Batteries not included.", "Back in the box."],
    snippet: "On this day in 1858, <strong>Theodore Roosevelt</strong> was born. Years later, a famous stuffed animal was named after him: the teddy bear. So today is all about toys and games.",
    questions: [
      { level: "Easy", q: "How many hippos are in a game of Hungry Hungry Hippos?", a: 4, type: "ratio", unit: "hippos",
        fact: "4 hippos, one for each player, all chomping for the same marbles. 🦛" },
      { level: "Easy-medium", q: "How many wooden blocks come in a standard Jenga set?", a: 54, type: "ratio", unit: "blocks",
        fact: "54 blocks, stacked 18 levels high with three blocks on each level. 🧱" },
      { level: "Medium", q: "Add up every dot on a pair of dice. How many dots are there in total?", a: 42, type: "ratio", unit: "dots",
        fact: "42. Each die has 21 dots, and opposite sides always add up to 7. 🎲" },
      { level: "Medium-hard", q: "How many letter tiles come in a standard game of Scrabble?", a: 100, type: "ratio", unit: "tiles",
        fact: "100 tiles, including 2 blanks. E is the most common letter, on 12 tiles. 🔤" },
      { level: "Hard", q: "In 2024, a rare prototype Boba Fett action figure from Star Wars became the most expensive toy ever sold. How much did it go for, in dollars?", a: 1340000, type: "ratio", unit: "dollars",
        fact: "About $1.34 million, for a 1979 rocket-firing version that never made it to store shelves. 🚀" }
    ]
  },
  "2026-10-28": {
    rebus: {
      tiles: [{ e: "📮" }, { e: "🃏" }],
      alt: "Rebus: a mailbox, plus a playing card",
      answers: ["postcard", "postcards", "mailcard"],
      display: "Postcard",
      hint: "What you mail home from a trip. A mailbox, plus a playing card."
    },
    theme: "Landmarks",
    hype: ["Postcard perfect!", "A real wonder!", "Landmark guess!"],
    oof: ["Wrong turn.", "Tourist trap.", "Lost without a map."],
    snippet: "On this day in 1886, the <strong>Statue of Liberty</strong> was dedicated in New York Harbor, a gift from the people of France. So today is all about famous landmarks.",
    questions: [
      { level: "Easy", q: "How many spikes stick out of the Statue of Liberty's crown?", a: 7, type: "ratio", unit: "spikes",
        fact: "7 spikes. They're often said to stand for the seven continents and the seven seas. 👑" },
      { level: "Easy-medium", q: "The presidents carved into Mount Rushmore are huge. How tall is each face, in feet?", a: 60, type: "ratio", unit: "feet",
        fact: "About 60 feet, as tall as a six-story building. The carving took 14 years. 🗿" },
      { level: "Medium", q: "The Empire State Building went up incredibly fast. How many days did it take to build?", a: 410, type: "ratio", unit: "days",
        fact: "410 days, about 13 and a half months. At its fastest, it rose more than four floors a week. 🏙️" },
      { level: "Medium-hard", q: "Big Ben's clock in London is giant. How long is its minute hand, in feet?", a: 14, type: "ratio", unit: "feet",
        fact: "Almost 14 feet, about as long as a car. 🕰️" },
      { level: "Hard", q: "Counting all its branches, how long is the Great Wall of China, in miles?", a: 13171, type: "ratio", unit: "miles",
        fact: "About 13,171 miles, according to a 2012 survey. That's more than half the distance around the Earth. 🧱" }
    ]
  },
  "2026-10-29": {
    rebus: {
      tiles: [{ e: "🏄" }, { e: "🕸️" }],
      alt: "Rebus: a surfer, plus a spider web",
      answers: ["surftheweb", "surfingtheweb", "websurfing", "websurf", "surfweb", "surftheinternet", "surfingtheinternet"],
      display: "Surf the Web",
      hint: "Three words for browsing online. What you do on a wave, plus what a spider spins."
    },
    theme: "The Internet",
    hype: ["Going viral!", "Full Wi-Fi!", "Logged in!"],
    oof: ["404: not found.", "Connection lost.", "Buffering."],
    snippet: "On this day in 1969, a computer at UCLA sent the very first message over <strong>ARPANET</strong>, the network that grew into the internet. It crashed partway through. So today is all about the internet.",
    questions: [
      { level: "Easy", q: "Google's logo uses a few different colors. How many?", a: 4, type: "ratio", unit: "colors",
        fact: "4: blue, red, yellow and green. Blue and red each show up twice. 🔎" },
      { level: "Easy-medium", q: "When Twitter launched, how many characters could a tweet have?", a: 140, type: "ratio", unit: "characters",
        fact: "140, so a tweet and a username could fit inside one 160-character text message. The limit doubled to 280 in 2017. 🐦" },
      { level: "Medium", q: "In what year was the first video posted to YouTube?", a: 2005, type: "year", unit: "year",
        fact: "2005. Co-founder Jawed Karim posted it on April 23. 📹" },
      { level: "Medium-hard", q: "That first YouTube video, called Me at the Zoo, was very short. How long was it, in seconds?", a: 19, type: "ratio", unit: "seconds",
        fact: "19 seconds. He stands in front of the San Diego Zoo elephants and talks about their really long trunks. 🐘" },
      { level: "Hard", q: "About how many people around the world use the internet, in billions?", a: 6, type: "ratio", unit: "billion people",
        fact: "About 6 billion, roughly 3 out of every 4 people on Earth. 🌍" }
    ]
  },
  "2026-10-30": {
    rebus: {
      tiles: [{ e: "🌴" }, { e: "🏋️" }],
      alt: "Rebus: a palm tree, plus a weightlifter",
      answers: ["junglegym", "junglegyms", "junglejim", "junglejims"],
      display: "Jungle Gym",
      hint: "Something kids climb on at the playground. A wild, leafy place, plus where you lift weights."
    },
    theme: "The Jungle",
    hype: ["King of the jungle!", "Float like a butterfly!", "Swinging through the trees!"],
    oof: ["Lost in the jungle.", "Quicksand.", "Down for the count."],
    snippet: "On this day in 1974, Muhammad Ali beat George Foreman in Zaire in a famous fight called <strong>The Rumble in the Jungle</strong>. So today is all about the jungle.",
    questions: [
      { level: "Easy", q: "How many legs does a tarantula have?", a: 8, type: "ratio", unit: "legs",
        fact: "8 legs. 🕷️" },
      { level: "Easy-medium", q: "A big adult male gorilla, called a silverback, weighs about how many pounds?", a: 400, type: "ratio", unit: "pounds",
        fact: "About 400 pounds. That's what the National Zoo's silverback, Baraka, weighs. 🦍" },
      { level: "Medium", q: "Rainforests are packed with life. What percent of Earth's land do they cover?", a: 6, type: "ratio", unit: "percent",
        fact: "About 6 percent, yet rainforests hold more than half of the world's plant and animal species. 🌳" },
      { level: "Medium-hard", q: "The golden poison frog is one of the deadliest animals on Earth. One frog carries enough poison to kill how many adult people?", a: 10, type: "ratio", unit: "people",
        fact: "About 10 people, from a frog only about 2 inches long. 🐸" },
      { level: "Hard", q: "How long is the Amazon River, in miles?", a: 4000, type: "ratio", unit: "miles",
        fact: "At least 4,000 miles, longer than a drive across the whole US. 🛶" }
    ]
  },
  "2026-10-31": {
    rebus: {
      tiles: [{ e: "🍬" }, { e: "🌽" }],
      alt: "Rebus: a wrapped candy, plus an ear of corn",
      answers: ["candycorn", "candycorns", "candycorne"],
      display: "Candy Corn",
      hint: "A striped Halloween sweet. A piece of candy, plus a vegetable on the cob."
    },
    theme: "Halloween",
    hype: ["Spooktacular!", "Fang-tastic!", "Treat!"],
    oof: ["Trick!", "Boo.", "Scared stiff."],
    snippet: "On this day in 1926, exactly 100 years ago, the great escape artist <strong>Harry Houdini</strong> died. For years after, his wife held a séance every Halloween to try to reach him. So today is all about Halloween.",
    questions: [
      { level: "Easy", q: "How many witch sisters cause chaos in the movie Hocus Pocus?", a: 3, type: "ratio", unit: "sisters",
        fact: "3: Winifred, Mary and Sarah Sanderson. 🧹" },
      { level: "Easy-medium", q: "Houdini died young, on Halloween. How old was he?", a: 52, type: "ratio", unit: "years old",
        fact: "52. He was born in Budapest, Hungary, and became the most famous escape artist ever. ⛓️" },
      { level: "Medium", q: "Michael Jackson's Thriller video was more like a mini movie than a music video. How many minutes long is it?", a: 14, type: "ratio", unit: "minutes",
        fact: "Almost 14 minutes (13:42), packed with werewolves, zombies and that famous dance. 🧟" },
      { level: "Medium-hard", q: "Thriller cost a fortune to make for a music video back in 1983. How much did it cost, in dollars?", a: 500000, type: "ratio", unit: "dollars",
        fact: "About $500,000, unheard of for a music video back then. It became the first music video picked for the National Film Registry. 🕺" },
      { level: "Hard", q: "This month, a grower in Rhode Island smashed the world record for the heaviest pumpkin. How much did it weigh, in pounds?", a: 3156, type: "ratio", unit: "pounds",
        fact: "3,156 pounds, the first pumpkin ever to top 3,000. Guinness still has to make it official. 🎃" }
    ]
  },
  "2026-11-01": {
    rebus: {
      tiles: [{ e: "🐴" }, { e: "👟" }],
      alt: "Rebus: a horse, plus a shoe",
      answers: ["horseshoe", "horseshoes", "horseshoo"],
      display: "Horseshoe",
      hint: "A lucky U-shaped piece of metal. The animal, plus something you wear on your foot."
    },
    theme: "Horses",
    hype: ["Giddy up!", "Photo finish!", "Straight from the horse's mouth!"],
    oof: ["Neigh.", "Hold your horses.", "Back to the stable."],
    snippet: "On this day in 1938, the underdog <strong>Seabiscuit</strong> raced the champion War Admiral head to head, and much of the country stopped to listen on the radio. So today is all about horses.",
    questions: [
      { level: "Easy", q: "How many horseshoes does a horse usually wear?", a: 4, type: "ratio", unit: "horseshoes",
        fact: "4, one on each hoof. Hanging one over a door is said to bring good luck. 🍀" },
      { level: "Easy-medium", q: "At most, how many horses can run in the Kentucky Derby?", a: 20, type: "ratio", unit: "horses",
        fact: "20 horses, which makes the start a crowded scramble. The Derby is nicknamed the Run for the Roses. 🌹" },
      { level: "Medium", q: "Winning the Kentucky Derby, the Preakness and the Belmont in one year is horse racing's Triple Crown. How many horses have ever done it?", a: 13, type: "ratio", unit: "horses",
        fact: "13, from Sir Barton in 1919 to Justify in 2018. 🏆" },
      { level: "Medium-hard", q: "In 2004, fans packed Belmont Park to see if Smarty Jones could win the Triple Crown. It set the track's attendance record. How many people came?", a: 120139, type: "ratio", unit: "people",
        fact: "120,139 people. Smarty Jones lost by a length, so the long wait for a Triple Crown winner went on. 🏟️" },
      { level: "Hard", q: "After Secretariat's legendary Belmont Stakes win in 1973, thousands of fans never cashed their winning bets. They kept the tickets as souvenirs. How many tickets went uncashed?", a: 5617, type: "ratio", unit: "tickets",
        fact: "5,617 winning tickets. Secretariat won that day by a record 31 lengths. 🎟️" }
    ]
  },
  "2026-11-02": {
    rebus: {
      tiles: [{ e: "🌙" }, { e: "🚶" }],
      alt: "Rebus: a crescent moon, plus a person walking",
      answers: ["moonwalk", "moonwalks", "moonwalking", "moonwalker"],
      display: "Moonwalk",
      hint: "A famous dance move, and something astronauts did in 1969. Something in the night sky, plus a stroll."
    },
    theme: "Space",
    hype: ["Out of this world!", "Stellar!", "Houston, we have a winner!"],
    oof: ["Lost in space.", "Houston, we have a problem.", "Way off orbit."],
    snippet: "On this day in 2000, the first crew moved into the <strong>International Space Station</strong>. People have lived up there ever since. So today is all about space.",
    questions: [
      { level: "Easy", q: "How many planets are in our solar system?", a: 8, type: "ratio", unit: "planets",
        fact: "8, ever since Pluto was moved to the dwarf planet list in 2006. 🪐" },
      { level: "Easy-medium", q: "The International Space Station zooms around the Earth again and again. How many times does it go around in one day?", a: 16, type: "ratio", unit: "times",
        fact: "16 times a day, so the crew sees 16 sunrises and 16 sunsets every day. 🌅" },
      { level: "Medium", q: "Venus is the hottest planet, even hotter than Mercury. How hot is its surface, in degrees Fahrenheit?", a: 900, type: "ratio", unit: "°F",
        fact: "About 900°F, hot enough to melt lead. Its thick clouds trap the heat. 🔥" },
      { level: "Medium-hard", q: "How fast does the International Space Station travel, in miles per hour?", a: 17500, type: "ratio", unit: "mph",
        fact: "About 17,500 mph, roughly 5 miles every second. 🚀" },
      { level: "Hard", q: "A year is how long a planet takes to go around the Sun. How many Earth days long is a year on Mars?", a: 687, type: "ratio", unit: "days",
        fact: "687 days, almost two Earth years. 🔴" }
    ]
  },
  "2026-11-03": {
    rebus: {
      tiles: [{ e: "⌚" }, { e: "🐕" }],
      alt: "Rebus: a wristwatch, plus a dog",
      answers: ["watchdog", "watchdogs", "watchdawg"],
      display: "Watchdog",
      hint: "A dog that guards the house. Something you wear on your wrist, plus a pup."
    },
    theme: "Dogs",
    hype: ["Good boy!", "Top dog!", "Best in show!"],
    oof: ["Ruff.", "Bad dog.", "Barking up the wrong tree."],
    snippet: "On this day in 1957, a dog named <strong>Laika</strong> became the first animal ever to orbit the Earth. So today is all about dogs.",
    questions: [
      { level: "Easy", q: "People often say one dog year equals how many human years?", a: 7, type: "ratio", unit: "human years",
        fact: "7, but it's a myth. Dogs actually grow up fastest in their first year or two, then age more slowly. 🐕" },
      { level: "Easy-medium", q: "How many teeth does an adult dog have?", a: 42, type: "ratio", unit: "teeth",
        fact: "42, ten more than an adult person. 🦷" },
      { level: "Medium", q: "Greyhounds are the fastest dogs. How fast can they run, in miles per hour?", a: 43, type: "ratio", unit: "mph",
        fact: "At least 43 mph, fast enough to keep up with cars on a city street. 💨" },
      { level: "Medium-hard", q: "Clifford the Big Red Dog is famously huge. In the books and shows, he's usually drawn about how many feet tall?", a: 25, type: "ratio", unit: "feet",
        fact: "About 25 feet, though his size changes from book to book. He was a tiny puppy who grew big from being loved so much. ❤️" },
      { level: "Hard", q: "In what year did Scooby-Doo first appear on TV?", a: 1969, type: "year", unit: "year",
        fact: "1969, in Scooby-Doo, Where Are You! on CBS. 👻" }
    ]
  },
  "2026-11-04": {
    rebus: {
      tiles: [{ e: "🏖️" }, { e: "⛈️" }],
      alt: "Rebus: a sandy beach, plus a thunderstorm",
      answers: ["sandstorm", "sandstorms", "dusstorm", "duststorm"],
      display: "Sandstorm",
      hint: "A desert hazard. What a beach is made of, plus wild weather."
    },
    theme: "Ancient Egypt",
    hype: ["Pharaoh-nomenal!", "Fit for a pharaoh!", "Pure gold!"],
    oof: ["Cursed!", "Lost in the sand.", "Back to the tomb."],
    snippet: "On this day in 1922, archaeologist Howard Carter found the hidden steps to <strong>King Tut's tomb</strong>, sealed for more than 3,000 years. So today is all about ancient Egypt.",
    questions: [
      { level: "Easy", q: "How many great pyramids stand side by side at Giza?", a: 3, type: "ratio", unit: "pyramids",
        fact: "3, built for three kings. The biggest, the Great Pyramid, is the last of the Seven Wonders of the Ancient World still standing. 🔺" },
      { level: "Easy-medium", q: "The Great Pyramid is enormous. How many years did it take to build?", a: 20, type: "ratio", unit: "years",
        fact: "About 20 years, according to the Greek historian Herodotus, using around 2.3 million stone blocks. 🧱" },
      { level: "Medium", q: "King Tut became pharaoh as a boy and died young. About how old was he when he died?", a: 19, type: "ratio", unit: "years old",
        fact: "About 18 or 19. He had ruled Egypt for around ten years. 👑" },
      { level: "Medium-hard", q: "When it was finished, how tall was the Great Pyramid, in feet?", a: 482, type: "ratio", unit: "feet",
        fact: "About 482 feet. It was the tallest thing people had ever built for nearly 4,000 years. 📐" },
      { level: "Hard", q: "Making a mummy was a long job. How many days did the whole mummification process take?", a: 70, type: "ratio", unit: "days",
        fact: "70 days. Much of that time went to drying the body out with a natural salt called natron. 🧻" }
    ]
  },
  "2026-11-05": {
    rebus: {
      tiles: [{ e: "🔥" }, { e: "🍘" }],
      alt: "Rebus: a flame, plus a rice cracker",
      answers: ["firecracker", "firecrackers", "firecraker"],
      display: "Firecracker",
      hint: "Something that goes bang. A flame, plus a crunchy snack."
    },
    theme: "Fireworks",
    hype: ["Boom!", "Sparkling!", "Lit!"],
    oof: ["Fizzled.", "Dud.", "Up in smoke."],
    snippet: "On this day in 1605, a plot to blow up England's Parliament was foiled. Ever since, the British have marked every November 5th with bonfires and <strong>fireworks</strong>. So today is all about fireworks.",
    questions: [
      { level: "Easy", q: "This past Fourth of July, the US celebrated a big birthday. How many years old did it turn?", a: 250, type: "ratio", unit: "years old",
        fact: "250 years since the Declaration of Independence in 1776. 🇺🇸" },
      { level: "Easy-medium", q: "Sparklers look harmless, but they burn incredibly hot. How hot, in degrees Fahrenheit?", a: 2000, type: "ratio", unit: "°F",
        fact: "About 2,000°F, as hot as a blowtorch. That's why they're not toys for little kids. ✨" },
      { level: "Medium", q: "Almost every state lets people buy some kind of fireworks. How many states ban all of them?", a: 1, type: "ratio", unit: "",
        fact: "Just 1: Massachusetts. 🚫" },
      { level: "Medium-hard", q: "Macy's Fourth of July fireworks show in New York hit a big milestone this year. Which number show was it?", a: 50, type: "ratio", unit: "",
        fact: "The 50th, with 85,000 shells in 30 colors. 🎆" },
      { level: "Hard", q: "This July, Joey Chestnut won the famous Coney Island hot dog eating contest again. How many hot dogs did he eat in 10 minutes?", a: 66, type: "ratio", unit: "hot dogs",
        fact: "66 hot dogs and buns, for his 18th title. His record is 76. 🌭" }
    ]
  },
  "2026-11-06": {
    rebus: {
      tiles: [{ e: "👆" }, { e: "⬇️" }],
      alt: "Rebus: a pointing finger, plus a down arrow",
      answers: ["touchdown", "touchdowns", "touchdwn"],
      display: "Touchdown",
      hint: "Six points in football. What a finger does, plus the opposite of up."
    },
    theme: "Football",
    hype: ["Touchdown!", "Hail Mary!", "MVP!"],
    oof: ["Fumble.", "Flag on the play.", "Sacked."],
    snippet: "On this day in 1869, Rutgers beat Princeton in the very first <strong>college football</strong> game. So today is all about football.",
    questions: [
      { level: "Easy", q: "How many points is a touchdown worth?", a: 6, type: "ratio", unit: "points",
        fact: "6, plus a chance at 1 or 2 more right after. 🏈" },
      { level: "Easy-medium", q: "Counting both end zones, how long is a football field, in yards?", a: 120, type: "ratio", unit: "yards",
        fact: "120 yards: 100 for the field, plus 10 for each end zone. 📏" },
      { level: "Medium", q: "In that first college game in 1869, how many players did each team have on the field?", a: 25, type: "ratio", unit: "players",
        fact: "25 a side, and the game looked a lot more like soccer. Rutgers won 6 to 4. ⚽" },
      { level: "Medium-hard", q: "Tom Brady holds the record for the most Super Bowl wins by a player. How many?", a: 7, type: "ratio", unit: "Super Bowls",
        fact: "7, more than any NFL team has ever won. 💍" },
      { level: "Hard", q: "Super Bowl ads are famously pricey. How much did a 30-second ad cost this year, in millions of dollars?", a: 8, type: "ratio", unit: "million dollars",
        fact: "About $8 million on average, and a few went for more than $10 million. 📺" }
    ]
  },
  "2026-11-07": {
    rebus: {
      tiles: [{ e: "🧪" }, { e: "🧥" }],
      alt: "Rebus: a test tube, plus a coat",
      answers: ["labcoat", "labcoats", "labjacket", "testtubecoat"],
      display: "Lab Coat",
      hint: "What scientists wear. Something from a science lab, plus something that keeps you warm."
    },
    theme: "Science",
    hype: ["Eureka!", "Genius!", "Nobel-worthy!"],
    oof: ["Back to the lab.", "Failed experiment.", "Total meltdown."],
    snippet: "On this day in 1867, <strong>Marie Curie</strong> was born in Poland. She became one of the greatest scientists who ever lived. So today is all about science.",
    questions: [
      { level: "Easy", q: "Marie Curie was the first person to win more than one Nobel Prize. How many did she win?", a: 2, type: "ratio", unit: "Nobel Prizes",
        fact: "2: physics in 1903 and chemistry in 1911. ⚛️" },
      { level: "Easy-medium", q: "At sea level, what temperature does water boil at, in degrees Fahrenheit?", a: 212, type: "ratio", unit: "°F",
        fact: "212°F, or 100°C. High up on a mountain, water boils at a lower temperature. 🫖" },
      { level: "Medium", q: "How many elements are on the periodic table?", a: 118, type: "ratio", unit: "elements",
        fact: "118. The four newest got their names in 2016. 🧪" },
      { level: "Medium-hard", q: "A hummingbird's heart races when it flies. How many times can it beat in one minute?", a: 1200, type: "ratio", unit: "beats",
        fact: "Up to about 1,200 beats a minute when it's flying hard. Yours beats about 70. 🐦" },
      { level: "Hard", q: "We can't feel it, but the Earth is always spinning. How fast is the ground moving at the equator, in miles per hour?", a: 1000, type: "ratio", unit: "mph",
        fact: "About 1,000 mph. We don't feel it because everything around us moves right along with us. 🌍" }
    ]
  },
  "2026-11-08": {
    rebus: {
      tiles: [{ e: "🧠" }, { e: "🌊" }],
      alt: "Rebus: a brain, plus an ocean wave",
      answers: ["brainwave", "brainwaves", "brainwav"],
      display: "Brainwave",
      hint: "A sudden clever idea. What you think with, plus something rolling in from the ocean."
    },
    theme: "Inventions",
    hype: ["Brilliant!", "Patent pending!", "Lightbulb moment!"],
    oof: ["Short circuit.", "Needs more work.", "Out of order."],
    snippet: "On this day in 1895, Wilhelm Röntgen discovered <strong>X-rays</strong> by accident in his lab. So today is all about inventions.",
    questions: [
      { level: "Easy", q: "A classic yellow Post-it Note is a square. How many inches long is each side?", a: 3, type: "ratio", unit: "inches",
        fact: "3 inches. Post-its came from a glue that didn't stick very well. 📝" },
      { level: "Easy-medium", q: "QWERTY keyboards are named after their top row of letters. How many letters are in that top row?", a: 10, type: "ratio", unit: "letters",
        fact: "10: Q, W, E, R, T, Y, U, I, O and P. ⌨️" },
      { level: "Medium", q: "The very first YouTube video, \"Me at the zoo,\" was really short. How many seconds long is it?", a: 19, type: "ratio", unit: "seconds",
        fact: "19 seconds, filmed at the San Diego Zoo by one of YouTube's founders in 2005. 🐘" },
      { level: "Medium-hard", q: "Apple's very first computer, the Apple I, went on sale in 1976. How much did it cost, in dollars?", a: 666.66, type: "ratio", unit: "dollars",
        fact: "$666.66. Steve Wozniak said he just liked repeating digits. 🍎" },
      { level: "Hard", q: "Thomas Edison was the king of inventors. How many US patents did he hold?", a: 1093, type: "ratio", unit: "patents",
        fact: "1,093 US patents, including the phonograph and a long-lasting light bulb. 💡" }
    ]
  },
  "2026-11-09": {
    rebus: {
      tiles: [{ e: "🧱" }, { e: "🌷" }],
      alt: "Rebus: a brick wall, plus a flower",
      answers: ["wallflower", "wallflowers", "brickflower"],
      display: "Wallflower",
      hint: "A shy person at a party. A brick barrier, plus something that blooms."
    },
    theme: "Germany",
    hype: ["Wunderbar!", "Sehr gut!", "Prost!"],
    oof: ["Nein!", "Ach.", "Auf Wiedersehen."],
    snippet: "On this night in 1989, the <strong>Berlin Wall</strong> came down, and people from East and West Berlin climbed on top of it to celebrate together. So today is all about Germany.",
    questions: [
      { level: "Easy", q: "At Oktoberfest, beer comes in a giant glass mug. How many liters does it hold?", a: 1, type: "ratio", unit: "",
        fact: "1 liter, about a quart. Servers famously carry ten or more at once. 🍺" },
      { level: "Easy-medium", q: "The Berlin Wall split the city in two. How many years did it stand?", a: 28, type: "ratio", unit: "years",
        fact: "28 years, from 1961 to 1989. 🧱" },
      { level: "Medium", q: "The wall looped all the way around West Berlin. How long was it, in miles?", a: 96, type: "ratio", unit: "miles",
        fact: "About 96 miles. Small pieces of it now stand in museums all over the world. 🗺️" },
      { level: "Medium-hard", q: "Munich's Oktoberfest set a new attendance record this fall. How many people went, in millions?", a: 7.4, type: "ratio", unit: "million people",
        fact: "A record 7.4 million, who drank 6.7 million liters of beer in 16 days. 🥨" },
      { level: "Hard", q: "Germans take their bread seriously. How many different kinds of bread are listed in the country's official bread register?", a: 3200, type: "ratio", unit: "kinds of bread",
        fact: "More than 3,200, from dark rye to soft pretzel rolls. 🍞" }
    ]
  },
  "2026-11-10": {
    rebus: {
      tiles: [{ e: "🔍" }, { e: "🎉" }],
      alt: "Rebus: a magnifying glass, plus a party popper",
      answers: ["searchparty", "searchparties", "searchingparty", "searchcelebration", "lookparty", "findparty", "magnifyingparty"],
      display: "Search Party",
      hint: "A group sent out to find someone who is missing. Looking for something, plus a celebration."
    },
    theme: "Africa",
    hype: ["Roar-some!", "Safari so good!", "King of the savanna!"],
    oof: ["Lost in the Sahara.", "Wrong watering hole.", "Trampled by the herd."],
    snippet: "On this day in 1871, reporter <strong>Henry Stanley</strong> finally found the missing explorer David Livingstone in a lakeside town in East Africa, after months of leading a search party across the continent. His famous greeting: \"Dr. Livingstone, I presume?\" So today is all about Africa.",
    questions: [
      { level: "Easy", q: "Camels have carried people across the Sahara for centuries. How many humps does a Sahara camel have?", a: 1, type: "ratio", unit: "",
        fact: "Just 1. They're called dromedaries. The two-humped kind lives in Asia. 🐪" },
      { level: "Easy-medium", q: "The giraffe is the tallest animal on Earth. About how tall can a big male grow, in feet?", a: 18, type: "ratio", unit: "feet",
        fact: "About 18 feet. Its neck alone is longer than most people are tall. 🦒" },
      { level: "Medium", q: "How many countries are in Africa?", a: 54, type: "ratio", unit: "countries",
        fact: "54, by the United Nations' count. That's more than any other continent. 🌍" },
      { level: "Medium-hard", q: "Elephants are pregnant longer than any other mammal. How many months does an African elephant carry her baby?", a: 22, type: "ratio", unit: "months",
        fact: "22 months, which is nearly two years. 🐘" },
      { level: "Hard", q: "Mount Kilimanjaro is the tallest mountain in Africa. How tall is it, in feet?", a: 19341, type: "ratio", unit: "feet",
        fact: "19,341 feet. It's the tallest mountain in the world that stands all on its own. 🏔️" }
    ]
  },
  "2026-11-11": {
    rebus: {
      tiles: [{ e: "🚗" }, { e: "🎱" }],
      alt: "Rebus: a car, plus an eight ball",
      answers: ["carpool", "carpools", "carpooling", "carpooler"],
      display: "Carpool",
      hint: "Sharing a ride to work or school. Something you drive, plus a game played with a cue and an eight ball."
    },
    theme: "Road Trips",
    hype: ["Smooth cruising!", "Green lights all the way!", "Pedal to the metal!"],
    oof: ["Flat tire.", "Wrong exit.", "Out of gas."],
    snippet: "On this day exactly 100 years ago, <strong>Route 66</strong> was born. The highway from Chicago to the California coast became the most famous road in America. Happy 100th birthday to the Mother Road. So today is all about road trips.",
    questions: [
      { level: "Easy", q: "Big rig trucks are nicknamed for the number of wheels they roll on. How many wheels does a standard one have?", a: 18, type: "ratio", unit: "wheels",
        fact: "18. That's 10 on the truck up front and 8 on the trailer. 🚛" },
      { level: "Easy-medium", q: "Route 66 runs from Illinois to California. Counting those two, how many states does it pass through?", a: 8, type: "ratio", unit: "states",
        fact: "8: Illinois, Missouri, Kansas, Oklahoma, Texas, New Mexico, Arizona and California. Kansas gets just 13 miles of it. 🗺️" },
      { level: "Medium", q: "A century ago, Henry Ford's Model T put America on wheels. In 1925, how much did the cheapest new one cost, in dollars?", a: 260, type: "ratio", unit: "dollars",
        fact: "$260 for the basic two-seater, the lowest price the Model T ever hit. 🚗" },
      { level: "Medium-hard", q: "How long was Route 66 from end to end, in miles?", a: 2448, type: "ratio", unit: "miles",
        fact: "2,448 miles. When it opened, only 800 of them were paved. 🛣️" },
      { level: "Hard", q: "In 1903, a Vermont doctor bet $50 that he could drive a car all the way across America. Nobody had ever done it. How many days did the trip take him?", a: 63, type: "ratio", unit: "days",
        fact: "63 days, plus a few hours, from San Francisco to New York. He picked up a dog named Bud along the way, who rode in goggles. 🐶" }
    ]
  },
  "2026-11-12": {
    rebus: {
      tiles: [{ e: "🫠" }, { e: "🍲" }],
      alt: "Rebus: a melting face, plus a pot of food",
      answers: ["meltingpot", "meltingpots"],
      display: "Melting Pot",
      hint: "A place where people from all over the world mix together. What ice cream does on a hot day, plus what you cook soup in."
    },
    theme: "New York City",
    hype: ["Big Apple brilliant!", "You own this town!", "A true New Yorker!"],
    oof: ["Fuhgeddaboudit.", "Stuck in traffic.", "Missed the subway."],
    snippet: "On this day in 1954, <strong>Ellis Island</strong> closed its doors. For more than 60 years, it was the first stop in America for newcomers sailing into New York Harbor, the gateway to the great melting pot. So today is all about New York City.",
    questions: [
      { level: "Easy", q: "New York City is made up of boroughs, like Brooklyn and the Bronx. How many boroughs are there?", a: 5, type: "ratio", unit: "boroughs",
        fact: "5: Manhattan, Brooklyn, Queens, the Bronx and Staten Island. 🗽" },
      { level: "Easy-medium", q: "The Empire State Building was once the tallest building in the world. How many floors does it have?", a: 102, type: "ratio", unit: "floors",
        fact: "102 floors, with 1,860 steps if you skip the elevator. 🏙️" },
      { level: "Medium", q: "On New Year's Eve, a glittering ball slides down a pole high above Times Square. How many seconds does the drop take?", a: 60, type: "ratio", unit: "seconds",
        fact: "60 seconds. It starts at 11:59 PM and lands exactly at midnight. 🎆" },
      { level: "Medium-hard", q: "Central Park is a long green rectangle in the middle of Manhattan. How many city blocks long is it?", a: 51, type: "ratio", unit: "blocks",
        fact: "51 blocks, from 59th Street all the way up to 110th Street. 🌳" },
      { level: "Hard", q: "Yellow taxis are everywhere in New York, but the law caps how many there can be. How many yellow cabs is the city allowed?", a: 13587, type: "ratio", unit: "taxis",
        fact: "13,587, each with a metal medallion bolted to its hood. 🚕" }
    ]
  },
  "2026-11-13": {
    rebus: {
      tiles: [{ e: "🍀" }, { e: "🦆" }],
      alt: "Rebus: a four-leaf clover, plus a duck",
      answers: ["luckyduck", "luckyducks", "luckyducky"],
      display: "Lucky Duck",
      hint: "What you call someone who catches a happy break. A green good luck charm, plus a bird that quacks."
    },
    theme: "Luck",
    hype: ["Lucky you!", "Jackpot!", "You're on a roll!"],
    oof: ["Tough luck.", "Snake eyes.", "A black cat crossed your path."],
    snippet: "Today is <strong>Friday the 13th</strong>, the unluckiest day on the calendar, or so the superstition goes. Nobody knows for sure how the fear got started, but plenty of people still play it extra safe today. So today is all about luck.",
    questions: [
      { level: "Easy", q: "Most clovers have three leaves. How many leaves does a lucky one have?", a: 4, type: "ratio", unit: "leaves",
        fact: "4. Finding one is rare, which is exactly why it's lucky. 🍀" },
      { level: "Easy-medium", q: "Superstition says breaking a mirror brings bad luck. For how many years?", a: 7, type: "ratio", unit: "years",
        fact: "7 years. The idea goes back to the ancient Romans, who believed life renewed itself every seven years. 🪞" },
      { level: "Medium", q: "Every year has at least one Friday the 13th. What is the most a single year can have?", a: 3, type: "ratio", unit: "Friday the 13ths",
        fact: "3, and this year is one of them: February, March and today. 📅" },
      { level: "Medium-hard", q: "Lots of tall buildings are so nervous about the number 13 that they skip it. The elevator maker Otis once checked its tall buildings. What percent had no floor labeled 13?", a: 85, type: "ratio", unit: "percent",
        fact: "About 85 percent. The elevator buttons jump straight from 12 to 14. 🏢" },
      { level: "Hard", q: "A four-leaf clover is lucky, so more leaves must be luckier. What is the most leaves ever counted on a single clover?", a: 63, type: "ratio", unit: "leaves",
        fact: "63 leaves, a world record. A gardener in Japan spent more than ten years breeding it. ☘️" }
    ]
  },
  "2026-11-14": {
    rebus: {
      tiles: [{ e: "🐋" }, { e: "⌚" }],
      alt: "Rebus: a whale, plus a wristwatch",
      answers: ["whalewatch", "whalewatching", "whalewatcher", "whalewatchers", "whalewatches"],
      display: "Whale Watch",
      hint: "A boat trip to spot giants of the sea. The biggest animal in the ocean, plus what you wear on your wrist."
    },
    theme: "The Ocean",
    hype: ["Whale done!", "Making waves!", "Shore thing!"],
    oof: ["Lost at sea.", "Man overboard!", "Sunk like a stone."],
    snippet: "On this day in 1851, <strong>Moby-Dick</strong> hit American bookstores. Herman Melville's tale of a sea captain chasing a giant white whale flopped at first, and is now called one of the greatest novels ever written. So today is all about the ocean.",
    questions: [
      { level: "Easy", q: "How many arms does a classic starfish have?", a: 5, type: "ratio", unit: "arms",
        fact: "5, though some kinds of sea stars have 10, 20 or even 40. ⭐" },
      { level: "Easy-medium", q: "An octopus has eight arms and more than one heart. How many hearts?", a: 3, type: "ratio", unit: "hearts",
        fact: "3. Two pump blood through the gills, and one sends it around the rest of the body. 🐙" },
      { level: "Medium", q: "What percent of the Earth's surface is covered by ocean?", a: 71, type: "ratio", unit: "percent",
        fact: "About 71 percent. The ocean holds nearly all of the water on the planet. 🌊" },
      { level: "Medium-hard", q: "Surfers chase giant waves off the coast of Portugal. How tall was the biggest wave ever officially surfed, in feet?", a: 86, type: "ratio", unit: "feet",
        fact: "86 feet, about as tall as an eight-story building. Germany's Sebastian Steudtner rode it in 2020. 🏄" },
      { level: "Hard", q: "The deepest spot in the ocean is the Challenger Deep, in the Pacific. How deep is it, in feet?", a: 35876, type: "ratio", unit: "feet",
        fact: "About 35,876 feet, which is nearly 7 miles straight down. Mount Everest would fit with room to spare. 🤿" }
    ]
  },
  "2026-11-15": {
    rebus: {
      tiles: [{ e: "🥛" }, { e: "🤝" }],
      alt: "Rebus: a glass of milk, plus a handshake",
      answers: ["milkshake", "milkshakes"],
      display: "Milkshake",
      hint: "A thick, sweet drink you sip through a straw. What comes from a cow, plus what two people do when they meet."
    },
    theme: "Fast Food",
    hype: ["Chef's kiss!", "Supersized!", "Order up!"],
    oof: ["Wrong order.", "The ice cream machine is broken.", "Cold fries."],
    snippet: "On this day in 1969, Dave Thomas opened the very first <strong>Wendy's</strong> in Columbus, Ohio. He named it after his young daughter, made the burgers square, and served the Frosty, a shake so thick you eat it with a spoon. So today is all about fast food.",
    questions: [
      { level: "Easy", q: "How many inches does Subway claim to have in a Footlong?", a: 12, type: "ratio", unit: "inches",
        fact: "12 inches. In 2013, customers measured some at just 11 and took Subway to court. 🥪" },
      { level: "Easy-medium", q: "KFC's fried chicken recipe is a famous secret blend of herbs and spices. How many?", a: 11, type: "ratio", unit: "herbs and spices",
        fact: "11. The recipe is locked in a vault at KFC headquarters in Kentucky. 🍗" },
      { level: "Medium", q: "Wendy's is named after founder Dave Thomas's daughter. How old was she when the first one opened?", a: 8, type: "ratio", unit: "years old",
        fact: "8. Her real name is Melinda, and Wendy was her nickname. 👧" },
      { level: "Medium-hard", q: "When the McDonald brothers launched their fast food menu in 1948, how much did a hamburger cost, in cents?", a: 15, type: "ratio", unit: "cents",
        fact: "15 cents. A cheeseburger was 19 cents and fries were a dime. 🍟" },
      { level: "Hard", q: "How many calories are in a Big Mac?", a: 580, type: "ratio", unit: "calories",
        fact: "580 calories, by McDonald's own count in the US. 🍔" }
    ]
  },
  "2026-11-16": {
    rebus: {
      tiles: [{ e: "🔨" }, { e: "🦵" }],
      alt: "Rebus: a hammer, plus a leg",
      answers: ["breakaleg", "breakalegs"],
      display: "Break a Leg",
      hint: "How you wish an actor good luck. What a hammer can do, plus a body part."
    },
    theme: "Broadway",
    hype: ["Bravo!", "Standing ovation!", "Encore!"],
    oof: ["Stage fright.", "Forgot your lines.", "Curtains."],
    snippet: "On this day in 1959, <strong>The Sound of Music</strong> opened on Broadway, and the hills have been alive ever since. So today is all about Broadway.",
    questions: [
      { level: "Easy", q: "In The Sound of Music, how many von Trapp children does Maria look after?", a: 7, type: "ratio", unit: "children",
        fact: "7, from Liesl, who is 16 going on 17, down to little Gretl. 🎶" },
      { level: "Easy-medium", q: "How many Broadway theaters are there in New York City?", a: 41, type: "ratio", unit: "theaters",
        fact: "41, and only a few of them are actually on the street called Broadway. 🎭" },
      { level: "Medium", q: "Hamilton was the biggest Broadway hit in years. How many Tony Awards did it win?", a: 11, type: "ratio", unit: "Tony Awards",
        fact: "11, from a record 16 nominations. The Producers still holds the record for wins with 12. 🏆" },
      { level: "Medium-hard", q: "A theater has to be a certain size to count as Broadway. What is the smallest number of seats it can have?", a: 500, type: "ratio", unit: "seats",
        fact: "500 seats. Anything with 100 to 499 is called Off-Broadway. 💺" },
      { level: "Hard", q: "The Phantom of the Opera is the longest-running show in Broadway history. How many performances did it play?", a: 13981, type: "ratio", unit: "performances",
        fact: "13,981 performances over 35 years, from 1988 to 2023. 👻" }
    ]
  },
  "2026-11-17": {
    rebus: {
      tiles: [{ e: "👑" }, { e: "💎" }],
      alt: "Rebus: a crown, plus a gem",
      answers: ["crownjewels", "crownjewel"],
      display: "Crown Jewels",
      hint: "A royal family's most precious treasures. What a queen wears on her head, plus sparkly gems."
    },
    theme: "Kings and Queens",
    hype: ["Royally good!", "Fit for a queen!", "Crown that guess!"],
    oof: ["Off with your head!", "Back to the dungeon.", "Royally off."],
    snippet: "On this day in 1558, a 25-year-old princess became <strong>Queen Elizabeth I</strong> of England. She went on to become one of the most famous queens in history. So today is all about kings and queens.",
    questions: [
      { level: "Easy", q: "A deck of playing cards has kings and queens in every suit. How many kings and queens are there in total?", a: 8, type: "ratio", unit: "kings and queens",
        fact: "8: four kings and four queens, one of each for every suit. 🃏" },
      { level: "Easy-medium", q: "England's King Henry VIII is famous for getting married again and again. How many wives did he have?", a: 6, type: "ratio", unit: "wives",
        fact: "6. Queen Elizabeth I was the daughter of wife number two, Anne Boleyn. 💍" },
      { level: "Medium", q: "Queen Elizabeth II ruled longer than any other British king or queen. How many years was she queen?", a: 70, type: "ratio", unit: "years",
        fact: "70 years, from 1952 to 2022. 👑" },
      { level: "Medium-hard", q: "Queen Victoria had a big family. How many children did she have?", a: 9, type: "ratio", unit: "children",
        fact: "9 children. They married into so many royal families that she was nicknamed the grandmother of Europe. 👶" },
      { level: "Hard", q: "King Charles waited longer than anyone to take the British throne. How old was he when he became king?", a: 73, type: "ratio", unit: "years old",
        fact: "73, the oldest person ever to become Britain's king or queen. ⏳" }
    ]
  },
  "2026-11-18": {
    rebus: {
      tiles: [{ e: "🐭" }, { e: "🪤" }],
      alt: "Rebus: a mouse, plus a trap",
      answers: ["mousetrap", "mousetraps"],
      display: "Mousetrap",
      hint: "How you catch a tiny cheese thief. A small squeaky animal, plus something that snaps shut."
    },
    theme: "Disney",
    hype: ["Magical!", "A dream come true!", "Happily ever after!"],
    oof: ["Bibbidi-bobbidi-oops.", "Goofy guess.", "Grumpy would be grumpy."],
    snippet: "On this day, a cartoon called Steamboat Willie hit the big screen and made <strong>Mickey Mouse</strong> a star. Disney counts it as Mickey's birthday. So today is all about Disney.",
    questions: [
      { level: "Easy", q: "Counting his thumb, how many fingers does Mickey Mouse have on each hand?", a: 4, type: "ratio", unit: "fingers",
        fact: "4. Fewer fingers made him quicker and cheaper to draw. 🧤" },
      { level: "Easy-medium", q: "Snow White lives with seven dwarfs. How many of the seven have a beard?", a: 6, type: "ratio", unit: "dwarfs",
        fact: "6. Dopey is the only one without a beard. ⛏️" },
      { level: "Medium", q: "In Aladdin, how many wishes does the Genie grant?", a: 3, type: "ratio", unit: "wishes",
        fact: "3 wishes, with a few rules: no wishing for more wishes. 🧞" },
      { level: "Medium-hard", q: "Today is Mickey Mouse's birthday. How old is he turning?", a: 98, type: "ratio", unit: "years old",
        fact: "98. Steamboat Willie came out in 1928, so Mickey turns 100 in two years. 🎂" },
      { level: "Hard", q: "In what year did Disneyland first open its gates in California?", a: 1955, type: "year", unit: "year",
        fact: "1955. A ticket to get in on opening day cost one dollar. 🎢" }
    ]
  },
  "2026-11-19": {
    rebus: {
      tiles: [{ e: "🥇" }, { e: "👩" }],
      alt: "Rebus: a first place medal, plus a woman",
      answers: ["firstlady", "firstladies"],
      display: "First Lady",
      hint: "The president's wife. Where the winner finishes, plus a polite word for a woman."
    },
    theme: "Presidents",
    hype: ["Presidential!", "Landslide!", "Hail to the chief!"],
    oof: ["Vetoed.", "Recount!", "Lost the election."],
    snippet: "On this day in 1863, Abraham Lincoln gave the <strong>Gettysburg Address</strong>, one of the most famous speeches in American history. It took him about two minutes. So today is all about presidents.",
    questions: [
      { level: "Easy", q: "How many presidents are carved into Mount Rushmore?", a: 4, type: "ratio", unit: "presidents",
        fact: "4: Washington, Jefferson, Theodore Roosevelt and Lincoln. 🗿" },
      { level: "Easy-medium", q: "Lincoln's speech begins with the words \"Four score and seven years ago.\" How many years is that?", a: 87, type: "ratio", unit: "years",
        fact: "87. A score is 20, so four score and seven is 80 plus 7. That points back to 1776. 📜" },
      { level: "Medium", q: "Abraham Lincoln was the tallest president ever. How tall was he, in inches?", a: 76, type: "ratio", unit: "inches",
        fact: "76 inches, or 6 feet 4. His famous top hat made him look even taller. 🎩" },
      { level: "Medium-hard", q: "The Constitution says you must be a certain age to become president. How old do you have to be?", a: 35, type: "ratio", unit: "years old",
        fact: "35. The youngest president ever was Theodore Roosevelt, who took office at 42. 🎂" },
      { level: "Hard", q: "Counting each person only once, how many different people have been president of the United States?", a: 45, type: "ratio", unit: "people",
        fact: "45. The count of presidencies is two higher, because Grover Cleveland and Donald Trump each served two terms that were not back to back. 🇺🇸" }
    ]
  },
  "2026-11-20": {
    rebus: {
      tiles: [{ e: "🟩" }, { e: "⛰️" }],
      alt: "Rebus: a green square, plus a mountain",
      answers: ["greenmountain", "greenmountains"],
      display: "Green Mountain",
      hint: "A mountain range in New England. A color, plus a tall peak."
    },
    theme: "Vermont",
    hype: ["Mapletastic!", "Peak performance!", "Sweet as syrup!"],
    oof: ["Lost in the woods.", "Brain freeze.", "Snowed in."],
    snippet: "Today we're heading to <strong>Vermont</strong>, the Green Mountain State: home of maple syrup, covered bridges and Ben &amp; Jerry's ice cream. So today is all about Vermont.",
    questions: [
      { level: "Easy", q: "How many US states share a border with Vermont?", a: 3, type: "ratio", unit: "states",
        fact: "3: New York, New Hampshire and Massachusetts. To the north is Canada. 🗺️" },
      { level: "Easy-medium", q: "Ben and Jerry learned to make ice cream from a mail-order course. How much did the course cost, in dollars?", a: 5, type: "ratio", unit: "dollars",
        fact: "$5, from Penn State. They split the cost. 🍦" },
      { level: "Medium", q: "Calvin Coolidge was born in Plymouth Notch, Vermont. Which number president was he?", a: 30, type: "ratio", unit: "",
        fact: "30th. He took the oath of office at his family's Vermont farmhouse, sworn in by his own father by lamplight. 🕯️" },
      { level: "Medium-hard", q: "Counting in the order they joined the Union, which number state was Vermont?", a: 14, type: "ratio", unit: "",
        fact: "14th, in 1791. It was the first state to join after the original 13. 🇺🇸" },
      { level: "Hard", q: "Ben &amp; Jerry's first shop opened in an old gas station in Burlington, Vermont. In what year?", a: 1978, type: "year", unit: "year",
        fact: "1978. They celebrated their first anniversary with a free cone day, which became a yearly tradition. 🎉" }
    ]
  },
  "2026-11-21": {
    rebus: {
      tiles: [{ e: "✏️" }, { e: "🌉" }],
      alt: "Rebus: a pencil, plus a bridge",
      answers: ["drawbridge", "drawbridges"],
      display: "Drawbridge",
      hint: "The bridge at a castle gate. What you do with a pencil, plus a way across the water."
    },
    theme: "Bridges",
    hype: ["Nailed the crossing!", "Rock solid!", "Bridge built!"],
    oof: ["Bridge out.", "Water under the bridge.", "A bridge too far."],
    snippet: "On this day in 1964, the <strong>Verrazzano-Narrows Bridge</strong> opened in New York, linking Brooklyn and Staten Island. It was the longest bridge of its kind in the world. So today is all about bridges.",
    questions: [
      { level: "Easy", q: "How many lanes of traffic does the Golden Gate Bridge have?", a: 6, type: "ratio", unit: "lanes",
        fact: "6 lanes. A machine nicknamed the zipper truck slides the middle barrier over so rush hour gets an extra lane. 🚗" },
      { level: "Easy-medium", q: "How many tall towers hold up the Golden Gate Bridge?", a: 2, type: "ratio", unit: "towers",
        fact: "2 towers, painted a color called International Orange. 🌉" },
      { level: "Medium", q: "Pittsburgh is nicknamed the City of Bridges. How many bridges does it have?", a: 446, type: "ratio", unit: "bridges",
        fact: "446, by the count Pittsburgh is proud of. That's a few more than Venice, Italy. 🌁" },
      { level: "Medium-hard", q: "The Brooklyn Bridge was a huge job. How many years did it take to build?", a: 14, type: "ratio", unit: "years",
        fact: "14 years, from 1869 to 1883. 🏗️" },
      { level: "Hard", q: "In what year did the Golden Gate Bridge open in San Francisco?", a: 1937, type: "year", unit: "year",
        fact: "1937. On opening day, about 200,000 people walked across before any cars were allowed. 🚶" }
    ]
  },
  "2026-11-22": {
    rebus: {
      tiles: [{ e: "🚢" }, { e: "💥" }],
      alt: "Rebus: a ship, plus a crash",
      answers: ["shipwreck", "shipwrecks", "shipwrecked"],
      display: "Shipwreck",
      hint: "What's left after a ship sinks. A big boat, plus a crash."
    },
    theme: "Pirates",
    hype: ["Arrr, well done!", "X marks the spot!", "Treasure!"],
    oof: ["Davy Jones' locker.", "Shiver me timbers.", "Lost at sea."],
    snippet: "On this day in 1718, the pirate <strong>Blackbeard</strong> fought his last battle off the coast of North Carolina. So today is all about pirates.",
    questions: [
      { level: "Easy", q: "A pirate's parrot sits on his shoulder. How many legs does a parrot have?", a: 2, type: "ratio", unit: "legs",
        fact: "2 legs, with two toes pointing forward and two pointing back for a strong grip. 🦜" },
      { level: "Easy-medium", q: "How many Pirates of the Caribbean movies are there?", a: 5, type: "ratio", unit: "movies",
        fact: "5, starting with The Curse of the Black Pearl in 2003. A sixth is in the works. 🎬" },
      { level: "Medium", q: "In the old pirate song, how many men are on the dead man's chest?", a: 15, type: "ratio", unit: "men",
        fact: "15 men. Yo ho ho, and a bottle of rum! The song comes from the book Treasure Island. 🍾" },
      { level: "Medium-hard", q: "How many cannons did Blackbeard's ship carry?", a: 40, type: "ratio", unit: "cannons",
        fact: "40 cannons, as many as some navy warships of the time. 💣" },
      { level: "Hard", q: "About how many pirates were in Blackbeard's crew?", a: 300, type: "ratio", unit: "pirates",
        fact: "About 300. The wreck of his ship was found off North Carolina in 1996. 🏴‍☠️" }
    ]
  },
  "2026-11-23": {
    rebus: {
      tiles: [{ e: "🧃" }, { e: "📦" }],
      alt: "Rebus: a juice box, plus a box",
      answers: ["jukebox", "jukeboxes"],
      display: "Jukebox",
      hint: "Drop in a coin and it plays a song. Say the first picture out loud."
    },
    theme: "Songs",
    hype: ["Encore!", "Hit song!", "Turn it up!"],
    oof: ["Off key.", "Skip this track.", "Wrong note."],
    snippet: "On this day long ago, a San Francisco saloon got the world's first <strong>jukebox</strong>. Drop in a nickel, then listen through a tube. So today is all about songs.",
    questions: [
      { level: "Easy", q: "How many days of Christmas are in the famous holiday song?", a: 12, type: "ratio", unit: "days",
        fact: "12 days, running from Christmas Day into early January. Add up every gift in the song and you get 364. 🎄" },
      { level: "Easy-medium", q: "How many Spice Girls were there?", a: 5, type: "ratio", unit: "Spice Girls",
        fact: "5: Scary, Sporty, Baby, Ginger and Posh. Wannabe hit number one in 37 countries. 🌶️" },
      { level: "Medium", q: "Stevie Wonder had his first number one hit as a kid. How old was he?", a: 13, type: "ratio", unit: "years old",
        fact: "13, with Fingertips in 1963. He was the youngest solo artist ever to top the chart. 🎹" },
      { level: "Medium-hard", q: "How many songs could the first jukebox hold at a time?", a: 1, type: "ratio", unit: "",
        fact: "Just 1. It played one wax cylinder, which was swapped every day or so. 🎶" },
      { level: "Hard", q: "In what year did the first jukebox play in a saloon?", a: 1889, type: "year", unit: "year",
        fact: "1889. It earned over $1,000 in nickels in its first six months. 🪙" }
    ]
  },
  "2026-11-24": {
    rebus: {
      tiles: [{ e: "👩" }, { e: "🐛" }],
      alt: "Rebus: a woman, plus a bug",
      answers: ["ladybug", "ladybugs", "ladybird", "ladybirds"],
      display: "Ladybug",
      hint: "A little red beetle with black spots. A polite word for a woman, plus a bug."
    },
    theme: "Animals",
    hype: ["Wild!", "King of the jungle!", "You're a beast!"],
    oof: ["Monkeying around.", "Bird brain.", "Back to the zoo."],
    snippet: "On this day in 1859, <strong>Charles Darwin</strong> published On the Origin of Species, his big book about how animals change over time. So today is all about animals.",
    questions: [
      { level: "Easy", q: "How many legs does a spider have?", a: 8, type: "ratio", unit: "legs",
        fact: "8 legs. That's how you tell a spider from an insect, which has 6. 🕷️" },
      { level: "Easy-medium", q: "How many wings does a honeybee have?", a: 4, type: "ratio", unit: "wings",
        fact: "4 wings, in two pairs that hook together in flight. They beat over 200 times a second. 🐝" },
      { level: "Medium", q: "How many years did Darwin's famous trip on the ship Beagle last?", a: 5, type: "ratio", unit: "years",
        fact: "About 5, from 1831 to 1836. The Galápagos Islands stop changed everything. 🐢" },
      { level: "Medium-hard", q: "How fast can a cheetah run, in miles per hour?", a: 70, type: "ratio", unit: "mph",
        fact: "About 70 mph, faster than any other land animal. It can only keep it up for about 30 seconds. 🐆" },
      { level: "Hard", q: "The blue whale is the biggest animal ever. How long can it grow, in feet?", a: 100, type: "ratio", unit: "feet",
        fact: "Up to 100 feet, about as long as three school buses. Its tongue alone can weigh as much as an elephant. 🐋" }
    ]
  },
  "2026-11-25": {
    rebus: {
      tiles: [{ e: "🦶" }, { e: "🖨️" }],
      alt: "Rebus: a foot, plus a printer",
      answers: ["footprint", "footprints"],
      display: "Footprint",
      hint: "A clue a detective follows. A body part, plus a machine that makes copies."
    },
    theme: "Mysteries",
    hype: ["Case closed!", "Elementary!", "Great detective work!"],
    oof: ["The butler did it.", "Cold case.", "Back to the drawing room."],
    snippet: "On this day long ago, Agatha Christie's murder mystery <strong>The Mousetrap</strong> opened in London. It's still running today, the longest-running play ever. So today is all about mysteries.",
    questions: [
      { level: "Easy", q: "How many suspects are in the board game Clue?", a: 6, type: "ratio", unit: "suspects",
        fact: "6, including Colonel Mustard, Miss Scarlet and Professor Plum. 🕵️" },
      { level: "Easy-medium", q: "How many Knives Out movies are there?", a: 3, type: "ratio", unit: "movies",
        fact: "3: Knives Out, Glass Onion and Wake Up Dead Man, all starring Daniel Craig as Benoit Blanc. 🔪" },
      { level: "Medium", q: "How many rooms are on the Clue game board?", a: 9, type: "ratio", unit: "rooms",
        fact: "9, from the Kitchen to the Conservatory. Two corner rooms have secret passages. 🚪" },
      { level: "Medium-hard", q: "How many Sherlock Holmes stories did Arthur Conan Doyle write?", a: 60, type: "ratio", unit: "stories",
        fact: "60: four novels and 56 short stories. 🔍" },
      { level: "Hard", q: "The Mousetrap opened in London on this day. How many years ago?", a: 74, type: "ratio", unit: "years",
        fact: "74 years, back in 1952. It has played more than 30,000 times. 🐭" }
    ]
  },
  "2026-11-26": {
    rebus: {
      tiles: [{ e: "🥁" }, { e: "🏒" }],
      alt: "Rebus: a drum, plus a stick",
      answers: ["drumstick", "drumsticks"],
      display: "Drumstick",
      hint: "Everyone fights over this part of the turkey. Something you bang, plus a stick."
    },
    theme: "Thanksgiving",
    hype: ["Gobble gobble!", "Pass the gravy!", "Thankful for that one!"],
    oof: ["Undercooked.", "Burnt the pie.", "Cold leftovers."],
    snippet: "On this day in 1789, <strong>George Washington</strong> set the first national day of thanks for the new country. And today, it's Thanksgiving again. So today is all about Thanksgiving.",
    questions: [
      { level: "Easy", q: "How many NFL games are played on Thanksgiving Day?", a: 3, type: "ratio", unit: "games",
        fact: "3, and the Detroit Lions play every year. 🏈" },
      { level: "Easy-medium", q: "How fast can a wild turkey run, in miles per hour?", a: 25, type: "ratio", unit: "mph",
        fact: "Up to 25 mph, and they can fly at about 55. 🦃" },
      { level: "Medium", q: "How many passengers sailed to America on the Mayflower?", a: 102, type: "ratio", unit: "passengers",
        fact: "102, plus a crew of about 30. The trip took 66 days. ⛵" },
      { level: "Medium-hard", q: "How many turkeys do Americans eat on Thanksgiving, in millions?", a: 46, type: "ratio", unit: "million turkeys",
        fact: "About 46 million, a fifth of all the turkeys eaten in a year. 🍗" },
      { level: "Hard", q: "In what year was the Pilgrims' first Thanksgiving feast?", a: 1621, type: "year", unit: "year",
        fact: "1621. The feast lasted three days, with about 90 Wampanoag guests. 🌽" }
    ]
  },
  "2026-11-27": {
    rebus: {
      tiles: [{ e: "🥋" }, { e: "🪓" }],
      alt: "Rebus: a martial arts uniform, plus an axe",
      answers: ["karatechop", "karatechops"],
      display: "Karate Chop",
      hint: "A quick hit with the side of your hand. A martial arts outfit, plus what an axe does."
    },
    theme: "Martial Arts",
    hype: ["Hi-yah!", "Black belt!", "Wax on, nailed it!"],
    oof: ["Wax off.", "Swept the leg.", "Back to the dojo."],
    snippet: "On this day in 1940, <strong>Bruce Lee</strong> was born in San Francisco. He became the most famous martial arts movie star ever. So today is all about martial arts.",
    questions: [
      { level: "Easy", q: "How many Teenage Mutant Ninja Turtles are there?", a: 4, type: "ratio", unit: "turtles",
        fact: "4: Leonardo, Michelangelo, Donatello and Raphael, all named after artists. 🐢" },
      { level: "Easy-medium", q: "Bruce Lee had a famous short punch. How many inches away did it start?", a: 1, type: "ratio", unit: "",
        fact: "Just 1 inch. The one-inch punch could still knock a grown man backward. 👊" },
      { level: "Medium", q: "How many seasons did the Karate Kid show Cobra Kai run?", a: 6, type: "ratio", unit: "seasons",
        fact: "6 seasons, ending in 2025, with the original stars back in their old roles. 🐍" },
      { level: "Medium-hard", q: "Ralph Macchio played a teenager in The Karate Kid. How old was he really?", a: 22, type: "ratio", unit: "years old",
        fact: "22, playing 17-year-old Daniel LaRusso. His castmates thought he was joking about his age. 🥋" },
      { level: "Hard", q: "In what year did Bruce Lee's movie Enter the Dragon come out?", a: 1973, type: "year", unit: "year",
        fact: "1973. It made him a worldwide star and made nunchucks famous. 🐉" }
    ]
  },
  "2026-11-28": {
    rebus: {
      tiles: [{ e: "🐴" }, { e: "💪" }],
      alt: "Rebus: a horse, plus a flexed arm",
      answers: ["horsepower"],
      display: "Horsepower",
      hint: "How we measure how strong an engine is. An animal you ride, plus strength."
    },
    theme: "Cars",
    hype: ["Full throttle!", "Checkered flag!", "Vroom vroom!"],
    oof: ["Flat tire.", "Stalled out.", "Out of gas."],
    snippet: "On this day long ago, America's first <strong>car race</strong> rumbled through snowy Chicago. So today is all about cars.",
    questions: [
      { level: "Easy", q: "How many Cars movies has Pixar made?", a: 3, type: "ratio", unit: "movies",
        fact: "3, all starring Lightning McQueen. Ka-chow! ⚡" },
      { level: "Easy-medium", q: "How many seats does a Formula 1 race car have?", a: 1, type: "ratio", unit: "",
        fact: "Just 1. The driver is squeezed in so tight they take the steering wheel off to climb out. 🏎️" },
      { level: "Medium", q: "How many laps is the Indy 500?", a: 200, type: "ratio", unit: "laps",
        fact: "200 laps of a 2.5 mile track, which adds up to 500 miles. 🏁" },
      { level: "Medium-hard", q: "Six cars started America's first car race. How many finished?", a: 2, type: "ratio", unit: "cars",
        fact: "Just 2. The winner took over 10 hours and averaged about 7 miles per hour. 🐢" },
      { level: "Hard", q: "In what year was America's first car race?", a: 1895, type: "year", unit: "year",
        fact: "1895, on Thanksgiving Day, in two inches of snow. ❄️" }
    ]
  },
  "2026-11-29": {
    rebus: {
      tiles: [{ e: "😂" }, { e: "🏒" }],
      alt: "Rebus: a face with tears of joy, plus a stick",
      answers: ["joystick", "joysticks"],
      display: "Joystick",
      hint: "What you steer old video games with. A happy feeling, plus a stick."
    },
    theme: "Video Games",
    hype: ["Level up!", "High score!", "Player one wins!"],
    oof: ["Game over.", "Respawn.", "Insert coin to try again."],
    snippet: "On this day in 1972, Atari released <strong>Pong</strong>, a simple ping pong game that kicked off the video game craze. So today is all about video games.",
    questions: [
      { level: "Easy", q: "How many ghosts chase Pac-Man?", a: 4, type: "ratio", unit: "ghosts",
        fact: "4: Blinky, Pinky, Inky and Clyde. 👻" },
      { level: "Easy-medium", q: "How many players could play the original Pong at once?", a: 2, type: "ratio", unit: "players",
        fact: "2, one paddle each. Its only instruction was to avoid missing the ball. 🏓" },
      { level: "Medium", q: "How many Pokémon were in the very first Pokémon games?", a: 151, type: "ratio", unit: "Pokémon",
        fact: "151, from Bulbasaur to Mew. Today there are over 1,000. ⚡" },
      { level: "Medium-hard", q: "How many players drop into one classic Fortnite Battle Royale match?", a: 100, type: "ratio", unit: "players",
        fact: "100, and the last one standing gets the Victory Royale. 🪂" },
      { level: "Hard", q: "In what year did Super Mario Bros. come out?", a: 1985, type: "year", unit: "year",
        fact: "1985. It became one of the best-selling video games ever. 🍄" }
    ]
  },
  "2026-11-30": {
    rebus: {
      tiles: [{ e: "💧" }, { e: "🍂" }],
      alt: "Rebus: a water drop, plus falling autumn leaves",
      answers: ["waterfall", "waterfalls"],
      display: "Waterfall",
      hint: "Where a river drops off a cliff. Something you drink, plus the season of falling leaves."
    },
    theme: "Rivers",
    hype: ["Smooth sailing!", "Right on course!", "Full steam ahead!"],
    oof: ["Up the creek.", "Ran aground.", "Washed downstream."],
    snippet: "On this day in 1835, <strong>Mark Twain</strong> was born in Missouri. He grew up on the Mississippi River and later steered steamboats on it. So today is all about rivers.",
    questions: [
      { level: "Easy", q: "In Row, Row, Row Your Boat, how many times do you sing \"merrily\"?", a: 4, type: "ratio", unit: "times",
        fact: "4: merrily, merrily, merrily, merrily, life is but a dream. 🚣" },
      { level: "Easy-medium", q: "How many states does the Mississippi River touch?", a: 10, type: "ratio", unit: "states",
        fact: "10, from Minnesota all the way down to Louisiana. 🗺️" },
      { level: "Medium", q: "Niagara Falls is made of more than one waterfall. How many?", a: 3, type: "ratio", unit: "waterfalls",
        fact: "3: Horseshoe Falls, American Falls and the little Bridal Veil Falls. 🌊" },
      { level: "Medium-hard", q: "How many miles long is the Grand Canyon?", a: 277, type: "ratio", unit: "miles",
        fact: "277 river miles, and about a mile deep. The Colorado River carved it. 🏜️" },
      { level: "Hard", q: "Twain came and went with Halley's Comet. How old was he when he died?", a: 74, type: "ratio", unit: "years old",
        fact: "74. He predicted he would go out with the comet, and he died the day after it was closest to the sun in 1910. ☄️" }
    ]
  },
  "2026-12-01": {
    rebus: {
      tiles: [{ e: "❄️" }, { e: "🛹" }],
      alt: "Rebus: a snowflake, plus a skateboard",
      answers: ["snowboard", "snowboards", "snowboarding", "snowboarder", "snowboarders"],
      display: "Snowboard",
      hint: "You ride it down a snowy mountain. Cold white flakes, plus a board."
    },
    theme: "Winter",
    hype: ["Snow day!", "Ice cold!", "Cool as ice!"],
    oof: ["Brain freeze.", "Slipped on the ice.", "Snowed under."],
    snippet: "On this day in 1959, a group of countries signed a deal to keep <strong>Antarctica</strong> peaceful and saved for science. And December is here, so today is all about winter.",
    questions: [
      { level: "Easy", q: "How many big snowballs make a classic snowman?", a: 3, type: "ratio", unit: "snowballs",
        fact: "3: a big one on the bottom, a middle one and a head. ⛄" },
      { level: "Easy-medium", q: "At how many degrees Fahrenheit does water freeze?", a: 32, type: "ratio", unit: "degrees",
        fact: "32 degrees Fahrenheit, which is 0 in Celsius. 🧊" },
      { level: "Medium", q: "If the groundhog sees his shadow, how many more weeks of winter?", a: 6, type: "ratio", unit: "weeks",
        fact: "6 more weeks, according to Punxsutawney Phil. 🦫" },
      { level: "Medium-hard", q: "In Home Alone, how old is Kevin?", a: 8, type: "ratio", unit: "years old",
        fact: "8. His family flew to Paris for Christmas and forgot him. 🏠" },
      { level: "Hard", q: "In what year did Disney's Frozen come out?", a: 2013, type: "year", unit: "year",
        fact: "2013. Let It Go won the Oscar for best song. ❄️" }
    ]
  },
  "2026-12-02": {
    rebus: {
      tiles: [{ e: "🐦‍⬛" }, { e: "🐜" }],
      alt: "Rebus: a black bird, plus an ant",
      answers: ["croissant", "croissants"],
      display: "Croissant",
      hint: "A flaky French pastry. A black bird, plus a tiny bug."
    },
    theme: "France",
    hype: ["Ooh la la!", "Magnifique!", "Très bien!"],
    oof: ["Sacré bleu!", "Oh non!", "Pas bon."],
    snippet: "On this day in 1804, <strong>Napoleon</strong> crowned himself Emperor of France in Paris. So today is all about France.",
    questions: [
      { level: "Easy", q: "How many colors are on the French flag?", a: 3, type: "ratio", unit: "colors",
        fact: "3: blue, white and red. 🇫🇷" },
      { level: "Easy-medium", q: "About how many years did it take to build the Eiffel Tower?", a: 2, type: "ratio", unit: "years",
        fact: "About 2: two years, two months and five days. Record time! 🗼" },
      { level: "Medium", q: "How many stages are in the Tour de France bike race?", a: 21, type: "ratio", unit: "stages",
        fact: "21 stages, covering more than 2,000 miles in about three weeks. 🚴" },
      { level: "Medium-hard", q: "How old was Napoleon when he crowned himself emperor?", a: 35, type: "ratio", unit: "years old",
        fact: "35. He even took the crown from the Pope and put it on his own head. 👑" },
      { level: "Hard", q: "In what year did the Eiffel Tower open?", a: 1889, type: "year", unit: "year",
        fact: "1889, for a big world's fair. It was the tallest structure on Earth until 1930. 🥐" }
    ]
  },
  "2026-12-03": {
    rebus: {
      tiles: [{ e: "🧠" }, { e: "📱" }],
      alt: "Rebus: a brain, plus a mobile phone",
      answers: ["smartphone", "smartphones"],
      display: "Smartphone",
      hint: "What most people text on. Another word for clever, plus a phone."
    },
    theme: "Texting",
    hype: ["LOL, nailed it!", "OMG yes!", "Sent with love! 💌"],
    oof: ["Left on read.", "Typo.", "Autocorrect strikes again."],
    snippet: "On this day long ago, an engineer in England sent the world's very first <strong>text message</strong>, from a computer to a phone. So today is all about texting.",
    questions: [
      { level: "Easy", q: "How many buttons are on a classic phone keypad?", a: 12, type: "ratio", unit: "buttons",
        fact: "12: the numbers 0 to 9, plus * and #. ☎️" },
      { level: "Easy-medium", q: "When someone is typing a text to you, how many dots appear?", a: 3, type: "ratio", unit: "dots",
        fact: "3 bouncing dots, the most suspenseful wait in texting. 💭" },
      { level: "Medium", q: "On an old flip phone, how many taps did it take to type S?", a: 4, type: "ratio", unit: "taps",
        fact: "4. The 7 key held P, Q, R and S, so S took four taps. 📟" },
      { level: "Medium-hard", q: "On an iPhone, how many minutes do you have to edit a sent text?", a: 15, type: "ratio", unit: "minutes",
        fact: "15 minutes, and up to five edits. To unsend, you only get 2 minutes. ✏️" },
      { level: "Hard", q: "In what year was the first text message sent?", a: 1992, type: "year", unit: "year",
        fact: "1992. It simply said \"Merry Christmas,\" and the engineer who sent it was 22. 🎄" }
    ]
  },
  "2026-12-04": {
    rebus: {
      tiles: [{ e: "💨" }, { e: "🏙️" }],
      alt: "Rebus: a gust of wind, plus a city skyline",
      answers: ["windycity", "thewindycity"],
      display: "Windy City",
      hint: "Chicago's famous nickname. A gust of air, plus a skyline."
    },
    theme: "Chicago",
    hype: ["Da Bears would be proud!", "Deep dish delicious!", "Windy City winner!"],
    oof: ["Blown away.", "Lost in the Loop.", "Ketchup on a hot dog."],
    snippet: "On this day in 1674, explorer <strong>Jacques Marquette</strong> built a cabin by the Chicago River, long before there was a city. So today is all about Chicago.",
    questions: [
      { level: "Easy", q: "How many NBA titles did Michael Jordan win with the Chicago Bulls?", a: 6, type: "ratio", unit: "titles",
        fact: "6, and he was Finals MVP every single time. 🏀" },
      { level: "Easy-medium", q: "How many stars are on Chicago's city flag?", a: 4, type: "ratio", unit: "stars",
        fact: "4 red stars. One of them stands for the Great Chicago Fire. ⭐" },
      { level: "Medium", q: "Before 2016, how many years had the Cubs gone without a World Series win?", a: 108, type: "ratio", unit: "years",
        fact: "108 years, from 1908 to 2016. It was the longest drought in American sports. ⚾" },
      { level: "Medium-hard", q: "How many tons does Chicago's giant Bean sculpture weigh?", a: 110, type: "ratio", unit: "tons",
        fact: "About 110 tons, roughly as much as 15 elephants. Its real name is Cloud Gate. 🫘" },
      { level: "Hard", q: "In what year was the Great Chicago Fire?", a: 1871, type: "year", unit: "year",
        fact: "1871. Legend blames Mrs. O'Leary's cow for kicking over a lantern. 🐄" }
    ]
  },
  "2026-12-05": {
    rebus: {
      tiles: [{ e: "🥇" }, { e: "🐟" }],
      alt: "Rebus: a gold medal, plus a fish",
      answers: ["goldfish", "goldfishes"],
      display: "Goldfish",
      hint: "A little orange pet that swims in a bowl. A first place medal, plus a swimmer."
    },
    theme: "Gold",
    hype: ["Gold medal guess!", "Struck gold!", "Pure gold!"],
    oof: ["Fool's gold.", "Panned out empty.", "All that glitters..."],
    snippet: "On this day long ago, President James Polk told Congress there really was <strong>gold</strong> in California, and the Gold Rush took off. So today is all about gold.",
    questions: [
      { level: "Easy", q: "A golden wedding anniversary celebrates how many years of marriage?", a: 50, type: "ratio", unit: "years",
        fact: "50 years. Silver is 25, and diamond is 60. 💛" },
      { level: "Easy-medium", q: "How many golden tickets did Willy Wonka hide in his candy bars?", a: 5, type: "ratio", unit: "tickets",
        fact: "5, and Charlie Bucket found the last one. 🍫" },
      { level: "Medium", q: "How many karats is pure gold?", a: 24, type: "ratio", unit: "karats",
        fact: "24 karats. Most rings are 14 karats, which is a little more than half gold. 💍" },
      { level: "Medium-hard", q: "About how many people rushed to California for gold, in thousands?", a: 300, type: "ratio", unit: "thousand people",
        fact: "About 300,000 came by land and sea. The 1849 crowd gave the 49ers their name. ⛏️" },
      { level: "Hard", q: "In what year was gold found at Sutter's Mill in California?", a: 1848, type: "year", unit: "year",
        fact: "1848. A worker named James Marshall spotted shiny flakes in a stream. ✨" }
    ]
  },
  "2026-12-06": {
    rebus: {
      tiles: [{ e: "👩" }, { e: "🪿" }],
      alt: "Rebus: a woman, plus a goose",
      answers: ["mothergoose"],
      display: "Mother Goose",
      hint: "The made-up author of classic nursery rhymes. A mom, plus a honking bird."
    },
    theme: "Nursery Rhymes",
    hype: ["Jack be nimble!", "Hey diddle diddle!", "Twinkle twinkle, little star!"],
    oof: ["Humpty Dumpty fell.", "Down came the rain.", "Ashes, ashes, we all fall down."],
    snippet: "On this day in 1877, <strong>Thomas Edison</strong> made one of the very first sound recordings. He shouted Mary Had a Little Lamb into his new machine. So today is all about nursery rhymes.",
    questions: [
      { level: "Easy", q: "How many bags full does Baa Baa Black Sheep have?", a: 3, type: "ratio", unit: "bags",
        fact: "3 bags full: one for the master, one for the dame and one for the little boy. 🐑" },
      { level: "Easy-medium", q: "In Hickory Dickory Dock, what time does the clock strike?", a: 1, type: "ratio", unit: "",
        fact: "1 o'clock, and the mouse ran down. 🐭" },
      { level: "Medium", q: "How many blackbirds were baked in a pie in Sing a Song of Sixpence?", a: 24, type: "ratio", unit: "blackbirds",
        fact: "24, or \"four and twenty.\" When the pie was opened, the birds began to sing. 🥧" },
      { level: "Medium-hard", q: "How many verses does This Old Man have?", a: 10, type: "ratio", unit: "verses",
        fact: "10. He played knick-knack on everything from his thumb to his hen. 🦴" },
      { level: "Hard", q: "How old was Thomas Edison when he recorded Mary Had a Little Lamb?", a: 30, type: "ratio", unit: "years old",
        fact: "30. He was amazed when the machine played his own voice right back. 🎙️" }
    ]
  },
  "2026-12-07": {
    rebus: {
      tiles: [{ e: "🌍" }, { e: "🦆" }],
      alt: "Rebus: planet Earth, plus a duck",
      answers: ["earthquake", "earthquakes"],
      display: "Earthquake",
      hint: "When the ground starts shaking. Our planet, plus the sound a duck makes."
    },
    theme: "Planet Earth",
    hype: ["Out of this world!", "Down to earth genius!", "Earth-shattering!"],
    oof: ["Lost in space.", "Off the map.", "Earth to you?"],
    snippet: "On this day long ago, astronauts heading to the Moon snapped <strong>The Blue Marble</strong>, the famous photo of the whole Earth floating in space. So today is all about our planet.",
    questions: [
      { level: "Easy", q: "How many continents are there?", a: 7, type: "ratio", unit: "continents",
        fact: "7: Africa, Antarctica, Asia, Australia, Europe, North America and South America. 🌍" },
      { level: "Easy-medium", q: "How many astronauts flew on Apollo 17, the mission that took the photo?", a: 3, type: "ratio", unit: "astronauts",
        fact: "3. Two walked on the Moon while the third circled above. It was the last Moon landing. 🚀" },
      { level: "Medium", q: "How many oceans are there on Earth?", a: 5, type: "ratio", unit: "oceans",
        fact: "5: Pacific, Atlantic, Indian, Arctic and Southern. Old maps showed 4 before the Southern Ocean got its official name. 🌊" },
      { level: "Medium-hard", q: "How tall is Mount Everest, in feet?", a: 29032, type: "ratio", unit: "feet",
        fact: "29,032 feet, more than five miles high. It got about two feet taller after a new measurement in 2020. 🏔️" },
      { level: "Hard", q: "In what year was the Blue Marble photo taken?", a: 1972, type: "year", unit: "year",
        fact: "1972. It's one of the most shared photos in history. 📸" }
    ]
  },
  "2026-12-08": {
    rebus: {
      tiles: [{ e: "🚩" }, { e: "🎣" }],
      alt: "Rebus: a red flag, plus a fishing rod",
      answers: ["flagpole", "flagpoles"],
      display: "Flagpole",
      hint: "What a flag flies on. A red flag, plus a fishing rod."
    },
    theme: "Flags",
    hype: ["Flying high!", "Raise the flag!", "Star spangled!"],
    oof: ["Half mast.", "Red flag.", "Waving the white flag."],
    snippet: "On this day in 1955, Europe picked a blue <strong>flag</strong> with a circle of gold stars. The European Union flies it today. So today is all about flags.",
    questions: [
      { level: "Easy", q: "How many stars are on the American flag?", a: 50, type: "ratio", unit: "stars",
        fact: "50, one for each state. 🇺🇸" },
      { level: "Easy-medium", q: "How many countries are in the European Union?", a: 27, type: "ratio", unit: "countries",
        fact: "27, from Ireland to Cyprus. It was 28 until the UK left in 2020. 🇪🇺" },
      { level: "Medium", q: "How many points does the maple leaf on Canada's flag have?", a: 11, type: "ratio", unit: "points",
        fact: "11. An early design had 13, but it looked blurry flapping in the wind. 🍁" },
      { level: "Medium-hard", q: "How many gold stars are on the European Union's flag?", a: 12, type: "ratio", unit: "stars",
        fact: "12, and it never changes. The number stands for unity, not the number of countries. ⭐" },
      { level: "Hard", q: "In what year did the American flag get its 50th star?", a: 1960, type: "year", unit: "year",
        fact: "1960, the summer after Hawaii became a state. A high school student designed it for a class project. 🏝️" }
    ]
  },
  "2026-12-09": {
    rebus: {
      tiles: [{ e: "🫚" }, { e: "🍞" }],
      alt: "Rebus: a ginger root, plus a loaf of bread",
      answers: ["gingerbread", "gingerbreads"],
      display: "Gingerbread",
      hint: "A Christmas cookie you can build a house with. A spicy root, plus a loaf."
    },
    theme: "Christmas Classics",
    hype: ["Ho ho ho!", "Straight to the nice list!", "Sleigh!"],
    oof: ["Good grief.", "Lump of coal.", "Bah, humbug."],
    snippet: "On this day, <strong>A Charlie Brown Christmas</strong> first aired on TV, with a sad little tree and a lot of jazz. Families still watch it every year. So today is all about Christmas classics.",
    questions: [
      { level: "Easy", q: "How many sizes did the Grinch's heart grow?", a: 3, type: "ratio", unit: "sizes",
        fact: "3. Before that, it was two sizes too small. 💚" },
      { level: "Easy-medium", q: "How many cents does Lucy charge for advice in Peanuts?", a: 5, type: "ratio", unit: "cents",
        fact: "5 cents. Charlie Brown pays her a nickel in A Charlie Brown Christmas too. 🪙" },
      { level: "Medium", q: "How many main food groups do elves have in the movie Elf?", a: 4, type: "ratio", unit: "food groups",
        fact: "4: candy, candy canes, candy corns and syrup. 🍬" },
      { level: "Medium-hard", q: "How many shots does Ralphie's dream BB gun hold in A Christmas Story?", a: 200, type: "ratio", unit: "shots",
        fact: "200. Ralphie brings up that BB gun 28 times in the movie. 🎯" },
      { level: "Hard", q: "In what year did A Charlie Brown Christmas first air on TV?", a: 1965, type: "year", unit: "year",
        fact: "1965. More than 15 million homes tuned in, and it won an Emmy the next year. 🎄" }
    ]
  },
  "2026-12-10": {
    rebus: {
      tiles: [{ e: "🔵" }, { e: "🎀" }],
      alt: "Rebus: a blue circle, plus a bow",
      answers: ["blueribbon", "blueribbons"],
      display: "Blue Ribbon",
      hint: "First prize at the county fair. A color, plus a bow."
    },
    theme: "Prizes",
    hype: ["Grand prize!", "Winner winner!", "Come on down!"],
    oof: ["Zonk!", "Bankrupt!", "Better luck next spin."],
    snippet: "On this day, the very first <strong>Nobel Prizes</strong> were handed out in Sweden and Norway. They are still given out on this date every year. So today is all about prizes.",
    questions: [
      { level: "Easy", q: "How many doors do players pick from on Let's Make a Deal?", a: 3, type: "ratio", unit: "doors",
        fact: "3. Behind one might be a new car. Behind another, a joke prize like a goat. 🚪" },
      { level: "Easy-medium", q: "How many players stand in Contestants' Row on The Price Is Right?", a: 4, type: "ratio", unit: "players",
        fact: "4. Each one hears \"Come on down!\" when their name is called. 🎤" },
      { level: "Medium", q: "How old was Malala when she won the Nobel Peace Prize?", a: 17, type: "ratio", unit: "years old",
        fact: "17, the youngest Nobel winner ever. She heard the news in chemistry class and finished her school day. 📚" },
      { level: "Medium-hard", q: "How many wedges are on the Wheel of Fortune wheel?", a: 24, type: "ratio", unit: "wedges",
        fact: "24, including the dreaded Bankrupt. 🎡" },
      { level: "Hard", q: "In what year were the first Nobel Prizes handed out?", a: 1901, type: "year", unit: "year",
        fact: "1901, five years to the day after Alfred Nobel died. 🏅" }
    ]
  },
  "2026-12-11": {
    rebus: {
      tiles: [{ e: "⬆️" }, { e: "✂️" }],
      alt: "Rebus: an arrow pointing up, plus scissors",
      answers: ["uppercut", "uppercuts"],
      display: "Uppercut",
      hint: "A punch that comes up from below. An arrow pointing up, plus what scissors do."
    },
    theme: "Boxing",
    hype: ["Knockout!", "Undisputed champ!", "The Greatest!"],
    oof: ["Saved by the bell.", "Glass jaw.", "Throw in the towel."],
    snippet: "On this day, <strong>Muhammad Ali</strong> stepped into the ring for the very last time, in a fight in the Bahamas. So today is all about boxing.",
    questions: [
      { level: "Easy", q: "How many seconds does a knocked-down boxer get to stand back up?", a: 10, type: "ratio", unit: "seconds",
        fact: "10. If they're not up by then, it's a knockout. 🔟" },
      { level: "Easy-medium", q: "How many minutes long is each round of a heavyweight fight?", a: 3, type: "ratio", unit: "minutes",
        fact: "3, with a 1 minute break in between to catch your breath. ⏱️" },
      { level: "Medium", q: "How many rounds are in a heavyweight title fight?", a: 12, type: "ratio", unit: "rounds",
        fact: "12. Title fights used to be 15 rounds, until the 1980s. 🔔" },
      { level: "Medium-hard", q: "How many steps does Rocky run up in Philadelphia?", a: 72, type: "ratio", unit: "steps",
        fact: "72. Tens of thousands of fans run up them like Rocky every year. 🏃" },
      { level: "Hard", q: "How old was Muhammad Ali in his last fight?", a: 39, type: "ratio", unit: "years old",
        fact: "39, about a month shy of his 40th birthday. 🥊" }
    ]
  },
  "2026-12-12": {
    rebus: {
      tiles: [{ e: "🫖" }, { e: "⏰" }],
      alt: "Rebus: a teapot, plus an alarm clock",
      answers: ["teetime", "teetimes"],
      display: "Tee Time",
      hint: "When your round of golf starts. A teapot, plus a clock."
    },
    theme: "Golf",
    hype: ["Hole in one!", "Right down the fairway!", "Birdie!"],
    oof: ["In the sand trap.", "Shanked it.", "Lost ball."],
    snippet: "On this day, a Boston dentist named <strong>George Grant</strong> got a patent for a wooden golf tee. Before that, golfers piled up wet sand to set their ball on. So today is all about golf.",
    questions: [
      { level: "Easy", q: "How many holes are on a full golf course?", a: 18, type: "ratio", unit: "holes",
        fact: "18, split into a front nine and a back nine. ⛳" },
      { level: "Easy-medium", q: "How many golf balls has anyone hit on the Moon?", a: 2, type: "ratio", unit: "golf balls",
        fact: "2. Astronaut Alan Shepard snuck a club onto Apollo 14 in 1971. 🌙" },
      { level: "Medium", q: "How old was Tiger Woods when he won his first Masters?", a: 21, type: "ratio", unit: "years old",
        fact: "21, the youngest Masters winner ever, and he won by 12 strokes. 🐯" },
      { level: "Medium-hard", q: "How many clubs can a golfer carry in their bag?", a: 14, type: "ratio", unit: "clubs",
        fact: "14. Carry a 15th and it costs you penalty strokes. 🏌️" },
      { level: "Hard", q: "How many major championships has Tiger Woods won?", a: 15, type: "ratio", unit: "majors",
        fact: "15, second only to Jack Nicklaus with 18. 🏆" }
    ]
  },
  "2026-12-13": {
    rebus: {
      tiles: [{ e: "🐑" }, { e: "🐕" }],
      alt: "Rebus: a sheep, plus a dog",
      answers: ["sheepdog", "sheepdogs"],
      display: "Sheepdog",
      hint: "A farm dog that herds the flock. A woolly animal, plus a pup."
    },
    theme: "New Zealand",
    hype: ["Sweet as!", "Kia ora!", "Legend!"],
    oof: ["Lost in Middle-earth.", "Not quite, mate.", "Fly, you fools!"],
    snippet: "On this day, Dutch explorer <strong>Abel Tasman</strong> became the first European to spot New Zealand. Today it's famous for sheep, rugby and hobbits. So today is all about New Zealand.",
    questions: [
      { level: "Easy", q: "How many main islands make up New Zealand?", a: 2, type: "ratio", unit: "islands",
        fact: "2: the North Island and the South Island, plus hundreds of little ones. 🏝️" },
      { level: "Easy-medium", q: "How many members are in the Fellowship of the Ring?", a: 9, type: "ratio", unit: "members",
        fact: "9: four hobbits, two men, an elf, a dwarf and a wizard. 💍" },
      { level: "Medium", q: "How many players does a rugby team put on the field?", a: 15, type: "ratio", unit: "players",
        fact: "15. New Zealand's team, the All Blacks, performs the haka, a Māori challenge dance, before each game. 🏉" },
      { level: "Medium-hard", q: "How old does Bilbo turn at his big party in The Lord of the Rings?", a: 111, type: "ratio", unit: "years old",
        fact: "111, or as hobbits say, eleventy-one. 🎂" },
      { level: "Hard", q: "In what year did women in New Zealand first get the vote?", a: 1893, type: "year", unit: "year",
        fact: "1893, the first country to let all women vote. The US followed in 1920. 🗳️" }
    ]
  },
  "2026-12-14": {
    rebus: {
      tiles: [{ e: "⬆️" }, { e: "⭐" }],
      alt: "Rebus: an arrow pointing up, plus a star",
      answers: ["northstar", "northstars"],
      display: "North Star",
      hint: "Explorers steered by it at night. The way up points on a map, plus a star."
    },
    theme: "Explorers",
    hype: ["Trailblazer!", "X marks the spot!", "Land ho!"],
    oof: ["Lost at sea.", "Wrong way, captain.", "Off the map."],
    snippet: "On this day, Norwegian explorer <strong>Roald Amundsen</strong> became the first person to reach the South Pole, beating a British team by about a month. So today is all about explorers.",
    questions: [
      { level: "Easy", q: "How many ships did Columbus sail with in 1492?", a: 3, type: "ratio", unit: "ships",
        fact: "3: the Niña, the Pinta and the Santa María. ⛵" },
      { level: "Easy-medium", q: "How many days does it take to go around the world in Jules Verne's famous book?", a: 80, type: "ratio", unit: "days",
        fact: "80, right there in the title: Around the World in 80 Days. 🎈" },
      { level: "Medium", q: "How many Indiana Jones movies are there?", a: 5, type: "ratio", unit: "movies",
        fact: "5, from Raiders of the Lost Ark in 1981 to Dial of Destiny in 2023. 🤠" },
      { level: "Medium-hard", q: "Magellan set off to sail around the world with 5 ships. How many made it back?", a: 1, type: "ratio", unit: "",
        fact: "Just 1, the Victoria, with 18 worn-out sailors on board. Magellan himself died on the way. 🌍" },
      { level: "Hard", q: "In what year did someone first reach the South Pole?", a: 1911, type: "year", unit: "year",
        fact: "1911, after 57 days on the trail with sled dogs. 🐕" }
    ]
  },
  "2026-12-15": {
    rebus: {
      tiles: [{ e: "🥩" }, { e: "⚽" }],
      alt: "Rebus: a piece of meat, plus a soccer ball",
      answers: ["meatball", "meatballs"],
      display: "Meatball",
      hint: "Spaghetti's best friend. Something from the butcher, plus something you kick."
    },
    theme: "Italy",
    hype: ["Bellissimo!", "Chef's kiss!", "Mamma mia, nailed it!"],
    oof: ["That one leaned too far.", "Mamma mia...", "Overcooked."],
    snippet: "On this day, the <strong>Leaning Tower of Pisa</strong> reopened to visitors after more than a decade of work to keep it from toppling over. Engineers fixed it without losing the famous lean. So today is all about Italy.",
    questions: [
      { level: "Easy", q: "How many Mario brothers are there?", a: 2, type: "ratio", unit: "brothers",
        fact: "2: Mario and Luigi, the world's most famous Italian plumbers. 🍄" },
      { level: "Easy-medium", q: "How many hills is Rome built on?", a: 7, type: "ratio", unit: "hills",
        fact: "7. The Palatine Hill, where emperors lived, gave us the word palace. 🏛️" },
      { level: "Medium", q: "How many floors does the Leaning Tower of Pisa have?", a: 8, type: "ratio", unit: "floors",
        fact: "8, with seven bells at the very top, one for each note of the scale. 🔔" },
      { level: "Medium-hard", q: "How many years did it take to build the Leaning Tower?", a: 199, type: "ratio", unit: "years",
        fact: "199 years, from 1173 to 1372. It started sinking just 5 years in. 🏗️" },
      { level: "Hard", q: "How old was Michelangelo when he finished the Sistine Chapel ceiling?", a: 37, type: "ratio", unit: "years old",
        fact: "37. He spent four years on it, painting mostly standing up with his head tipped back. 🎨" }
    ]
  },
  "2026-12-16": {
    rebus: {
      tiles: [{ e: "🗽" }, { e: "🔔" }],
      alt: "Rebus: the Statue of Liberty, plus a bell",
      answers: ["libertybell", "libertybells"],
      display: "Liberty Bell",
      hint: "A cracked bell in Philadelphia. A famous statue's first name, plus a bell."
    },
    theme: "America's Founding",
    hype: ["We the people!", "Revolutionary!", "Tea-rrific!"],
    oof: ["Off by a whole revolution.", "Cracked like the Liberty Bell.", "Not self-evident."],
    snippet: "On this day, colonists in disguise boarded three British ships and dumped their tea into the harbor to protest a tax. It became known as the <strong>Boston Tea Party</strong>. So today is all about America's founding.",
    questions: [
      { level: "Easy", q: "How many amendments are in the Bill of Rights?", a: 10, type: "ratio", unit: "amendments",
        fact: "10. The First one protects free speech, religion and the press. 📜" },
      { level: "Easy-medium", q: "How many colonies broke away from Britain to form the United States?", a: 13, type: "ratio", unit: "colonies",
        fact: "13, which is why the flag has 13 stripes. 🇺🇸" },
      { level: "Medium", q: "How many amendments does the US Constitution have today?", a: 27, type: "ratio", unit: "amendments",
        fact: "27. The newest one passed in 1992, more than 200 years after it was first proposed. ⚖️" },
      { level: "Medium-hard", q: "How old was Ben Franklin when he signed the Declaration of Independence?", a: 70, type: "ratio", unit: "years old",
        fact: "70, the oldest signer. The youngest was just 26. ✍️" },
      { level: "Hard", q: "In what year was the Boston Tea Party?", a: 1773, type: "year", unit: "year",
        fact: "1773. They dumped 342 chests of tea, worth nearly $2 million today. 🫖" }
    ]
  },
  "2026-12-17": {
    rebus: {
      tiles: [{ e: "🛋️" }, { e: "🥔" }],
      alt: "Rebus: a couch, plus a potato",
      answers: ["couchpotato", "couchpotatoes"],
      display: "Couch Potato",
      hint: "Someone who watches TV all day. A sofa, plus a spud."
    },
    theme: "TV Families",
    hype: ["Woo-hoo!", "Excellent!", "Best family ever!"],
    oof: ["D'oh!", "Go to your room.", "Family meeting, now."],
    snippet: "On this day, <strong>The Simpsons</strong> aired its very first full episode, a Christmas special. It became the longest-running scripted primetime show in American TV history. So today is all about TV families.",
    questions: [
      { level: "Easy", q: "How many kids are in The Brady Bunch?", a: 6, type: "ratio", unit: "kids",
        fact: "6: three boys and three girls. 👨‍👩‍👧‍👦" },
      { level: "Easy-medium", q: "How many fingers does Homer Simpson have on each hand?", a: 4, type: "ratio", unit: "fingers",
        fact: "4. Almost every Simpsons character has four, which is quicker to draw. 🖐️" },
      { level: "Medium", q: "How many Kardashian and Jenner sisters are there?", a: 5, type: "ratio", unit: "sisters",
        fact: "5: Kourtney, Kim, Khloé, Kendall and Kylie. 💅" },
      { level: "Medium-hard", q: "How many seasons did Modern Family run?", a: 11, type: "ratio", unit: "seasons",
        fact: "11, from 2009 to 2020. It won the Emmy for best comedy five years in a row. 🏡" },
      { level: "Hard", q: "In what year did The Simpsons first air as its own show?", a: 1989, type: "year", unit: "year",
        fact: "1989. Over 13 million people watched that first episode. 🍩" }
    ]
  },
  "2026-12-18": {
    rebus: {
      tiles: [{ e: "🥜" }, { e: "🧨" }],
      alt: "Rebus: a peanut, plus a firecracker",
      answers: ["nutcracker", "nutcrackers"],
      display: "Nutcracker",
      hint: "A famous Christmas ballet, and a toy soldier that cracks nuts. A peanut, plus a firecracker."
    },
    theme: "Dance",
    hype: ["Bravo!", "Encore!", "Nailed the landing!"],
    oof: ["Two left feet.", "Stepped on some toes.", "Missed a beat."],
    snippet: "On this day, a new Christmas ballet by <strong>Tchaikovsky</strong> opened in Russia, starring a toy soldier and a Sugar Plum Fairy. Now it's danced all over the world every December. So today is all about dance.",
    questions: [
      { level: "Easy", q: "How many people does it take to tango?", a: 2, type: "ratio", unit: "people",
        fact: "2, just like the saying goes. 💃" },
      { level: "Easy-medium", q: "How many basic foot positions are there in ballet?", a: 5, type: "ratio", unit: "positions",
        fact: "5. Almost every ballet step starts and ends in one of them. 🩰" },
      { level: "Medium", q: "How old is Baby in the movie Dirty Dancing?", a: 17, type: "ratio", unit: "years old",
        fact: "17. The movie is set in the summer of 1963 at a resort in the Catskills. 🍉" },
      { level: "Medium-hard", q: "How many Rockettes dance in the famous kick line?", a: 36, type: "ratio", unit: "dancers",
        fact: "36. They've been kicking at Radio City Music Hall since it opened in 1932. 🦵" },
      { level: "Hard", q: "In what year did The Nutcracker ballet first open?", a: 1892, type: "year", unit: "year",
        fact: "1892. Critics didn't love it at first, but now nearly every ballet company puts it on each December. 🎄" }
    ]
  },
  "2026-12-19": {
    rebus: {
      tiles: [{ e: "💡" }, { e: "🏠" }],
      alt: "Rebus: a light bulb, plus a house",
      answers: ["lighthouse", "lighthouses"],
      display: "Lighthouse",
      hint: "A tall tower that guides ships at night. A light bulb, plus a house."
    },
    theme: "Ships",
    hype: ["Full steam ahead!", "Smooth sailing!", "Ahoy, genius!"],
    oof: ["Iceberg, dead ahead.", "Man overboard.", "Sunk."],
    snippet: "On this day, the movie <strong>Titanic</strong> sailed into theaters. It became the first movie to earn more than a billion dollars around the world. So today is all about ships.",
    questions: [
      { level: "Easy", q: "How many days did it rain on Noah's Ark?", a: 40, type: "ratio", unit: "days",
        fact: "40 days and 40 nights. 🌧️" },
      { level: "Easy-medium", q: "How many men are in the tub in Rub-a-Dub-Dub?", a: 3, type: "ratio", unit: "men",
        fact: "3: the butcher, the baker and the candlestick maker. 🛁" },
      { level: "Medium", q: "How many castaways are stuck on Gilligan's Island?", a: 7, type: "ratio", unit: "castaways",
        fact: "7. They set off on a three-hour tour and stayed stuck for three seasons. 🏝️" },
      { level: "Medium-hard", q: "How many Oscars did the movie Titanic win?", a: 11, type: "ratio", unit: "Oscars",
        fact: "11, tying Ben-Hur for the most ever. My Heart Will Go On won one too. 🏆" },
      { level: "Hard", q: "How many lifeboats did the Titanic carry?", a: 20, type: "ratio", unit: "lifeboats",
        fact: "20, with room for only about half the people on board. 🛟" }
    ]
  },
  "2026-12-20": {
    rebus: {
      tiles: [{ e: "🪨" }, { e: "🧻" }],
      alt: "Rebus: a rock, plus a roll of paper",
      answers: ["rockandroll", "rocknroll"],
      display: "Rock and Roll",
      hint: "The music Elvis was king of. A stone, plus a roll."
    },
    theme: "Rock Stars",
    hype: ["Rock on!", "Thank you very much!", "Hall of Fame!"],
    oof: ["Off key.", "Broken string.", "Elvis has left the building."],
    snippet: "On this day, <strong>Elvis Presley</strong> got his draft notice for the US Army, right at the peak of his fame. So today is all about rock stars.",
    questions: [
      { level: "Easy", q: "How many strings does a regular guitar have?", a: 6, type: "ratio", unit: "strings",
        fact: "6, tuned E, A, D, G, B and E. 🎸" },
      { level: "Easy-medium", q: "How many members were in the Beatles?", a: 4, type: "ratio", unit: "members",
        fact: "4: John, Paul, George and Ringo. 🪲" },
      { level: "Medium", q: "How many days of peace and music did Woodstock promise?", a: 3, type: "ratio", unit: "days",
        fact: "3, though rain stretched the show into a fourth morning. Hundreds of thousands came. 🌧️" },
      { level: "Medium-hard", q: "How old was Elvis when he got his draft notice?", a: 22, type: "ratio", unit: "years old",
        fact: "22. He served two years, mostly in Germany, and came home a sergeant. 🪖" },
      { level: "Hard", q: "How many movies did Elvis act in?", a: 31, type: "ratio", unit: "movies",
        fact: "31, from Love Me Tender in 1956 to Change of Habit in 1969. 🎬" }
    ]
  },
  "2026-12-21": {
    rebus: {
      tiles: [{ e: "🤔" }, { e: "🧢" }],
      alt: "Rebus: a thinking face, plus a baseball cap",
      answers: ["thinkingcap", "thinkingcaps"],
      display: "Thinking Cap",
      hint: "Put it on before a tough puzzle. A thinking face, plus a hat."
    },
    theme: "Puzzles",
    hype: ["Genius!", "Puzzle master!", "Solved it!"],
    oof: ["Stumped.", "Back to square one.", "Missing piece."],
    snippet: "On this day, a New York newspaper called the <strong>New York World</strong> printed the very first crossword puzzle. So today is all about puzzles.",
    questions: [
      { level: "Easy", q: "How many guesses do you get in Wordle?", a: 6, type: "ratio", unit: "guesses",
        fact: "6 tries to find the five-letter word. Green means right letter, right spot. 🟩" },
      { level: "Easy-medium", q: "How many little squares are on one side of a Rubik's Cube?", a: 9, type: "ratio", unit: "squares",
        fact: "9 on each of its 6 sides, in white, red, blue, orange, green and yellow. 🎲" },
      { level: "Medium", q: "How many little squares are in a full sudoku grid?", a: 81, type: "ratio", unit: "squares",
        fact: "81: nine rows of nine. Each row, column and box holds the numbers 1 to 9 once. 🔢" },
      { level: "Medium-hard", q: "How many squares wide is a weekday New York Times crossword?", a: 15, type: "ratio", unit: "squares",
        fact: "15 squares across. The big Sunday puzzle grows to 21. 📰" },
      { level: "Hard", q: "In what year was the first crossword printed?", a: 1913, type: "year", unit: "year",
        fact: "1913. Arthur Wynne called it a Word-Cross, and a typo later turned it into crossword. ✏️" }
    ]
  },
  "2026-12-22": {
    rebus: {
      tiles: [{ e: "🔙" }, { e: "🦴" }],
      alt: "Rebus: a back arrow, plus a bone",
      answers: ["backbone", "backbones"],
      display: "Backbone",
      hint: "Every dinosaur skeleton in a museum has one. Back, plus a bone."
    },
    theme: "Dinosaurs",
    hype: ["Roar!", "Jurassic genius!", "Dino-mite!"],
    oof: ["Extinct.", "Tiny arms.", "Fossilized."],
    snippet: "On this day, a fishing boat in South Africa pulled up a <strong>coelacanth</strong>, a fish everyone thought had died out with the dinosaurs. So today is all about dinosaurs.",
    questions: [
      { level: "Easy", q: "How many horns did a Triceratops have?", a: 3, type: "ratio", unit: "horns",
        fact: "3. Its name means three-horned face. 🦏" },
      { level: "Easy-medium", q: "How many fingers did a T. rex have on each hand?", a: 2, type: "ratio", unit: "fingers",
        fact: "2. Its arms were so short they could not even reach its mouth. 🦖" },
      { level: "Medium", q: "How many Jurassic Park and Jurassic World movies are there?", a: 7, type: "ratio", unit: "movies",
        fact: "7, from Jurassic Park in 1993 to Jurassic World Rebirth in 2025. 🎬" },
      { level: "Medium-hard", q: "How many spikes were on a Stegosaurus tail?", a: 4, type: "ratio", unit: "spikes",
        fact: "4. Fans call that spiky tail a thagomizer, a name that started as a Far Side cartoon joke. 🦕" },
      { level: "Hard", q: "In what year was the coelacanth found alive?", a: 1938, type: "year", unit: "year",
        fact: "1938. Scientists had only seen it as a fossil before, so it got the nickname living fossil. 🐟" }
    ]
  },
  "2026-12-23": {
    rebus: {
      tiles: [{ e: "🍒" }, { e: "🌼" }],
      alt: "Rebus: a cherry, plus a flower in bloom",
      answers: ["cherryblossom", "cherryblossoms"],
      display: "Cherry Blossom",
      hint: "Japan's famous pink spring flowers. A cherry, plus a bloom."
    },
    theme: "Japan",
    hype: ["Sugoi!", "Banzai!", "Bullet-train fast!"],
    oof: ["Lost in Tokyo.", "Noodles too soggy.", "Wrong stop."],
    snippet: "On this day, <strong>Tokyo Tower</strong> opened to the public, and for a while it was the tallest tower of its kind on Earth. So today is all about Japan.",
    questions: [
      { level: "Easy", q: "How many colors are on Japan's flag?", a: 2, type: "ratio", unit: "colors",
        fact: "2: a red circle for the sun on a white background. 🇯🇵" },
      { level: "Easy-medium", q: "How many minutes do you wait for a Cup Noodles to be ready?", a: 3, type: "ratio", unit: "minutes",
        fact: "3. Momofuku Ando invented Cup Noodles in Japan in 1971. 🍜" },
      { level: "Medium", q: "How many syllables are in a haiku?", a: 17, type: "ratio", unit: "syllables",
        fact: "17, in three lines of 5, 7 and 5. 📝" },
      { level: "Medium-hard", q: "How tall is Tokyo Tower, in meters?", a: 333, type: "ratio", unit: "meters",
        fact: "333 meters, about 1,092 feet. It beat the Eiffel Tower by 13 meters when it was built. 🗼" },
      { level: "Hard", q: "In what year did Tokyo Tower open?", a: 1958, type: "year", unit: "year",
        fact: "1958, the same year Momofuku Ando sold the first instant ramen. 🍥" }
    ]
  },
  "2026-12-24": {
    rebus: {
      tiles: [{ e: "☀️" }, { e: "🔥" }],
      alt: "Rebus: the sun, plus a flame",
      answers: ["sunburn", "sunburns", "sunburned", "sunburnt"],
      display: "Sunburn",
      hint: "What too much island sun gives you. The sun, plus a flame."
    },
    theme: "Islands",
    hype: ["Paradise found!", "Island royalty!", "Treasure found!"],
    oof: ["Stranded.", "Washed up.", "Lost at sea."],
    snippet: "On this day, Captain <strong>James Cook</strong> spotted a tiny island in the Pacific. Since it was Christmas Eve, he named it Christmas Island. So today is all about islands.",
    questions: [
      { level: "Easy", q: "How many years was Tom Hanks stranded in the movie Cast Away?", a: 4, type: "ratio", unit: "years",
        fact: "4 years, with only a volleyball named Wilson to talk to. 🏐" },
      { level: "Easy-medium", q: "How many seasons did the TV show Lost run?", a: 6, type: "ratio", unit: "seasons",
        fact: "6 seasons, from 2004 to 2010. Most of it was filmed in Hawaii. 🌴" },
      { level: "Medium", q: "How old is Moana in the first Moana movie?", a: 16, type: "ratio", unit: "years old",
        fact: "16. Her voice actor, Auliʻi Cravalho, turned 16 the day before the movie came out. 🌊" },
      { level: "Medium-hard", q: "How many years was Robinson Crusoe stuck on his island?", a: 28, type: "ratio", unit: "years",
        fact: "28 years. The real castaway who inspired the book spent about 4. 📖" },
      { level: "Hard", q: "In what year did Captain Cook name Christmas Island?", a: 1777, type: "year", unit: "year",
        fact: "1777. Today it is called Kiritimati, and it is one of the first places on Earth to ring in each new year. 🎆" }
    ]
  },
  "2026-12-25": {
    rebus: {
      tiles: [{ e: "🍬" }, { e: "🦯" }],
      alt: "Rebus: a wrapped candy, plus a walking cane",
      answers: ["candycane", "candycanes"],
      display: "Candy Cane",
      hint: "A striped peppermint hook for the tree. A sweet, plus a walking stick."
    },
    theme: "Christmas",
    hype: ["Jingle all the way!", "Merry and bright!", "Best gift ever!"],
    oof: ["Coal in your stocking.", "Naughty list.", "Re-gift."],
    snippet: "Merry Christmas! On this day, <strong>Bing Crosby</strong> sang White Christmas on the radio for the very first time. It became one of the best-selling songs ever. So today is all about Christmas.",
    questions: [
      { level: "Easy", q: "How many days after Christmas is New Year's Day?", a: 7, type: "ratio", unit: "days",
        fact: "7, from December 25 to January 1. One week to finish the leftovers. 🎆" },
      { level: "Easy-medium", q: "In the song, how many times does Santa check his list?", a: 2, type: "ratio", unit: "times",
        fact: "2. Santa Claus Is Comin' to Town says he checks it twice to find out who's naughty or nice. 📜" },
      { level: "Medium", q: "How many Santa Clause movies did Tim Allen star in?", a: 3, type: "ratio", unit: "movies",
        fact: "3, in 1994, 2002 and 2006, plus a TV show, The Santa Clauses, in 2022. 🎅" },
      { level: "Medium-hard", q: "In what year did All I Want for Christmas Is You come out?", a: 1994, type: "year", unit: "year",
        fact: "1994. It took Mariah Carey 25 years to hit number one with it, and it goes back up the charts every December. 🎤" },
      { level: "Hard", q: "In what year did Bing Crosby first sing White Christmas on the radio?", a: 1941, type: "year", unit: "year",
        fact: "1941, just weeks after Pearl Harbor. Guinness says his recording has sold about 50 million copies. ❄️" }
    ]
  },
  "2026-12-26": {
    rebus: {
      tiles: [{ e: "🍳" }, { e: "🎂" }],
      alt: "Rebus: a frying pan, plus a birthday cake",
      answers: ["pancake", "pancakes"],
      display: "Pancake",
      hint: "Stack them up and pour on the syrup. A frying pan, plus a cake."
    },
    theme: "Breakfast",
    hype: ["Rise and shine!", "Sunny side up!", "Full stack!"],
    oof: ["Burnt toast.", "Cold coffee.", "Soggy cereal."],
    snippet: "On this day, a Massachusetts man named <strong>James Nason</strong> got the first American patent for a coffee percolator. So today is all about breakfast.",
    questions: [
      { level: "Easy", q: "How many minutes does coffee usually steep in a French press?", a: 4, type: "ratio", unit: "minutes",
        fact: "4 minutes. Any longer and it starts to taste bitter. ☕" },
      { level: "Easy-medium", q: "How many cartoon elves are on a box of Rice Krispies?", a: 3, type: "ratio", unit: "elves",
        fact: "3: Snap, Crackle and Pop. 🥣" },
      { level: "Medium", q: "How many ounces is a Starbucks Grande?", a: 16, type: "ratio", unit: "ounces",
        fact: "16 ounces. Grande means large, but it is the middle size, between a 12-ounce Tall and a 20-ounce Venti. 🥤" },
      { level: "Medium-hard", q: "In what year did the first Starbucks open?", a: 1971, type: "year", unit: "year",
        fact: "1971, in Seattle near Pike Place Market. For years it sold beans, not drinks. 🫘" },
      { level: "Hard", q: "In what year was the coffee percolator patented?", a: 1865, type: "year", unit: "year",
        fact: "1865, the same year the Civil War ended. Percolators ruled kitchens until drip machines took over in the 1970s. 🕰️" }
    ]
  },
  "2026-12-27": {
    rebus: {
      tiles: [{ e: "🐸" }, { e: "🤴" }],
      alt: "Rebus: a frog, plus a prince",
      answers: ["frogprince", "frogprinces"],
      display: "Frog Prince",
      hint: "One kiss turns him back into royalty. A frog, plus a prince."
    },
    theme: "Fairy Tales",
    hype: ["Happily ever after!", "Bibbidi-bobbidi-boo!", "Fit like a glass slipper!"],
    oof: ["Turned into a pumpkin.", "Lost in the woods.", "Wrong castle."],
    snippet: "On this day, a new play about a boy who never grows up opened in London: <strong>Peter Pan</strong>. So today is all about fairy tales.",
    questions: [
      { level: "Easy", q: "How many glass slippers did Cinderella leave behind at the ball?", a: 1, type: "ratio", unit: "",
        fact: "1. The prince searched the whole kingdom for the foot that fit it. 👠" },
      { level: "Easy-medium", q: "How many stepsisters does Cinderella have?", a: 2, type: "ratio", unit: "stepsisters",
        fact: "2. In Disney's movie they are Anastasia and Drizella. 🧹" },
      { level: "Medium", q: "How many good fairies raise the princess in Disney's Sleeping Beauty?", a: 3, type: "ratio", unit: "fairies",
        fact: "3: Flora, Fauna and Merryweather, dressed in red, green and blue. 🧚" },
      { level: "Medium-hard", q: "How old does Rapunzel turn in the movie Tangled?", a: 18, type: "ratio", unit: "years old",
        fact: "18. Every birthday, the kingdom lets floating lanterns into the sky for her. 🏮" },
      { level: "Hard", q: "In what year did the Peter Pan play first open?", a: 1904, type: "year", unit: "year",
        fact: "1904. The first Peter Pan was played by a 37-year-old woman, Nina Boucicault. 🧚‍♂️" }
    ]
  },
  "2026-12-28": {
    rebus: {
      tiles: [{ e: "🧈" }, { e: "👆" }],
      alt: "Rebus: a stick of butter, plus a pointing finger",
      answers: ["butterfinger", "butterfingers"],
      display: "Butterfinger",
      hint: "A crunchy peanut butter candy bar. Butter, plus a finger."
    },
    theme: "Candy",
    hype: ["Sweet!", "Sugar rush!", "Taste the rainbow!"],
    oof: ["Sticky situation.", "Toothache.", "Stale."],
    snippet: "On this day, an Ohio dentist named <strong>William Semple</strong> got the first American patent for chewing gum. He hoped it would clean people's teeth. So today is all about candy.",
    questions: [
      { level: "Easy", q: "How many fingers are in a regular Kit Kat bar?", a: 4, type: "ratio", unit: "fingers",
        fact: "4 fingers to snap off one at a time. The bar first came out in England in 1935. 🍫" },
      { level: "Easy-medium", q: "How many colors of M&M's come in a regular bag?", a: 6, type: "ratio", unit: "colors",
        fact: "6: red, orange, yellow, green, blue and brown. Blue won a fan vote in 1995. 🔵" },
      { level: "Medium", q: "How many colors are in a bag of original Skittles?", a: 5, type: "ratio", unit: "colors",
        fact: "5: red, orange, yellow, green and purple. Taste the rainbow, minus blue. 🌈" },
      { level: "Medium-hard", q: "How many official jelly bean flavors does Jelly Belly make?", a: 50, type: "ratio", unit: "flavors",
        fact: "50 official flavors, from Very Cherry to Buttered Popcorn. It started with just 8 in 1976. 🫘" },
      { level: "Hard", q: "In what year did chewing gum get its first US patent?", a: 1869, type: "year", unit: "year",
        fact: "1869. Semple's gum was made with rubber and was never sold in stores. 🦷" }
    ]
  },
  "2026-12-29": {
    rebus: {
      tiles: [{ e: "🧺" }, { e: "⚽" }],
      alt: "Rebus: a basket, plus a ball",
      answers: ["basketball", "basketballs"],
      display: "Basketball",
      hint: "A sport first played with peach baskets. A basket, plus a ball."
    },
    theme: "Gym Class",
    hype: ["Nothing but net!", "Slam dunk!", "Gold star, gym class hero!"],
    oof: ["Airball.", "Picked last.", "Off the rim."],
    snippet: "On this day, a sea captain named <strong>Thomas Sullivan</strong> opened the first YMCA in the United States, in Boston. The Y turns 175 today, and its gyms gave us some famous games. So today is all about gym class.",
    questions: [
      { level: "Easy", q: "How tall is a basketball hoop, in feet?", a: 10, type: "ratio", unit: "feet",
        fact: "10 feet. The first peach baskets were nailed to a balcony rail that just happened to be that high. 🏀" },
      { level: "Easy-medium", q: "How many players does a volleyball team have on the court?", a: 6, type: "ratio", unit: "players",
        fact: "6. Volleyball was invented at a YMCA too, as a gentler game than basketball. 🏐" },
      { level: "Medium", q: "How many minutes long is an NBA game?", a: 48, type: "ratio", unit: "minutes",
        fact: "48 minutes: four quarters of 12. College men play two halves of 20. ⏱️" },
      { level: "Medium-hard", q: "How many players were on each team in the very first basketball game?", a: 9, type: "ratio", unit: "players",
        fact: "9 a side, using a soccer ball. The final score was 1 to 0. ⚽" },
      { level: "Hard", q: "In what year was basketball invented?", a: 1891, type: "year", unit: "year",
        fact: "1891, at a YMCA school in Springfield, Massachusetts, to keep students busy all winter. 🍑" }
    ]
  },
  "2026-12-30": {
    rebus: {
      tiles: [{ e: "🎉" }, { e: "🎩" }],
      alt: "Rebus: a party popper, plus a hat",
      answers: ["partyhat", "partyhats"],
      display: "Party Hat",
      hint: "What you wear at a birthday party. A party, plus a hat."
    },
    theme: "Birthdays",
    hype: ["Make a wish!", "Cake for you!", "Party time!"],
    oof: ["Candles out.", "Party pooper.", "No cake for you."],
    snippet: "On this day, two sports legends were born: golfer <strong>Tiger Woods</strong> and basketball star <strong>LeBron James</strong>. They share a birthday, so today is all about birthdays.",
    questions: [
      { level: "Easy", q: "How many days are in a leap year?", a: 366, type: "ratio", unit: "days",
        fact: "366. Babies born on February 29 only get a real birthday every 4 years. 🐸" },
      { level: "Easy-medium", q: "How old do you have to be to vote in the US?", a: 18, type: "ratio", unit: "years old",
        fact: "18, since 1971. Before that it was 21 in most of the country. 🗳️" },
      { level: "Medium", q: "How old does a girl turn at her quinceañera?", a: 15, type: "ratio", unit: "years old",
        fact: "15. Quince is Spanish for fifteen, and the party can be as big as a wedding. 👑" },
      { level: "Medium-hard", q: "How old is LeBron James turning today?", a: 42, type: "ratio", unit: "years old",
        fact: "42. Tiger Woods turns 51 today, so he was celebrating his 9th birthday the day LeBron was born. 🏀" },
      { level: "Hard", q: "How many people need to be in a room for a 50-50 chance two share a birthday?", a: 23, type: "ratio", unit: "people",
        fact: "Just 23. Most people guess way higher, like 183. 🎂" }
    ]
  },
  "2026-12-31": {
    rebus: {
      tiles: [{ e: "⚾" }, { e: "💧" }],
      alt: "Rebus: a ball, plus a drop of water",
      answers: ["balldrop", "balldrops"],
      display: "Ball Drop",
      hint: "What happens in Times Square at midnight. A ball, plus a drop."
    },
    theme: "New Year's Eve",
    hype: ["Happy New Year!", "Pop the bubbly!", "Ring it in!"],
    oof: ["Asleep before midnight.", "Resolution broken.", "Missed the countdown."],
    snippet: "On this day, a glowing ball was lowered from a tower in New York's <strong>Times Square</strong> for the very first time. Tonight it drops again, so today is all about New Year's Eve.",
    questions: [
      { level: "Easy", q: "How many days are in January?", a: 31, type: "ratio", unit: "days",
        fact: "31. January is named after Janus, the Roman god of doors and new beginnings. 🚪" },
      { level: "Easy-medium", q: "How many weeks are in a year?", a: 52, type: "ratio", unit: "weeks",
        fact: "52, plus one extra day (two in a leap year). 📅" },
      { level: "Medium", q: "How many grapes do people in Spain eat at midnight on New Year's?", a: 12, type: "ratio", unit: "grapes",
        fact: "12, one for each chime of the clock, for luck in each month ahead. 🍇" },
      { level: "Medium-hard", q: "How many minutes are in a year?", a: 525600, type: "ratio", unit: "minutes",
        fact: "525,600, just like the song in Rent says. 🎶" },
      { level: "Hard", q: "In what year was the first Times Square ball drop?", a: 1907, type: "year", unit: "year",
        fact: "1907. The first ball was made of iron and wood. Today's ball weighs more than 12,000 pounds. 💡" }
    ]
  },
  "2027-01-01": {
    rebus: {
      tiles: [{ e: "🌧️" }, { e: "🌲" }],
      alt: "Rebus: a rain cloud, plus a tree",
      answers: ["rainforest", "rainforests"],
      display: "Rainforest",
      hint: "A jungle where it rains a lot. Rain, plus a forest."
    },
    theme: "Australia",
    hype: ["G'day, genius!", "Fair dinkum!", "Beauty, mate!"],
    oof: ["Crikey!", "Strewth.", "Lost in the outback."],
    snippet: "On this day, a group of British colonies joined together to become one brand-new country: <strong>Australia</strong>. So today is all about the land down under.",
    questions: [
      { level: "Easy", q: "How many babies does a kangaroo usually have at a time?", a: 1, type: "ratio", unit: "",
        fact: "Just 1. A newborn joey is about the size of a jelly bean. 🦘" },
      { level: "Easy-medium", q: "How many states does Australia have?", a: 6, type: "ratio", unit: "states",
        fact: "6: New South Wales, Victoria, Queensland, South Australia, Western Australia and Tasmania. 🗺️" },
      { level: "Medium", q: "How many Crocodile Dundee movies are there?", a: 3, type: "ratio", unit: "movies",
        fact: "3, from 1986 to 2001, all starring Paul Hogan. 🐊" },
      { level: "Medium-hard", q: "How many times has Australia hosted the Summer Olympics?", a: 2, type: "ratio", unit: "times",
        fact: "2: Melbourne in 1956 and Sydney in 2000. Brisbane makes it 3 in 2032. 🏅" },
      { level: "Hard", q: "In what year did the Sydney Opera House open?", a: 1973, type: "year", unit: "year",
        fact: "1973. Queen Elizabeth II opened it, and a million people turned out to watch. 🎭" }
    ]
  },
  "2027-01-02": {
    rebus: {
      tiles: [{ e: "⭐" }, { e: "⚔️" }],
      alt: "Rebus: a star, plus two crossed swords",
      answers: ["starwars"],
      display: "Star Wars",
      hint: "Home of R2-D2 and C-3PO. A star, plus swords at war."
    },
    theme: "Robots",
    hype: ["Beep boop, brilliant!", "Fully charged!", "Calculated!"],
    oof: ["Does not compute.", "Battery low.", "Error 404."],
    snippet: "Today is Science Fiction Day, held on the birthday of writer <strong>Isaac Asimov</strong>. He is credited with coining the word \"robotics\", so today is all about robots.",
    questions: [
      { level: "Easy", q: "How many laws of robotics did Isaac Asimov write?", a: 3, type: "ratio", unit: "laws",
        fact: "3. The first one: a robot may not hurt a human being. 🤖" },
      { level: "Easy-medium", q: "How many kids do George and Jane Jetson have?", a: 2, type: "ratio", unit: "kids",
        fact: "2: Judy and Elroy. Rosie the robot maid does most of the chores. 🧹" },
      { level: "Medium", q: "How many Terminator movies are there?", a: 6, type: "ratio", unit: "movies",
        fact: "6, from The Terminator in 1984 to Dark Fate in 2019. He said he'd be back. 🕶️" },
      { level: "Medium-hard", q: "How many rovers has NASA landed on Mars?", a: 5, type: "ratio", unit: "rovers",
        fact: "5: Sojourner, Spirit, Opportunity, Curiosity and Perseverance. 🔴" },
      { level: "Hard", q: "How many years was WALL-E left alone cleaning up Earth?", a: 700, type: "ratio", unit: "years",
        fact: "700 years, with just a cockroach for a friend. 🪳" }
    ]
  }
};
