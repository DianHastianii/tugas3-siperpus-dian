const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

let buku = [
  {
    id: 1,
    judul: 'Laskar Pelangi',
    penulis: 'Andrea Hirata',
  },
  {
    id: 2,
    judul: 'Bumi',
    penulis: 'Tere Liye',
  },
]

app.get('/', (req, res) => {
  res.send('API SiPerpus berjalan')
})

app.get('/api/buku', (req, res) => {
  res.json(buku)
})

app.post('/api/buku', (req, res) => {
  const dataBaru = {
    id: Date.now(),
    judul: req.body.judul,
    penulis: req.body.penulis,
  }

  buku.push(dataBaru)

  res.json({
    message: 'Buku berhasil ditambahkan',
    data: dataBaru,
  })
})

app.delete('/api/buku/:id', (req, res) => {
  const id = parseInt(req.params.id)

  buku = buku.filter((item) => item.id !== id)

  res.json({
    message: 'Buku berhasil dihapus',
  })
})

const PORT = 3000

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`)
})
