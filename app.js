const allQuestions = [
    {
        id_pregunta: 1,
        cancion: 'Viva la Vida (Coldplay)',
        tiempo_gramatical: 'USED TO',
        letra_incompleta: 'I _______ (rule) the world',
        verbo_infinitivo: 'rule',
        respuesta_correcta: 'used to rule',
        fragmento_audio: 'https://www.youtube.com/watch?v=dvgZkm1xWPE&t=35',
        opciones: ['rule', 'ruled', 'used to rule', 'was ruling'],
        hint: 'Utiliza "used to" para hábitos pasados'
    },
    {
        id_pregunta: 2,
        cancion: 'Someone Like You (Adele)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'I _______ (hear) that you settled down',
        verbo_infinitivo: 'hear',
        respuesta_correcta: 'heard',
        fragmento_audio: 'https://www.youtube.com/watch?v=hLQl3WQQoQ0&t=8',
        opciones: ['used to hear', 'hear', 'heard', 'was hearing'],
        hint: 'Verbo irregular en pasado simple'
    },
    {
        id_pregunta: 3,
        cancion: 'Robot Voices (Twenty One Pilots)',
        tiempo_gramatical: 'PAST CONTINUOUS',
        letra_incompleta: 'I _______ (look) for love this year',
        verbo_infinitivo: 'look',
        respuesta_correcta: "wasn't looking",
        fragmento_audio: 'https://www.youtube.com/watch?v=o-LPIqIGuH0&list=RDo-LPIqIGuH0&start_radio=1',
        opciones: ["wasn't looking", "didn't look", "don't look", 'am not looking'],
        hint: "Forma negativa del pasado continuo - wasn't/weren't + verbo-ing"
    },
    {
        id_pregunta: 4,
        cancion: 'Shape of You (Ed Sheeran)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'The club _______ (be) the reason why we started talking',
        verbo_infinitivo: 'be',
        respuesta_correcta: 'was',
        fragmento_audio: 'https://www.youtube.com/watch?v=JGwWNGJdvx8&t=18',
        opciones: ['is', 'were', 'been', 'was'],
        hint: 'Verbo to be en pasado simple'
    },
    {
        id_pregunta: 5,
        cancion: 'Counting Stars (OneRepublic)',
        tiempo_gramatical: 'USED TO',
        letra_incompleta: 'Everything that kills me makes me feel alive, but I _______ (dream) about living',
        verbo_infinitivo: 'dream',
        respuesta_correcta: 'used to dream',
        fragmento_audio: 'https://www.youtube.com/watch?v=hT_nvWreIhg&t=48',
        opciones: ['dreamed', 'dream', 'was dreaming', 'used to dream'],
        hint: 'Hábito pasado que ya no ocurre'
    },
    {
        id_pregunta: 6,
        cancion: 'Rolling in the Deep (Adele)',
        tiempo_gramatical: 'PAST CONTINUOUS',
        letra_incompleta: 'We _______ (have) it all',
        verbo_infinitivo: 'have',
        respuesta_correcta: 'were having',
        fragmento_audio: 'https://www.youtube.com/watch?v=rYEDA3JcQqw&t=68',
        opciones: ['were having', 'had', 'used to have', 'have'],
        hint: 'Describe la acción de fondo - were + verbo-ing'
    },
    {
        id_pregunta: 7,
        cancion: 'Robot Voices (Twenty One Pilots)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: "My robot _______ (tell) me that I shouldn't fear",
        verbo_infinitivo: 'tell',
        respuesta_correcta: 'told',
        fragmento_audio: 'https://www.youtube.com/watch?v=o-LPIqIGuH0&list=RDo-LPIqIGuH0&start_radio=1',
        opciones: ['tell', 'tells', 'told', 'was telling'],
        hint: 'Verbo irregular en pasado simple - tell → told'
    },
    {
        id_pregunta: 8,
        cancion: 'Someone You Loved (Lewis Capaldi)',
        tiempo_gramatical: 'USED TO',
        letra_incompleta: 'I _______ (be) by myself now',
        verbo_infinitivo: 'be',
        respuesta_correcta: 'used to be',
        fragmento_audio: 'https://www.youtube.com/watch?v=zABLecsR5UE&t=58',
        opciones: ['was', 'were', 'used to be', 'am being'],
        hint: 'Estado pasado que cambió - used to + infinitivo'
    },
    {
        id_pregunta: 9,
        cancion: 'Car Radio (Twenty One Pilots)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: "'Cause somebody _______ (steal) my car radio",
        verbo_infinitivo: 'steal',
        respuesta_correcta: 'stole',
        fragmento_audio: 'https://www.youtube.com/watch?v=92XVwY54h5k&list=RD92XVwY54h5k&start_radio=1',
        opciones: ['steal', 'stole', 'stolen', 'was stealing'],
        hint: 'Verbo irregular en pasado simple - steal → stole'
    },
    {
        id_pregunta: 10,
        cancion: 'Say Something (A Great Big World)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'I _______ (give) up on you',
        verbo_infinitivo: 'give',
        respuesta_correcta: 'gave',
        fragmento_audio: 'https://www.youtube.com/watch?v=-2U0Ivkn2Ds&t=15',
        opciones: ['gave', 'give', 'was giving', 'given'],
        hint: 'Verbo irregular - give → gave'
    },
    {
        id_pregunta: 11,
        cancion: 'The Contract (Twenty One Pilots)',
        tiempo_gramatical: 'USED TO',
        letra_incompleta: 'Ooh promises and contracts I _______ (see)',
        verbo_infinitivo: 'see',
        respuesta_correcta: 'used to see',
        fragmento_audio: 'https://www.youtube.com/watch?v=QZfH7cFp3Ys&list=RDQZfH7cFp3Ys&start_radio=1',
        opciones: ['saw', 'see', 'used to see', 'was seeing'],
        hint: 'Hábito o estado pasado que ya no ocurre'
    },
    {
        id_pregunta: 12,
        cancion: 'Perfect (Ed Sheeran)',
        tiempo_gramatical: 'PAST CONTINUOUS',
        letra_incompleta: 'We _______ (dance) in the dark',
        verbo_infinitivo: 'dance',
        respuesta_correcta: 'were dancing',
        fragmento_audio: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g&t=95',
        opciones: ['danced', 'dance', 'were dancing', 'used to dance'],
        hint: 'Escena en desarrollo - were + dancing'
    },
    {
        id_pregunta: 13,
        cancion: 'Let It Be (The Beatles)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'When I _______ (find) myself in times of trouble',
        verbo_infinitivo: 'find',
        respuesta_correcta: 'found',
        fragmento_audio: 'https://www.youtube.com/watch?v=QDYfEBY9NM4&t=8',
        opciones: ['find', 'found', 'finded', 'was finding'],
        hint: 'Verbo irregular - find → found'
    },
    {
        id_pregunta: 14,
        cancion: 'Uptown Funk (Bruno Mars)',
        tiempo_gramatical: 'PAST CONTINUOUS',
        letra_incompleta: "Girls hit your hallelujah, 'cause I _______ (rock) with you",
        verbo_infinitivo: 'rock',
        respuesta_correcta: 'was rocking',
        fragmento_audio: 'https://www.youtube.com/watch?v=OPf0YbXqDm0&t=52',
        opciones: ['rocked', 'was rocking', 'rock', 'used to rock'],
        hint: 'Acción continua en el pasado'
    },
    {
        id_pregunta: 15,
        cancion: 'Back to December (Taylor Swift)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'You _______ (give) me all your love',
        verbo_infinitivo: 'give',
        respuesta_correcta: 'gave',
        fragmento_audio: 'https://www.youtube.com/watch?v=QUwxKWT6m7U&t=68',
        opciones: ['give', 'were giving', 'gave', 'given'],
        hint: 'Acción completa en el pasado'
    },
    {
        id_pregunta: 16,
        cancion: 'Locked Out of Heaven (Bruno Mars)',
        tiempo_gramatical: 'PAST CONTINUOUS',
        letra_incompleta: 'It _______ (show) me the light',
        verbo_infinitivo: 'show',
        respuesta_correcta: 'was showing',
        fragmento_audio: 'https://www.youtube.com/watch?v=e-fA-gBCkj0&t=45',
        opciones: ['showed', 'shows', 'was showing', 'used to show'],
        hint: 'Acción en progreso - was + verbo-ing'
    },
    {
        id_pregunta: 17,
        cancion: 'I Love It (Icona Pop)',
        tiempo_gramatical: 'SIMPLE PAST',
        letra_incompleta: 'I _______ (crash) my car into the bridge',
        verbo_infinitivo: 'crash',
        respuesta_correcta: 'crashed',
        fragmento_audio: 'https://www.youtube.com/watch?v=UxxajLWwzqY&t=58',
        opciones: ['crash', 'crashed', 'was crashing', 'used to crash'],
        hint: 'Verbo regular en pasado simple'
    },
    {
        id_pregunta: 18,
        cancion: "Don't Start Now (Dua Lipa)",
        tiempo_gramatical: 'USED TO',
        letra_incompleta: "The way I _______ (be)",
        verbo_infinitivo: 'be',
        respuesta_correcta: 'used to be',
        fragmento_audio: 'https://www.youtube.com/watch?v=oygrmJFKYZY&t=48',
        opciones: ['was', 'am', 'were', 'used to be'],
        hint: 'Estado pasado que cambió'
    }
];

// Variables del juego
let difficulty = null;
let playerName = '';
let questions = [];
let currentQuestion = 0;
let selectedAnswer = '';
let score = 0;
let showResult = false;
let isCorrect = false;
let gameFinished = false;
let timeLeft = 30;
let timerActive = true;
let showHint = false;
let timerInterval;
let gameStarted = false;
let showLeaderboard = false;

// Colores por dificultad
const difficultyColors = {
    easy: {
        gradient: 'from-blue-600 via-green-500 to-teal-500',
        primary: 'blue-600',
        secondary: 'green-500',
        card: 'from-blue-600 to-green-500'
    },
    medium: {
        gradient: 'from-yellow-500 via-orange-500 to-red-500',
        primary: 'yellow-500',
        secondary: 'orange-500',
        card: 'from-yellow-500 to-orange-500'
    },
    hard: {
        gradient: 'from-purple-600 via-pink-500 to-rose-500',
        primary: 'purple-600',
        secondary: 'pink-500',
        card: 'from-purple-600 to-pink-500'
    }
};

// Guardar y obtener leaderboard de localStorage
function getLeaderboard() {
    const saved = localStorage.getItem('grammarJukeboxLeaderboard');
    return saved ? JSON.parse(saved) : [];
}

function saveToLeaderboard(name, score, difficulty) {
    const leaderboard = getLeaderboard();
    leaderboard.push({
        name: name,
        score: score,
        difficulty: difficulty,
        date: new Date().toISOString()
    });
    
    // Ordenar por puntuación descendente
    leaderboard.sort((a, b) => b.score - a.score);
    
    // Guardar solo top 5
    const top5 = leaderboard.slice(0, 5);
    localStorage.setItem('grammarJukeboxLeaderboard', JSON.stringify(top5));
}

function getMedal(position) {
    if (position === 0) return '🥇';
    if (position === 1) return '🥈';
    if (position === 2) return '🥉';
    return '🏅';
}

// Detectar cuando el usuario sale de la página
document.addEventListener('visibilitychange', function() {
    if (document.hidden && timerActive && !showResult) {
        // Pausar el temporizador cuando el usuario sale
        timerActive = false;
        if (timerInterval) clearInterval(timerInterval);
    } else if (!document.hidden && !showResult && gameStarted && !gameFinished && !timerActive) {
        // Reanudar el temporizador cuando vuelve
        timerActive = true;
        startTimer();
    }
});

function selectDifficulty(level) {
    difficulty = level;
    render();
}

function startGame() {
    const nameInput = document.getElementById('playerName');
    if (!nameInput || !nameInput.value.trim()) {
        alert('Por favor ingresa tu nombre');
        return;
    }
    
    playerName = nameInput.value.trim();
    gameStarted = true;
    
    let numQuestions;
    if (difficulty === 'easy') {
        numQuestions = 10;
    } else if (difficulty === 'medium') {
        numQuestions = 12;
    } else {
        numQuestions = 15;
    }
    
    // Seleccionar preguntas aleatorias
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    questions = shuffled.slice(0, numQuestions);
    
    startTimer();
    render();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (timerActive && timeLeft > 0 && !showResult) {
            timeLeft--;
            render();
        } else if (timeLeft === 0 && !showResult) {
            isCorrect = false;
            showResult = true;
            timerActive = false;
            render();
        }
    }, 1000);
}

function playAudio() {
    const question = questions[currentQuestion];
    if (question.fragmento_audio) {
        // Pausar el temporizador antes de abrir YouTube
        timerActive = false;
        if (timerInterval) clearInterval(timerInterval);
        
        window.open(question.fragmento_audio, '_blank');
    }
}

function checkAnswer() {
    timerActive = false;
    const question = questions[currentQuestion];
    const correct = selectedAnswer.toLowerCase().trim() === question.respuesta_correcta.toLowerCase();

    isCorrect = correct;
    if (correct) score += 10;
    showResult = true;
    render();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        selectedAnswer = '';
        showResult = false;
        isCorrect = false;
        timeLeft = 30;
        timerActive = true;
        showHint = false;
        startTimer();
        render();
    } else {
        gameFinished = true;
        clearInterval(timerInterval);
        // Guardar en leaderboard
        saveToLeaderboard(playerName, score, difficulty);
        render();
    }
}

function restartGame() {
    difficulty = null;
    playerName = '';
    gameStarted = false;
    questions = [];
    currentQuestion = 0;
    selectedAnswer = '';
    score = 0;
    showResult = false;
    isCorrect = false;
    gameFinished = false;
    timeLeft = 30;
    timerActive = true;
    showHint = false;
    showLeaderboard = false;
    if (timerInterval) clearInterval(timerInterval);
    render();
}

function viewLeaderboard() {
    showLeaderboard = true;
    render();
}

function closeLeaderboard() {
    showLeaderboard = false;
    render();
}

function render() {
    const app = document.getElementById('app');
    const colors = difficulty ? difficultyColors[difficulty] : difficultyColors.hard;

    // Pantalla de Leaderboard
    if (showLeaderboard) {
        const leaderboard = getLeaderboard();
        app.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br ${colors.gradient} flex items-center justify-center p-4">
                <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
                    <div class="text-center mb-6">
                        <h2 class="text-4xl font-bold mb-2">🏆 Tabla de Clasificación</h2>
                        <p class="text-gray-600">Top 5 Mejores Jugadores</p>
                    </div>
                    
                    ${leaderboard.length === 0 ? `
                        <div class="text-center py-12">
                            <p class="text-gray-500 text-xl">No hay puntuaciones todavía</p>
                            <p class="text-gray-400">¡Sé el primero en jugar!</p>
                        </div>
                    ` : `
                        <div class="space-y-4">
                            ${leaderboard.map((entry, index) => `
                                <div class="flex items-center justify-between p-4 rounded-xl ${
                                    index === 0 ? 'bg-yellow-50 border-2 border-yellow-400' :
                                    index === 1 ? 'bg-gray-50 border-2 border-gray-400' :
                                    index === 2 ? 'bg-orange-50 border-2 border-orange-400' :
                                    'bg-gray-50 border-2 border-gray-200'
                                }">
                                    <div class="flex items-center gap-4">
                                        <span class="text-4xl">${getMedal(index)}</span>
                                        <div>
                                            <p class="font-bold text-lg">${entry.name}</p>
                                            <p class="text-sm text-gray-600">
                                                ${entry.difficulty === 'easy' ? 'Fácil 😊' : 
                                                  entry.difficulty === 'medium' ? 'Medio 😐' : 
                                                  'Difícil 😤'}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="text-right">
                                        <p class="text-2xl font-bold text-${colors.primary}">${entry.score}</p>
                                        <p class="text-sm text-gray-500">puntos</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                    
                    <button onclick="closeLeaderboard()" class="mt-6 w-full bg-gradient-to-r ${colors.card} text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transform hover:scale-105 transition">
                        Volver
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // Menú de selección de dificultad
    if (!difficulty) {
        app.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
                <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full">
                    <div class="text-center mb-8">
                        <div class="flex items-center justify-center gap-3 mb-4">
                            <span class="text-5xl">🎵</span>
                            <h1 class="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                The Grammar Jukebox Challenge
                            </h1>
                        </div>
                        <p class="text-gray-600 text-lg">Selecciona tu nivel de dificultad</p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <!-- Fácil -->
                        <div onclick="selectDifficulty('easy')" class="cursor-pointer bg-gradient-to-br from-blue-500 to-green-500 rounded-2xl p-6 text-white transform hover:scale-105 transition shadow-xl hover:shadow-2xl">
                            <div class="text-center">
                                <div class="text-6xl mb-4">😊</div>
                                <h3 class="text-2xl font-bold mb-2">FÁCIL</h3>
                                <p class="text-sm opacity-90 mb-4">10 preguntas</p>
                                <div class="bg-white bg-opacity-20 rounded-lg p-3">
                                    <p class="text-sm font-semibold">Nivel Principiante</p>
                                </div>
                            </div>
                        </div>

                        <!-- Medio -->
                        <div onclick="selectDifficulty('medium')" class="cursor-pointer bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl p-6 text-white transform hover:scale-105 transition shadow-xl hover:shadow-2xl">
                            <div class="text-center">
                                <div class="text-6xl mb-4">😐</div>
                                <h3 class="text-2xl font-bold mb-2">MEDIO</h3>
                                <p class="text-sm opacity-90 mb-4">12 preguntas</p>
                                <div class="bg-white bg-opacity-20 rounded-lg p-3">
                                    <p class="text-sm font-semibold">Nivel Intermedio</p>
                                </div>
                            </div>
                        </div>

                        <!-- Difícil -->
                        <div onclick="selectDifficulty('hard')" class="cursor-pointer bg-gradient-to-br from-purple-600 to-pink-500 rounded-2xl p-6 text-white transform hover:scale-105 transition shadow-xl hover:shadow-2xl">
                            <div class="text-center">
                                <div class="text-6xl mb-4">😤</div>
                                <h3 class="text-2xl font-bold mb-2">DIFÍCIL</h3>
                                <p class="text-sm opacity-90 mb-4">15 preguntas</p>
                                <div class="bg-white bg-opacity-20 rounded-lg p-3">
                                    <p class="text-sm font-semibold">Nivel Avanzado</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button onclick="viewLeaderboard()" class="w-full bg-gray-700 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition flex items-center justify-center gap-2">
                        🏆 Ver Tabla de Clasificación
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // Pantalla de ingreso de nombre
    if (!gameStarted) {
        app.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br ${colors.gradient} flex items-center justify-center p-4">
                <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
                    <div class="text-center mb-6">
                        <span class="text-6xl mb-4 block">${difficulty === 'easy' ? '😊' : difficulty === 'medium' ? '😐' : '😤'}</span>
                        <h2 class="text-3xl font-bold mb-2">Modo ${difficulty === 'easy' ? 'FÁCIL' : difficulty === 'medium' ? 'MEDIO' : 'DIFÍCIL'}</h2>
                        <p class="text-gray-600">¿Cuál es tu nombre?</p>
                    </div>

                    <input 
                        type="text" 
                        id="playerName" 
                        placeholder="Ingresa tu nombre" 
                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-lg mb-6 focus:outline-none focus:border-${colors.primary}"
                        maxlength="20"
                        onkeypress="if(event.key === 'Enter') startGame()"
                    />

                    <button onclick="startGame()" class="w-full bg-gradient-to-r ${colors.card} text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transform hover:scale-105 transition mb-3">
                        🎮 Comenzar Juego
                    </button>

                    <button onclick="difficulty = null; render()" class="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-300 transition">
                        ← Volver
                    </button>
                </div>
            </div>
        `;
        return;
    }

    const question = questions[currentQuestion];

    // Pantalla final
    if (gameFinished) {
        const maxScore = questions.length * 10;
        const percentage = Math.round((score / maxScore) * 100);
        const leaderboard = getLeaderboard();
        const currentPlayerRank = leaderboard.findIndex(entry => 
            entry.name === playerName && entry.score === score
        );
        
        app.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br ${colors.gradient} flex items-center justify-center p-4">
                <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
                    <div class="text-6xl mb-4 animate-bounce">🏆</div>
                    <h2 class="text-4xl font-bold mb-4 text-gray-800">¡Juego Terminado!</h2>
                    <p class="text-xl text-gray-600 mb-4">${playerName}</p>
                    <div class="text-7xl font-bold bg-gradient-to-r ${colors.card} bg-clip-text text-transparent mb-2">
                        ${score}
                    </div>
                    <div class="text-2xl text-gray-600 mb-4">de ${maxScore} puntos (${percentage}%)</div>
                    
                    ${currentPlayerRank !== -1 && currentPlayerRank < 5 ? `
                        <div class="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4 mb-4">
                            <p class="text-yellow-800 font-bold text-lg">
                                ${getMedal(currentPlayerRank)} ¡Entraste al Top 5!
                            </p>
                            <p class="text-yellow-700">Posición #${currentPlayerRank + 1}</p>
                        </div>
                    ` : ''}
                    
                    <p class="text-xl text-gray-600 mb-6">
                        ${percentage >= 87 ? '🎉 ¡MAESTRO DE LA GRAMÁTICA!' : 
                          percentage >= 67 ? '👏 ¡MUY BIEN!' : 
                          percentage >= 47 ? '👍 ¡BUEN TRABAJO!' : 
                          '💪 ¡SIGUE PRACTICANDO!'}
                    </p>
                    
                    <button onclick="viewLeaderboard()" class="w-full bg-yellow-500 text-white py-3 rounded-xl font-bold text-lg hover:bg-yellow-600 transition mb-3">
                        🏆 Ver Clasificación
                    </button>
                    
                    <button onclick="restartGame()" class="w-full bg-gradient-to-r ${colors.card} text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transform hover:scale-105 transition">
                        🔄 Jugar de Nuevo
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // Pantalla del juego
    app.innerHTML = `
        <div class="min-h-screen bg-gradient-to-br ${colors.gradient} flex items-center justify-center p-4">
            <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full">

                <!-- Header -->
                <div class="text-center mb-6">
                    <div class="flex items-center justify-center gap-3 mb-2">
                        <span class="text-4xl">🎵</span>
                        <h1 class="text-3xl font-bold bg-gradient-to-r ${colors.card} bg-clip-text text-transparent">
The Grammar Jukebox Challenge
</h1>
</div>
<p class="text-gray-600">${playerName} - Modo ${difficulty === 'easy' ? 'FÁCIL 😊' : difficulty === 'medium' ? 'MEDIO 😐' : 'DIFÍCIL 😤'}</p>
</div>
<!-- Score & Timer -->
            <div class="flex items-center justify-between mb-6">
                <div class="bg-gradient-to-r from-${colors.primary} to-${colors.secondary} bg-opacity-20 px-6 py-3 rounded-full">
                    <span class="font-bold text-${colors.primary} text-xl">🏆 ${score} puntos</span>
                </div>
                <div class="flex items-center gap-2 px-6 py-3 rounded-full ${
                    timeLeft <= 10 ? 'bg-red-100 animate-pulse' : 'bg-blue-100'
                }">
                    <span class="text-2xl">⏰</span>
                    <span class="font-bold text-xl ${timeLeft <= 10 ? 'text-red-600' : 'text-blue-600'}">
                        ${timeLeft}s
                    </span>
                </div>
            </div>

            <!-- Progress Bar -->
            <div class="mb-6">
                <div class="flex justify-between text-sm text-gray-600 mb-2">
                    <span class="font-semibold">Pregunta ${currentQuestion + 1} de ${questions.length}</span>
                    <span class="font-bold px-3 py-1 rounded-full ${
                        question.tiempo_gramatical === 'USED TO' ? 'bg-green-100 text-green-700' :
                        question.tiempo_gramatical === 'PAST CONTINUOUS' ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                    }">
                        ${question.tiempo_gramatical}
                    </span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-3">
                    <div class="bg-gradient-to-r ${colors.card} h-3 rounded-full transition-all"
                        style="width: ${((currentQuestion + 1) / questions.length) * 100}%">
                    </div>
                </div>
            </div>

            <!-- Song Card -->
            <div class="bg-gradient-to-r ${colors.card} rounded-2xl p-6 mb-6 text-white shadow-xl">
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <h3 class="font-bold text-2xl mb-1">🎵 ${question.cancion}</h3>
                        <p class="text-sm opacity-90">Verbo: <span class="font-bold">(${question.verbo_infinitivo})</span></p>
                    </div>
                    <button onclick="playAudio()" class="bg-white text-${colors.primary} p-4 rounded-full hover:bg-gray-100 transition transform hover:scale-110 shadow-lg">
                        ▶️
                    </button>
                </div>
                
                <div class="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
                    <p class="text-xl font-medium leading-relaxed">
                        "${question.letra_incompleta}"
                    </p>
                </div>
            </div>

            <!-- Hint -->
            ${!showResult ? `
                <div class="mb-4 text-center">
                    <button onclick="showHint = !showHint; render()" class="inline-flex items-center gap-2 text-${colors.primary} hover:text-${colors.secondary} font-semibold">
                        ❓ ${showHint ? 'Ocultar ayuda' : 'NEED HELP?'}
                    </button>
                    ${showHint ? `
                        <div class="mt-3 bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
                            <p class="text-yellow-800 font-medium">💡 ${question.hint}</p>
                        </div>
                    ` : ''}
                </div>
            ` : ''}

            <!-- Options -->
            ${!showResult ? `
                <div class="mb-6 grid grid-cols-1 gap-3">
                    ${question.opciones.map(opcion => `
                        <button onclick="selectedAnswer='${opcion.replace(/'/g, "\\'")}'; render()" class="px-6 py-4 rounded-xl border-2 text-left transition font-bold text-lg ${
                            selectedAnswer === opcion
                                ? `border-${colors.primary} bg-${colors.primary} bg-opacity-10 shadow-lg transform scale-105`
                                : 'border-gray-300 hover:border-${colors.primary} hover:bg-gray-50'
                        }">
                            ${opcion}
                        </button>
                    `).join('')}
                </div>
            ` : ''}

            <!-- Result -->
            ${showResult ? `
                <div class="mb-6 p-6 rounded-xl shadow-lg ${
                    isCorrect ? 'bg-green-50 border-2 border-green-500' : 'bg-red-50 border-2 border-red-500'
                }">
                    <div class="flex items-center gap-3 mb-3">
                        <span class="text-3xl">${isCorrect ? '✅' : '❌'}</span>
                        <span class="font-bold text-2xl ${isCorrect ? 'text-green-600' : 'text-red-600'}">
                            ${isCorrect ? '¡CORRECTO! +10 puntos' : 'INCORRECTO'}
                        </span>
                    </div>
                    <div class="bg-white rounded-lg p-4">
                        <p class="text-gray-700 font-medium mb-2">
                            ✅ Respuesta correcta: <span class="font-bold text-xl text-${colors.primary}">${question.respuesta_correcta}</span>
                        </p>
                    </div>
                </div>
            ` : ''}

            <!-- Action Button -->
            <div class="flex gap-4">
                ${!showResult ? `
                    <button onclick="checkAnswer()" ${!selectedAnswer ? 'disabled' : ''} class="flex-1 bg-gradient-to-r ${colors.card} text-white py-5 rounded-xl font-bold text-xl hover:shadow-lg transform hover:scale-105 transition ${!selectedAnswer ? 'opacity-50 cursor-not-allowed' : ''}">
                        ✓ COMPROBAR RESPUESTA
                    </button>
                ` : `
                    <button onclick="nextQuestion()" class="flex-1 bg-gradient-to-r ${colors.card} text-white py-5 rounded-xl font-bold text-xl hover:shadow-lg transform hover:scale-105 transition">
                        ${currentQuestion < questions.length - 1 ? '→ SIGUIENTE CANCIÓN' : '🏆 VER RESULTADOS FINALES'}
                    </button>
                `}
            </div>

        </div>
    </div>
`;}
// Iniciar
render();