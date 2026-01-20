import express from 'express';
import cors from 'cors';
import router from './routes';

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());


app.use(router)

app.get("/", (req, res) => {
    res.json({ message: "Bem Vindo! " });
});

//Middleware de tratamento de erros
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: err.message });

});

export default app; 