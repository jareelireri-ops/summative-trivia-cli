// Questions array
const questions = [
  {
    question: "What is the largest continent on Earth?",
    options: ["Africa", "Asia", "Europe", "Antarctica"],
    answer: "Asia"
  },
  {
    question: "Which organ pumps blood throughout the human body?",
    options: ["Liver", "Brain", "Heart", "Lungs"],
    answer: "Heart"
  },
  {
    question: "Who is known as the King of Pop?",
    options: ["Elvis Presley", "Michael Jackson", "Prince", "Freddie Mercury"],
    answer: "Michael Jackson"
  },
  {
    question: "Which gas do plants take in for photosynthesis?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Carbon Dioxide"
  },
  {
    question: "Which continent is known for the Sahara Desert?",
    options: ["Africa", "Australia", "South America", "Asia"],
    answer: "Africa"
  }
];

// Skeleton functions
function startQuiz() {
  console.log("Welcome to the Trivia CLI Quiz!");
  let score = 0;

  // Loop through questions
  questions.forEach(q => {
    askQuestion(q);
    const userInput = prompt("Enter your answer: ");
    if (checkAnswer(userInput, q)) {
      console.log("Correct! ✅");
      score++;
    } else {
      console.log(`Wrong! ❌ The correct answer was: ${q.answer}`);
    }
  });

  showResults(score, questions.length);
}

function askQuestion(questionObj) {
  console.log(`\n${questionObj.question}`);
  questionObj.options.forEach((opt, index) => {
    console.log(`${index + 1}: ${opt}`);
  });
}

function checkAnswer(userInput, questionObj) {
  // Convert input to number and check if it matches option
  const index = parseInt(userInput) - 1;
  if (!isNaN(index) && index >= 0 && index < questionObj.options.length) {
    return questionObj.options[index] === questionObj.answer;
  }
  // If they type the text answer exactly
  return userInput.trim().toLowerCase() === questionObj.answer.toLowerCase();
}

function showResults(score, total) {
  console.log(`\nQuiz over! You scored ${score} out of ${total}`);
}

// CLI input setup
const prompt = require('prompt-sync')({sigint: true});

// Run the quiz
startQuiz();
