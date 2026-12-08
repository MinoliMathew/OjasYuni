/* pick the text for the current language (getLang comes from i18n.js) */

function t(field) {
    if (typeof field === "string") return field;
    return field[getLang()] ?? field.es;
}


const questions = [

    // dosha preguntas

    {
        category: "dosha",
        question: {
            es: "¿Cómo describirías naturalmente tu estructura corporal?",
            en: "How would you naturally describe your body build?"
        },
        options: [
            {
                text: { es: "Fina y delgada", en: "Thin and slender" },
                score: { vata: 1 }
            },
            {
                text: { es: "Proporcionada, definida, estructura mediana", en: "Proportionate, defined, medium build" },
                score: { pitta: 1 }
            },
            {
                text: { es: "Robusta, ancha o de constitución fuerte", en: "Sturdy, broad, or strongly built" },
                score: { kapha: 1 }
            }
        ]
    },

    {
        category: "dosha",
        question: {
            es: "¿Cómo es tu cabello natural y actual?",
            en: "What is your hair like, both naturally and currently?"
        },
        options: [
            {
                text: {
                    es: "Seco, fino, ligero, tiende al frizz, negro o café oscuro",
                    en: "Dry, fine, light, prone to frizz; black or dark brown"
                },
                score: { vata: 1 }
            },
            {
                text: {
                    es: "Fino a medio, suave, puede ser grasoso o delicado, con tendencia rojiza o clara",
                    en: "Fine to medium, soft, may be oily or delicate; tends toward reddish or light shades"
                },
                score: { pitta: 1 }
            },
            {
                text: {
                    es: "Grueso, grasoso, abundante, pesado y generalmente resistente, con tendencia a canas",
                    en: "Thick, oily, abundant, heavy and generally strong; tends to go gray"
                },
                score: { kapha: 1 }
            }
        ]
    },

    {
        category: "dosha",
        question: {
            es: "¿Cómo suele ser tu patrón natural de eliminación intestinal?",
            en: "What are your natural bowel movements usually like?"
        },
        options: [
            {
                text: {
                    es: "Variable o irregular, puede tender a seco",
                    en: "Variable or irregular; can tend to be dry"
                },
                score: { vata: 1 }
            },
            {
                text: {
                    es: "Regular y suave, relativamente frecuente",
                    en: "Regular and soft; relatively frequent"
                },
                score: { pitta: 1 }
            },
            {
                text: {
                    es: "Más lento o espaciado, con tendencia a evacuaciones más pesadas y grasosas",
                    en: "Slower or less frequent; stools tend to be heavier and oilier"
                },
                score: { kapha: 1 }
            }
        ]
    },

    {
        category: "dosha",
        question: {
            es: "Sin intentar modificarlo, ¿cómo sientes que son tu pulso y actividad física habitual?",
            en: "Without trying to change anything, how would you describe your pulse and usual physical activity?"
        },
        options: [
            {
                text: {
                    es: "Pulso frágil y débil; actividad física variable o irregular",
                    en: "Faint, weak pulse; variable or irregular physical activity"
                },
                score: { vata: 1 }
            },
            {
                text: {
                    es: "Pulso firme y marcado; actividad física activa",
                    en: "Firm, pronounced pulse; physically active"
                },
                score: { pitta: 1 }
            },
            {
                text: {
                    es: "Pulso lento; actividad física tranquila, estable y pausada",
                    en: "Slow pulse; calm, steady, unhurried physical activity"
                },
                score: { kapha: 1 }
            }
        ]
    },

    {
        category: "dosha",
        question: {
            es: "¿Cómo tiendes a relacionarte con tus creencias o prácticas espirituales?",
            en: "How do you tend to relate to your beliefs or spiritual practices?"
        },
        options: [
            {
                text: {
                    es: "Curiosa, cambiante y explorativa. Te interesan diferentes ideas",
                    en: "Curious, changeable and exploratory. You're drawn to different ideas"
                },
                score: { vata: 1 }
            },
            {
                text: {
                    es: "Intensa, analítica y determinada",
                    en: "Intense, analytical and determined"
                },
                score: { pitta: 1 }
            },
            {
                text: {
                    es: "Constante, firme, tradicional y basada en la confianza",
                    en: "Constant, steadfast, traditional and based on trust"
                },
                score: { kapha: 1 }
            }
        ]
    },


    // biotipo preguntas

    {
        category: "biotipo",
        question: {
            es: "¿Cómo describirías tu piel de manera natural?",
            en: "How would you describe your skin in its natural state?"
        },
        options: [
            {
                text: {
                    es: "Temperatura fría, textura seca y áspera. Puede verse pálida, opaca o cetrina.",
                    en: "Cool to the touch, dry and rough. It may look pale, dull or sallow."
                },
                score: { melancolico: 1 }
            },
            {
                text: {
                    es: "Temperatura cálida, textura húmeda o flexible. Suele verse sonrosada, luminosa y saludable.",
                    en: "Warm to the touch, moist or supple. It usually looks rosy, radiant and healthy."
                },
                score: { sanguineo: 1 }
            },
            {
                text: {
                    es: "Temperatura fría, textura húmeda, suave y delicada. Puede ser pálida o clara y sensible a irritaciones externas.",
                    en: "Cool to the touch, moist, soft and delicate. It may be pale or fair and sensitive to external irritants."
                },
                score: { flematico: 1 }
            },
            {
                text: {
                    es: "Temperatura cálida o caliente, textura seca. Tiende a enrojecerse con facilidad y no tolera bien el exceso de calor ambiental.",
                    en: "Warm or hot to the touch, dry. It flushes easily and doesn't tolerate hot weather well."
                },
                score: { colerico: 1 }
            }
        ]
    },

    {
        category: "biotipo",
        question: {
            es: "¿Qué es lo que más te molesta o te hace perder la paciencia?",
            en: "What bothers you most or makes you lose your patience?"
        },
        options: [
            {
                text: {
                    es: "La superficialidad, el desorden, la impuntualidad y que no se respeten las reglas.",
                    en: "Superficiality, disorder, lateness, and people not respecting the rules."
                },
                score: { melancolico: 1 }
            },
            {
                text: {
                    es: "La rutina aburrida, el aislamiento, la crítica hacia mi persona y sentirme ignorado.",
                    en: "Boring routine, isolation, being criticized, and feeling ignored."
                },
                score: { sanguineo: 1 }
            },
            {
                text: {
                    es: "Las discusiones a gritos, las presiones de tiempo injustificadas y los dramas emocionales.",
                    en: "Shouting matches, unnecessary time pressure, and emotional drama."
                },
                score: { flematico: 1 }
            },
            {
                text: {
                    es: "La incompetencia, la falta de iniciativa y que las cosas no se hagan a mi manera o a mi ritmo.",
                    en: "Incompetence, lack of initiative, and things not being done my way or at my pace."
                },
                score: { colerico: 1 }
            }
        ]
    },

    {
        category: "biotipo",
        question: {
            es: "Cuando surge un problema inesperado, ¿cuál suele ser tu reacción espontánea?",
            en: "When an unexpected problem comes up, what is your usual gut reaction?"
        },
        options: [
            {
                text: {
                    es: "Me detengo a analizar las causas y las posibles consecuencias. Busco la solución perfecta y ordenada, aunque me preocupe de más.",
                    en: "I stop to analyze the causes and possible consequences. I look for the perfect, orderly solution, even if I end up worrying too much."
                },
                score: { melancolico: 1 }
            },
            {
                text: {
                    es: "Lo tomo con entusiasmo o ligereza; improviso una solución creativa sobre la marcha y busco apoyo en grupo.",
                    en: "I take it with enthusiasm or lightly; I improvise a creative solution on the fly and look to the group for support."
                },
                score: { sanguineo: 1 }
            },
            {
                text: {
                    es: "Mantengo la calma absoluta, no me altero. Prefiero observar y esperar a que las cosas se calmen antes de actuar.",
                    en: "I stay completely calm and don't get rattled. I prefer to observe and wait for things to settle before acting."
                },
                score: { flematico: 1 }
            },
            {
                text: {
                    es: "Me activo de inmediato, tomo el control de la situación y dirijo a los demás para resolver el problema rápido. Me molesta la lentitud.",
                    en: "I spring into action right away, take control of the situation and direct others to solve the problem quickly. Slowness annoys me."
                },
                score: { colerico: 1 }
            }
        ]
    },

    {
        category: "biotipo",
        question: {
            es: "¿Qué tipo de actividades tienden a atraer más tu atención?",
            en: "What kinds of activities tend to draw your attention the most?"
        },
        options: [
            {
                text: {
                    es: "Arte, análisis, lectura, investigación o actividades profundas",
                    en: "Art, analysis, reading, research or in-depth activities"
                },
                score: { melancolico: 1 }
            },
            {
                text: {
                    es: "Socializar, experiencias nuevas, creatividad y entretenimiento",
                    en: "Socializing, new experiences, creativity and entertainment"
                },
                score: { sanguineo: 1 }
            },
            {
                text: {
                    es: "Actividades tranquilas, prácticas, familiares o relacionadas con el bienestar",
                    en: "Calm, practical, family-oriented or wellness-related activities"
                },
                score: { flematico: 1 }
            },
            {
                text: {
                    es: "Retos, liderazgo, competencia y alcanzar objetivos",
                    en: "Challenges, leadership, competition and achieving goals"
                },
                score: { colerico: 1 }
            }
        ]
    },

    {
        category: "biotipo",
        question: {
            es: "¿Cómo describirías tu manera habitual de recordar información?",
            en: "How would you describe the way you usually remember information?"
        },
        options: [
            {
                text: {
                    es: "Recuerdas detalles, conversaciones y experiencias durante mucho tiempo",
                    en: "You remember details, conversations and experiences for a long time"
                },
                score: { melancolico: 1 }
            },
            {
                text: {
                    es: "Recuerdas fácilmente experiencias que te emocionaron o interesaron",
                    en: "You easily remember experiences that excited or interested you"
                },
                score: { sanguineo: 1 }
            },
            {
                text: {
                    es: "Aprendes de forma gradual pero conservas lo aprendido",
                    en: "You learn gradually but hold on to what you've learned"
                },
                score: { flematico: 1 }
            },
            {
                text: {
                    es: "Recuerdas especialmente aquello que consideras útil para conseguir un objetivo",
                    en: "You especially remember whatever you find useful for reaching a goal"
                },
                score: { colerico: 1 }
            }
        ]
    }

];


/* result data */

const doshaSvgs = {
    vata: "./images/VATA.svg",
    pitta: "./images/PITA.svg",
    kapha: "./images/KAPHA.svg"
};

const biotypeSvgs = {
    melancolico: {es:"./images/MELANCOLICO.svg", en:"./images/engMELANCOLICO.svg"},
    sanguineo: {es:"./images/SANGUINEO.svg", en:"./images/engSANGUINEO.svg"},
    flematico: {es:"./images/FLEMATICO.svg", en:"./images/engFLEMATICO.svg"},
    colerico:{es:"./images/COLERICO.svg", en:"./images/engCOLERICO.svg"},
};

const biotypeNames = {
    melancolico: { es: "Melancólico", en: "Melancholic" },
    sanguineo: { es: "Sanguíneo", en: "Sanguine" },
    flematico: { es: "Flemático", en: "Phlegmatic" },
    colerico: { es: "Colérico", en: "Choleric" }
};

const combinationDescriptions = {

    vata: {
        melancolico: {
            es: "Vata + Melancólico: Representa el desequilibrio clásico de Vata, compartiendo las cualidades de frío y sequedad. Cuidar sus pensamientos.",
            en: "Vata + Melancholic: Represents the classic Vata imbalance, sharing the qualities of cold and dryness. Take care of your thoughts."
        },
        sanguineo: {
            es: "Vata + Sanguíneo: Representa la faceta más extrovertida, alegre y creativa de Vata. El elemento aire dota a este biotipo de una tremenda ligereza. Esforzarse en sus metas.",
            en: "Vata + Sanguine: Represents the most outgoing, cheerful and creative side of Vata. The air element gives this biotype tremendous lightness. Put effort into your goals."
        },
        flematico: {
            es: "Vata + Flemático: Un temperamento flemático aporta la estabilidad de la que Vata carece. Enfocarse en balancear sus pensamientos con la realidad.",
            en: "Vata + Phlegmatic: A phlegmatic temperament brings the stability that Vata lacks. Focus on balancing your thoughts with reality."
        },
        colerico: {
            es: "Vata + Colérico: Perfil sumamente rápido, creativo y autoexigente. Tiende a la impaciencia y al estrés cuando las cosas no avanzan a su ritmo.",
            en: "Vata + Choleric: An extremely fast, creative and self-demanding profile. Tends toward impatience and stress when things don't move at its pace."
        }
    },

    pitta: {
        melancolico: {
            es: "Pitta + Melancólico: Comparte la naturaleza analítica, el perfeccionismo y la atención al detalle. Un Pitta perfeccionista. Debe mejorar su aceptación al error o incluso al fracaso.",
            en: "Pitta + Melancholic: Shares an analytical nature, perfectionism and attention to detail. A perfectionist Pitta. Should learn to accept mistakes and even failure."
        },
        sanguineo: {
            es: "Pitta + Sanguíneo: Se conecta mediante la agudeza mental y el carisma. Es un líder comunicativo. Enfocarse en manejar su competitividad.",
            en: "Pitta + Sanguine: Connects through mental sharpness and charisma. A communicative leader. Focus on managing your competitiveness."
        },
        flematico: {
            es: "Pitta + Flemático: Es la combinación menos común por naturaleza, pero representa el estado ideal de equilibrio. Un Pitta que adopta la calma y la estabilidad del flemático se convierte en un líder empático, metódico, paciente y altamente eficiente.",
            en: "Pitta + Phlegmatic: The least common combination by nature, but it represents the ideal state of balance. A Pitta who adopts the calm and stability of the phlegmatic becomes an empathetic, methodical, patient and highly efficient leader."
        },
        colerico: {
            es: "Pitta + Colérico: Se caracteriza por una personalidad intensa y apasionada. Es el líder nato, orientado a la acción. Su digestión y metabolismo son muy fuertes; la clave principal es enfriar el cuerpo y calmar la mente.",
            en: "Pitta + Choleric: Characterized by an intense, passionate personality. The born leader, oriented toward action. Digestion and metabolism are very strong; the main key is to cool the body and calm the mind."
        }
    },

    kapha: {
        melancolico: {
            es: "Kapha + Melancólico: Una persona de naturaleza tranquila, compasiva que destaca por su profunda lealtad y apego al pasado, pero que ante el estrés tiende a manifestar introversión y un estancamiento emocional en forma de nostalgia.",
            en: "Kapha + Melancholic: A calm, compassionate person who stands out for deep loyalty and attachment to the past, but who under stress tends toward introversion and emotional stagnation in the form of nostalgia."
        },
        sanguineo: {
            es: "Kapha + Sanguíneo: Cruza la calma de Kapha con la extroversión y calidez del temperamento sanguíneo. Cuidar las adicciones, estar alerta al control externo.",
            en: "Kapha + Sanguine: Combines Kapha's calm with the extroversion and warmth of the sanguine temperament. Watch out for addictions and stay alert to outside control."
        },
        flematico: {
            es: "Kapha + Flemático: Es la expresión más natural y equilibrada de este biotipo, ya que ambos sistemas comparten los elementos agua y tierra. Esforzarse en salir de la zona de confort.",
            en: "Kapha + Phlegmatic: The most natural and balanced expression of this biotype, since both systems share the elements of water and earth. Make an effort to step out of your comfort zone."
        },
        colerico: {
            es: "Kapha + Colérico: Es una combinación inusual que roza el biotipo mixto. El impulso colérico empuja la pesadez natural de Kapha hacia la acción. Debe estar siempre alerta a sus emociones.",
            en: "Kapha + Choleric: An unusual combination that borders on a mixed biotype. The choleric drive pushes Kapha's natural heaviness into action. Should always stay alert to their emotions."
        }
    }
};


/* state */

let currentQuestion = 0;
let answers = [];
let scores = emptyScores();
let showingResults = false;

function emptyScores() {
    return {
        dosha: { vata: 0, pitta: 0, kapha: 0 },
        biotipo: { melancolico: 0, sanguineo: 0, flematico: 0, colerico: 0 }
    };
}


/* elements */

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionNumberElement = document.getElementById("questionNumber");
const totalQuestionsElement = document.getElementById("totalQuestions");
const progressFill = document.getElementById("progressFill");
const backButton = document.getElementById("backButton");
const quizContent = document.getElementById("quizContent");
const resultContent = document.getElementById("resultContent");
const resultDoshaSvg = document.getElementById("resultDoshaSvg");
const resultBiotypeSvg = document.getElementById("resultBiotypeSvg");
const resultDescription = document.getElementById("resultDescription");
const restartButton = document.getElementById("restartButton");


totalQuestionsElement.textContent = `/ ${questions.length}`;

renderQuestion();


/* render question */

function renderQuestion() {

    const question = questions[currentQuestion];

    questionElement.textContent = t(question.question);

    questionNumberElement.textContent =
        String(currentQuestion + 1).padStart(2, "0");

    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;

    answersElement.innerHTML = "";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");
        button.classList.add("answer-card");
        button.type = "button";
        button.textContent = t(option.text);

        if (answers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.addEventListener("click", () => selectAnswer(index));

        answersElement.appendChild(button);
    });

    backButton.disabled = currentQuestion === 0;
}


/* select answer */

function selectAnswer(index) {

    const question = questions[currentQuestion];

    // remove the previous answer's score if changing an answer
    if (answers[currentQuestion] !== undefined) {
        const previousScore = question.options[answers[currentQuestion]].score;
        Object.entries(previousScore).forEach(([type, value]) => {
            scores[question.category][type] -= value;
        });
    }

    answers[currentQuestion] = index;

    Object.entries(question.options[index].score).forEach(([type, value]) => {
        scores[question.category][type] += value;
    });

    document.querySelectorAll(".answer-card")[index].classList.add("selected");

    setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            renderQuestion();
        } else {
            showResults();
        }
    }, 300);
}


/* back button */

backButton.addEventListener("click", () => {
    if (currentQuestion === 0) return;
    currentQuestion--;
    renderQuestion();
});


/* dominant type */

function getDominant(category) {
    const categoryScores = scores[category];
    return Object.keys(categoryScores).reduce((highest, current) =>
        categoryScores[current] > categoryScores[highest] ? current : highest
    );
}


/* show results */

function showResults() {

    showingResults = true;

    const dominantDosha = getDominant("dosha");
    const dominantBiotype = getDominant("biotipo");

    resultDoshaSvg.src = t(doshaSvgs[dominantDosha]);
    resultBiotypeSvg.src = t(biotypeSvgs[dominantBiotype]);

    const doshaName = dominantDosha.charAt(0).toUpperCase() + dominantDosha.slice(1);
    resultDoshaSvg.alt = `Dosha ${doshaName}`;
    resultBiotypeSvg.alt = t(biotypeNames[dominantBiotype]);

    resultDescription.textContent =
        t(combinationDescriptions[dominantDosha][dominantBiotype]);

    quizContent.classList.add("hidden");
    resultContent.classList.remove("hidden");
}




restartButton.addEventListener("click", () => {

    currentQuestion = 0;
    answers = [];
    scores = emptyScores();
    showingResults = false;

    resultContent.classList.add("hidden");
    quizContent.classList.remove("hidden");

    resultDoshaSvg.src = "";
    resultBiotypeSvg.src = "";

    renderQuestion();
});


/* render when the language toggle is clicked */

document.addEventListener("langchange", () => {
    if (showingResults) {
        showResults();
    } else {
        renderQuestion();
    }
});