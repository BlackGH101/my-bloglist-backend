const { test, after } = require('node:test')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')

const api = supertest(app)
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6IkVtbWFudWVsIERvZSIsImlkIjoiNmFlZGNlYmRiNzM0OWI0OTE0NjMzN2EwIiwiaWF0IjoxNzkzOTY5ODY5fQ.xLTIcevp2B-1AJq_tNUrhKKWlQtzGqudyBl8OhjH_8E"
test('notes are returned as json', async () => {
    await api
            .get('/api/blogs')
            .expect(200)
            .expect('Content-Type', /application\/json/)
})


test('a new blog can be created', async () => {
    const newBlog = {
        title: 'Learning backend testing',
        authur: 'Emmanuel Doe',
        url: 'www.backend.com',
        likes: 20000
    }
    await api
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog)
            .expect(201)
            .expect('Content-Type', /application\/json/)
})

test('if a user can sign-in', async () => {
    const user = {
        username: 'Emmanuel Doe',
        password: 'EmmaDoe'
    }
    await api.post('/api/login')
            .send(user)
            .expect(200)
})



after(async () => {
    await mongoose.connection.close()
})