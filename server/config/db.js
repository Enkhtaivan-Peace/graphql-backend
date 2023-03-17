const mongoose = require('mongoose')

const connectDB = async () => {
    const conn = await mongoose.connect(process.env.MONGO_URI)
    if( !conn  ) { 
        console.log( 'Error when connection to mongodb'.cy ) 
        return
    }
    console.log('Mongodb connected: ', conn.connection.host.cyan.underline.bold)
}
module.exports = connectDB