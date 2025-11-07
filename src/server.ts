import express from 'express'
import colors from 'colors'
import morgan from 'morgan'
import cors, {CorsOptions} from 'cors'
import SwaggerUi from 'swagger-ui-express'
import swaggerSpec from './config/swagger'
import router from './router'
import db from './config/db'
import { swaggerUiOptions } from './config/swagger'

// conectar a la base de datos 
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
        //console.log(colors.bgMagenta.white('Conexion exitosa a la Base de Datos'))
    } catch (error) {
        //console.log(error)
        console.log(colors.bgRed.white('Error al conectarse a la base de datos'))
    }
}
connectDB()

// INSTANCIA DE EXPRESS
const server = express()  

// Permitir conexiones con cors
const corsOptions : CorsOptions = {
    origin: function(origin, callback) {
        if(origin === process.env.FRONTEND_URL) {
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

//LEER DATOS DE FORMULARIO
server.use(express.json())

server.use(morgan('dev'))

server.use('/api/products', router)

// Docs 
server.use('/docs',SwaggerUi.serve, SwaggerUi.setup(swaggerSpec, swaggerUiOptions))

export default server 