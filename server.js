require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const ExcelJS = require("exceljs");

const User = require("./models/user");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

const questions = [
    { id: 0, text: "What is 2 + 2?" },
    { id: 1, text: "Capital of India?" },
    { id: 2, text: "Who is your best friend" },
    { id: 3, text: "The person,you hate in these college"},
    { id: 4, text: "The one overacting guy"},
    { id: 5, text: "One good looking boy in class"},
    { id: 6, text: "Who is the good looking girl in the class"},
    { id: 7, text: "Personal crush of yours"},
    { id: 7, text: "Chill guy in your class it can be boy/girl"},
    { id: 8, text: "Good dancer in your class"},
    { id:9, text: "Misterious guy in your class"},
    { id:10,text: "The one topper in your class"},
    { id:11,text: "Infinate aura in your class"},
    { id:12,text: "Self obsessed girl/boy in your class"},
    { id:13,text: "Muscular guy in the class"},
    { id:14,text: "Mass style guy in your class"},
    { id:15,text: "Crazy friendship gang in your class"}
];

app.post("/login", async (req, res) => {
    const { name } = req.body;

    let user = await User.findOne({ name });

    if (!user) {
        user = await User.create({ name });
    }

    res.json(user);
});

app.get("/question/:name", async (req, res) => {
    const user = await User.findOne({ name: req.params.name });

    const q = questions[user.currentQuestion];
    res.json(q);
});

app.post("/submit", async (req, res) => {
    const { name, answer } = req.body;

    const user = await User.findOne({ name });

    user.answers.push({
        question: user.currentQuestion,
        answer
    });

    user.currentQuestion++;
    await user.save();

    res.json({ message: "Answer saved" });
});

app.get("/export", async (req, res) => {
    const users = await User.find();

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Results");

    sheet.columns = [
        { header: "Name", key: "name" },
        { header: "Q1", key: "q1" },
        { header: "Q2", key: "q2" },
        { header: "Q3", key: "q3" },
         { header: "Q4", key: "q4" },
        { header: "Q5", key: "q5" },
        { header: "Q6", key: "q6" },
         { header: "Q7", key: "q7" },
        { header: "Q8", key: "q8" },
        { header: "Q9", key: "q9" },
         { header: "Q10", key: "q10" },
        { header: "Q11", key: "q11" },
        { header: "Q12", key: "q12" },
         { header: "Q13", key: "q13" },
        { header: "Q14", key: "q14" },
        { header: "Q15", key: "q15" }
    ];

    users.forEach(u => {
        const row = {
            name: u.name,
            q1: u.answers[0]?.answer || "",
            q2: u.answers[1]?.answer || "",
            q3: u.answers[2]?.answer || "",
             q4: u.answers[3]?.answer || "",
            q5: u.answers[4]?.answer || "",
            q6: u.answers[5]?.answer || "",
             q7: u.answers[6]?.answer || "",
            q8: u.answers[7]?.answer || "",
            q9: u.answers[8]?.answer || "",
             q10: u.answers[9]?.answer || "",
            q11: u.answers[10]?.answer || "",
            q12: u.answers[11]?.answer || "",
             q13: u.answers[12]?.answer || "",
            q14: u.answers[13]?.answer || "",
            q15: u.answers[14]?.answer || ""
        };
        sheet.addRow(row);
    });

    res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=results.xlsx");

    await workbook.xlsx.write(res);
    res.end();
});

app.listen(3000, () => console.log("Server running on port 3000"));
