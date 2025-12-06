// ============================================
// ISHA'S BIRTHDAY - UNLOCK MY HEART GAME
// ============================================

// Game State
let currentQuestion = 0;
let heartsCollected = 0;

// Questions Data - All about YOUR love story! 💕
const questions = [
    {
        question: "Where did our paths first cross? ❤️✨",
        options: ["On the moon", "Bumpy", "In the stars", "Linkedin"],
        correct: 1,
        hint: "It's where fate swiped right on us ❤️🐝",
        memoryTitle: "The Day Fate Swiped Right",
        memoryText: "Of all the people in the world, of all the apps, of all the moments, you found me, and I found you. Bumpy gave me the greatest gift of my life, you. Never Had I ever thought I would casually end up finding a treasure like you, or maybe it wasn't casual at all, maybe there are greater powers at play here. In any case, what I know for sure is that my luck is etraordinary. ❤️"
    },
    {
        question: "When did our beautiful story officially begin? ❤️📅",
        options: ["Beginning of universe", "15th June", "1st June", "14th February"],
        correct: 2,
        hint: "Summer was at peak, the first day of a special month ❤️",
        memoryTitle: "June 1st - Our Day One",
        memoryText: "6 months ago, on the first of June, my life changed forever. I had no idea back then that this random conversation would become the most important and beautiful part of my days. Every moment since then has been like a gift to me, the sweetest, most adorable, and magical gift I have ever received. ❤️🎁"
    },
    {
        question: "What was our first 'date' activity together? ❤️🎵",
        options: ["Watched a movie together", "Played some kabaddi", "Went to the moon together", "Had a jam on Spotify"],
        correct: 3,
        hint: "A classic way to connect through melodies ❤️🎵",
        memoryTitle: "Our First 'Date' - Music Lovers",
        memoryText: "Who knew listening to songs could be so romantic? Our first music session wasn't just listening, it was the beginning of a beautiful story, the story of 'us'. Every song we shared is now a beautiful memory, from the wild Bhojpuri and English to the soft, romantic, and sad Hindi songs, along with talking to you, I had already won everything that mattered, with you everyday feels like wining 🎵❤️"
    },
    {
        question: "Which bird is extremely jealous of our love? 🦚",
        options: ["Chicken", "Sparrow", "Peacock (Mor)", "Dragon"],
        correct: 2,
        hint: "It's colorful, proud, and in Hindi it's called 🦚",
        memoryTitle: "The Jealous Mor 🦚",
        memoryText: "I still think of the day when talked to you for hours lying on a bike, and a mor came to join us, I said it was jealous of me having a girl like you, and you made me laugh with 'mor crying in the corner' Now every time I see a mor, I think back of that day, and all the magical laughs we shared. The mor is jealous, the mornis are running after me, but my heart? It only runs to you, baby. ❤️"
    },
    {
        question: "What do you always tell me, and melt me with? 💭",
        options: ["\"I'm hungry\"", "\"I am just a baby\"", "\"I miss you\"", "\"I am a magical girl\""],
        correct: 2,
        hint: "Three little words that make my heart melt every time ❤️",
        memoryTitle: "\"I Miss You\" - The Words that melt my soul",
        memoryText: "Every time you say 'I miss you', my heart does that thing where it feels as if it might burst out of all the sweetness it gets filled with. And you already know, baby, I miss you more. Every second of every day. I miss you when we're not talking, and somehow I even miss you when we ARE talking. Sounds impossible, Maybe. But that's what you do to me baby, and I am not complaining at all. ❤️"
    }
];

// Encouragement messages for wrong answers
const encouragements = [
    "So close, baby, Try again 💕",
    "Hmm, think about our story 💭",
    "You know this one, sweetness 🥰",
    "My heart believes in you, Try again 💖",
    "Almost there, Think harder, baby 🤔💕"
];

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    createPeacock();

    // Prepare background music for looping
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.loop = true; // Loop the music
    bgMusic.volume = 0;
});

// Create floating hearts background
function createFloatingHearts() {
    const heartsBg = document.getElementById('heartsBg');
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '🩷'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsBg.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 500);
}

// Create the jealous peacock 🦚
function createPeacock() {
    const peacock = document.createElement('div');
    peacock.className = 'peacock-container';
    peacock.id = 'jealousPeacock';
    peacock.innerHTML = `
        <span class="peacock-emoji">🦚</span>
        <div class="peacock-speech">Still jealous of your love 💔😤</div>
    `;
    document.body.appendChild(peacock);
}

// ============================================
// GAME FUNCTIONS
// ============================================

function startGame() {
    // Hide intro, show game
    document.getElementById('introScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');

    // Load first question
    loadQuestion();

    // Start and fade in background music
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.play().then(() => {
        console.log('Background music started successfully');
    }).catch((error) => {
        console.log('Background music failed to start:', error);
    });
    fadeIn(bgMusic, 0.3, 1500); // Fade in over 1.5 seconds to target volume 0.3
}

function loadQuestion() {
    const q = questions[currentQuestion];

    // Update question number
    document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of 5`;

    // Update question text with typing effect
    const questionText = document.getElementById('questionText');
    questionText.textContent = q.question;

    // Clear and load options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });

        // Reset hint
    document.getElementById('hintText').classList.remove('show');
    document.getElementById('hintText').textContent = q.hint;

    // Animate the question container
    const container = document.getElementById('questionContainer');
    container.style.animation = 'none';
    container.offsetHeight; // Trigger reflow
    container.style.animation = 'slideIn 0.5s ease';

    // Resume background music for subsequent questions
    if (currentQuestion > 0) {
        document.getElementById('bgMusic').play().catch(() => {});
    }
}

function checkAnswer(selectedIndex) {
    const q = questions[currentQuestion];
    const options = document.querySelectorAll('.option-btn');

    // Disable all buttons
    options.forEach(btn => btn.disabled = true);

    if (selectedIndex === q.correct) {
        // CORRECT ANSWER! 🎉
        options[selectedIndex].classList.add('correct');

        // Fill the heart
        fillHeart(currentQuestion);

        // Show memory reveal after a short delay
        setTimeout(() => {
            showMemory(q.memoryTitle, q.memoryText);
        }, 800);

    } else {
        // Wrong answer - but be encouraging!
        options[selectedIndex].classList.add('wrong');

        // Show encouragement
        showEncouragement();

        // Re-enable buttons after a moment
        setTimeout(() => {
            options.forEach(btn => {
                btn.disabled = false;
                btn.classList.remove('wrong');
            });
        }, 1500);
    }
}

function fillHeart(index) {
    const heart = document.getElementById(`heart${index + 1}`);
    heart.textContent = '❤️';
    heart.classList.add('filled');
    heartsCollected++;
}

function showHint() {
    const hintText = document.getElementById('hintText');
    hintText.classList.add('show');
}

function showMemory(title, text) {
    document.getElementById('memoryTitle').textContent = title;
    document.getElementById('memoryText').textContent = text;
    document.getElementById('memoryReveal').classList.add('show');
    
    // Show peacock on question 4 (the mor question!)
    if (currentQuestion === 3) {
        document.getElementById('jealousPeacock').classList.add('show');
    }
}

function nextQuestion() {
    // Hide memory reveal
    document.getElementById('memoryReveal').classList.remove('show');
    
    currentQuestion++;
    
    if (currentQuestion >= questions.length) {
        // ALL QUESTIONS COMPLETE! Show finale!
        setTimeout(() => {
            showFinale();
        }, 500);
    } else {
        // Load next question
        setTimeout(() => {
            loadQuestion();
        }, 300);
    }
}

function showEncouragement() {
    // Remove any existing encouragement
    const existing = document.querySelector('.encouragement');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = 'encouragement';
    msg.textContent = encouragements[Math.floor(Math.random() * encouragements.length)];
    document.body.appendChild(msg);
    
    setTimeout(() => {
        msg.remove();
    }, 3000);
}

// ============================================
// FINALE - THE BIG REVEAL! 💖
// ============================================

function showFinale() {
    // Hide game screen
    document.getElementById('gameScreen').classList.remove('active');

    // Show final screen
    document.getElementById('finalScreen').classList.add('active');

    // Fade out background music smoothly
    fadeOut(document.getElementById('bgMusic'), 6000);

    // Start confetti!
    setTimeout(() => {
        startConfetti();
    }, 500);

    // Play romantic music
    setTimeout(() => {
        playFinalMusic();
    }, 1500);

    // Show peacock in finale too
    setTimeout(() => {
        document.getElementById('jealousPeacock').classList.add('show');
    }, 3000);
}

// ============================================
// CONFETTI SYSTEM 🎊
// ============================================

function startConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#ff6b9d', '#c44569', '#ffd700', '#ff8fab', '#fff0f5', '#ff69b4', '#ffb6c1'];
    const shapes = ['heart', 'circle', 'rectangle'];
    
    // Create confetti pieces
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }
    
    function drawHeart(x, y, size, color, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation * Math.PI / 180);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, -size / 4);
        ctx.bezierCurveTo(size / 2, -size, size, -size / 4, 0, size / 2);
        ctx.bezierCurveTo(-size, -size / 4, -size / 2, -size, 0, -size / 4);
        ctx.fill();
        ctx.restore();
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach(piece => {
            piece.y += piece.speedY;
            piece.x += piece.speedX;
            piece.rotation += piece.rotationSpeed;
            
            // Reset when off screen
            if (piece.y > canvas.height + 20) {
                piece.y = -20;
                piece.x = Math.random() * canvas.width;
            }
            
            ctx.save();
            ctx.translate(piece.x, piece.y);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            
            if (piece.shape === 'heart') {
                drawHeart(0, 0, piece.size, piece.color, 0);
            } else if (piece.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
            }
            
            ctx.restore();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// AUDIO FUNCTIONS 🎵
// ============================================

function playSound(type) {
    if (type === 'correct') {
        const sound = document.getElementById('correctSound');
        sound.currentTime = 0;
        sound.volume = 0.5;
        sound.play().catch(() => {}); // Catch autoplay errors
    }
}

function playFinalMusic() {
    const music = document.getElementById('finalMusic');
    music.volume = 0.0;
    music.play().catch(() => {});
    fadeIn(music, 0.3, 4000); // Fade in over 4 seconds
}

function fadeIn(audio, targetVolume, duration) {
    audio.volume = 0;
    const steps = 50;
    const stepDuration = duration / steps;
    const volumeStep = targetVolume / steps;
    let currentStep = 0;

    const fadeInterval = setInterval(() => {
        currentStep++;
        audio.volume = Math.min(currentStep * volumeStep, targetVolume);
        if (currentStep >= steps) {
            clearInterval(fadeInterval);
        }
    }, stepDuration);
}

function fadeOut(audio, duration) {
    const startVolume = audio.volume;
    const steps = 50;
    const stepDuration = duration / steps;
    const volumeStep = startVolume / steps;
    let currentStep = 0;

    const fadeInterval = setInterval(() => {
        currentStep++;
        audio.volume = Math.max(startVolume - currentStep * volumeStep, 0);
        if (currentStep >= steps) {
            clearInterval(fadeInterval);
            audio.pause();
        }
    }, stepDuration);
}

// ============================================
// EXTRA MAGICAL EFFECTS ✨
// ============================================

// Sparkle effect on click anywhere
document.addEventListener('click', function(e) {
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    for (let i = 0; i < 5; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle-effect';
        sparkle.style.left = (x + Math.random() * 40 - 20) + 'px';
        sparkle.style.top = (y + Math.random() * 40 - 20) + 'px';
        sparkle.style.background = ['#ff6b9d', '#ffd700', '#ff8fab', '#c44569'][Math.floor(Math.random() * 4)];
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

// Typing effect for dramatic text reveals
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ============================================
// SPECIAL MIDNIGHT SURPRISE 🌙
// ============================================

// Check if it's exactly midnight (her birthday!)
function checkMidnight() {
    const now = new Date();
    if (now.getHours() === 0 && now.getMinutes() === 0) {
        triggerMidnightSurprise();
    }
}

function triggerMidnightSurprise() {
    // Extra special confetti burst!
    const colors = ['#ff6b9d', '#ffd700', '#ff8fab'];
    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createSparkle(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight
            );
        }, i * 30);
    }
}

// Check every minute
setInterval(checkMidnight, 60000);

// ============================================
// LOVE LETTER CONTENT - YOUR WORDS GO HERE!
// ============================================

/*
    IMPORTANT: Replace the placeholder text in index.html 
    inside the <div id="letterBody"> with your actual 
    heartfelt paragraph when you're ready!
    
    Example structure:
    
    <p>Dear Isha,</p>
    <p>Your first paragraph here...</p>
    <p>Your second paragraph here...</p>
    <p>Your closing thoughts...</p>
*/

// ============================================
// CONSOLE EASTER EGG 🥚
// ============================================

console.log(`
    💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕
    
    Hey! If Isha is reading this somehow...
    
    Your Big Bear spent hours making this for you!
    He really, REALLY loves you. 🐻❤️
    
    Happy Birthday, Sweetness! 🎂
    
    💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕💕
`);

// ============================================
// INITIALIZE EVERYTHING
// ============================================

console.log("🎂 Isha's Birthday Game Loaded! Ready to unlock some hearts! 💕");