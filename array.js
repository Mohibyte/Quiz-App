// Full Questions Array - Random World GK Questions
const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "Berlin", "Madrid", "Rome"],
        correct: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "Who wrote the play 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Ernest Hemingway"],
        correct: 1
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Oxygen", "Gold", "Silver", "Hydrogen"],
        correct: 0
    },
    {
        question: "In which country would you find the Eiffel Tower?",
        options: ["Italy", "France", "Germany", "Spain"],
        correct: 1
    },
    {
        question: "What is the largest mammal in the world?",
        options: ["Elephant", "Blue Whale", "Shark", "Giraffe"],
        correct: 1
    },
    {
        question: "Which famous scientist developed the theory of relativity?",
        options: ["Isaac Newton", "Nikola Tesla", "Albert Einstein", "Galileo Galilei"],
        correct: 2
    },
    {
        question: "Which country is home to kangaroos?",
        options: ["USA", "India", "Australia", "South Africa"],
        correct: 2
    },
    {
        question: "What is the longest river in the world?",
        options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
        correct: 2
    },
    {
        question: "Which language is spoken in Brazil?",
        options: ["Spanish", "Portuguese", "English", "French"],
        correct: 1
    },
    {
        question: "Which ocean is the largest?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    },
    {
        question: "Mount Everest is located in which mountain range?",
        options: ["Andes", "Rockies", "Himalayas", "Alps"],
        correct: 2
    },
    {
        question: "Which country hosted the first modern Olympic Games in 1896?",
        options: ["Italy", "France", "Greece", "Egypt"],
        correct: 2
    },
    {
        question: "Which gas do plants absorb from the atmosphere during photosynthesis?",
        options: ["Nitrogen", "Carbon Dioxide", "Oxygen", "Helium"],
        correct: 1
    },
    {
        question: "Which famous landmark is known as the 'Statue of Liberty'?",
        options: ["New York", "London", "Paris", "Tokyo"],
        correct: 0
    },
    {
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "4"],
        correct: 2
    },
    {
        question: "What is the currency used in Japan?",
        options: ["Dollar", "Euro", "Yen", "Peso"],
        correct: 2
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        options: ["China", "Japan", "Thailand", "Korea"],
        correct: 1
    },
    {
        question: "What is the smallest country in the world by land area?",
        options: ["Monaco", "Vatican City", "San Marino", "Maldives"],
        correct: 1
    },
    {
        question: "Which city is the capital of Canada?",
        options: ["Toronto", "Montreal", "Vancouver", "Ottawa"],
        correct: 3
    },
    {
        question: "What is the tallest building in the world?",
        options: ["Burj Khalifa", "Eiffel Tower", "Shanghai Tower", "One World Trade Center"],
        correct: 0
    },
    {
        question: "Which desert is the largest in the world?",
        options: ["Sahara", "Antarctic", "Gobi", "Kalahari"],
        correct: 1
    },
    {
        question: "Which country gifted the Statue of Liberty to the USA?",
        options: ["United Kingdom", "Canada", "France", "Germany"],
        correct: 2
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Iron", "Diamond", "Gold", "Platinum"],
        correct: 1
    },
    {
        question: "Which instrument is used to measure atmospheric pressure?",
        options: ["Barometer", "Thermometer", "Seismograph", "Anemometer"],
        correct: 0
    },
    {
        question: "Which country is known as the 'Land of a Thousand Lakes'?",
        options: ["Norway", "Finland", "Sweden", "Iceland"],
        correct: 1
    },
    {
        question: "What is the most widely spoken language in the world?",
        options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
        correct: 2
    },
    {
        question: "Which animal is a symbol of Australia?",
        options: ["Kangaroo", "Tiger", "Lion", "Zebra"],
        correct: 0
    },
    {
        question: "Which planet is closest to the Sun?",
        options: ["Earth", "Mercury", "Venus", "Mars"],
        correct: 1
    },
    {
        question: "What is the main ingredient in guacamole?",
        options: ["Tomato", "Avocado", "Onion", "Chili"],
        correct: 1
    },
    {
        question: "Which famous painting features a woman with no eyebrows smiling mysteriously?",
        options: ["The Birth of Venus", "Starry Night", "Mona Lisa", "The Persistence of Memory"],
        correct: 2
    },
    {
        question: "Which bird is often associated with delivering babies?",
        options: ["Crow", "Pigeon", "Eagle", "Stork"],
        correct: 3
    },
    {
        question: "Which country produces the most coffee in the world?",
        options: ["Vietnam", "Colombia", "Brazil", "Ethiopia"],
        correct: 2
    },
    {
        question: "Which is the coldest continent on Earth?",
        options: ["Asia", "Europe", "Antarctica", "Africa"],
        correct: 2
    },
    {
        question: "Which vitamin is also known as Ascorbic Acid?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correct: 2
    },
    {
        question: "What is the national animal of India?",
        options: ["Cow", "Lion", "Tiger", "Peacock"],
        correct: 2
    },
    {
        question: "Which is the fastest land animal?",
        options: ["Cheetah", "Leopard", "Lion", "Tiger"],
        correct: 0
    },
    {
        question: "Which war lasted from 1914 to 1918?",
        options: ["World War II", "World War I", "Cold War", "Vietnam War"],
        correct: 1
    },
    {
        question: "Which country is known as the 'Land of Fire and Ice'?",
        options: ["Iceland", "Japan", "Indonesia", "New Zealand"],
        correct: 0
    },
    {
        question: "Which country has the most time zones?",
        options: ["Russia", "USA", "France", "China"],
        correct: 2
    },
    {
        question: "Which element gives water its blue color?",
        options: ["Hydrogen", "Oxygen", "No Element", "Nitrogen"],
        correct: 2
    },
    {
        question: "Which is the largest organ in the human body?",
        options: ["Heart", "Brain", "Liver", "Skin"],
        correct: 3
    },
    {
        question: "What is the name of the galaxy we live in?",
        options: ["Andromeda", "Milky Way", "Triangulum", "Sombrero"],
        correct: 1
    },
    {
        question: "Which city is the capital of Italy?",
        options: ["Venice", "Florence", "Rome", "Milan"],
        correct: 2
    },
    {
        question: "Which famous scientist is credited with discovering gravity?",
        options: ["Albert Einstein", "Isaac Newton", "Marie Curie", "Galileo"],
        correct: 1
    },
    {
        question: "What is the official residence of the President of the United States?",
        options: ["Capitol Hill", "White House", "Pentagon", "Supreme Court"],
        correct: 1
    },
    {
        question: "Which is the most abundant gas in Earth's atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Argon", "Nitrogen"],
        correct: 3
    },
    {
        question: "What is the largest island in the world?",
        options: ["Borneo", "Greenland", "Madagascar", "New Guinea"],
        correct: 1
    },
    {
        question: "Which is the only U.S. state that starts with the letter 'H'?",
        options: ["Hawaii", "Houston", "Honduras", "Havre"],
        correct: 0
    },
    {
        question: "Which is the longest wall in the world?",
        options: ["Great Wall of China", "Berlin Wall", "Hadrian's Wall", "Israeli West Bank Barrier"],
        correct: 0
    }
];