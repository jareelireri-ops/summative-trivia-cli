// ============================================
// TRIVIA CLI GAME - SUMMATIVE LAB
// ============================================

// REQUIRED: Use an array at least once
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

// Setup prompt-sync for CLI input
const prompt = require('prompt-sync')({ sigint: true });

// Game variables
let score = 0;
let currentQuestionIndex = 0;
let gameStartTime;
let gameEndTime;

// FUNCTION: Display question and options
function displayQuestion(questionObj) {
  console.log(`\n${questionObj.question}`);
  questionObj.options.forEach((option, index) => {
    console.log(`${index + 1}. ${option}`);
  });
}

// FUNCTION: Check answer
function checkAnswer(userInput, questionObj) {
  const input = userInput.trim().toLowerCase();
  
  // Check if input is a number (1-4)
  const optionIndex = parseInt(input) - 1;
  if (!isNaN(optionIndex) && optionIndex >= 0 && optionIndex < questionObj.options.length) {
    return questionObj.options[optionIndex].toLowerCase() === questionObj.answer.toLowerCase();
  }
  
  // Check if input matches answer text
  return input === questionObj.answer.toLowerCase();
}

// FUNCTION: Show feedback
function showFeedback(isCorrect, correctAnswer) {
  if (isCorrect) {
    console.log("✅ Correct! Well done!");
    score++;
  } else {
    console.log(`❌ Incorrect. The right answer is: ${correctAnswer}`);
  }
}

// FUNCTION: Show final results
function showResults() {
  gameEndTime = Date.now();
  const totalTimeSeconds = Math.floor((gameEndTime - gameStartTime) / 1000);
  
  console.log("\n" + "=".repeat(40));
  console.log("🎮 QUIZ COMPLETE!");
  console.log("=".repeat(40));
  console.log(`📊 Your Score: ${score} out of ${questions.length}`);
  console.log(`⏱️  Time Taken: ${totalTimeSeconds} seconds`);
  
  const percentage = (score / questions.length) * 100;
  if (percentage === 100) {
    console.log("🏆 Perfect score! You're a trivia master!");
  } else if (percentage >= 70) {
    console.log("👍 Good job! You know your stuff!");
  } else if (percentage >= 50) {
    console.log("😊 Not bad! Keep learning!");
  } else {
    console.log("📚 Keep studying! You'll do better next time!");
  }
  console.log("=".repeat(40));
}

// FUNCTION: Ask question with timer (ASYNC JAVASCRIPT - REQUIRED)
function askQuestionWithTimer(questionObj, timeLimit = 15) {
  return new Promise((resolve) => {
    let answered = false;
    
    displayQuestion(questionObj);
    console.log(`\n⏰ You have ${timeLimit} seconds to answer...`);
    
    // Start timer
    const timer = setTimeout(() => {
      if (!answered) {
        console.log("\n⏰ Time's up!");
        answered = true;
        resolve(false);
      }
    }, timeLimit * 1000);
    
    // Get user input
    try {
      const answer = prompt('Your answer (enter number or text): ');
      if (!answered) {
        clearTimeout(timer);
        answered = true;
        const isCorrect = checkAnswer(answer, questionObj);
        showFeedback(isCorrect, questionObj.answer);
        resolve(isCorrect);
      }
    } catch (error) {
      // User pressed Ctrl+C
      clearTimeout(timer);
      console.log("\n👋 Quiz cancelled by user.");
      process.exit(0);
    }
  });
}

// REQUIRED: Use an array iteration method at least once
function calculatePercentage() {
  // Using .map() array iteration method
  const percentages = questions.map((q, index) => {
    return {
      questionNumber: index + 1,
      percentage: 100 // Placeholder - could calculate based on historical data
    };
  });
  
  // Just to demonstrate array iteration is used
  console.log("\n📈 Question Analysis:");
  percentages.forEach(item => {
    console.log(`  Question ${item.questionNumber}: Available`);
  });
}

// MAIN QUIZ FUNCTION
async function startQuiz() {
  console.log("=".repeat(40));
  console.log("🎯 WELCOME TO TRIVIA CLI QUIZ!");
  console.log("=".repeat(40));
  console.log("You will be asked 5 questions.");
  console.log("Each question has a 15-second time limit.");
  console.log("Answer by entering the number (1-4) or the text.");
  console.log("=".repeat(40));
  
  // Start game timer (REQUIRED: Time the game)
  gameStartTime = Date.now();
  
  // Ask questions sequentially (REQUIRED: View quiz questions sequentially)
  for (let i = 0; i < questions.length; i++) {
    console.log(`\n📝 Question ${i + 1} of ${questions.length}:`);
    await askQuestionWithTimer(questions[i]);
  }
  
  // Show array iteration usage
  calculatePercentage();
  
  // Show final results
  showResults();
}

// FUNCTION: Main game flow with user choice
function main() {
  console.log("=".repeat(40));
  console.log("TRIVIA CLI GAME");
  console.log("=".repeat(40));
  
  const choice = prompt('Press Enter to start the quiz, or type "quit" to exit: ').toLowerCase();
  
  if (choice === 'quit' || choice === 'q') {
    console.log("Goodbye! 👋");
    process.exit(0);
  } else {
    startQuiz().catch(error => {
      console.error("An error occurred:", error);
    });
  }
}

// Start the game
main();