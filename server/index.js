const express = require('express')
require('dotenv').config()
const colors = require('colors')
const  graphQlHTTP = require('express-graphql').graphqlHTTP
const schema = require("./schema/schema")
const connectDB = require('./config/db')

const port = process.env.PORT || 5000
const app = express()

connectDB()
app.use('/graphql', graphQlHTTP({
    schema,
    graphiql: process.env.NODE_ENV === 'development'
}))
app.listen(port, () => (
    console.log('started at ' + port + ' port!' )
))