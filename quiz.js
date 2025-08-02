const questions = [
    {
        "question": "What is the name of Dracula's sidekick?",
        "options": {
            "A": "Frankenstein",
            "B": "Van Helsing",
            "C": "Renfield",
            "D": "Igor"
        },
        "answer": "C",
        "fact": "Renfield is a character in Bram Stoker's Dracula known for eating insects and worshipping the vampire as a god."
    },
    {
        "question": "Which phobia means you have an intense fear of Halloween?",
        "options": {
            "A": "Samhainophobia",
            "B": "Pumpkinophobia",
            "C": "Ghostophobia",
            "D": "Costumitis"
        },
        "answer": "A",
        "fact": "Named after the ancient Celtic festival Samhain, this rare phobia literally means “fear of Halloween.”"
    },
    {
        "question": "What candy is most associated with Halloween in the US?",
        "options": {
            "A": "Candy Corn",
            "B": "Tootsie Roll",
            "C": "Twix",
            "D": "Snickers"
        },
        "answer": "A",
        "fact": "Candy corn was first made in the 1880s and was originally called Chicken Feed!"
    },
    {
        "question": "What do people traditionally bob for on Halloween?",
        "options": {
            "A": "Oranges",
            "B": "Pumpkins",
            "C": "Apples",
            "D": "Coins"
        },
        "answer": "C",
        "fact": "Bobbing for apples dates back to Roman times as a love divination game during fall festivals."
    },
    {
        "question": "What was the original name of Halloween?",
        "options": {
            "A": "Witch Night",
            "B": "All Hallows' Eve",
            "C": "Ghost Day",
            "D": "Dead Moon Night"
        },
        "answer": "B",
        "fact": "“Halloween” is a contraction of “All Hallows' Eve,” the night before All Saints' Day in Christian tradition."
    },
    {
        "question": "In the movie 'Hocus Pocus', what are the names of the three witches?",
        "options": {
            "A": "Sarah, Mary, and Winifred",
            "B": "Martha, Susan, and Linda",
            "C": "Elvira, Sabrina, and Willow",
            "D": "Hazel, Glenda, and Agnes"
        },
        "answer": "A",
        "fact": "The Sanderson Sisters were played by Sarah Jessica Parker, Kathy Najimy, and Bette Midler."
    },
    {
        "question": "Which creature is said to transform during a full moon?",
        "options": {
            "A": "Vampire",
            "B": "Zombie",
            "C": "Werewolf",
            "D": "Ghost"
        },
        "answer": "C",
        "fact": "The idea that werewolves transform under a full moon is a modern addition, older legends didn't require moonlight."
    },
    {
        "question": "What plant is traditionally carved to make a Jack-o'-lantern?",
        "options": {
            "A": "Turnip",
            "B": "Pumpkin",
            "C": "Potato",
            "D": "Squash"
        },
        "answer": "B",
        "fact": "In Ireland, people originally carved faces into turnips to scare away spirits before switching to pumpkins in America."
    },
    {
        "question": "Which US state produces the most pumpkins?",
        "options": {
            "A": "Illinois",
            "B": "California",
            "C": "Texas",
            "D": "Florida"
        },
        "answer": "A",
        "fact": "Morton, Illinois, calls itself the “Pumpkin Capital of the World”, it processes 85% of the world's canned pumpkin!"
    },
    {
        "question": "What is the fear of spiders called?",
        "options": {
            "A": "Arachnophobia",
            "B": "Entomophobia",
            "C": "Ophidiophobia",
            "D": "Acrophobia"
        },
        "answer": "A",
        "fact": "Studies suggest arachnophobia may be partly evolutionary, our ancestors learned to avoid venomous creatures."
    },
    {
        "question": "Which candy was originally called 'Chicken Feed'?",
        "options": {
            "A": "Candy Corn",
            "B": "Gummy Bears",
            "C": "Licorice",
            "D": "Marshmallow Peeps"
        },
        "answer": "A",
        "fact": "It came in boxes labeled with a rooster and was advertised as a treat for “honest-to-goodness candy lovers.”"
    },
    {
        "question": "What type of creature is 'Casper'?",
        "options": {
            "A": "Vampire",
            "B": "Ghost",
            "C": "Zombie",
            "D": "Witch"
        },
        "answer": "B",
        "fact": "Casper first appeared in a 1939 children's book before becoming a cartoon icon in the 1940s."
    },
    {
        "question": "In which country did Halloween originate?",
        "options": {
            "A": "USA",
            "B": "Ireland",
            "C": "Scotland",
            "D": "Germany"
        },
        "answer": "B",
        "fact": "Halloween evolved from the Celtic festival Samhain, where people lit bonfires to ward off spirits."
    },
    {
        "question": "What does the word 'Samhain' mean?",
        "options": {
            "A": "Summer's End",
            "B": "Winter's Beginning",
            "C": "Ghost Night",
            "D": "Harvest Festival"
        },
        "answer": "A",
        "fact": "Samhain marked the Celtic New Year and the transition into the “dark half” of the year."
    },
    {
        "question": "In the Harry Potter series, what sweet treat is popular on Halloween?",
        "options": {
            "A": "Chocolate Frogs",
            "B": "Bertie Bott's Beans",
            "C": "Pumpkin Pasties",
            "D": "Cauldron Cakes"
        },
        "answer": "C",
        "fact": "Pumpkin Pasties are a favorite snack of Hogwarts students, served both on the train and at feasts."
    },
    {
        "question": "What is the name of the monster created by Dr. Frankenstein?",
        "options": {
            "A": "Frankenstein",
            "B": "The Creature",
            "C": "Igor",
            "D": "The Monster"
        },
        "answer": "B",
        "fact": "In Mary Shelley's novel, the creature is never named, calling it “Frankenstein” is actually a common mistake."
    },
    {
        "question": "Which famous horror author created the character Pennywise?",
        "options": {
            "A": "H.P. Lovecraft",
            "B": "Stephen King",
            "C": "Edgar Allan Poe",
            "D": "Clive Barker"
        },
        "answer": "B",
        "fact": "Pennywise the Dancing Clown debuted in King's 1986 novel It and was inspired by real-life serial killer John Wayne Gacy."
    },
    {
        "question": "What is the traditional Halloween color combination?",
        "options": {
            "A": "Red and Black",
            "B": "Orange and Black",
            "C": "Purple and Green",
            "D": "Yellow and Black"
        },
        "answer": "B",
        "fact": "Orange represents harvest and fall, while black symbolizes death and the unknown, perfect for Halloween's spooky vibe"
    },
    {
        "question": "What item is said to protect you from a werewolf's bite?",
        "options": {
            "A": "Silver Bullet",
            "B": "Garlic",
            "C": "Holy Water",
            "D": "Wooden Stake"
        },
        "answer": "A",
        "fact": "The silver bullet legend became popular through Hollywood movies, not traditional folklore."
    },
    {
        "question": "Which creature is known as the 'King of Halloween'?",
        "options": {
            "A": "Jack Skellington",
            "B": "Count Dracula",
            "C": "The Headless Horseman",
            "D": "The Mummy"
        },
        "answer": "A",
        "fact": "Jack Skellington, the Pumpkin King, rules Halloween Town in The Nightmare Before Christmas (1993)."
    },
    {
        "question": "Which horror movie features a haunted videotape that kills viewers in seven days?",
        "options": {
            "A": "The Grudge",
            "B": "Sinister",
            "C": "The Ring",
            "D": "Insidious"
        },
        "answer": "C",
        "fact": "The American version of The Ring (2002) is a remake of the Japanese horror film Ringu (1998), which kicked off a wave of J-horror remakes."
    },
    {
        "question": "What does a witch traditionally ride?",
        "options": {
            "A": "Black Cat",
            "B": "Cauldron",
            "C": "Broomstick",
            "D": "Wand"
        },
        "answer": "C",
        "fact": "The image of witches flying on broomsticks comes from medieval hallucinogenic salves that users would 'apply' via broom handles."
    },
    {
        "question": "Who wrote 'The Legend of Sleepy Hollow'?",
        "options": {
            "A": "Stephen King",
            "B": "Edgar Allan Poe",
            "C": "Washington Irving",
            "D": "Bram Stoker"
        },
        "answer": "C",
        "fact": "Washington Irving published The Legend of Sleepy Hollow in 1820, it's one of the first ghost stories in American literature."
    },
    {
        "question": "What Halloween monster is stitched together and reanimated?",
        "options": {
            "A": "Zombie",
            "B": "Frankenstein's Monster",
            "C": "Vampire",
            "D": "Ghoul"
        },
        "answer": "B",
        "fact": "Frankenstein is the name of the doctor, not the monster. The creature has no official name in Mary Shelley's novel."
    },
    {
        "question": "What symbol is commonly used to ward off evil spirits?",
        "options": {
            "A": "Black Cat",
            "B": "Cross",
            "C": "Pumpkin",
            "D": "Silver Bullet"
        },
        "answer": "B",
        "fact": "The cross is a powerful symbol used to repel vampires in folklore due to its religious significance in Christian beliefs."
    },
    {
        "question": "In horror stories, what does a vampire typically avoid?",
        "options": {
            "A": "Iron",
            "B": "Salt",
            "C": "Sunlight",
            "D": "Bells"
        },
        "answer": "C",
        "fact": "The idea that vampires burn in sunlight wasn't in early legends, it was popularized by the 1922 film Nosferatu."
    },
    {
        "question": "What ghost-hunting device measures electromagnetic fields?",
        "options": {
            "A": "Spirit Board",
            "B": "EMF Reader",
            "C": "Spectrometer",
            "D": "Thermometer"
        },
        "answer": "B",
        "fact": "EMF (electromagnetic field) readers are real tools used by electricians — ghost hunters co-opted them due to theories about spirits disrupting EM fields."
    },
    {
        "question": "What day follows Halloween?",
        "options": {
            "A": "All Souls' Day",
            "B": "Day of the Dead",
            "C": "All Saints' Day",
            "D": "Witch's Sabbath"
        },
        "answer": "C",
        "fact": "November 1st, All Saints' Day, is a Christian holiday honoring saints, Halloween originated as its “eve.”"
    },
    {
        "question": "What was the original purpose of dressing up in costumes on Halloween?",
        "options": {
            "A": "To celebrate harvest",
            "B": "To honor spirits",
            "C": "To scare off ghosts",
            "D": "To protect crops"
        },
        "answer": "C",
        "fact": "Ancient Celts believed dressing up confused evil spirits wandering during Samhain, the festival that inspired Halloween."
    },
    {
        "question": "In which Halloween movie does a cursed videotape exist?",
        "options": {
            "A": "The Nun",
            "B": "Annabelle",
            "C": "The Ring",
            "D": "Insidious"
        },
        "answer": "C",
        "fact": "The cursed videotape in The Ring includes surreal imagery meant to unsettle viewers, it's actually inspired by experimental film techniques"
    },
    {
        "question": "Which horror film features a villain named Freddy Krueger?",
        "options": {
            "A": "Friday the 13th",
            "B": "Nightmare on Elm Street",
            "C": "Scream",
            "D": "The Conjuring"
        },
        "answer": "B",
        "fact": "Freddy Krueger's design was based on a creepy stranger Wes Craven once saw as a child."
    },
    {
        "question": "In what shape is a witch's hat?",
        "options": {
            "A": "Square",
            "B": "Pointed",
            "C": "Flat",
            "D": "Curved"
        },
        "answer": "B",
        "fact": "The pointed witch's hat likely evolved from medieval fashion, some theories trace it to anti-Semitic imagery of the time."
    },
    {
        "question": "What does a full moon typically symbolize in horror folklore?",
        "options": {
            "A": "Peace",
            "B": "Madness",
            "C": "Power",
            "D": "Transformation"
        },
        "answer": "D",
        "fact": "In folklore, full moons trigger werewolf transformations, this idea dates back to Roman and Greek myths."
    },
    {
        "question": "Which classic monster is vulnerable to fire?",
        "options": {
            "A": "Dracula",
            "B": "Frankenstein's Monster",
            "C": "Werewolf",
            "D": "Mummy"
        },
        "answer": "B",
        "fact": "Fire is Frankenstein’s Monster's weakness because it represents mankind's control over nature, a central theme in the novel."
    },
    {
        "question": "What horror movie begins with a young girl vomiting pea soup?",
        "options": {
            "A": "The Exorcist",
            "B": "Carrie",
            "C": "Poltergeist",
            "D": "The Babadook"
        },
        "answer": "A",
        "fact": "The Exorcist (1973) was the first horror film nominated for Best Picture at the Oscars."
    },
    {
        "question": "Which author wrote the poem 'The Raven'?",
        "options": {
            "A": "Robert Frost",
            "B": "Stephen King",
            "C": "Edgar Allan Poe",
            "D": "Emily Dickinson"
        },
        "answer": "C",
        "fact": "Poe wrote The Raven in 1845, it made him famous, though he only earned about $9 for it."
    },
    {
        "question": "In vampire folklore, what substance is used to repel vampires?",
        "options": {
            "A": "Silver",
            "B": "Garlic",
            "C": "Iron",
            "D": "Salt"
        },
        "answer": "B",
        "fact": "Garlic has antiseptic properties, which is why it was believed to ward off evil, including vampires."
    },
    {
        "question": "In Mexican culture, what holiday overlaps with Halloween?",
        "options": {
            "A": "All Saints' Day",
            "B": "Día de los Muertos",
            "C": "Los Muertos Blancos",
            "D": "Festival of Skulls"
        },
        "answer": "B",
        "fact": "Día de los Muertos is a vibrant celebration of life and death, honoring ancestors with altars, marigolds, and sugar skulls."
    },
    {
        "question": "Which horror film franchise is centered around a cursed puzzle box?",
        "options": {
            "A": "Hellraiser",
            "B": "The Ring",
            "C": "Insidious",
            "D": "The Purge"
        },
        "answer": "A",
        "fact": "The puzzle box in Hellraiser is called the “Lament Configuration”, it opens a portal to another dimension."
    },
    {
        "question": "What is the name of the book used to summon the dead in 'Evil Dead'?",
        "options": {
            "A": "Book of Death",
            "B": "Necronomicon",
            "C": "Dark Codex",
            "D": "The Devil's Script"
        },
        "answer": "B",
        "fact": "The Necronomicon was invented by H.P. Lovecraft, but Evil Dead made it iconic in pop horror."
    }
];

let currentQuestionIndex = 0;
let score = 0;
const totalQuestions = 10;
let selectedQuestions = [];

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() *  (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function selectQuestions() {
    const copy = [...questions];
    shuffleArray(copy);
    selectedQuestions = copy.slice(0, totalQuestions);
}

const questionE1 = document.getElementById('questions');
const optionsE1 = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const scoreContainer = document.getElementById('score-container');
const factoid = document.getElementById("fun-fact");

function showQuestion() {
    questionE1.classList.remove("show");
    optionsE1.classList.remove("show");
    factoid.textContent = "";

    setTimeout(() => {
        const currentQuestion = selectedQuestions[currentQuestionIndex];
        questionE1.textContent = currentQuestion.question;
        optionsE1.innerHTML = "";

        for (const [key, value] of Object.entries(currentQuestion.options)) {
            const btn = document.createElement('button');
            btn.textContent = `${key}. ${value}`;
            btn.classList.add('option-btn');
            btn.dataset.key = key;
            btn.addEventListener('click', selectAnswer);
            optionsE1.appendChild(btn);
        }

        questionE1.classList.add("show");
        optionsE1.classList.add("show");
    }, 300);
}

function clearOptions() {
    optionsE1.innerHTML = '';
}

function selectAnswer() {
    const selectedKey = event.target.dataset.key;
    const correctKey = selectedQuestions[currentQuestionIndex].answer;

    const buttons = optionsE1.querySelectorAll('button');
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.key === correctKey){
            btn.classList.add('correct');
        }

        if (btn.dataset.key === selectedKey && selectedKey !== correctKey) {
            btn.classList.add('wrong');
        }
    });

    if (selectedKey === correctKey) {
        score++;
        document.getElementById("correct-sound").play();
        factoid.textContent = selectedQuestions[currentQuestionIndex].fact;
    } else {
        document.getElementById('incorrect-sound').play();
    }

    nextBtn.style.display = 'block';
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < totalQuestions) {
        showQuestion();
        nextBtn.style.display = 'none';
    } else {
        endQuiz();
    }
});

function endQuiz() {
    document.getElementById("questions").classList.add("hidden");
    document.getElementById("options").classList.add("hidden");
    document.getElementById("next-btn").style.display = "none";

    const endScreen = document.getElementById("end-screen");
    const messageE1 = document.getElementById('end-message');
    const scoreE1 = document.getElementById('end-score');
    const endImage = document.getElementById("end-image")

    let message;
    const percentage = (score / selectedQuestions.length) * 100;

    if (percentage === 100) {
        message = "You're a Graveyard Genius!";
        endImage.src = "genius.jpg";
    } else if (percentage >= 70) {
        message = "Zombies can smell your brain from a mile away!";
        endImage.src = "zombie.jpg"
    } else if (percentage >= 40) {
        message = "You survived... barely!";
        endImage.src = "grave.jpg";
    } else {
        message = "You've been cursed with trivia doom...";
        endImage.src = "tombstone.jpg";
    }

    messageE1.textContent = message;
    scoreE1.textContent = `You scored ${score} out of ${selectedQuestions.length}.`;

    endScreen.classList.remove("hidden");
    setTimeout(() => endScreen.classList.add("show"), 10);
}

document.getElementById("restart-button").addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    selectQuestions();
    document.getElementById("end-screen").classList.remove("show");
    setTimeout(() => {
        document.getElementById("end-screen").classList.add("hidden");
        document.getElementById("questions").classList.remove("hidden");
        document.getElementById("options").classList.remove("hidden");
        document.getElementById("next-btn").style.display = "block";
        showQuestion();
    }, 300);
});


document.getElementById("start-btn").addEventListener("click", () => {
    const audio = document.getElementById("bg-music");
    const startScreen = document.getElementById("start-screen");
    const quizContainer = document.getElementById("quiz-container");

    audio.play().catch(err => console.warn("Autoplay blocked:", err));

    startScreen.style.display = "none";
    quizContainer.style.display = "block";

    selectQuestions();
    showQuestion();
});

