/*console.log("Hello World :)");

console.log("Directorio Local: ", __dirname);
console.log("Current file: ", __filename);
console.log("Platform ", process.platform);*/

import express from 'express';
import { engine } from 'express-handlebars';

const app = express();

// Configurar Handlebars como motor de plantillas
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.listen(3000, () => {
  console.log(`Server running at http://localhost:3000/`);
});
app.get('/', (req, res) => {
  res.render('home', {
      name: 'Alicia Sancho' // Prueba añadiendo tu nombre
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    title: 'Sobre mi',
    coverImage: 'https://placecats.com/millie/500/400',
    content:  'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium, quam?'
  });
});