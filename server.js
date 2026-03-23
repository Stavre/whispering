import express from 'express';
import bodyParser from "body-parser";
import { createUser, getUserByCredentials } from "./stores/user.js";
import {generateToken, ownsWhisper, requireAuthentication} from "./utils.js";
import {getAll, getById, createNewWhisper, updateById, deleteById} from "./stores/whisper.js";

const app = express();

app.use(express.static('public'));
app.use(bodyParser.json());
app.set("view engine", "ejs");

app.get("/login", (req, res) => {
    return res.render("login");
})

app.post("/login", async (req, res) => {
    try {
        const {username, password} = req.body;
        const foundUser = await getUserByCredentials(username, password);
        const accessToken = generateToken({username, userId: foundUser._id});

        return res.json({accessToken});

    } catch (err) {
        return res.status(400).send({error: err.message});
    }
})

app.get("/signup", (req, res) => {
    res.render("signup");
})

app.get("/logout", (req, res) => {
    res.redirect("/login");
})

app.post("/signup", async (req, res) => {
    try {
        const {username, email, password} = req.body;
        const newUser = await createUser(username, email, password);
        const accessToken = generateToken({username, userId: newUser._id});
        return res.json({accessToken});
    } catch (e) {
        console.error(e);
        return res.status(400).send({error: e.message});
    }
})

app.get("/about", async (req, res) => {
    res.render("about", {whispers: await getAll()});
})

app.get("/api/v1/whisper", requireAuthentication, async (req, res) => {
    return res.json(await getAll());
})

app.get("api/v1/whispers/:id", requireAuthentication, async (req, res) => {
    const id = req.params.id;
    const whisper = await getById(id);
    if (whisper) {
        return res.json(whisper);
    }

    return res.sendStatus(404);
})

app.post('/api/v1/whisper', requireAuthentication, async (req, res) => {
    const {message, userId} = req.body;

    if (message) {
        const whisper = await createNewWhisper(message, userId);

        return res.status(201).send(whisper);
    }
    res.sendStatus(400);
})

app.put('/api/v1/whisper/:id', requireAuthentication, ownsWhisper, async (req, res) => {
    const id = req.params.id;
    const {message} = req.body;

    if (!message) {
        return res.sendStatus(400);
    }

    const whisper = await getById(id);
    if (!whisper) {
        return res.sendStatus(404);
    }

    await updateById(id, message);
    return res.sendStatus(200);

})

app.delete('/api/v1/whisper/:id', requireAuthentication, ownsWhisper, async (req, res) => {
    const id = req.params.id;
    const whisper = await getById(id);

    if (!whisper) {
        return res.sendStatus(404);
    }

    await deleteById(id);

    res.sendStatus(200)
})

export { app };
