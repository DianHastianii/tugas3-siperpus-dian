import { defineStore } from 'pinia'
import axios from 'axios'

export const useBukuStore = defineStore('buku', {
  state: () => ({
    buku: [],
  }),

  actions: {
    async fetchBuku() {
      try {
        const response = await axios.get('http://localhost:3000/api/buku')

        this.buku = response.data
      } catch (error) {
        console.log(error)
      }
    },

    async tambahBuku(data) {
      try {
        await axios.post('http://localhost:3000/api/buku', data)

        this.fetchBuku()
      } catch (error) {
        console.log(error)
      }
    },

    async hapusBuku(id) {
      try {
        await axios.delete(`http://localhost:3000/api/buku/${id}`)

        this.fetchBuku()
      } catch (error) {
        console.log(error)
      }
    },
  },
})
