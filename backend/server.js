// 📍 ARQUIVO: backend/server.js - VERSÃO EXPANDIDA
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Dados em memória (vamos substituir por banco de dados depois)
let pacientes = [
    {
        id: 1,
        nome: 'Rex',
        especie: 'Canino',
        raca: 'Labrador',
        idade: '3 anos',
        tutor: 'Maria Silva',
        telefone: '(11) 99999-9999',
        createdAt: new Date('2024-01-10')
    },
    {
        id: 2,
        nome: 'Luna',
        especie: 'Felino',
        raca: 'Siamês',
        idade: '2 anos',
        tutor: 'João Santos',
        telefone: '(11) 88888-8888',
        createdAt: new Date('2024-01-12')
    }
];

let consultas = [
    {
        id: 1,
        pacienteId: 1,
        data: '2024-01-15',
        horario: '09:00',
        veterinario: 'Dr. Silva',
        procedimento: 'Consulta de rotina',
        status: 'realizada'
    }
];

// 📍 ROTAS DE SAÚDE DO SISTEMA
app.get('/api/health', (req, res) => {
    res.json({ 
        system: 'PlanetVet Backend',
        status: 'online', 
        version: '1.0.0',
        message: '🌍 Sistema PlanetVet funcionando perfeitamente!',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

app.get('/api', (req, res) => {
    res.json({
        message: 'Bem-vindo à API do PlanetVet System!',
        endpoints: {
            health: '/api/health',
            pacientes: '/api/pacientes',
            consultas: '/api/consultas',
            stats: '/api/stats'
        }
    });
});

// 📍 ROTAS DE PACIENTES
app.get('/api/pacientes', (req, res) => {
    try {
        res.json({
            success: true,
            data: pacientes,
            total: pacientes.length,
            message: 'Pacientes carregados com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao carregar pacientes',
            error: error.message
        });
    }
});

app.get('/api/pacientes/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const paciente = pacientes.find(p => p.id === id);
        
        if (!paciente) {
            return res.status(404).json({
                success: false,
                message: 'Paciente não encontrado'
            });
        }
        
        res.json({
            success: true,
            data: paciente,
            message: 'Paciente encontrado com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao buscar paciente',
            error: error.message
        });
    }
});

app.post('/api/pacientes', (req, res) => {
    try {
        const { nome, especie, raca, idade, tutor, telefone } = req.body;
        
        if (!nome || !especie || !tutor) {
            return res.status(400).json({
                success: false,
                message: 'Nome, espécie e tutor são obrigatórios'
            });
        }
        
        const novoPaciente = {
            id: pacientes.length + 1,
            nome,
            especie,
            raca: raca || '',
            idade: idade || '',
            tutor,
            telefone: telefone || '',
            createdAt: new Date()
        };
        
        pacientes.push(novoPaciente);
        
        res.status(201).json({
            success: true,
            data: novoPaciente,
            message: 'Paciente cadastrado com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao cadastrar paciente',
            error: error.message
        });
    }
});

// 📍 ROTAS DE CONSULTAS
app.get('/api/consultas', (req, res) => {
    try {
        // Enriquecer dados das consultas com informações do paciente
        const consultasCompleta = consultas.map(consulta => {
            const paciente = pacientes.find(p => p.id === consulta.pacienteId);
            return {
                ...consulta,
                pacienteNome: paciente?.nome || 'Não encontrado',
                pacienteEspecie: paciente?.especie || 'Não encontrado'
            };
        });
        
        res.json({
            success: true,
            data: consultasCompleta,
            total: consultas.length,
            message: 'Consultas carregadas com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao carregar consultas',
            error: error.message
        });
    }
});

app.post('/api/consultas', (req, res) => {
    try {
        const { pacienteId, data, horario, veterinario, procedimento } = req.body;
        
        if (!pacienteId || !data || !horario || !veterinario) {
            return res.status(400).json({
                success: false,
                message: 'Paciente, data, horário e veterinário são obrigatórios'
            });
        }
        
        const novaConsulta = {
            id: consultas.length + 1,
            pacienteId: parseInt(pacienteId),
            data,
            horario,
            veterinario,
            procedimento: procedimento || 'Consulta',
            status: 'agendada',
            createdAt: new Date()
        };
        
        consultas.push(novaConsulta);
        
        res.status(201).json({
            success: true,
            data: novaConsulta,
            message: 'Consulta agendada com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao agendar consulta',
            error: error.message
        });
    }
});

// 📍 ROTAS DE ESTATÍSTICAS
app.get('/api/stats', (req, res) => {
    try {
        const stats = {
            totalPacientes: pacientes.length,
            totalConsultas: consultas.length,
            consultasHoje: consultas.filter(c => c.data === new Date().toISOString().split('T')[0]).length,
            examesPendentes: 3, // Mock por enquanto
            faturamentoMes: 5240.00
        };
        
        res.json({
            success: true,
            data: stats,
            message: 'Estatísticas carregadas com sucesso'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Erro ao carregar estatísticas',
            error: error.message
        });
    }
});

// 📍 MIDDLEWARE DE ERRO 404
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint não encontrado',
        path: req.originalUrl
    });
});

// 📍 MIDDLEWARE DE ERRO GLOBAL
app.use((error, req, res, next) => {
    console.error('Erro no servidor:', error);
    res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Erro interno'
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🌍 PlanetVet Server rodando na porta ${PORT}`);
    console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
    console.log(`🚀 API Base: http://localhost:${PORT}/api`);
    console.log(`🐕 Pacientes: http://localhost:${PORT}/api/pacientes`);
    console.log(`🩺 Consultas: http://localhost:${PORT}/api/consultas`);
});