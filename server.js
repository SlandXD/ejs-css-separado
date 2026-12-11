const express = require('express')
const app = express()

app.set('view engine', 'ejs')
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.render('index')
})

app.get('/sobre', (req, res) => {
  res.render('sobre')
})

app.get('/projetos', (req, res) => {
  res.render('projetos')
})

app.get('/contato', (req, res) => {
  res.render('contato')
})

app.listen(3000)
