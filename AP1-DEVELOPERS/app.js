import express from 'express';
import alunoRoutes from './Routes/AlunoRoutes.js';

const app = express();
const PORT= 3000;

app.use(express.json());

app.use('/alunos', alunoRoutes);

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});