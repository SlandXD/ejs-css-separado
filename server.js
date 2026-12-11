const express = require('express')
const fs = require('fs')
const path = require('path')
const app = express()

app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))

// ── Rotas GET ──────────────────────────────────────────────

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

// ── Rota POST /contato — salva mensagem em JSON ────────────

app.post('/contato', (req, res) => {
  const { nome, email, mensagem } = req.body

  const novaEntrada = {
    nome,
    email,
    mensagem,
    data: new Date().toISOString()
  }

  const arquivoPath = path.join(__dirname, 'dados', 'contatos.json')

  // Lê o arquivo existente (se houver) e adiciona a nova entrada
  fs.readFile(arquivoPath, 'utf8', (errLeitura, conteudo) => {
    let lista = []

    if (!errLeitura) {
      try {
        lista = JSON.parse(conteudo)
      } catch {
        lista = []
      }
    }

    lista.push(novaEntrada)

    // Garante que a pasta /dados exista
    fs.mkdir(path.join(__dirname, 'dados'), { recursive: true }, (errDir) => {
      if (errDir) {
        console.error('Erro ao criar pasta dados:', errDir)
        return res.status(500).send('Erro interno no servidor.')
      }

      // Salva de forma assíncrona (writeFile — versão do desafio)
      fs.writeFile(arquivoPath, JSON.stringify(lista, null, 2), 'utf8', (errEscrita) => {
        if (errEscrita) {
          console.error('Erro ao salvar contato:', errEscrita)
          return res.status(500).send('Erro ao salvar os dados.')
        }

        res.render('confirmacao')
      })
    })
  })
})

// ── Servidor ───────────────────────────────────────────────

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
