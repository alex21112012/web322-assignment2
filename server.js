/********************************************************************************
*  WEB322 – Assignment 02
*  I declare that this assignment is my own work in accordance with Seneca's
*  Academic Integrity Policy:
*  https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
*  Name: Aleksandra Plavsic Tubic   Student ID: 134686245   Date: 2025-11-05
********************************************************************************/

const express = require('express');

const HTTP_PORT = process.env.PORT || 8080;

const path = require("path");
const app = express();

app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", __dirname + "/views");

const projectData = require('./modules/projects');

/*app.get('/', (req, res) => {
  res.send('Assignment 2: Aleksandra Plavsic Tubic - 134686245');
});*/

/*app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "about.html"));
});*/

app.get("/", (req, res) => {
  Promise.all([
    projectData.getProjectById(1),
    projectData.getProjectById(2),
    projectData.getProjectById(3)
  ])
    .then(featured => res.render("home", { featured }))
    .catch(err => res.status(404).render("404", { message: String(err) }));
});


app.get("/about", (req, res) => {
  res.render("about");
});

/*app.get('/solutions/projects', (req, res) => {
  projectData.getAllProjects()
    .then(data => res.send(data))
    .catch(err => res.status(500).send(String(err)));
});

app.get('/solutions/projects/id-demo', (req, res) => {
  projectData.getProjectById(1) 
    .then(item => res.send(item))
    .catch(err => res.status(404).send(String(err)));
});

app.get('/solutions/projects/sector-demo', (req, res) => {
  projectData.getProjectsBySector('ind') 
    .then(list => res.send(list))
    .catch(err => res.status(404).send(String(err)));
});*/

app.get("/solutions/projects", (req, res) => {
  const { sector } = req.query;
  const onError = (err) => res.status(404).render("404", { message: String(err) });

  if (sector) {
    projectData.getProjectsBySector(sector)
      .then((projects) => res.render("projects", { projects }))
      .catch(onError);
  } else {
    projectData.getAllProjects()
      .then((projects) => res.render("projects", { projects }))
      .catch(onError);
  }
});

app.get("/solutions/projects/:id", (req, res) => {
  const id = req.params.id;
  projectData
    .getProjectById(id)
    .then((project) => res.render("project", { project }))
    .catch(err => res.status(404).render("404", { message: `Unable to find requested project (id=${id}).` }));
});

/*app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "views", "404.html"));
});*/

/*app.use((req, res) => {
  res.status(404).render("404");
});*/

app.use((req, res) => {
  res.status(404).render("404", {
    message: "I'm sorry, we're unable to find what you're looking for."
  });
});

projectData.initialize()
  .then(() => {
    app.listen(HTTP_PORT, () => console.log(`server listening on: ${HTTP_PORT}`));
  })
  .catch(err => {
    console.error('Initialization failed:', err);
    process.exit(1);
  });

module.exports = app;
