require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/*
    CREATE STUDENT
*/
app.post("/students", async (req, res) => {

    try {

        const {
            name,
            email,
            course
        } = req.body;

        await db.query(
            `
            INSERT INTO students
            (
                name,
                email,
                course
            )
            VALUES
            (?, ?, ?)
            `,
            [
                name,
                email,
                course
            ]
        );

        res.json({
            success: true,
            message: "Student added"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false
        });

    }

});

/*
    GET STUDENTS
*/
app.get("/students", async (req, res) => {

    try {

        const [students] =
            await db.query(
                `
                SELECT *
                FROM students
                ORDER BY id DESC
                `
            );

        res.json(students);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false
        });

    }

});

/*
    DELETE STUDENT
*/
app.delete(
    "/students/:id",
    async (req, res) => {

        try {

            const {
                id
            } = req.params;

            await db.query(
                `
                DELETE FROM students
                WHERE id = ?
                `,
                [id]
            );

            res.json({
                success: true
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                success: false
            });

        }

    }
);


app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student Registration API is running"
    });
});

app.listen(
    process.env.PORT,
    () => {

        console.log(
            `Server running on port ${process.env.PORT}`
        );

    }
);