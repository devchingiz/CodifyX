import { useState, useEffect, useRef, createContext, useContext, useCallback } from "react";

// ─── TRANSLATIONS ──────────────────────────────────────────────────────────────
const translations = {
  en: {
    nav: { home: "Home", about: "About Us", courses: "Courses", account: "Account", admin: "Admin", logout: "Logout" },
    landing: {
      badge: "Start Learning Today",
      hero: "Master Coding, Shape the Future",
      sub: "CodifyX is an interactive platform where you learn Python, JavaScript, AI, and more through hands-on projects, video lessons, and real exercises.",
      cta: "Get Started Free",
      learnMore: "Explore Courses",
      featuredCourses: "Featured Courses",
      coursesDesc: "Choose your path and start building real skills",
      stats: { students: "Active Students", courses: "Courses", lessons: "Lessons", certificates: "Certificates" },
      whyTitle: "Why CodifyX?",
      why1t: "Learn by Doing", why1d: "Hands-on exercises and real projects that solidify your understanding.",
      why2t: "Expert Content", why2d: "Curated lessons by industry professionals with years of experience.",
      why3t: "Track Progress", why3d: "Visual dashboards and streaks keep you motivated every day.",
      why4t: "Earn Certificates", why4d: "Showcase your skills with verified certificates upon completion.",
      footer: "© 2025 CodifyX. All rights reserved.",
    },
    auth: {
      welcome: "Welcome Back", newHere: "New Here?", createAccount: "Create Account",
      login: "Login", register: "Register", name: "First Name", surname: "Last Name",
      age: "Age", email: "Email Address", password: "Password", confirmPass: "Confirm Password",
      haveAcc: "Already have an account?", noAcc: "Don't have an account?",
      loginBtn: "Sign In", registerBtn: "Create Account", or: "or",
      loginSuccess: "Welcome back!", registerSuccess: "Account created!",
    },
    dashboard: { welcome: "Welcome back", streak: "Day Streak", progress: "Overall Progress", continueLearning: "Continue Learning", recentActivity: "Recent Activity", achievements: "Achievements", noActivity: "No activity yet. Start a course!" },
    courses: { title: "All Courses", search: "Search courses...", all: "All", beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced", start: "Start Course", continue: "Continue", completed: "Completed", lessons: "lessons", difficulty: "Difficulty", enrolled: "students enrolled", free: "Free" },
    lesson: { back: "Back to Course", markComplete: "Mark Complete", completed: "Completed", next: "Next Lesson", prev: "Previous", exercise: "Exercise", runCode: "Run Code", output: "Output", reset: "Reset", quiz: "Quiz", submit: "Submit", correct: "Correct!", wrong: "Wrong, try again" },
    about: { title: "About CodifyX", mission: "Our Mission", missionText: "We believe every person deserves access to quality coding education, regardless of background or location. CodifyX was built to democratize programming knowledge.", vision: "Our Vision", visionText: "A world where anyone can build software, automate their work, and create solutions with code.", team: "Meet the Team", values: "Our Values" },
    account: { title: "My Account", editProfile: "Edit Profile", save: "Save Changes", cancel: "Cancel", uploadPhoto: "Upload Photo", language: "Language", theme: "Theme", light: "Light", dark: "Dark", settings: "Settings", security: "Security", changePass: "Change Password", deleteAcc: "Delete Account", logout: "Logout", coursesEnrolled: "Courses Enrolled", lessonsCompleted: "Lessons Completed", certEarned: "Certs Earned" },
    admin: { title: "Admin Panel", users: "Users", content: "Content", overview: "Overview", courses: "Courses", addCourse: "Add Course", editCourse: "Edit Course", deleteCourse: "Delete Course", addLesson: "Add Lesson", manageUsers: "Manage Users", ban: "Ban", unban: "Unban", makeAdmin: "Make Admin", removeAdmin: "Remove Admin", totalUsers: "Total Users", activeCourses: "Active Courses", totalLessons: "Total Lessons", save: "Save", cancel: "Cancel", title_: "Title", description: "Description", difficulty: "Difficulty", video: "Video URL", code: "Code Example", exercise: "Exercise", confirmDelete: "Are you sure?" },
    difficulties: { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" },
  },
  uz: {
    nav: { home: "Bosh sahifa", about: "Biz haqimizda", courses: "Kurslar", account: "Hisob", admin: "Admin", logout: "Chiqish" },
    landing: {
      badge: "Bugun O'rganishni Boshlang",
      hero: "Dasturlashni O'rganing, Kelajakni Yarating",
      sub: "CodifyX — Python, JavaScript, AI va boshqalarni amaliy loyihalar, video darslar va mashqlar orqali o'rganish platformasi.",
      cta: "Bepul Boshlash",
      learnMore: "Kurslarni Ko'rish",
      featuredCourses: "Mashhur Kurslar",
      coursesDesc: "Yo'lingizni tanlang va haqiqiy ko'nikmalar egallang",
      stats: { students: "Faol O'quvchilar", courses: "Kurslar", lessons: "Darslar", certificates: "Sertifikatlar" },
      whyTitle: "Nima uchun CodifyX?",
      why1t: "Amalda O'rganing", why1d: "Amaliy mashqlar va real loyihalar bilimingizni mustahkamlaydi.",
      why2t: "Ekspert Kontent", why2d: "Sohaning tajribali mutaxassislari tomonidan tayyorlangan darslar.",
      why3t: "Rivojlanishni Kuzating", why3d: "Vizual panel va series har kuni motivatsiya beradi.",
      why4t: "Sertifikat Oling", why4d: "Tugagandan so'ng tasdiqlangan sertifikat bilan ko'nikmangizni namoyish eting.",
      footer: "© 2025 CodifyX. Barcha huquqlar himoyalangan.",
    },
    auth: {
      welcome: "Xush Kelibsiz", newHere: "Yangi foydalanuvchi?", createAccount: "Hisob Yarating",
      login: "Kirish", register: "Ro'yxatdan O'tish", name: "Ism", surname: "Familiya",
      age: "Yosh", email: "Email Manzil", password: "Parol", confirmPass: "Parolni Tasdiqlang",
      haveAcc: "Hisobingiz bormi?", noAcc: "Hisobingiz yo'qmi?",
      loginBtn: "Kirish", registerBtn: "Hisob Yaratish", or: "yoki",
      loginSuccess: "Xush kelibsiz!", registerSuccess: "Hisob yaratildi!",
    },
    dashboard: { welcome: "Xush kelibsiz", streak: "Kun Seriyasi", progress: "Umumiy Rivojlanish", continueLearning: "O'rganishni Davom Eting", recentActivity: "So'nggi Faollik", achievements: "Yutuqlar", noActivity: "Hali faollik yo'q. Kursni boshlang!" },
    courses: { title: "Barcha Kurslar", search: "Kurslarni qidiring...", all: "Barchasi", beginner: "Boshlang'ich", intermediate: "O'rta", advanced: "Murakkab", start: "Kursni Boshlash", continue: "Davom Etish", completed: "Tugallangan", lessons: "dars", difficulty: "Qiyinlik", enrolled: "o'quvchi yozilgan", free: "Bepul" },
    lesson: { back: "Kursga Qaytish", markComplete: "Tugallangan deb belgilash", completed: "Tugallandi", next: "Keyingi Dars", prev: "Oldingi", exercise: "Mashq", runCode: "Kodni Ishlatish", output: "Natija", reset: "Qayta Tiklash", quiz: "Viktorina", submit: "Yuborish", correct: "To'g'ri!", wrong: "Noto'g'ri, qayta urinib ko'ring" },
    about: { title: "CodifyX Haqida", mission: "Missiyamiz", missionText: "Biz har bir inson, kelib chiqishidan va joylashuvidan qat'iy nazar, sifatli dasturlash ta'limiga ega bo'lishi kerak deb ishonамиз.", vision: "Bizning Maqsadimiz", visionText: "Har kim kod yoza oladigan, ishini avtomatlashtiradigan va yechimlar yarata oladigan dunyo.", team: "Jamoa Bilan Tanishing", values: "Bizning Qadriyatlarimiz" },
    account: { title: "Mening Hisobim", editProfile: "Profilni Tahrirlash", save: "O'zgarishlarni Saqlash", cancel: "Bekor Qilish", uploadPhoto: "Rasm Yuklash", language: "Til", theme: "Mavzu", light: "Yorug'", dark: "Qorong'i", settings: "Sozlamalar", security: "Xavfsizlik", changePass: "Parolni O'zgartirish", deleteAcc: "Hisobni O'chirish", logout: "Chiqish", coursesEnrolled: "Yozilgan Kurslar", lessonsCompleted: "Tugallangan Darslar", certEarned: "Olingan Sertifikatlar" },
    admin: { title: "Admin Panel", users: "Foydalanuvchilar", content: "Kontent", overview: "Umumiy Ko'rinish", courses: "Kurslar", addCourse: "Kurs Qo'shish", editCourse: "Kursni Tahrirlash", deleteCourse: "Kursni O'chirish", addLesson: "Dars Qo'shish", manageUsers: "Foydalanuvchilarni Boshqarish", ban: "Bloklash", unban: "Blokdan Chiqarish", makeAdmin: "Admin Qilish", removeAdmin: "Adminlikni Olish", totalUsers: "Jami Foydalanuvchilar", activeCourses: "Faol Kurslar", totalLessons: "Jami Darslar", save: "Saqlash", cancel: "Bekor Qilish", title_: "Sarlavha", description: "Tavsif", difficulty: "Qiyinlik", video: "Video URL", code: "Kod Namunasi", exercise: "Mashq", confirmDelete: "Ishonchingiz komilmi?" },
    difficulties: { beginner: "Boshlang'ich", intermediate: "O'rta", advanced: "Murakkab" },
  },
  ru: {
    nav: { home: "Главная", about: "О нас", courses: "Курсы", account: "Аккаунт", admin: "Админ", logout: "Выйти" },
    landing: {
      badge: "Начните Учиться Сегодня",
      hero: "Освойте Программирование, Создайте Будущее",
      sub: "CodifyX — интерактивная платформа для изучения Python, JavaScript, ИИ и многого другого через практические проекты, видеоуроки и упражнения.",
      cta: "Начать Бесплатно",
      learnMore: "Смотреть Курсы",
      featuredCourses: "Популярные Курсы",
      coursesDesc: "Выберите путь и начните развивать реальные навыки",
      stats: { students: "Активных Учеников", courses: "Курсов", lessons: "Уроков", certificates: "Сертификатов" },
      whyTitle: "Почему CodifyX?",
      why1t: "Учитесь на Практике", why1d: "Практические упражнения и реальные проекты закрепят ваши знания.",
      why2t: "Экспертный Контент", why2d: "Уроки, созданные профессионалами отрасли с многолетним опытом.",
      why3t: "Отслеживайте Прогресс", why3d: "Визуальные дашборды и серии мотивируют вас каждый день.",
      why4t: "Получайте Сертификаты", why4d: "Демонстрируйте навыки с верифицированными сертификатами.",
      footer: "© 2025 CodifyX. Все права защищены.",
    },
    auth: {
      welcome: "С возвращением", newHere: "Новый пользователь?", createAccount: "Создать Аккаунт",
      login: "Войти", register: "Регистрация", name: "Имя", surname: "Фамилия",
      age: "Возраст", email: "Email адрес", password: "Пароль", confirmPass: "Подтвердите пароль",
      haveAcc: "Уже есть аккаунт?", noAcc: "Нет аккаунта?",
      loginBtn: "Войти", registerBtn: "Создать Аккаунт", or: "или",
      loginSuccess: "Добро пожаловать!", registerSuccess: "Аккаунт создан!",
    },
    dashboard: { welcome: "Добро пожаловать", streak: "Дней подряд", progress: "Общий прогресс", continueLearning: "Продолжить обучение", recentActivity: "Последняя активность", achievements: "Достижения", noActivity: "Нет активности. Начните курс!" },
    courses: { title: "Все Курсы", search: "Поиск курсов...", all: "Все", beginner: "Начальный", intermediate: "Средний", advanced: "Продвинутый", start: "Начать Курс", continue: "Продолжить", completed: "Завершён", lessons: "уроков", difficulty: "Сложность", enrolled: "учеников записано", free: "Бесплатно" },
    lesson: { back: "Назад к курсу", markComplete: "Отметить завершённым", completed: "Завершено", next: "Следующий урок", prev: "Предыдущий", exercise: "Упражнение", runCode: "Запустить код", output: "Вывод", reset: "Сбросить", quiz: "Викторина", submit: "Отправить", correct: "Правильно!", wrong: "Неверно, попробуйте ещё раз" },
    about: { title: "О CodifyX", mission: "Наша Миссия", missionText: "Мы верим, что каждый человек заслуживает доступа к качественному образованию в области программирования.", vision: "Наше Видение", visionText: "Мир, где каждый может создавать программы, автоматизировать работу и строить решения с помощью кода.", team: "Познакомьтесь с Командой", values: "Наши Ценности" },
    account: { title: "Мой Аккаунт", editProfile: "Редактировать профиль", save: "Сохранить", cancel: "Отмена", uploadPhoto: "Загрузить фото", language: "Язык", theme: "Тема", light: "Светлая", dark: "Тёмная", settings: "Настройки", security: "Безопасность", changePass: "Изменить пароль", deleteAcc: "Удалить аккаунт", logout: "Выйти", coursesEnrolled: "Записан на курсы", lessonsCompleted: "Уроков завершено", certEarned: "Сертификатов получено" },
    admin: { title: "Админ Панель", users: "Пользователи", content: "Контент", overview: "Обзор", courses: "Курсы", addCourse: "Добавить курс", editCourse: "Редактировать курс", deleteCourse: "Удалить курс", addLesson: "Добавить урок", manageUsers: "Управление пользователями", ban: "Заблокировать", unban: "Разблокировать", makeAdmin: "Сделать Admin", removeAdmin: "Убрать Admin", totalUsers: "Всего пользователей", activeCourses: "Активных курсов", totalLessons: "Всего уроков", save: "Сохранить", cancel: "Отмена", title_: "Заголовок", description: "Описание", difficulty: "Сложность", video: "Ссылка на видео", code: "Пример кода", exercise: "Упражнение", confirmDelete: "Вы уверены?" },
    difficulties: { beginner: "Начальный", intermediate: "Средний", advanced: "Продвинутый" },
  },
};

// ─── SEED DATA ─────────────────────────────────────────────────────────────────
const seedCourses = [
  {
    id: "python", title: "Python Programming", icon: "🐍",
    description: "Start your coding journey with Python — the world's most beginner-friendly language. Build real apps from day one.",
    difficulty: "beginner", color: "#3B82F6", enrolled: 12450,
    lessons: [
      { id: "py1", title: "Introduction to Python", type: "video", videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8", content: "Python is a high-level, interpreted programming language known for its simplicity and readability. Created by Guido van Rossum in 1991, Python has become one of the most popular programming languages in the world.\n\nPython uses indentation to define code blocks, making it visually clean and easy to read.", codeExample: 'print("Hello, World!")\nname = "CodifyX"\nprint(f"Welcome to {name}")', exercise: "Write a Python program that prints your name and age.", quizQuestion: "What function prints output in Python?", quizAnswer: "print", quizOptions: ["echo", "print", "console.log", "write"] },
      { id: "py2", title: "Variables & Data Types", type: "lesson", content: "In Python, variables are containers for storing data values. Unlike other languages, Python has no command for declaring a variable — it is created the moment you first assign a value to it.\n\nPython has several built-in data types: int, float, str, bool, list, tuple, dict, set.", codeExample: 'age = 25\nname = "Alice"\nheight = 5.9\nis_student = True\nprint(type(age))    # <class "int">\nprint(type(name))   # <class "str">',  exercise: "Create variables for your name, age, and favorite color. Print them all.", quizQuestion: "Which data type stores True/False values?", quizAnswer: "bool", quizOptions: ["int", "str", "bool", "float"] },
      { id: "py3", title: "Control Flow", type: "lesson", content: "Control flow statements allow you to control the order in which your code executes. Python uses if/elif/else for conditionals and for/while for loops.", codeExample: 'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")\n\nfor i in range(5):\n    print(i)', exercise: "Write a program that checks if a number is even or odd.", quizQuestion: "Which keyword is used for else-if in Python?", quizAnswer: "elif", quizOptions: ["elseif", "else if", "elif", "elsif"] },
      { id: "py4", title: "Functions", type: "lesson", content: "A function is a block of code that only runs when it is called. You can pass data, known as parameters, into a function. A function can return data as a result.", codeExample: 'def greet(name, age=18):\n    return f"Hello {name}, you are {age} years old!"\n\nresult = greet("Alice", 25)\nprint(result)', exercise: "Create a function that calculates the area of a rectangle.", quizQuestion: "Which keyword defines a function in Python?", quizAnswer: "def", quizOptions: ["function", "def", "func", "define"] },
      { id: "py5", title: "Lists & Dictionaries", type: "lesson", content: "Lists store multiple items in a single variable. Dictionaries store data values in key:value pairs.", codeExample: 'fruits = ["apple", "banana", "cherry"]\nfruits.append("mango")\nprint(fruits[0])  # apple\n\nstudent = {"name": "Alice", "age": 20, "grade": "A"}\nprint(student["name"])  # Alice', exercise: "Create a list of 5 programming languages and print them in a loop.", quizQuestion: "How do you add an item to a list?", quizAnswer: "append", quizOptions: ["add", "push", "append", "insert_end"] },
    ]
  },
  {
    id: "html-css", title: "HTML & CSS", icon: "🎨",
    description: "Learn to build beautiful websites from scratch. Master HTML structure and CSS styling to create stunning web pages.",
    difficulty: "beginner", color: "#F59E0B", enrolled: 9820,
    lessons: [
      { id: "html1", title: "HTML Basics", type: "video", videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU", content: "HTML (HyperText Markup Language) is the standard language for creating web pages. HTML describes the structure of a web page using elements represented by tags.", codeExample: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <title>My Page</title>\n</head>\n<body>\n  <h1>Hello World</h1>\n  <p>This is a paragraph.</p>\n</body>\n</html>', exercise: "Create an HTML page with a heading, paragraph, and an image.", quizQuestion: "What does HTML stand for?", quizAnswer: "HyperText Markup Language", quizOptions: ["HyperText Markup Language", "High Text Machine Language", "HyperText Mobile Language", "Hyperlink Text Markup Language"] },
      { id: "html2", title: "CSS Fundamentals", type: "lesson", content: "CSS (Cascading Style Sheets) describes how HTML elements are to be displayed on screen. CSS saves a lot of work — it can control the layout of multiple web pages all at once.", codeExample: 'body {\n  font-family: sans-serif;\n  background: #f0f0f0;\n}\nh1 {\n  color: #2563EB;\n  font-size: 2rem;\n}\n.card {\n  background: white;\n  border-radius: 12px;\n  padding: 20px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}', exercise: "Style a webpage with a custom font, background color, and a styled button.", quizQuestion: "Which CSS property changes text color?", quizAnswer: "color", quizOptions: ["text-color", "font-color", "color", "foreground"] },
      { id: "html3", title: "Flexbox Layout", type: "lesson", content: "Flexbox is a one-dimensional layout model that makes it easy to design flexible responsive layouts. It's perfect for aligning items and distributing space.", codeExample: '.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.item {\n  flex: 1;\n  min-width: 200px;\n}', exercise: "Create a navigation bar using flexbox with items spaced evenly.", quizQuestion: "Which property makes an element a flex container?", quizAnswer: "display: flex", quizOptions: ["flex: 1", "display: flex", "flex-box: true", "display: flexbox"] },
      { id: "html4", title: "Responsive Design", type: "lesson", content: "Responsive web design makes your web page look good on all devices. It uses CSS media queries to apply different styles for different screen sizes.", codeExample: '/* Mobile first */\n.card { width: 100%; }\n\n/* Tablet */\n@media (min-width: 768px) {\n  .card { width: 48%; }\n}\n\n/* Desktop */\n@media (min-width: 1024px) {\n  .card { width: 30%; }\n}', exercise: "Build a 3-column grid that becomes 1 column on mobile.", quizQuestion: "What CSS feature is used for responsive design?", quizAnswer: "Media queries", quizOptions: ["Variables", "Media queries", "Animations", "Transitions"] },
    ]
  },
  {
    id: "javascript", title: "JavaScript", icon: "⚡",
    description: "Bring your websites to life with JavaScript. Learn DOM manipulation, async programming, and modern ES6+ features.",
    difficulty: "intermediate", color: "#10B981", enrolled: 15230,
    lessons: [
      { id: "js1", title: "JavaScript Fundamentals", type: "video", videoUrl: "https://www.youtube.com/embed/W6NZfCO5SIk", content: "JavaScript is the programming language of the web. It runs in the browser and allows you to create dynamic, interactive web pages. Today it also runs on servers with Node.js.", codeExample: 'let message = "Hello, World!";\nconst PI = 3.14159;\nvar legacy = "old way";\n\nconsole.log(message);\nconsole.log(typeof PI);  // number', exercise: "Create variables using let and const and log their types.", quizQuestion: "Which keyword creates a block-scoped constant?", quizAnswer: "const", quizOptions: ["var", "let", "const", "fixed"] },
      { id: "js2", title: "DOM Manipulation", type: "lesson", content: "The Document Object Model (DOM) represents your HTML as a tree of objects. JavaScript can change all the HTML elements, attributes, and CSS styles in the page.", codeExample: 'const btn = document.getElementById("myBtn");\nconst text = document.querySelector(".output");\n\nbtn.addEventListener("click", () => {\n  text.textContent = "Button clicked!";\n  text.style.color = "blue";\n});', exercise: "Create a button that changes the background color of the page when clicked.", quizQuestion: "Which method selects an element by its ID?", quizAnswer: "getElementById", quizOptions: ["getElement", "getElementById", "selectId", "queryId"] },
      { id: "js3", title: "Async JavaScript", type: "lesson", content: "Asynchronous JavaScript allows operations to run in the background while the program continues. Promises and async/await make it readable.", codeExample: 'async function fetchUser(id) {\n  try {\n    const response = await fetch(`/api/users/${id}`);\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error("Error:", error);\n  }\n}\n\nfetchUser(1).then(user => console.log(user));', exercise: "Fetch data from a public API and display it on the page.", quizQuestion: "What keyword pauses async function execution until a Promise resolves?", quizAnswer: "await", quizOptions: ["wait", "pause", "await", "hold"] },
      { id: "js4", title: "ES6+ Features", type: "lesson", content: "Modern JavaScript (ES6+) introduced many powerful features including arrow functions, destructuring, spread operator, template literals, and modules.", codeExample: '// Arrow function\nconst add = (a, b) => a + b;\n\n// Destructuring\nconst { name, age } = person;\nconst [first, ...rest] = array;\n\n// Spread\nconst merged = { ...obj1, ...obj2 };\n\n// Template literal\nconst msg = `Hello ${name}!`;', exercise: "Rewrite a traditional function using arrow syntax and destructuring.", quizQuestion: "What syntax creates an arrow function?", quizAnswer: "=>", quizOptions: ["->", "=>", ">>", "~>"] },
    ]
  },
  {
    id: "ai-ml", title: "AI & Machine Learning", icon: "🤖",
    description: "Dive into the world of artificial intelligence. Learn Python-based ML with scikit-learn, neural networks, and real datasets.",
    difficulty: "advanced", color: "#8B5CF6", enrolled: 7650,
    lessons: [
      { id: "ai1", title: "Introduction to AI/ML", type: "video", videoUrl: "https://www.youtube.com/embed/ukzFI9rgwfU", content: "Machine Learning is a subset of AI where machines learn from data to make predictions or decisions. Instead of explicit programming, models learn patterns from examples.", codeExample: 'import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\nX = np.array([[1],[2],[3],[4],[5]])\ny = np.array([2, 4, 6, 8, 10])\n\nmodel = LinearRegression()\nmodel.fit(X, y)\nprint(model.predict([[6]]))  # [12.]', exercise: "Train a simple linear regression model on sample data and evaluate it.", quizQuestion: "What is the process of a model learning from data called?", quizAnswer: "Training", quizOptions: ["Coding", "Training", "Testing", "Deploying"] },
      { id: "ai2", title: "Neural Networks Basics", type: "lesson", content: "Neural networks are inspired by the human brain. They consist of layers of nodes (neurons) that process information. Deep learning uses many layers.", codeExample: 'import tensorflow as tf\n\nmodel = tf.keras.Sequential([\n  tf.keras.layers.Dense(64, activation="relu"),\n  tf.keras.layers.Dense(32, activation="relu"),\n  tf.keras.layers.Dense(1, activation="sigmoid")\n])\nmodel.compile(optimizer="adam", loss="binary_crossentropy")', exercise: "Build a simple neural network to classify binary data.", quizQuestion: "What activation function is commonly used in hidden layers?", quizAnswer: "ReLU", quizOptions: ["Sigmoid", "Tanh", "ReLU", "Softmax"] },
      { id: "ai3", title: "Data Preprocessing", type: "lesson", content: "Before training models, data must be cleaned and prepared. This includes handling missing values, encoding categorical variables, scaling features, and splitting datasets.", codeExample: 'from sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\n\nscaler = StandardScaler()\nX_scaled = scaler.fit_transform(X)\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X_scaled, y, test_size=0.2, random_state=42\n)', exercise: "Preprocess a dataset: handle missing values, scale features, and split into train/test.", quizQuestion: "What ratio is commonly used for train/test split?", quizAnswer: "80/20", quizOptions: ["50/50", "70/30", "80/20", "90/10"] },
    ]
  },
  {
    id: "cybersecurity", title: "Cybersecurity", icon: "🔒",
    description: "Learn to protect systems and networks. Cover ethical hacking, cryptography, network security, and best practices.",
    difficulty: "advanced", color: "#EF4444", enrolled: 5340,
    lessons: [
      { id: "cs1", title: "Cybersecurity Fundamentals", type: "video", videoUrl: "https://www.youtube.com/embed/inWWhr5tnEA", content: "Cybersecurity protects computers, networks, programs, and data from attack, damage, or unauthorized access. The CIA triad (Confidentiality, Integrity, Availability) is the foundation.", codeExample: 'import hashlib\n\npassword = "mysecretpassword"\nhashed = hashlib.sha256(password.encode()).hexdigest()\nprint(f"Hash: {hashed}")\n\n# Never store plain text passwords!', exercise: "Write a Python script to hash a password using SHA-256 and bcrypt.", quizQuestion: "What does CIA stand for in cybersecurity?", quizAnswer: "Confidentiality, Integrity, Availability", quizOptions: ["Central Intelligence Agency", "Confidentiality, Integrity, Availability", "Computer Information Access", "Cyber Intrusion Alert"] },
      { id: "cs2", title: "Network Security", type: "lesson", content: "Network security involves policies and practices to prevent unauthorized access, misuse, or modification of a network. Key concepts: firewalls, VPNs, intrusion detection, and encryption.", codeExample: 'import socket\n\n# Port scanner example (educational only)\ndef scan_port(host, port):\n    sock = socket.socket()\n    sock.settimeout(1)\n    result = sock.connect_ex((host, port))\n    sock.close()\n    return result == 0\n\nprint(scan_port("127.0.0.1", 80))', exercise: "Research and document the most common network vulnerabilities and their mitigations.", quizQuestion: "What device filters network traffic based on rules?", quizAnswer: "Firewall", quizOptions: ["Router", "Switch", "Firewall", "Modem"] },
    ]
  },
];

const seedUsers = [
  { id: "admin1", name: "Admin", surname: "User", email: "admin@codifyx.com", password: "admin123", age: 30, role: "admin", banned: false, joined: "2024-01-01", avatar: null, progress: {}, completedLessons: [], enrolledCourses: [], streak: 15, lastLogin: new Date().toISOString() },
  { id: "user1", name: "Alice", surname: "Johnson", email: "alice@example.com", password: "pass123", age: 22, role: "user", banned: false, joined: "2024-03-15", avatar: null, progress: { python: 60, "html-css": 100, javascript: 30 }, completedLessons: ["py1", "py2", "py3", "html1", "html2", "html3", "html4", "js1"], enrolledCourses: ["python", "html-css", "javascript"], streak: 7, lastLogin: new Date().toISOString() },
];

// ─── CONTEXT ───────────────────────────────────────────────────────────────────
const AppContext = createContext(null);
const useApp = () => useContext(AppContext);

// ─── STYLES ────────────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');
  
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  
  :root {
    --bg: #FFFFFF;
    --bg2: #F8F9FB;
    --bg3: #F0F2F5;
    --text: #0A0E1A;
    --text2: #3D4557;
    --text3: #8892A4;
    --border: #E4E8EF;
    --accent: #2563EB;
    --accent2: #1D4ED8;
    --amber: #F59E0B;
    --green: #10B981;
    --red: #EF4444;
    --purple: #8B5CF6;
    --shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.06);
    --shadow-lg: 0 4px 6px rgba(0,0,0,0.04), 0 10px 40px rgba(0,0,0,0.1);
    --radius: 14px;
    --radius-sm: 8px;
    --radius-lg: 20px;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --transition: 0.2s cubic-bezier(0.4,0,0.2,1);
  }

  html { scroll-behavior: smooth; }
  body { font-family: var(--font-body); background: var(--bg); color: var(--text); line-height: 1.6; -webkit-font-smoothing: antialiased; overflow-x: hidden; }

  h1, h2, h3, h4, h5 { font-family: var(--font-head); line-height: 1.2; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }
  @keyframes slideRight { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.04); } }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  @keyframes dash { to { stroke-dashoffset: 0; } }

  .fade-up { animation: fadeUp 0.5s ease both; }
  .fade-in { animation: fadeIn 0.4s ease both; }
  .scale-in { animation: scaleIn 0.3s ease both; }

  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 99px; }

  button { cursor: pointer; font-family: var(--font-body); }
  input, textarea, select { font-family: var(--font-body); }

  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 10px; border: none; font-weight: 500; font-size: 0.925rem; transition: all var(--transition); cursor: pointer; white-space: nowrap; text-decoration: none; }
  .btn-primary { background: var(--accent); color: white; }
  .btn-primary:hover { background: var(--accent2); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(37,99,235,0.3); }
  .btn-secondary { background: var(--bg2); color: var(--text); border: 1px solid var(--border); }
  .btn-secondary:hover { background: var(--bg3); }
  .btn-ghost { background: transparent; color: var(--text2); }
  .btn-ghost:hover { background: var(--bg2); color: var(--text); }
  .btn-danger { background: #FEF2F2; color: var(--red); border: 1px solid #FCA5A5; }
  .btn-danger:hover { background: #FEE2E2; }
  .btn-sm { padding: 6px 14px; font-size: 0.85rem; }
  .btn-lg { padding: 14px 28px; font-size: 1rem; border-radius: 12px; }

  .card { background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); }
  
  .input { width: 100%; padding: 10px 14px; border: 1.5px solid var(--border); border-radius: var(--radius-sm); font-size: 0.925rem; color: var(--text); background: var(--bg); transition: border-color var(--transition); outline: none; }
  .input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }
  .input::placeholder { color: var(--text3); }

  .tag { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; font-weight: 500; }
  .tag-blue { background: #EFF6FF; color: #2563EB; }
  .tag-green { background: #ECFDF5; color: #10B981; }
  .tag-amber { background: #FFFBEB; color: #F59E0B; }
  .tag-red { background: #FEF2F2; color: #EF4444; }
  .tag-purple { background: #F5F3FF; color: #8B5CF6; }

  .divider { height: 1px; background: var(--border); margin: 0; }
  
  .spinner { width: 20px; height: 20px; border: 2px solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: spin 0.7s linear infinite; }

  .progress-bar { background: var(--bg3); border-radius: 99px; overflow: hidden; height: 6px; }
  .progress-fill { height: 100%; border-radius: 99px; background: linear-gradient(90deg, var(--accent), #60A5FA); transition: width 0.6s ease; }

  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(4px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn 0.2s ease; }
  .modal { background: var(--bg); border-radius: var(--radius-lg); padding: 28px; width: 100%; max-width: 520px; box-shadow: var(--shadow-lg); animation: scaleIn 0.25s ease; max-height: 90vh; overflow-y: auto; }
  
  .toast { position: fixed; bottom: 24px; right: 24px; z-index: 2000; padding: 12px 18px; background: var(--text); color: white; border-radius: var(--radius-sm); font-size: 0.9rem; animation: fadeUp 0.3s ease; display: flex; align-items: center; gap: 8px; max-width: 320px; }
  .toast.success { background: var(--green); }
  .toast.error { background: var(--red); }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
  }
`;

// ─── UTILITY HOOKS ─────────────────────────────────────────────────────────────
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { const stored = localStorage.getItem(key); return stored ? JSON.parse(stored) : initial; } catch { return initial; }
  });
  const set = useCallback((v) => {
    setValue(prev => { const next = typeof v === "function" ? v(prev) : v; try { localStorage.setItem(key, JSON.stringify(next)); } catch {} return next; });
  }, [key]);
  return [value, set];
}

// ─── TOAST ─────────────────────────────────────────────────────────────────────
function Toast({ message, type = "success", onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className={`toast ${type}`} style={{ fontFamily: "var(--font-body)" }}>
      <span>{type === "success" ? "✓" : "✕"}</span>
      {message}
    </div>
  );
}

// ─── NAVBAR ────────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, user, onLogout, lang }) {
  const t = translations[lang];
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <button onClick={() => setPage("dashboard")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <span style={{ fontSize: 22 }}>⚡</span>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: "1.15rem", color: "var(--text)" }}>CodifyX</span>
        </button>
        <div className="hide-mobile" style={{ display: "flex", gap: 4 }}>
          {["dashboard","courses","about"].map(p => (
            <button key={p} className="btn btn-ghost btn-sm" style={{ color: page === p ? "var(--accent)" : "var(--text2)", background: page === p ? "#EFF6FF" : "transparent" }} onClick={() => setPage(p)}>
              {p === "dashboard" ? t.nav.home : p === "courses" ? t.nav.courses : t.nav.about}
            </button>
          ))}
          {user?.role === "admin" && (
            <button className="btn btn-ghost btn-sm" style={{ color: page === "admin" ? "var(--purple)" : "var(--text2)", background: page === "admin" ? "#F5F3FF" : "transparent" }} onClick={() => setPage("admin")}>
              {t.nav.admin}
            </button>
          )}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn btn-ghost btn-sm hide-mobile" onClick={() => setPage("account")} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--accent)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>
            {user?.avatar ? <img src={user.avatar} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} /> : (user?.name?.[0] || "U")}
          </div>
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{user?.name}</span>
        </button>
        <button className="btn btn-secondary btn-sm hide-mobile" onClick={onLogout}>{t.nav.logout}</button>
        <button className="btn btn-ghost" style={{ display: "none", padding: "6px 8px" }} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
      <style>{`.hide-mobile { display: flex !important; } @media(max-width:640px){ .hide-mobile{ display: none !important; } button[data-menu]{ display: flex !important; } }`}</style>
    </nav>
  );
}

// ─── LANDING PAGE ──────────────────────────────────────────────────────────────
function LandingPage({ setPage, lang, setLang, courses }) {
  const t = translations[lang];
  const [activeIdx, setActiveIdx] = useState(0);
  const diff = { beginner: t.difficulties.beginner, intermediate: t.difficulties.intermediate, advanced: t.difficulties.advanced };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <style>{globalStyles}</style>
      {/* Header */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)", padding: "0 max(24px, calc((100vw - 1100px)/2))", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 24 }}>⚡</span>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 800, fontSize: "1.2rem" }}>CodifyX</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <select value={lang} onChange={e => setLang(e.target.value)} style={{ border: "1.5px solid var(--border)", borderRadius: 8, padding: "6px 10px", fontSize: "0.85rem", background: "var(--bg)", cursor: "pointer", outline: "none" }}>
            <option value="en">🇬🇧 EN</option>
            <option value="uz">🇺🇿 UZ</option>
            <option value="ru">🇷🇺 RU</option>
          </select>
          <button className="btn btn-secondary btn-sm" onClick={() => setPage("auth")}>Login</button>
          <button className="btn btn-primary btn-sm" onClick={() => setPage("auth")}>{t.landing.cta}</button>
        </div>
      </header>

      {/* Hero */}
      <section style={{ padding: "96px max(24px, calc((100vw - 1100px)/2)) 80px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(37,99,235,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ animation: "fadeUp 0.6s ease both" }}>
          <span className="tag tag-blue" style={{ marginBottom: 20, display: "inline-flex" }}>{t.landing.badge}</span>
          <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 800, lineHeight: 1.1, maxWidth: 800, margin: "0 auto 24px", letterSpacing: "-0.02em" }}>
            {t.landing.hero.split(",").map((part, i) => (
              <span key={i}>{i === 1 ? <><span style={{ color: "var(--accent)" }}>,{part}</span></> : part}</span>
            ))}
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--text2)", maxWidth: 600, margin: "0 auto 40px", lineHeight: 1.7 }}>{t.landing.sub}</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-lg" onClick={() => setPage("auth")} style={{ fontSize: "1rem" }}>{t.landing.cta} →</button>
            <button className="btn btn-secondary btn-lg" onClick={() => document.getElementById("courses-section")?.scrollIntoView({ behavior: "smooth" })}>{t.landing.learnMore}</button>
          </div>
        </div>
        {/* Floating code cards */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}>
          {[{ code: "print('Hello, World!')", lang: "Python 🐍" }, { code: "const greet = () => 'Hi!';", lang: "JS ⚡" }, { code: "<h1>Hello Web</h1>", lang: "HTML 🎨" }].map((c, i) => (
            <div key={i} className="card fade-up" style={{ padding: "14px 20px", animationDelay: `${i * 0.15}s`, minWidth: 180, animation: `fadeUp 0.5s ${0.3 + i * 0.15}s ease both, float 4s ${i}s ease-in-out infinite` }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text3)", marginBottom: 6 }}>{c.lang}</div>
              <code style={{ fontSize: "0.85rem", color: "var(--accent)", fontFamily: "monospace" }}>{c.code}</code>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "40px max(24px, calc((100vw - 1100px)/2))", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24, textAlign: "center" }}>
          {[["30K+", t.landing.stats.students], ["50+", t.landing.stats.courses], ["500+", t.landing.stats.lessons], ["15K+", t.landing.stats.certificates]].map(([n, l], i) => (
            <div key={i} style={{ animation: `fadeUp 0.5s ${0.1 * i}s ease both` }}>
              <div style={{ fontFamily: "var(--font-head)", fontSize: "2.2rem", fontWeight: 800, color: "var(--accent)" }}>{n}</div>
              <div style={{ fontSize: "0.875rem", color: "var(--text3)", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section id="courses-section" style={{ padding: "80px max(24px, calc((100vw - 1100px)/2))" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, marginBottom: 12 }}>{t.landing.featuredCourses}</h2>
          <p style={{ color: "var(--text2)", fontSize: "1rem" }}>{t.landing.coursesDesc}</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {courses.slice(0, 4).map((c, i) => (
            <div key={c.id} className="card" style={{ padding: 24, cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.5s ${0.1 * i}s ease both`, ":hover": {} }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              onClick={() => setPage("auth")}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: c.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>{c.icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: 8, fontSize: "1rem" }}>{c.title}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: 16 }}>{c.description}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className={`tag tag-${c.difficulty === "beginner" ? "green" : c.difficulty === "intermediate" ? "amber" : "red"}`}>{diff[c.difficulty]}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{c.lessons.length} {t.courses.lessons}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why CodifyX */}
      <section style={{ padding: "80px max(24px, calc((100vw - 1100px)/2))", background: "var(--bg2)" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, marginBottom: 48 }}>{t.landing.whyTitle}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24 }}>
          {[["🚀", t.landing.why1t, t.landing.why1d], ["🎓", t.landing.why2t, t.landing.why2d], ["📈", t.landing.why3t, t.landing.why3d], ["🏆", t.landing.why4t, t.landing.why4d]].map(([icon, title, desc], i) => (
            <div key={i} className="card" style={{ padding: 24, animation: `fadeUp 0.5s ${0.1 * i}s ease both` }}>
              <div style={{ fontSize: 32, marginBottom: 14 }}>{icon}</div>
              <h3 style={{ fontWeight: 700, marginBottom: 8, fontSize: "1rem" }}>{title}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", textAlign: "center", background: "linear-gradient(135deg, #1E40AF, #2563EB, #3B82F6)" }}>
        <h2 style={{ color: "white", fontFamily: "var(--font-head)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, marginBottom: 16 }}>Ready to Start Coding?</h2>
        <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: 32, fontSize: "1.05rem" }}>Join 30,000+ learners already building their future.</p>
        <button className="btn btn-lg" style={{ background: "white", color: "var(--accent)", fontWeight: 700, fontSize: "1rem" }} onClick={() => setPage("auth")}>{t.landing.cta}</button>
      </section>

      {/* Footer */}
      <footer style={{ padding: "24px max(24px, calc((100vw - 1100px)/2))", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span>⚡</span>
          <span style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>CodifyX</span>
        </div>
        <span style={{ color: "var(--text3)", fontSize: "0.875rem" }}>{t.landing.footer}</span>
      </footer>
    </div>
  );
}

// ─── AUTH PAGE ─────────────────────────────────────────────────────────────────
function AuthPage({ setPage, onAuth, lang, users, setUsers }) {
  const t = translations[lang];
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", surname: "", age: "", email: "", password: "", confirmPass: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    setError(""); setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if (mode === "login") {
      const user = users.find(u => u.email === form.email && u.password === form.password);
      if (!user) { setError("Invalid email or password."); setLoading(false); return; }
      if (user.banned) { setError("This account has been banned."); setLoading(false); return; }
      onAuth(user);
    } else {
      if (!form.name || !form.email || !form.password) { setError("Please fill all required fields."); setLoading(false); return; }
      if (form.password !== form.confirmPass) { setError("Passwords do not match."); setLoading(false); return; }
      if (users.find(u => u.email === form.email)) { setError("Email already in use."); setLoading(false); return; }
      const newUser = { id: Date.now().toString(), name: form.name, surname: form.surname, age: parseInt(form.age) || 18, email: form.email, password: form.password, role: "user", banned: false, joined: new Date().toISOString().split("T")[0], avatar: null, progress: {}, completedLessons: [], enrolledCourses: [], streak: 0, lastLogin: new Date().toISOString() };
      setUsers(prev => [...prev, newUser]);
      onAuth(newUser);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg2)", padding: 24 }}>
      <style>{globalStyles}</style>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.07) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div className="card scale-in" style={{ width: "100%", maxWidth: 440, padding: "40px 36px", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>⚡</div>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem", fontWeight: 800, marginBottom: 6 }}>
            {mode === "login" ? t.auth.welcome : t.auth.createAccount}
          </h1>
          <p style={{ color: "var(--text3)", fontSize: "0.875rem" }}>
            {mode === "login" ? t.auth.newHere : t.auth.haveAcc}{" "}
            <button style={{ background: "none", border: "none", color: "var(--accent)", fontWeight: 600, cursor: "pointer", fontSize: "0.875rem" }} onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}>
              {mode === "login" ? t.auth.register : t.auth.login}
            </button>
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 24, background: "var(--bg3)", borderRadius: 10, padding: 4 }}>
          {["login", "register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(""); }} style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: "none", fontWeight: 600, fontSize: "0.9rem", background: mode === m ? "white" : "transparent", color: mode === m ? "var(--text)" : "var(--text3)", boxShadow: mode === m ? "var(--shadow)" : "none", transition: "all 0.2s", cursor: "pointer" }}>
              {m === "login" ? t.auth.login : t.auth.register}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mode === "register" && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.name}</label>
                  <input className="input" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Alice" />
                </div>
                <div>
                  <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.surname}</label>
                  <input className="input" value={form.surname} onChange={e => setForm(p => ({ ...p, surname: e.target.value }))} placeholder="Johnson" />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.age}</label>
                <input className="input" type="number" value={form.age} onChange={e => setForm(p => ({ ...p, age: e.target.value }))} placeholder="22" min="10" max="100" />
              </div>
            </>
          )}
          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.email}</label>
            <input className="input" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="alice@example.com" />
          </div>
          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.password}</label>
            <input className="input" type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" />
          </div>
          {mode === "register" && (
            <div>
              <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.auth.confirmPass}</label>
              <input className="input" type="password" value={form.confirmPass} onChange={e => setForm(p => ({ ...p, confirmPass: e.target.value }))} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && handle()} />
            </div>
          )}
          {error && <div style={{ padding: "10px 14px", background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 8, color: "var(--red)", fontSize: "0.875rem" }}>{error}</div>}
          <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center", padding: "12px", marginTop: 4, fontSize: "0.95rem" }} onClick={handle} disabled={loading}>
            {loading ? <span className="spinner" /> : (mode === "login" ? t.auth.loginBtn : t.auth.registerBtn)}
          </button>
          <div style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--text3)" }}>
            Demo: <strong>admin@codifyx.com</strong> / <strong>admin123</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD HOME ────────────────────────────────────────────────────────────
function DashboardHome({ user, courses, setPage, setActiveCourse, lang }) {
  const t = translations[lang];
  const enrolledCourses = courses.filter(c => (user.enrolledCourses || []).includes(c.id));
  const totalLessons = enrolledCourses.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedCount = (user.completedLessons || []).length;

  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      {/* Welcome */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 8 }}>
          {t.dashboard.welcome}, {user.name}! 👋
        </h1>
        <p style={{ color: "var(--text2)" }}>Keep going — consistency is the key to mastery.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
        {[
          ["🔥", user.streak || 0, t.dashboard.streak, "var(--amber)"],
          ["📚", enrolledCourses.length, "Enrolled Courses", "var(--accent)"],
          ["✅", completedCount, "Lessons Done", "var(--green)"],
          ["🏆", user.certificates || 0, "Certificates", "var(--purple)"],
        ].map(([icon, val, label, color], i) => (
          <div key={i} className="card" style={{ padding: "20px 18px", animation: `fadeUp 0.4s ${i * 0.08}s ease both` }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontFamily: "var(--font-head)", fontSize: "2rem", fontWeight: 800, color, lineHeight: 1 }}>{val}</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text3)", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Continue learning */}
      {enrolledCourses.length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem", marginBottom: 16 }}>{t.dashboard.continueLearning}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {enrolledCourses.map((c, i) => {
              const prog = user.progress?.[c.id] || 0;
              return (
                <div key={c.id} className="card" style={{ padding: 20, cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.4s ${i * 0.1}s ease both` }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
                  onClick={() => { setActiveCourse(c.id); setPage("course"); }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: c.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{c.icon}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{c.title}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{c.lessons.length} {t.courses.lessons}</div>
                    </div>
                  </div>
                  <div className="progress-bar" style={{ marginBottom: 8 }}>
                    <div className="progress-fill" style={{ width: `${prog}%`, background: `linear-gradient(90deg, ${c.color}, ${c.color}99)` }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{prog}% complete</span>
                    <button className="btn btn-primary btn-sm">{prog > 0 ? t.courses.continue : t.courses.start}</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available courses */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem" }}>Explore Courses</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => setPage("courses")}>View All →</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 14 }}>
          {courses.filter(c => !(user.enrolledCourses || []).includes(c.id)).slice(0, 3).map((c, i) => (
            <div key={c.id} className="card" style={{ padding: 18, cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.4s ${i * 0.1}s ease both` }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.currentTarget.style.transform = ""}
              onClick={() => { setActiveCourse(c.id); setPage("course"); }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>{c.icon}</span>
                <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{c.title}</span>
              </div>
              <p style={{ color: "var(--text3)", fontSize: "0.8rem", lineHeight: 1.5, marginBottom: 12 }}>{c.description.slice(0, 80)}...</p>
              <button className="btn btn-primary btn-sm" style={{ width: "100%", justifyContent: "center" }}>{t.courses.start}</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── COURSES PAGE ──────────────────────────────────────────────────────────────
function CoursesPage({ courses, user, setPage, setActiveCourse, lang }) {
  const t = translations[lang];
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const diff = { beginner: t.difficulties.beginner, intermediate: t.difficulties.intermediate, advanced: t.difficulties.advanced };

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.difficulty === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 8 }}>{t.courses.title}</h1>
        <p style={{ color: "var(--text2)" }}>Master in-demand skills with structured learning paths</p>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap" }}>
        <input className="input" style={{ maxWidth: 280 }} placeholder={t.courses.search} value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ display: "flex", gap: 8 }}>
          {["all", "beginner", "intermediate", "advanced"].map(f => (
            <button key={f} className="btn btn-sm" style={{ background: filter === f ? "var(--accent)" : "var(--bg2)", color: filter === f ? "white" : "var(--text2)", border: `1px solid ${filter === f ? "var(--accent)" : "var(--border)"}` }} onClick={() => setFilter(f)}>
              {f === "all" ? t.courses.all : t.difficulties[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {filtered.map((c, i) => {
          const enrolled = (user.enrolledCourses || []).includes(c.id);
          const prog = user.progress?.[c.id] || 0;
          return (
            <div key={c.id} className="card" style={{ padding: 24, cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.4s ${i * 0.06}s ease both`, display: "flex", flexDirection: "column" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: c.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{c.icon}</div>
                <span className={`tag tag-${c.difficulty === "beginner" ? "green" : c.difficulty === "intermediate" ? "amber" : "red"}`}>{diff[c.difficulty]}</span>
              </div>
              <h3 style={{ fontWeight: 700, fontSize: "1rem", marginBottom: 8 }}>{c.title}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.875rem", lineHeight: 1.6, flex: 1, marginBottom: 16 }}>{c.description}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>📚 {c.lessons.length} {t.courses.lessons}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>👥 {c.enrolled?.toLocaleString()} {t.courses.enrolled}</span>
                <span className="tag tag-green" style={{ marginLeft: "auto" }}>{t.courses.free}</span>
              </div>
              {enrolled && (
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text3)", marginBottom: 6 }}>
                    <span>Progress</span><span>{prog}%</span>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${prog}%`, background: `linear-gradient(90deg, ${c.color}, ${c.color}99)` }} /></div>
                </div>
              )}
              <button className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={() => { setActiveCourse(c.id); setPage("course"); }}>
                {prog === 100 ? `✓ ${t.courses.completed}` : enrolled ? t.courses.continue : t.courses.start}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── COURSE DETAIL ─────────────────────────────────────────────────────────────
function CoursePage({ course, user, setUser, setPage, setActiveLesson, lang }) {
  const t = translations[lang];
  if (!course) return null;
  const enrolled = (user.enrolledCourses || []).includes(course.id);
  const prog = user.progress?.[course.id] || 0;

  const handleEnroll = () => {
    setUser(prev => ({ ...prev, enrolledCourses: [...(prev.enrolledCourses || []), course.id], progress: { ...(prev.progress || {}), [course.id]: 0 } }));
  };

  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      <button className="btn btn-ghost btn-sm" style={{ marginBottom: 24 }} onClick={() => setPage("courses")}>← {t.lesson.back}</button>

      {/* Header */}
      <div className="card" style={{ padding: "32px", marginBottom: 28, background: `linear-gradient(135deg, ${course.color}10, ${course.color}05)`, border: `1px solid ${course.color}30` }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: course.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>{course.icon}</div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "var(--font-head)", fontSize: "1.8rem", fontWeight: 800, marginBottom: 8 }}>{course.title}</h1>
            <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: 16 }}>{course.description}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <span className={`tag tag-${course.difficulty === "beginner" ? "green" : course.difficulty === "intermediate" ? "amber" : "red"}`}>{translations[lang].difficulties[course.difficulty]}</span>
              <span style={{ fontSize: "0.875rem", color: "var(--text3)" }}>📚 {course.lessons.length} lessons</span>
              <span style={{ fontSize: "0.875rem", color: "var(--text3)" }}>👥 {course.enrolled?.toLocaleString()} enrolled</span>
              {enrolled && <span style={{ fontSize: "0.875rem", color: "var(--green)", fontWeight: 500 }}>✓ Enrolled</span>}
            </div>
          </div>
          {!enrolled && (
            <button className="btn btn-primary" onClick={handleEnroll} style={{ padding: "12px 28px", fontSize: "0.95rem" }}>Enroll Free</button>
          )}
        </div>
        {enrolled && (
          <div style={{ marginTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "var(--text2)", marginBottom: 8 }}>
              <span>Your Progress</span><span style={{ fontWeight: 600 }}>{prog}% complete</span>
            </div>
            <div className="progress-bar" style={{ height: 8 }}>
              <div className="progress-fill" style={{ width: `${prog}%`, background: `linear-gradient(90deg, ${course.color}, ${course.color}99)` }} />
            </div>
          </div>
        )}
      </div>

      {/* Lessons list */}
      <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem", marginBottom: 16 }}>Course Curriculum</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {course.lessons.map((lesson, i) => {
          const done = (user.completedLessons || []).includes(lesson.id);
          return (
            <div key={lesson.id} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, cursor: enrolled ? "pointer" : "default", opacity: enrolled ? 1 : 0.6, transition: "all 0.2s", animation: `slideRight 0.4s ${i * 0.06}s ease both` }}
              onMouseEnter={e => enrolled && (e.currentTarget.style.borderColor = "var(--accent)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
              onClick={() => enrolled && (setActiveLesson(lesson.id), setPage("lesson"))}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: done ? "var(--green)" : "var(--bg3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 15, color: done ? "white" : "var(--text3)", fontWeight: 600 }}>
                {done ? "✓" : i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{lesson.title}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text3)", display: "flex", gap: 8, marginTop: 2 }}>
                  <span>{lesson.type === "video" ? "🎬 Video" : "📖 Lesson"}</span>
                  {lesson.exercise && <span>💻 Exercise</span>}
                  {lesson.quizQuestion && <span>❓ Quiz</span>}
                </div>
              </div>
              {done ? <span className="tag tag-green" style={{ fontSize: "0.75rem" }}>Done</span> : enrolled ? <span style={{ color: "var(--text3)", fontSize: 18 }}>›</span> : <span style={{ fontSize: "0.75rem", color: "var(--text3)" }}>🔒</span>}
            </div>
          );
        })}
      </div>
      {!enrolled && (
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button className="btn btn-primary btn-lg" onClick={handleEnroll}>Enroll Now — Free</button>
        </div>
      )}
    </div>
  );
}

// ─── LESSON PAGE ───────────────────────────────────────────────────────────────
function LessonPage({ course, lesson, user, setUser, setPage, lang, setActiveLesson }) {
  const t = translations[lang];
  const [code, setCode] = useState(lesson?.codeExample || "");
  const [output, setOutput] = useState("");
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [quizResult, setQuizResult] = useState(null);
  const [running, setRunning] = useState(false);
  if (!lesson || !course) return null;

  const idx = course.lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = course.lessons[idx + 1];
  const prevLesson = course.lessons[idx - 1];
  const isDone = (user.completedLessons || []).includes(lesson.id);

  const markComplete = () => {
    setUser(prev => {
      const completed = [...new Set([...(prev.completedLessons || []), lesson.id])];
      const courseLessons = course.lessons.length;
      const doneInCourse = course.lessons.filter(l => completed.includes(l.id)).length;
      const prog = Math.round((doneInCourse / courseLessons) * 100);
      const newCerts = prog === 100 && (prev.progress?.[course.id] || 0) < 100 ? (prev.certificates || 0) + 1 : (prev.certificates || 0);
      return { ...prev, completedLessons: completed, progress: { ...(prev.progress || {}), [course.id]: prog }, certificates: newCerts };
    });
  };

  const runCode = async () => {
    setRunning(true); setOutput("");
    await new Promise(r => setTimeout(r, 800));
    const lines = code.split("\n").filter(l => l.includes("print(") || l.includes("console.log("));
    if (lines.length) {
      const results = lines.map(l => { const m = l.match(/["'`]([^"'`]+)["'`]/); return m ? m[1] : "Output here"; });
      setOutput(results.join("\n") || "✓ Code executed successfully");
    } else { setOutput("✓ Code executed successfully (no output statements found)"); }
    setRunning(false);
  };

  const submitQuiz = () => {
    setQuizResult(selectedAnswer === lesson.quizAnswer ? "correct" : "wrong");
  };

  return (
    <div style={{ padding: "24px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      {/* Nav bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => setPage("course")}>← {t.lesson.back}</button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: "0.875rem", color: "var(--text3)" }}>{course.icon} {course.title}</span>
          <span style={{ color: "var(--border)" }}>›</span>
          <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Lesson {idx + 1}/{course.lessons.length}</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {prevLesson && <button className="btn btn-secondary btn-sm" onClick={() => setActiveLesson(prevLesson.id)}>← {t.lesson.prev}</button>}
          {!isDone ? <button className="btn btn-primary btn-sm" onClick={markComplete}>✓ {t.lesson.markComplete}</button> : <span className="tag tag-green">✓ {t.lesson.completed}</span>}
          {nextLesson && <button className="btn btn-primary btn-sm" onClick={() => setActiveLesson(nextLesson.id)}>{t.lesson.next} →</button>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20, maxWidth: 860, margin: "0 auto" }}>
        {/* Title */}
        <div>
          <h1 style={{ fontFamily: "var(--font-head)", fontSize: "1.6rem", fontWeight: 800, marginBottom: 8 }}>{lesson.title}</h1>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="tag tag-blue">{lesson.type === "video" ? "🎬 Video Lesson" : "📖 Reading"}</span>
          </div>
        </div>

        {/* Video */}
        {lesson.type === "video" && lesson.videoUrl && (
          <div className="card" style={{ padding: 0, overflow: "hidden", borderRadius: "var(--radius)" }}>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe src={lesson.videoUrl} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }} allowFullScreen title={lesson.title} />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="card" style={{ padding: 28 }}>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1rem", marginBottom: 14, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Lesson Content</h2>
          <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.8, color: "var(--text2)", fontSize: "0.95rem" }}>{lesson.content}</div>
        </div>

        {/* Code Example */}
        {lesson.codeExample && (
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--bg2)" }}>
              <div style={{ display: "flex", gap: 6 }}>
                {["#FF5F57","#FFBD2E","#28C941"].map(c => <div key={c} style={{ width: 12, height: 12, borderRadius: "50%", background: c }} />)}
              </div>
              <span style={{ fontSize: "0.8rem", color: "var(--text3)", fontWeight: 500 }}>Code Editor</span>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-sm" style={{ background: "#1e293b", color: "#94a3b8", border: "none", padding: "5px 12px" }} onClick={() => setCode(lesson.codeExample)}>{t.lesson.reset}</button>
                <button className="btn btn-primary btn-sm" onClick={runCode} disabled={running} style={{ minWidth: 80, justifyContent: "center" }}>
                  {running ? <span className="spinner" style={{ borderTopColor: "white", width: 14, height: 14, borderWidth: 2 }} /> : `▶ ${t.lesson.runCode}`}
                </button>
              </div>
            </div>
            <textarea value={code} onChange={e => setCode(e.target.value)} style={{ width: "100%", minHeight: 180, padding: "16px 20px", background: "#0f172a", color: "#e2e8f0", border: "none", outline: "none", resize: "vertical", fontFamily: '"Fira Code", "Cascadia Code", monospace', fontSize: "0.875rem", lineHeight: 1.7 }} spellCheck={false} />
            {output && (
              <div style={{ padding: "12px 20px", background: "#1e293b", borderTop: "1px solid #334155" }}>
                <div style={{ fontSize: "0.75rem", color: "#64748b", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>{t.lesson.output}</div>
                <pre style={{ color: "#4ade80", fontFamily: "monospace", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>{output}</pre>
              </div>
            )}
          </div>
        )}

        {/* Exercise */}
        {lesson.exercise && (
          <div className="card" style={{ padding: 24, borderLeft: "4px solid var(--amber)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>💻</span>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>{t.lesson.exercise}</span>
            </div>
            <p style={{ color: "var(--text2)", lineHeight: 1.7 }}>{lesson.exercise}</p>
          </div>
        )}

        {/* Quiz */}
        {lesson.quizQuestion && (
          <div className="card" style={{ padding: 24, borderLeft: "4px solid var(--purple)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 20 }}>❓</span>
              <span style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>{t.lesson.quiz}</span>
            </div>
            <p style={{ fontWeight: 500, marginBottom: 16 }}>{lesson.quizQuestion}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {lesson.quizOptions?.map(opt => (
                <button key={opt} onClick={() => { setSelectedAnswer(opt); setQuizResult(null); }} style={{ padding: "10px 16px", borderRadius: 10, border: `2px solid ${selectedAnswer === opt ? "var(--accent)" : "var(--border)"}`, background: selectedAnswer === opt ? "#EFF6FF" : "var(--bg)", textAlign: "left", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: "0.9rem", transition: "all 0.15s" }}>
                  {opt}
                </button>
              ))}
            </div>
            {selectedAnswer && !quizResult && (
              <button className="btn btn-primary" style={{ marginTop: 16, width: "100%", justifyContent: "center" }} onClick={submitQuiz}>{t.lesson.submit}</button>
            )}
            {quizResult && (
              <div style={{ marginTop: 12, padding: "12px 16px", borderRadius: 10, background: quizResult === "correct" ? "#ECFDF5" : "#FEF2F2", color: quizResult === "correct" ? "var(--green)" : "var(--red)", fontWeight: 600 }}>
                {quizResult === "correct" ? `✓ ${t.lesson.correct}` : `✕ ${t.lesson.wrong}`}
              </div>
            )}
          </div>
        )}

        {/* Complete button */}
        <div style={{ display: "flex", justifyContent: "center", padding: "8px 0 16px" }}>
          {!isDone ? (
            <button className="btn btn-primary btn-lg" onClick={markComplete} style={{ padding: "14px 40px" }}>✓ {t.lesson.markComplete}</button>
          ) : (
            <div style={{ textAlign: "center" }}>
              <div className="tag tag-green" style={{ fontSize: "0.9rem", padding: "8px 20px" }}>✓ Lesson Completed!</div>
              {nextLesson && <button className="btn btn-primary btn-lg" style={{ marginTop: 12 }} onClick={() => setActiveLesson(nextLesson.id)}>{t.lesson.next} →</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ────────────────────────────────────────────────────────────────
function AboutPage({ lang }) {
  const t = translations[lang];
  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, marginBottom: 16 }}>{t.about.title}</h1>
        <p style={{ color: "var(--text3)", fontSize: "1rem", marginBottom: 48 }}>Building the future of coding education, one lesson at a time.</p>

        {[
          { emoji: "🎯", title: t.about.mission, text: t.about.missionText, color: "var(--accent)" },
          { emoji: "🌍", title: t.about.vision, text: t.about.visionText, color: "var(--green)" },
        ].map((item, i) => (
          <div key={i} className="card" style={{ padding: 32, marginBottom: 20, borderLeft: `4px solid ${item.color}`, animation: `fadeUp 0.4s ${i * 0.1}s ease both` }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{item.emoji}</div>
            <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.3rem", marginBottom: 12 }}>{item.title}</h2>
            <p style={{ color: "var(--text2)", lineHeight: 1.8, fontSize: "0.95rem" }}>{item.text}</p>
          </div>
        ))}

        <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.3rem", margin: "36px 0 20px" }}>{t.about.values}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
          {[["🚀", "Innovation"], ["❤️", "Accessibility"], ["🏆", "Excellence"], ["🤝", "Community"], ["🔒", "Trust"], ["💡", "Creativity"]].map(([e, v], i) => (
            <div key={i} className="card" style={{ padding: "20px 18px", textAlign: "center", animation: `fadeUp 0.4s ${i * 0.05}s ease both` }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{e}</div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{v}</div>
            </div>
          ))}
        </div>

        <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.3rem", margin: "36px 0 20px" }}>{t.about.team}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
          {[["AJ", "Alex Johnson", "CEO & Founder", "#2563EB"], ["SK", "Sarah Kim", "Lead Instructor", "#10B981"], ["MB", "Maxim Brown", "CTO", "#8B5CF6"], ["LD", "Layla Davis", "Design Lead", "#F59E0B"]].map(([init, name, role, color], i) => (
            <div key={i} className="card" style={{ padding: 20, textAlign: "center", animation: `fadeUp 0.4s ${i * 0.08}s ease both` }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: color + "20", border: `2px solid ${color}40`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontFamily: "var(--font-head)", fontWeight: 700, color, fontSize: "1rem" }}>{init}</div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ACCOUNT PAGE ──────────────────────────────────────────────────────────────
function AccountPage({ user, setUser, onLogout, lang, setLang }) {
  const t = translations[lang];
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, surname: user.surname, email: user.email, age: user.age });
  const [toast, setToast] = useState(null);
  const fileRef = useRef();

  const save = () => {
    setUser(prev => ({ ...prev, ...form }));
    setEditing(false);
    setToast({ message: "Profile updated!", type: "success" });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => { setUser(prev => ({ ...prev, avatar: ev.target.result })); setToast({ message: "Photo updated!", type: "success" }); };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <h1 style={{ fontFamily: "var(--font-head)", fontSize: "clamp(1.6rem, 3vw, 2rem)", fontWeight: 800, marginBottom: 32 }}>{t.account.title}</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24, maxWidth: 900 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Profile card */}
          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
              <div style={{ position: "relative" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  {user.avatar ? <img src={user.avatar} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ color: "white", fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.8rem" }}>{user.name?.[0]}</span>}
                </div>
                <button onClick={() => fileRef.current?.click()} style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderRadius: "50%", background: "var(--text)", border: "2px solid white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 11 }}>📷</button>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
              </div>
              <div>
                <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem" }}>{user.name} {user.surname}</h2>
                <div style={{ color: "var(--text3)", fontSize: "0.875rem" }}>{user.email}</div>
                <div style={{ marginTop: 4 }}><span className={`tag ${user.role === "admin" ? "tag-purple" : "tag-blue"}`}>{user.role === "admin" ? "⚡ Admin" : "👤 Student"}</span></div>
              </div>
              <button className="btn btn-secondary btn-sm" style={{ marginLeft: "auto" }} onClick={() => setEditing(!editing)}>
                {editing ? t.account.cancel : t.account.editProfile}
              </button>
            </div>

            {editing ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[["name", t.auth.name, "text"], ["surname", t.auth.surname, "text"], ["email", t.auth.email, "email"], ["age", t.auth.age, "number"]].map(([k, l, type]) => (
                    <div key={k}>
                      <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{l}</label>
                      <input className="input" type={type} value={form[k]} onChange={e => setForm(p => ({ ...p, [k]: e.target.value }))} />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-primary" onClick={save}>{t.account.save}</button>
                  <button className="btn btn-secondary" onClick={() => setEditing(false)}>{t.account.cancel}</button>
                </div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[["Name", `${user.name} ${user.surname}`], ["Email", user.email], ["Age", user.age], ["Joined", user.joined]].map(([l, v]) => (
                  <div key={l}>
                    <div style={{ fontSize: "0.75rem", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>{l}</div>
                    <div style={{ fontWeight: 500, fontSize: "0.9rem" }}>{v}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 16 }}>Learning Stats</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, textAlign: "center" }}>
              {[[user.enrolledCourses?.length || 0, t.account.coursesEnrolled], [(user.completedLessons || []).length, t.account.lessonsCompleted], [user.certificates || 0, t.account.certEarned]].map(([v, l], i) => (
                <div key={i} style={{ padding: 16, background: "var(--bg2)", borderRadius: 12 }}>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "2rem", fontWeight: 800, color: "var(--accent)" }}>{v}</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text3)", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Settings sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 16 }}>{t.account.settings}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 8, display: "block" }}>{t.account.language}</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[["en", "🇬🇧 English"], ["uz", "🇺🇿 O'zbek"], ["ru", "🇷🇺 Русский"]].map(([code, label]) => (
                    <button key={code} onClick={() => setLang(code)} style={{ padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${lang === code ? "var(--accent)" : "var(--border)"}`, background: lang === code ? "#EFF6FF" : "var(--bg)", textAlign: "left", cursor: "pointer", fontSize: "0.875rem", fontWeight: lang === code ? 600 : 400, color: lang === code ? "var(--accent)" : "var(--text2)", display: "flex", alignItems: "center", gap: 8, transition: "all 0.15s", fontFamily: "var(--font-body)" }}>
                      {lang === code && <span style={{ marginLeft: "auto" }}>✓</span>}{label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="divider" />
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 8, display: "block" }}>🔥 {t.dashboard.streak}</label>
                <div style={{ padding: "10px 14px", background: "var(--bg2)", borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>🔥</span>
                  <span style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem", color: "var(--amber)" }}>{user.streak || 0}</span>
                  <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>days</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 16 }}>{t.account.security}</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button className="btn btn-secondary" style={{ justifyContent: "flex-start", gap: 10 }}>🔑 {t.account.changePass}</button>
            </div>
          </div>

          <button className="btn btn-danger" style={{ width: "100%", justifyContent: "center" }} onClick={onLogout}>→ {t.account.logout}</button>
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN PANEL ───────────────────────────────────────────────────────────────
function AdminPanel({ courses, setCourses, users, setUsers, lang }) {
  const t = translations[lang];
  const [tab, setTab] = useState("overview");
  const [editCourse, setEditCourse] = useState(null);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", description: "", difficulty: "beginner", icon: "📘", color: "#2563EB", enrolled: 0, lessons: [] });
  const [toast, setToast] = useState(null);

  const totalLessons = courses.reduce((s, c) => s + c.lessons.length, 0);

  const deleteCourse = (id) => {
    if (window.confirm(t.admin.confirmDelete)) { setCourses(prev => prev.filter(c => c.id !== id)); setToast({ message: "Course deleted!", type: "error" }); }
  };
  const addCourse = () => {
    if (!newCourse.title) return;
    setCourses(prev => [...prev, { ...newCourse, id: Date.now().toString() }]);
    setShowAddCourse(false); setNewCourse({ title: "", description: "", difficulty: "beginner", icon: "📘", color: "#2563EB", enrolled: 0, lessons: [] });
    setToast({ message: "Course added!", type: "success" });
  };
  const saveCourse = () => { setCourses(prev => prev.map(c => c.id === editCourse.id ? editCourse : c)); setEditCourse(null); setToast({ message: "Course saved!", type: "success" }); };
  const toggleBan = (uid) => { setUsers(prev => prev.map(u => u.id === uid ? { ...u, banned: !u.banned } : u)); };
  const toggleAdmin = (uid) => { setUsers(prev => prev.map(u => u.id === uid ? { ...u, role: u.role === "admin" ? "user" : "admin" } : u)); };

  return (
    <div style={{ padding: "32px max(24px, calc((100vw - 1100px)/2))", animation: "fadeIn 0.4s ease" }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <span style={{ fontSize: 28 }}>⚡</span>
        <h1 style={{ fontFamily: "var(--font-head)", fontSize: "1.8rem", fontWeight: 800 }}>{t.admin.title}</h1>
        <span className="tag tag-purple" style={{ marginLeft: 8 }}>Admin Only</span>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "var(--bg2)", borderRadius: 12, padding: 4, width: "fit-content" }}>
        {[["overview", "📊", t.admin.overview], ["courses", "📚", t.admin.courses], ["users", "👥", t.admin.users]].map(([id, icon, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{ padding: "8px 18px", borderRadius: 9, border: "none", fontWeight: 600, fontSize: "0.875rem", background: tab === id ? "white" : "transparent", color: tab === id ? "var(--text)" : "var(--text3)", boxShadow: tab === id ? "var(--shadow)" : "none", cursor: "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-body)" }}>
            <span>{icon}</span>{label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
            {[[users.length, t.admin.totalUsers, "👥", "var(--accent)"], [courses.length, t.admin.activeCourses, "📚", "var(--green)"], [totalLessons, t.admin.totalLessons, "📖", "var(--amber)"], [users.filter(u => u.role === "admin").length, "Admins", "⚡", "var(--purple)"]].map(([v, l, icon, color], i) => (
              <div key={i} className="card" style={{ padding: "22px 20px", animation: `fadeUp 0.4s ${i * 0.08}s ease both` }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontFamily: "var(--font-head)", fontSize: "2.2rem", fontWeight: 800, color, lineHeight: 1 }}>{v}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text3)", marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 16 }}>Course Overview</h3>
              {courses.map(c => (
                <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 20 }}>{c.icon}</span>
                  <span style={{ flex: 1, fontWeight: 500, fontSize: "0.875rem" }}>{c.title}</span>
                  <span className="tag tag-blue" style={{ fontSize: "0.75rem" }}>{c.lessons.length} lessons</span>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: 16 }}>Recent Users</h3>
              {users.slice(0, 5).map(u => (
                <div key={u.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: "0.8rem" }}>{u.name?.[0]}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500, fontSize: "0.875rem" }}>{u.name} {u.surname}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text3)" }}>{u.email}</div>
                  </div>
                  <span className={`tag ${u.role === "admin" ? "tag-purple" : "tag-blue"}`} style={{ fontSize: "0.7rem" }}>{u.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Courses */}
      {tab === "courses" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem" }}>{t.admin.courses} ({courses.length})</h2>
            <button className="btn btn-primary" onClick={() => setShowAddCourse(true)}>+ {t.admin.addCourse}</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {courses.map((c, i) => (
              <div key={c.id} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, animation: `slideRight 0.3s ${i * 0.05}s ease both` }}>
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{c.title}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{c.lessons.length} lessons · {c.enrolled?.toLocaleString()} enrolled</div>
                </div>
                <span className={`tag tag-${c.difficulty === "beginner" ? "green" : c.difficulty === "intermediate" ? "amber" : "red"}`}>{translations[lang].difficulties[c.difficulty]}</span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setEditCourse({ ...c })}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteCourse(c.id)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Users */}
      {tab === "users" && (
        <div>
          <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.2rem", marginBottom: 20 }}>{t.admin.users} ({users.length})</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {users.map((u, i) => (
              <div key={u.id} className="card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, opacity: u.banned ? 0.6 : 1, animation: `slideRight 0.3s ${i * 0.05}s ease both` }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: u.role === "admin" ? "var(--purple)" : "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, overflow: "hidden" }}>
                  {u.avatar ? <img src={u.avatar} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : u.name?.[0]}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{u.name} {u.surname}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{u.email} · Joined {u.joined}</div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span className={`tag ${u.role === "admin" ? "tag-purple" : "tag-blue"}`}>{u.role}</span>
                  {u.banned && <span className="tag tag-red">Banned</span>}
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-sm" style={{ background: "var(--bg2)", border: "1px solid var(--border)", color: "var(--text2)" }} onClick={() => toggleAdmin(u.id)}>{u.role === "admin" ? t.admin.removeAdmin : t.admin.makeAdmin}</button>
                  <button className={`btn btn-sm ${u.banned ? "btn-primary" : "btn-danger"}`} onClick={() => toggleBan(u.id)}>{u.banned ? t.admin.unban : t.admin.ban}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Course Modal */}
      {showAddCourse && (
        <div className="modal-overlay" onClick={() => setShowAddCourse(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.3rem", marginBottom: 20 }}>{t.admin.addCourse}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[["title", t.admin.title_, "text"], ["description", t.admin.description, "text"], ["icon", "Icon (emoji)", "text"]].map(([k, l, type]) => (
                <div key={k}>
                  <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{l}</label>
                  <input className="input" type={type} value={newCourse[k]} onChange={e => setNewCourse(p => ({ ...p, [k]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.admin.difficulty}</label>
                <select className="input" value={newCourse.difficulty} onChange={e => setNewCourse(p => ({ ...p, difficulty: e.target.value }))}>
                  <option value="beginner">{t.difficulties.beginner}</option>
                  <option value="intermediate">{t.difficulties.intermediate}</option>
                  <option value="advanced">{t.difficulties.advanced}</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button className="btn btn-primary" onClick={addCourse} style={{ flex: 1, justifyContent: "center" }}>{t.admin.save}</button>
                <button className="btn btn-secondary" onClick={() => setShowAddCourse(false)} style={{ flex: 1, justifyContent: "center" }}>{t.admin.cancel}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Course Modal */}
      {editCourse && (
        <div className="modal-overlay" onClick={() => setEditCourse(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2 style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: "1.3rem", marginBottom: 20 }}>{t.admin.editCourse}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[["title", t.admin.title_, "text"], ["description", t.admin.description, "text"], ["icon", "Icon", "text"]].map(([k, l]) => (
                <div key={k}>
                  <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{l}</label>
                  <input className="input" value={editCourse[k]} onChange={e => setEditCourse(p => ({ ...p, [k]: e.target.value }))} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "0.8rem", fontWeight: 500, color: "var(--text2)", marginBottom: 6, display: "block" }}>{t.admin.difficulty}</label>
                <select className="input" value={editCourse.difficulty} onChange={e => setEditCourse(p => ({ ...p, difficulty: e.target.value }))}>
                  <option value="beginner">{t.difficulties.beginner}</option>
                  <option value="intermediate">{t.difficulties.intermediate}</option>
                  <option value="advanced">{t.difficulties.advanced}</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button className="btn btn-primary" onClick={saveCourse} style={{ flex: 1, justifyContent: "center" }}>{t.admin.save}</button>
                <button className="btn btn-secondary" onClick={() => setEditCourse(null)} style={{ flex: 1, justifyContent: "center" }}>{t.admin.cancel}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function CodifyX() {
  const [users, setUsers] = useLocalStorage("cx_users", seedUsers);
  const [courses, setCourses] = useLocalStorage("cx_courses", seedCourses);
  const [currentUser, setCurrentUser] = useLocalStorage("cx_user", null);
  const [lang, setLang] = useLocalStorage("cx_lang", "en");
  const [page, setPage] = useState(currentUser ? "dashboard" : "landing");
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [toast, setToast] = useState(null);

  // Sync user changes back to users array
  const setUser = useCallback((updater) => {
    setCurrentUser(prev => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      setUsers(users => users.map(u => u.id === next.id ? next : u));
      return next;
    });
  }, [setCurrentUser, setUsers]);

  const onAuth = (user) => {
    const freshUser = { ...user, lastLogin: new Date().toISOString(), streak: (user.streak || 0) };
    setCurrentUser(freshUser);
    setUsers(prev => prev.map(u => u.id === freshUser.id ? freshUser : u));
    setPage("dashboard");
    setToast({ message: translations[lang].auth.loginSuccess, type: "success" });
  };

  const onLogout = () => { setCurrentUser(null); setPage("landing"); };

  const activeCourse = courses.find(c => c.id === activeCourseId);
  const activeLesson = activeCourse?.lessons.find(l => l.id === activeLessonId);

  // Sync lang preference
  useEffect(() => { if (currentUser && lang) setUser(prev => ({ ...prev, lang })); }, [lang]);

  return (
    <>
      <style>{globalStyles}</style>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Landing */}
      {page === "landing" && <LandingPage setPage={setPage} lang={lang} setLang={setLang} courses={courses} />}

      {/* Auth */}
      {page === "auth" && <AuthPage setPage={setPage} onAuth={onAuth} lang={lang} users={users} setUsers={setUsers} />}

      {/* Authenticated pages */}
      {currentUser && page !== "landing" && page !== "auth" && (
        <div style={{ minHeight: "100vh", background: "var(--bg2)" }}>
          <Navbar page={page} setPage={p => { setPage(p); }} user={currentUser} onLogout={onLogout} lang={lang} />
          <main style={{ minHeight: "calc(100vh - 60px)" }}>
            {page === "dashboard" && <DashboardHome user={currentUser} courses={courses} setPage={setPage} setActiveCourse={setActiveCourseId} lang={lang} />}
            {page === "courses" && <CoursesPage courses={courses} user={currentUser} setPage={setPage} setActiveCourse={setActiveCourseId} lang={lang} />}
            {page === "course" && <CoursePage course={activeCourse} user={currentUser} setUser={setUser} setPage={setPage} setActiveLesson={setActiveLessonId} lang={lang} />}
            {page === "lesson" && <LessonPage course={activeCourse} lesson={activeLesson} user={currentUser} setUser={setUser} setPage={setPage} lang={lang} setActiveLesson={id => { setActiveLessonId(id); }} />}
            {page === "about" && <AboutPage lang={lang} />}
            {page === "account" && <AccountPage user={currentUser} setUser={setUser} onLogout={onLogout} lang={lang} setLang={setLang} />}
            {page === "admin" && currentUser.role === "admin" && <AdminPanel courses={courses} setCourses={setCourses} users={users} setUsers={setUsers} lang={lang} />}
          </main>
        </div>
      )}
    </>
  );
}
