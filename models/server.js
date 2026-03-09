const express = require("express")
const cors = require('cors')
const authRoutes = require('../routes/auth.routes');
const errorHandler = require("../middlewares/error.middleware")
const { dbConection } = require('../DB/config');

class Server {

    constructor() {
        this.app = express();
        this.port = process.env.PORT
        this.authPath = '/api/v1/auth'

        //DB conection
        // this.conectDB()

        //Middlewares
        this.middlewares()

        //Routes
        this.routes()

        //Errors
        this.errors()
    }
    errors(){
        //Error 404
        this.app.use((req, res) => {
            res.status(404).json({ message: "Route not found" });
        });
        //Error 500
        this.app.use(errorHandler);
    }
    async conectDB () {
        await dbConection()
    }
    middlewares() {
        //Cors
        this.app.use(cors())

        //body parser
        this.app.use(express.json());

        //public directory
        this.app.use(express.static('public'))
    }

    routes() {
        this.app.use(this.authPath, authRoutes);
    }

    listen() {
        this.app.listen(this.port, () => {
            console.log(`Escuchando en el puerto: ${ this.port }`)
        })
    }

}



module.exports = Server