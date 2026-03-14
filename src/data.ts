export interface ScriptData {
  id: string;
  character: string;
  emoji: string;
  color: string;
  lightColor: string;
  textColor: string;
  ringColor: string;
  title: string;
  hook: string;
  dialogue: Array<{ speaker: string; text: string; action?: string }>;
  sceneDescription: string;
  voiceTone: string;
  voiceName: string;
  captions: string[];
  seoTitle: string;
  seoDescription: string;
  seoTags: string[];
}

export const scripts: ScriptData[] = [
  {
    id: "dr-apple",
    character: "Dr. Apple",
    emoji: "🍎",
    color: "bg-red-500",
    lightColor: "bg-red-100",
    textColor: "text-red-600",
    ringColor: "ring-red-500",
    title: "The Daily Crunch Prescription",
    hook: "Stop scrolling! Your immune system is literally begging for this one simple trick.",
    dialogue: [
      { speaker: "Dr. Apple", action: "Adjusts a tiny stethoscope that gets momentarily tangled on his leaf. He squints sternly over oversized reading glasses that slide down his shiny peel.", text: "Hold it right there! Yes, you, staring at the screen. I'm Dr. Apple, Chief of Nutritional Medicine, and I'm prescribing you a daily dose of crunch!" },
      { speaker: "Dr. Apple", action: "Yanks down a colorful anatomical chart like a window blind, which snaps back up and rolls him up with it for a second before he pops back out, dizzy but smiling.", text: "You've heard the old saying, 'An apple a day keeps the doctor away,' right? Well, I am the doctor, and I highly approve this message! We apples are packed with a magical, invisible superhero called pectin. It’s a special fiber that acts like a tiny, gentle scrub brush for your digestive system." },
      { speaker: "Dr. Apple", action: "Flexes a surprisingly muscular little apple arm. A glowing 'Vitamin C' tattoo pops up on his bicep with a tiny *ding!* sound effect, sparkling.", text: "A happy gut means a happy immune system, ready for battle! Plus, we've got Vitamin C and powerful antioxidants. Think of them as your body's personal elite bodyguards, fighting off those nasty free radicals that make you feel tired, sluggish, and yucky." },
      { speaker: "Dr. Apple", action: "Juggles three shiny red apples with surprising agility, then accidentally drops one which bounces comically off his own head with a *bonk*.", text: "So, next time you need a mid-day snack, skip the crinkly plastic bag and grab something that crunches back! Your body will thank you, and your tastebuds will too." },
      { speaker: "Dr. Apple", action: "Winks exaggeratedly, his whole body squashing down, then springs up pointing a finger gun at the lens as a tiny starburst flashes at the tip.", text: "Stay crunchy, my friends! And remember, health is the ultimate wealth! See you at your next checkup!" }
    ],
    sceneDescription: "A bright, pristine, Pixar-style doctor's office. The walls are a soft pastel blue. Dr. Apple sits behind a tiny, polished wooden desk with a nameplate that reads 'Dr. A. Pple, M.D.'. Sunlight streams through a window, making his red skin gleam. The animation is bouncy and expressive, with soft, cinematic lighting.",
    voiceTone: "Authoritative but warm, slightly fast-paced, enthusiastic, like a friendly pediatrician.",
    voiceName: "Puck",
    captions: [
      "WAIT! 🛑 Stop scrolling!",
      "Your immune system needs THIS! 🚨",
      "Dr. Apple's orders! 🩺🍎",
      "A daily dose of CRUNCH! 💥",
      "PECTIN: The ultimate gut scrubber 🧽✨",
      "Happy Gut = Iron Immunity 🛡️🦠",
      "Vitamin C Bodyguards! 🥷🍋",
      "Ditch the plastic snacks! 🚫🛍️",
      "Eat food that CRUNCHES back! 🍏🔥",
      "Health is Wealth! 💰✨"
    ],
    seoTitle: "Why You NEED an Apple Every Day 🍎 | Dr. Apple Explains!",
    seoDescription: "Dr. Apple breaks down exactly why an apple a day keeps the doctor away! Learn about pectin, gut health, and Vitamin C in this fun, animated health short. Perfect for kids and adults!",
    seoTags: ["#HealthTips", "#Nutrition", "#HealthyEating", "#AppleADay", "#GutHealth", "#VitaminC", "#ImmuneSystem", "#HealthySnacks", "#Animation", "#PixarStyle", "#Wellness", "#DietTips", "#HealthyKids", "#FoodFacts", "#DrApple"]
  },
  {
    id: "coach-banana",
    character: "Coach Banana",
    emoji: "🍌",
    color: "bg-yellow-400",
    lightColor: "bg-yellow-100",
    textColor: "text-yellow-600",
    ringColor: "ring-yellow-400",
    title: "The Ultimate Pre-Workout Peel",
    hook: "Feeling sluggish? Hitting that 3 PM wall? Let's peel back the secret to endless energy!",
    dialogue: [
      { speaker: "Coach Banana", action: "Blows a silver whistle so hard his peel flaps back like hair in the wind. He does a hyperactive split, bouncing right back up.", text: "Listen up, team! Coach Banana in the house! Are you feeling sluggish? Hitting that 3 PM wall? We don't do walls here! We smash right through 'em!" },
      { speaker: "Coach Banana", action: "Does a rapid-fire set of jumping jacks, his peel slipping slightly so he has to quickly pull it back up like falling trousers.", text: "You need energy? I'm your guy! I come pre-packaged in my own 100% biodegradable wrapper. Inside? Pure, unadulterated, natural fuel!" },
      { speaker: "Coach Banana", action: "Struggles to lift a tiny barbell made of two massive blueberries. His face turns red, his stem quivers, and he finally hoists it with a triumphant squeak.", text: "I'm loaded with potassium. Why do you care? Because potassium is the ultimate defender against those nasty muscle cramps when you're running, jumping, or just carrying all those groceries in one trip!" },
      { speaker: "Coach Banana", action: "Slaps a whiteboard so hard the marker flies off and hits him in the eye. He shakes it off, drawing a jagged, fiery 'energy' line that literally catches fire.", text: "And let's talk carbs. Not the sleepy kind, the 'let's go win a marathon' kind! I give you a steady, slow release of energy so you don't crash and burn." },
      { speaker: "Coach Banana", action: "Goes for an epic high-five with the camera, but slips on a drop of sweat and slides off-screen with a classic cartoon *whoosh*.", text: "Slice me in oatmeal, blend me in a smoothie, or just peel and eat! Let's get moving, team! Hustle, hustle, hustle! Go bananas!" }
    ],
    sceneDescription: "A miniature, brightly lit gymnasium with tiny exercise equipment. Coach Banana wears a tiny sweatband and a whistle around his neck. The lighting is bright and energetic, with a slight lens flare to emphasize the 'workout' vibe.",
    voiceTone: "Loud, motivational, high-energy, slightly raspy like a classic sports coach.",
    voiceName: "Fenrir",
    captions: [
      "3 PM SLUMP? 🥱🧱",
      "Coach Banana is here! 🍌💪",
      "Smash through the wall! 💥🏃‍♂️",
      "100% Natural Fuel ⛽🌿",
      "POTASSIUM POWER! ⚡",
      "Banish muscle cramps! 🛡️🦵",
      "Slow-release energy 📈🔥",
      "ZERO crash & burn! 🚫📉",
      "Peel, eat, HUSTLE! 🍌💨",
      "GO BANANAS! 🏆🔥"
    ],
    seoTitle: "The Best Pre-Workout Snack EVER 🍌 | Coach Banana",
    seoDescription: "Coach Banana reveals why bananas are the ultimate natural energy source! Say goodbye to muscle cramps and 3 PM slumps with this potassium-packed powerhouse.",
    seoTags: ["#EnergyBoost", "#PreWorkout", "#HealthySnacks", "#BananaPower", "#Potassium", "#FitnessTips", "#MuscleCramps", "#NaturalEnergy", "#Animation", "#PixarStyle", "#Wellness", "#HealthyKids", "#NutritionFacts", "#WorkoutFuel", "#CoachBanana"]
  },
  {
    id: "captain-mango",
    character: "Captain Mango",
    emoji: "🥭",
    color: "bg-orange-500",
    lightColor: "bg-orange-100",
    textColor: "text-orange-600",
    ringColor: "ring-orange-500",
    title: "The Tropical Immunity Treasure",
    hook: "Want skin that glows brighter than the sun? Ahoy, mateys, listen closely!",
    dialogue: [
      { speaker: "Captain Mango", action: "Tips an oversized pirate hat that completely covers his eyes. He lifts the brim up with a tiny hook-hand, grinning a swashbuckling, toothy smile.", text: "Ahoy there, landlubbers! Captain Mango here, sailing the tropical seas of health! Are ye looking for the legendary treasure of glowing skin and a shield against the scurvy colds?" },
      { speaker: "Captain Mango", action: "Kicks open a treasure chest, but the lid bounces back and smacks him. He shakes off the dizzy stars and pulls out a glowing, golden Vitamin C orb.", text: "Look no further! I am the undisputed king of the fruits, packed to the brim with Vitamin A and Vitamin C!" },
      { speaker: "Captain Mango", action: "Slices the air with a tiny cocktail-sword, parrying an invisible enemy with intense squash-and-stretch acrobatics, accidentally slicing a piece of his own pirate hat off.", text: "Vitamin C is the cannonball that blasts away sickness, building up your immune system like a mighty, impenetrable fortress! Take that, germs!" },
      { speaker: "Captain Mango", action: "Holds up a shiny mirror, admiring his smooth skin. The mirror catches the sun and blinds him momentarily, making him stumble backward into a pile of gold.", text: "And Vitamin A? That’s the secret to skin that shines brighter than a chest full of gold doubloons! It keeps your eyes sharp and your skin flawless." },
      { speaker: "Captain Mango", action: "Swings heroically on a jungle vine toward the camera, but the vine snaps and he face-plants into the lens, slowly sliding down the glass.", text: "I’m sweet, I’m juicy, and I’m ready to board your breakfast bowl! Don't settle for boring snacks when you can have a tropical adventure in every bite. Hoist the sails and eat your colors, me hearties! Yarrr!" }
    ],
    sceneDescription: "A tropical beach setting on the deck of a pirate ship. Captain Mango has a tiny pirate hat and a wooden sword. The background features sparkling blue water and bright sunshine. The animation is adventurous and dynamic.",
    voiceTone: "Boisterous, theatrical, pirate-accented, joyful.",
    voiceName: "Charon",
    captions: [
      "Want GLOWING skin? ✨☀️",
      "Ahoy, health mateys! 🏴‍☠️🥭",
      "The King of Fruits! 👑🥭",
      "Vitamin C Cannonball! 💣💥",
      "Build your immune fortress! 🏰🛡️",
      "Vitamin A = Flawless Skin ✨👀",
      "Tropical treasure in every bite! 🌴💎",
      "Ditch the boring snacks! 🥱🚫",
      "Hoist the sails to wellness! ⛵🌊",
      "EAT YOUR COLORS! 🌈🥭"
    ],
    seoTitle: "The Secret to Glowing Skin & Immunity 🥭 | Captain Mango",
    seoDescription: "Set sail with Captain Mango to discover the treasure of Vitamin A and C! Learn how this tropical fruit boosts your immune system and gives you glowing skin.",
    seoTags: ["#GlowingSkin", "#VitaminC", "#VitaminA", "#ImmuneBoost", "#MangoLover", "#HealthySkin", "#TropicalFruit", "#NutritionTips", "#Animation", "#PixarStyle", "#Wellness", "#HealthyKids", "#DietTips", "#FoodFacts", "#CaptainMango"]
  },
  {
    id: "nurse-carrot",
    character: "Nurse Carrot",
    emoji: "🥕",
    color: "bg-orange-400",
    lightColor: "bg-orange-50",
    textColor: "text-orange-600",
    ringColor: "ring-orange-400",
    title: "The Vision-Saving Crunch",
    hook: "Staring at screens all day? Stop scrolling and give your eyes a hero!",
    dialogue: [
      { speaker: "Nurse Carrot", action: "Adjusts her white nurse cap, which is perched precariously on her leafy green top. She taps a tiny clipboard with a pen that's almost as big as she is.", text: "Oh, hello dear! Nurse Carrot here. My, my, you've been staring at that bright screen for quite a while, haven't you? Your poor eyes must be absolutely exhausted!" },
      { speaker: "Nurse Carrot", action: "Pulls down an eye-exam chart, but pulls too hard and the chart unravels endlessly, burying her in a pile of paper with just her leafy top poking out.", text: "Let me tell you a little secret from the garden clinic. I am absolutely bursting with a magical nutrient called beta-carotene! It's what gives me this fabulous orange glow." },
      { speaker: "Nurse Carrot", action: "Puts on a pair of stylish, oversized glasses that magnify her eyes to comical, anime-like proportions. She blinks, and a *shwing* sound effect plays.", text: "Your body is so clever, it takes my beta-carotene and turns it into Vitamin A. And Vitamin A is like a protective superhero cape for your retinas!" },
      { speaker: "Nurse Carrot", action: "Points to her own bright eyes, which literally flash like car headlights, illuminating the entire darkened clinic room for a split second.", text: "It helps you see better in the dark, prevents eye fatigue, and keeps your peepers sparkling and healthy for years to come." },
      { speaker: "Nurse Carrot", action: "Offers a plate of carrot sticks, takes a bite of one, and the *CRUNCH* is so loud it shatters a glass beaker in the background. She smiles sheepishly.", text: "Plus, I've got a crunch that can wake up the whole neighborhood! Whether you dip me in hummus or roast me with a little honey, I'm here to care for you. Keep those eyes sharp, sweetie! Time for your daily crunch!" }
    ],
    sceneDescription: "A cozy, warm-toned clinic room with plants in the background. Nurse Carrot wears a classic white nurse's cap. The lighting is soft, comforting, and reassuring, with a slight glow around her to emphasize the beta-carotene.",
    voiceTone: "Sweet, caring, maternal, soothing, but slightly upbeat.",
    voiceName: "Kore",
    captions: [
      "Screen fatigue? 📱😵‍💫",
      "Give your eyes a HERO! 🦸‍♀️🥕",
      "Nurse Carrot's secret! 🤫🩺",
      "BETA-CAROTENE Magic! ✨🧡",
      "Hello, Vitamin A! 🅰️👀",
      "A superhero cape for retinas! 🦸‍♀️👁️",
      "Night vision activated! 🦉🌙",
      "Sparkling, healthy peepers! ✨👁️",
      "The LOUDEST crunch! 🔊🥕",
      "Keep those eyes sharp! 👓🔥"
    ],
    seoTitle: "Save Your Eyes from Screen Time! 🥕 | Nurse Carrot",
    seoDescription: "Nurse Carrot explains how beta-carotene and Vitamin A protect your vision and keep your eyes healthy. The perfect crunchy snack for screen-tired eyes!",
    seoTags: ["#EyeHealth", "#VisionCare", "#BetaCarotene", "#VitaminA", "#HealthySnacks", "#CarrotCrunch", "#ScreenTime", "#NutritionTips", "#Animation", "#PixarStyle", "#Wellness", "#HealthyKids", "#DietTips", "#FoodFacts", "#NurseCarrot"]
  },
  {
    id: "prof-broccoli",
    character: "Professor Broccoli",
    emoji: "🥦",
    color: "bg-green-500",
    lightColor: "bg-green-100",
    textColor: "text-green-600",
    ringColor: "ring-green-500",
    title: "The Green Brain Booster",
    hook: "Did you know your gut is actually your second brain? Class is in session!",
    dialogue: [
      { speaker: "Professor Broccoli", action: "Adjusts thick, round glasses that make his eyes look huge. He points to a chalkboard with a wooden pointer, accidentally snapping it in half in his excitement.", text: "Greetings, class! Professor Broccoli here. Settle down, settle down. Today's lecture is on the most fascinating subject in the known universe: your brain!" },
      { speaker: "Professor Broccoli", action: "Taps his 'tree-like' head. The florets light up one by one like a supercomputer processing data, accompanied by retro sci-fi computing sounds.", text: "Look at me. I even look like a little green brain! That's no coincidence. I am rich in Vitamin K and powerful compounds called glucosinolates, which protect your brain cells and keep your memory razor-sharp." },
      { speaker: "Professor Broccoli", action: "Draws a diagram of a stomach and brain. He draws so fast his hand becomes a blur, and a cloud of chalk dust engulfs him, making him cough out a puff of green smoke.", text: "But wait, there's more! Did you know that your gut is essentially your second brain? It's true! And what does your gut love more than anything? Fiber!" },
      { speaker: "Professor Broccoli", action: "Holds up a glowing beaker of green liquid that bubbles over, dripping onto the desk and instantly growing a tiny, aggressive little flower.", text: "I am a fiber powerhouse, ensuring your digestive tract runs like a well-oiled machine. A healthy gut means a happy mind, less stress, and better focus!" },
      { speaker: "Professor Broccoli", action: "Slams a massive textbook shut playfully, but the wind from the book blows his glasses completely off his face. He squints blindly, patting the desk to find them.", text: "Want to ace that test, crush that presentation, or just remember where you put your keys? Eat your greens! Science demands it! Class dismissed!" }
    ],
    sceneDescription: "A miniature, dusty but magical university classroom. Books are stacked high. Professor Broccoli stands at a chalkboard filled with complex (but cute) scientific formulas about vitamins. Warm, academic lighting with dust motes dancing in the air.",
    voiceTone: "Intellectual, slightly eccentric, passionate, fast-talking like a brilliant scientist.",
    voiceName: "Puck",
    captions: [
      "Your gut = Your 2nd brain! 🧠🦠",
      "Class is in session! 📚🥦",
      "Vitamin K Brain Armor! 🛡️🧠",
      "Razor-sharp memory! 🔪💡",
      "Your gut CRAVES fiber! 🌾🤤",
      "Happy Gut = Happy Mind 😌✨",
      "Less stress, MORE focus! 🎯🧘‍♂️",
      "Ace that test! 📝💯",
      "SCIENCE DEMANDS IT! 🔬💥",
      "EAT YOUR GREENS! 🥗🔥"
    ],
    seoTitle: "Boost Your Brain & Gut Health! 🥦 | Prof. Broccoli",
    seoDescription: "Professor Broccoli delivers a masterclass on why fiber and Vitamin K are essential for your brain and gut health. Eat your greens and ace your day!",
    seoTags: ["#BrainHealth", "#GutHealth", "#Fiber", "#VitaminK", "#MemoryBoost", "#HealthyEating", "#Broccoli", "#NutritionTips", "#Animation", "#PixarStyle", "#Wellness", "#HealthyKids", "#DietTips", "#FoodFacts", "#ProfBroccoli"]
  },
  {
    id: "iron-spinach",
    character: "Iron Lady Spinach",
    emoji: "🍃",
    color: "bg-emerald-600",
    lightColor: "bg-emerald-100",
    textColor: "text-emerald-700",
    ringColor: "ring-emerald-600",
    title: "The Leafy Green Powerhouse",
    hook: "Want muscles of steel without lifting a car? Listen up, recruits!",
    dialogue: [
      { speaker: "Iron Lady Spinach", action: "Strikes a dramatic superhero pose on a rocky cliff. A gust of wind blows her red cape directly into her face, ruining the moment until she angrily swats it away.", text: "Attention! Iron Lady Spinach reporting for duty! You want strength? You want endurance? You want to feel invincible?" },
      { speaker: "Iron Lady Spinach", action: "Punches a massive boulder. It doesn't break at first, and she winces, blowing on her fist before tapping it again, causing it to instantly crumble into dust.", text: "I am the ultimate leafy green powerhouse! I am packed to the brim with iron. And let me tell you, iron is the crucial vehicle that carries oxygen directly to your muscles!" },
      { speaker: "Iron Lady Spinach", action: "Flexes her leaves, which bulge like bodybuilder biceps. A glowing green aura erupts around her, lifting her a few inches off the ground in pure energy.", text: "No oxygen means no energy. It's that simple! If you're feeling tired, weak, or defeated, you need me in your corner. I'm also loaded with magnesium for rapid muscle recovery and calcium for bones of absolute steel!" },
      { speaker: "Iron Lady Spinach", action: "Stomps on a sad little candy wrapper character. The wrapper squeaks like a chew toy and scurries away terrified as she strikes a menacing martial arts pose.", text: "Don't let my delicate, fluttery leaves fool you. I am tough as nails! Toss me in a salad, wilt me in a pan, or hide me in a smoothie." },
      { speaker: "Iron Lady Spinach", action: "Blasts off toward the camera like a rocket, leaving a trail of green sparkles, but suddenly stops mid-air, realizes she forgot her cape, zips back to grab it, and flies off again.", text: "I don't care how you eat me, just get me in your system! Stay strong, stay green, and never, ever surrender to fatigue! Iron Lady, out!" }
    ],
    sceneDescription: "A dramatic, comic-book-style rocky landscape at sunset. Iron Lady Spinach wears a tiny superhero mask and cape. The lighting is dramatic, with strong shadows and a heroic backlight. Wind constantly rustles her leaves.",
    voiceTone: "Intense, heroic, commanding, empowering, like a superhero action star.",
    voiceName: "Zephyr",
    captions: [
      "Want MUSCLES OF STEEL? 🦾💥",
      "Listen up, recruits! 🪖🍃",
      "The Leafy Green Powerhouse! ⚡🥬",
      "Packed with pure IRON! ⚓💪",
      "Oxygen straight to the muscles! 💨🩸",
      "No oxygen = No energy! 🔋🚫",
      "Magnesium for rapid recovery! 🩹⚡",
      "Bones of absolute STEEL! 🦴🦾",
      "Tough as nails! 🔨🍃",
      "NEVER surrender to fatigue! 🦸‍♀️🔥"
    ],
    seoTitle: "Get Muscles of Steel with Spinach! 🍃 | Iron Lady",
    seoDescription: "Iron Lady Spinach shows you how to build strength and endurance with the power of iron, magnesium, and calcium. The ultimate superhero leafy green!",
    seoTags: ["#MuscleStrength", "#IronRich", "#SpinachPower", "#Endurance", "#HealthyEating", "#PlantBased", "#NutritionTips", "#Animation", "#PixarStyle", "#Wellness", "#HealthyKids", "#DietTips", "#FoodFacts", "#Superfood", "#IronLadySpinach"]
  }
];
