import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url';
import hbs from 'hbs'
import dotenv from 'dotenv'

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT;

// Vista
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

app.use(express.static('public'));


// Controlador
app.get('/', (request, response) => {
    response.render('home', {
        nombre: 'Pablo Serrano Limon', 
        titulo: 'Curso node'});
});

app.get('/hola', (request, response) => {
    response.send("Hola Mundo!!!");
})

app.get('/index.html', (request, response) => {
    response.render('home');
})

app.get('/index', (request, response) => {
    response.render('home');
})

app.get('/elements.html', (request, response) => {
    response.render('elements');
})

app.get('/elements', (request, response) => {
    response.render('elements');
})

app.get('/generic.html', (request, response) => {
    response.render('generic');
})

app.get('/generic', (request, response) => {
    response.render('generic');
})

app.get(/.*/, (request, response) => {
    response.sendFile(path.resolve(__dirname, 'public/404.html'));
});

app.listen(port, () => {
    console.log("Listening port ", port);
});

