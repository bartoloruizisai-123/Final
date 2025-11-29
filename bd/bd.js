import mongoose from 'mongoose'
import 'dotenv/config'

async function conectarBD() {
    try {
        const uri = process.env.SECRET_MONGO || 'mongodb://localhost:27017/backend1';

        console.log('Intentando conectar a MongoDB en:', process.env.SECRET_MONGO ? 'MongoDB Atlas' : 'localhost');

        // Mongoose 7 ya NO usa opciones dentro del connect()
        await mongoose.connect(uri);

        console.log('✓ Conectado a MongoDB exitosamente');
    } catch (err) {
        console.error('❌ Error de conexion a la BD:', err.message || err);
        throw err;
    }
}

export default conectarBD;
