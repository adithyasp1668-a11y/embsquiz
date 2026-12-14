# 🎯 EMBSQuiz – Interactive Hackathon Quiz & Class Survey

An interactive web-based quiz and survey application designed to collect responses from participants through a simple and user-friendly interface. The application uses Node.js, Express.js, MongoDB, and JavaScript to manage users, present questions, store answers, and export collected responses into Excel format.

---

## 📌 Project Overview

EMBSQuiz is a web-based interactive questionnaire application developed to make collecting responses during hackathons, college activities, and classroom interactions easier.

Traditional methods of collecting responses using paper forms or manually maintained spreadsheets can be time-consuming and difficult to organize.

This project provides a simple digital alternative where participants can enter their names, answer predefined questions one by one, and submit their responses through a web interface.

The backend manages user information and answers using MongoDB. Once responses are collected, the application provides an Excel export feature that allows organizers to download the collected data for further analysis.

## 🎯 Project Objectives

- Develop an interactive web-based quiz application.
- Make response collection easier and more organized.
- Allow multiple participants to submit their answers.
- Store participant information using MongoDB.
- Present questions sequentially to users.
- Automatically save submitted responses.
- Export collected responses into Excel format.
- Provide a simple and accessible user interface.

## ✨ Key Features

### 1. User Identification
- Participants can enter their names to start the quiz.
- Existing users can continue using their saved progress.
- New users are automatically registered in the database.

### 2. Interactive Question System
- Displays predefined questions one at a time.
- Allows participants to submit their answers.
- Automatically loads the next question after submission.
- Displays a completion message when the question sequence is finished.

### 3. MongoDB Database Integration
- Stores participant names.
- Maintains question progress.
- Saves submitted answers.
- Uses Mongoose for database operations.

### 4. Automatic Answer Storage
- Stores answers as participants submit them.
- Associates each answer with its corresponding question index.
- Maintains user progress in the database.

### 5. Excel Report Generation
- Retrieves stored participant records.
- Organizes answers into a structured Excel workbook.
- Generates an Excel file named `results.xlsx`.
- Allows organizers to download collected responses.

### 6. Web-Based Interface
- Simple HTML interface.
- CSS-based styling.
- JavaScript-based frontend interactions.
- Communication with the backend using Fetch API.

---

## 🏗️ System Architecture

The application follows a client-server architecture.

```text
              PARTICIPANT
                   |
                   v
        +----------------------+
        |     FRONTEND         |
        |    HTML / CSS        |
        |    JavaScript        |
        +----------------------+
                   |
                   | HTTP Requests
                   v
        +----------------------+
        |      BACKEND         |
        |   Node.js / Express  |
        +----------------------+
                   |
                   v
        +----------------------+
        |    MONGOOSE ODM      |
        |  Database Operations|
        +----------------------+
                   |
                   v
        +----------------------+
        |      MONGODB         |
        | User Information     |
        | Questions & Answers  |
        +----------------------+
                   |
                   v
        +----------------------+
        |     EXCELJS          |
        |   Report Generation  |
        +----------------------+
                   |
                   v
             results.xlsx
```

### How the System Works

1. The participant opens the quiz application.
2. The participant enters their name.
3. The frontend sends the name to the backend.
4. The backend checks whether the participant already exists in MongoDB.
5. If the participant is new, a user record is created.
6. The backend retrieves the next question.
7. The participant enters an answer and submits it.
8. The backend saves the answer in MongoDB.
9. The question progress is updated.
10. The next question is displayed.
11. Once responses have been collected, the organizer can download the Excel report.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | User interface styling |
| JavaScript | Frontend interaction |
| Node.js | JavaScript runtime |
| Express.js | Backend framework and API development |
| MongoDB | Database for storing participant information |
| Mongoose | MongoDB object modeling |
| ExcelJS | Excel report generation |
| Body-parser | Processing JSON request bodies |
| CORS | Cross-Origin Resource Sharing |
| dotenv | Environment variable management |
| Git | Version control |
| GitHub | Source code hosting |

---

## 📁 Project Structure

```text
embsquiz/
│
├── models/
│   └── user.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
│
├── package.json
│
├── package-lock.json
│
├── .env
│
└── README.md
```

### Folder and File Description

**1. models/**

Contains the Mongoose database models.

- `user.js` – Defines the user schema, current question progress, and submitted answers.

**2. public/**

Contains frontend application files.

- `index.html` – Defines the quiz interface.
- `style.css` – Provides styling for the application.
- `script.js` – Handles user login, question loading, and answer submission through API requests.

**3. server.js**

The main backend application.

Responsibilities include:

- Initializing the Express server.
- Connecting to MongoDB.
- Managing predefined questions.
- Handling user identification.
- Retrieving questions.
- Saving submitted answers.
- Generating Excel reports.

**4. package.json**

Contains project metadata, scripts, and dependencies.

**5. .env**

Stores environment-specific configuration, including the MongoDB connection string.

---

## ⚙️ Installation and Setup

Follow the instructions below to run the project locally.

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB database or MongoDB Atlas account
- Visual Studio Code (recommended)
- Git

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/adithyasp1668-a11y/embsquiz.git
```

### Step 2: Navigate to the Project Directory

```bash
cd embsquiz
```

### Step 3: Install Dependencies

Run the following command:

```bash
npm install
```

This installs the required dependencies defined in `package.json`.

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

Add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
```

Replace the example value with your actual MongoDB connection URI.

**Security Note:** Do not upload your actual `.env` file or database credentials to GitHub.

### Step 5: Start the Application

Run:

```bash
npm start
```

The backend server starts on port `3000`.

### Step 6: Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

You can now enter a participant name and start answering the questions.

---

## 🔗 Backend API Endpoints

The project uses REST-style HTTP endpoints to connect the frontend and backend.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/login` | Creates or retrieves a participant |
| GET | `/question/:name` | Retrieves the participant's current question |
| POST | `/submit` | Saves an answer and updates question progress |
| GET | `/export` | Generates and downloads an Excel report |

### 1. User Login

**Endpoint:**

```http
POST /login
```

**Request Body:**

```json
{
  "name": "Adithya"
}
```

The backend searches for an existing participant. If no matching record exists, a new user is created.

### 2. Retrieve Question

**Endpoint:**

```http
GET /question/:name
```

Example:

```http
GET /question/Adithya
```

Returns the question corresponding to the participant's current question index.

### 3. Submit Answer

**Endpoint:**

```http
POST /submit
```

**Request Body:**

```json
{
  "name": "Adithya",
  "answer": "Example answer"
}
```

The answer is saved in MongoDB, and the participant's question progress is incremented.

### 4. Export Results

**Endpoint:**

```http
GET /export
```

This endpoint retrieves participant records and generates an Excel workbook.

The generated file is:

```text
results.xlsx
```

---

## 🗄️ Database Design

The application uses MongoDB with Mongoose to manage participant records.

### User Schema

The database contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| name | String | Participant name |
| currentQuestion | Number | Current question index |
| answers | Array | Collection of submitted answers |
| answers.question | Number | Question index |
| answers.answer | String | Submitted response |

### Example Database Record

```json
{
  "name": "Adithya",
  "currentQuestion": 2,
  "answers": [
    {
      "question": 0,
      "answer": "Example response 1"
    },
    {
      "question": 1,
      "answer": "Example response 2"
    }
  ]
}
```

This structure allows the application to maintain participant progress and previously submitted responses.

---

## 📊 Excel Report Generation

The application uses the ExcelJS library to generate downloadable Excel reports.

The export process:

1. Retrieves all participant records from MongoDB.
2. Creates a new Excel workbook.
3. Creates a worksheet named `Results`.
4. Adds participant names and question response columns.
5. Organizes collected answers into rows.
6. Generates the Excel file.
7. Sends the file to the browser for download.

The exported report can be used for response analysis, organizing survey results, and maintaining records of collected answers.

---

## 🌟 Advantages of the Project

- Reduces manual data collection.
- Simplifies participant response management.
- Stores responses in a centralized database.
- Provides sequential question navigation.
- Supports multiple participant records.
- Enables Excel-based data export.
- Uses a modular frontend and backend architecture.
- Can be extended for different quiz and survey activities.

---

## 🔮 Future Enhancements

The project can be improved with additional features:

1. **Admin Dashboard:** Add a dedicated dashboard to manage questions and participants.
2. **Authentication:** Implement secure user authentication and administrator access.
3. **Dynamic Questions:** Allow administrators to add, modify, and delete questions.
4. **Quiz Timer:** Introduce a time limit for individual questions or the complete quiz.
5. **Response Analytics:** Generate charts and statistics from collected responses.
6. **Improved Excel Reports:** Add automatic formatting, timestamps, and additional report filters.
7. **Responsive Design:** Improve the interface for mobile phones and tablets.
8. **Unique Participant Identification:** Use unique user IDs instead of relying only on names.
9. **Deployment:** Host the application online so participants can access it remotely.
10. **Data Security:** Add authorization, input validation, and secure database access.

---

## 🔐 Security and Privacy Considerations

The current application is a prototype and should be improved before public deployment.

Recommended improvements:

- Implement proper authentication and authorization.
- Restrict access to the Excel export endpoint.
- Validate participant names and submitted answers.
- Avoid duplicate or conflicting participant identities.
- Protect MongoDB credentials using environment variables.
- Use HTTPS when deploying online.
- Obtain participant consent before collecting personal or sensitive opinions.
- Restrict access to exported participant information.

---

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork this repository.
2. Create a new branch.

```bash
git checkout -b feature/new-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add new feature"
```

5. Push your branch.

```bash
git push origin feature/new-feature
```

6. Submit a Pull Request.

---

## 📌 Project Information

**Project Name:** EMBSQuiz – Interactive Hackathon Quiz

**Project Type:** Full-Stack Web Development

**Backend:** Node.js and Express.js

**Database:** MongoDB

**Frontend:** HTML, CSS, and JavaScript

**Report Generation:** ExcelJS

**GitHub Repository:**

https://github.com/adithyasp1668-a11y/embsquiz

---

## 📄 License

This repository currently specifies the ISC license in its package metadata. Refer to the repository's license file for the applicable reuse and distribution terms.

---

**Developed to make interactive quizzes and response collection simpler, faster, and more organized.** 🚀
