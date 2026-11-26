
import { alunos } from '../Models/AlunoModel.js';

// Listar todos os alunos
export const listarAlunos = (req, res) => {
    try {
        res.status(200).json(alunos);
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar alunos'
        });
    }
};
// Buscar alunos por turma
export const buscarPorTurma = (req, res) => {
    try {
        const turma = req.params.turma.trim();

        const alunosTurma = alunos.filter(
            a => a.turma.toLowerCase() === turma.toLowerCase()
        );

        if (alunosTurma.length > 0) {
            return res.status(200).json(alunosTurma);
        }

        res.status(404).json({
            mensagem: `Nenhum aluno encontrado na turma ${turma}`
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar alunos por turma'
        });
    }
};

// Calcular media das notas dos alunos
export const calcularMedias = (req, res) => {
    try {
        const medias = alunos.map(a => {
            const media = (a.nota1 + a.nota2) / 2;

            return {
                aluno: a.aluno,
                ra: a.ra,
                media: media
            };
        });

        res.status(200).json(medias);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao calcular médias'
        });
    }
};

// Buscar aluno por RA
export const buscarPorRa = (req, res) => {
    try {
        const ra = parseInt(req.params.ra);
        
        const aluno = alunos.find(a => a.ra === ra);

        if (aluno) {
            return res.status(200).json(aluno);
        }

        res.status(404).json({
            mensagem: `Aluno com RA ${ra} não encontrado`
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar aluno'
        });
    }
};

// Cadastrar  aluno
export const cadastrarAluno = (req, res) => {
    try {
        const { aluno, ra, turma, nota1, nota2 } = req.body;

        if (!aluno || ra === undefined || nota1 === undefined ||
            nota2 === undefined || !turma) {

            return res.status(400).json({
                mensagem: 'Todos os campos são obrigatórios'
            });
        }

        const novoAluno = {
            aluno,
            ra: parseInt(ra),
            turma,
            nota1: parseFloat(nota1),
            nota2: parseFloat(nota2)
        };

        alunos.push(novoAluno);

        res.status(201).json(novoAluno);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar aluno'
        });
    }
};

// Atualizar aluno
export const atualizarAluno = (req, res) => {
    try {
        const Ra = parseInt(req.params.ra);

        const { aluno, ra, turma, nota1, nota2 } = req.body;

        const index = alunos.findIndex(a => a.ra === Ra);

        if (index === -1) {
            return res.status(404).json({
                mensagem: `Aluno com RA ${Ra} não encontrado para atualização`
            });
        }

        if (!aluno || ra === undefined || nota1 === undefined ||
            nota2 === undefined || !turma) {

            return res.status(400).json({
                mensagem: 'Todos os campos devem ser informados'
            });
        }

        alunos[index] = {
            aluno,
            ra: parseInt(ra),
            turma,
            nota1: parseFloat(nota1),
            nota2: parseFloat(nota2)
        };

        res.status(200).json(alunos[index]);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar aluno'
        });
    }
};

// Excluir aluno
export const excluirAluno = (req, res) => {
    try {
        const ra = parseInt(req.params.ra);

        const index = alunos.findIndex(a => a.ra === ra);

        if (index === -1) {
            return res.status(404).json({
                mensagem: `Aluno com RA ${ra} não encontrado para exclusão`
            });
        }

        const [alunoRemovido] = alunos.splice(index, 1);

        res.status(200).json({
            mensagem: `Aluno com RA ${ra} removido com sucesso`,
            alunoRemovido
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao excluir aluno'
        });
    }
};
