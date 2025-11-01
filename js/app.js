// 📍 ARQUIVO: js/app.js - VERSÃO CORRIGIDA E TESTADA
console.log('🌍 PlanetVet System inicializando...');

class PlanetVetSystem {
    constructor() {
        this.version = '1.0.0';
        this.currentModule = 'dashboard';
        this.pacientesData = [];
        this.filteredPacientes = [];
        this.currentPage = 1;
        this.itemsPerPage = 5;
        
        
  // 📍 SUBSTITUIR o menuItems no constructor por este completo:

        this.menuItems = [
        {
        id: 'dashboard',
        name: 'Dashboard',
        icon: '📊',
        submenu: []
    },
    {
        id: 'pacientes',
        name: 'Pacientes',
        icon: '🐕',
        submenu: [
            { id: 'cadastro-pacientes', name: 'Cadastro' },
            { id: 'lista-pacientes', name: 'Lista de Pacientes' },
            { id: 'prontuarios', name: 'Prontuários' }
        ]
    },
    {
        id: 'consultas',
        name: 'Consultas',
        icon: '🩺',
        submenu: [
            { id: 'agenda', name: 'Agenda' },
            { id: 'nova-consulta', name: 'Nova Consulta' },
            { id: 'historico', name: 'Histórico' }
        ]
    },
    {
        id: 'exames',
        name: 'Exames',
        icon: '🔬',
        submenu: [
            { id: 'solicitados', name: 'Solicitados' },
            { id: 'resultados', name: 'Resultados' },
            { id: 'laboratorios', name: 'Laboratórios' }
        ]
    },
    {
        id: 'vacinas',
        name: 'Vacinas',
        icon: '💉',
        submenu: [
            { id: 'calendario', name: 'Calendário' },
            { id: 'aplicacao', name: 'Aplicação' },
            { id: 'controle', name: 'Controle' }
        ]
    },
    {
        id: 'financeiro',
        name: 'Financeiro',
        icon: '💰',
        submenu: [
            { id: 'caixa', name: 'Caixa' },
            { id: 'faturamento', name: 'Faturamento' },
            { id: 'relatorios-fin', name: 'Relatórios' }
        ]
    },
    {
        id: 'estoque',
        name: 'Estoque',
        icon: '📦',
        submenu: [
            { id: 'medicamentos', name: 'Medicamentos' },
            { id: 'produtos', name: 'Produtos' },
            { id: 'controle-estoque', name: 'Controle' }
        ]
    },
    {
        id: 'relatorios',
        name: 'Relatórios',
        icon: '📈',
        submenu: [
            { id: 'clinicos', name: 'Clínicos' },
            { id: 'financeiros', name: 'Financeiros' },
            { id: 'operacionais', name: 'Operacionais' }
        ]
    },
    {
        id: 'configuracoes',
        name: 'Configurações',
        icon: '⚙️',
        submenu: [
            { id: 'usuarios', name: 'Usuários' },
            { id: 'clinica', name: 'Dados da Clínica' },
            { id: 'backup', name: 'Backup' }
        ]
    }
];
        
        this.init();
    }
    
    init() {
        console.log(`🚀 PlanetVet v${this.version} carregado!`);
        this.carregarDadosExemplo();
        this.renderMenu();
        this.setupEventListeners();
    }
    
    carregarDadosExemplo() {
        this.pacientesData = [
            {
                id: 1,
                nome: 'Rex',
                especie: 'canino',
                raca: 'Labrador',
                idade: '3 anos',
                sexo: 'macho',
                peso: 28.5,
                tutor: 'Maria Silva',
                telefone: '(11) 99999-9999',
                email: 'maria@email.com',
                dataCadastro: '2024-01-10'
            },
            {
                id: 2,
                nome: 'Luna',
                especie: 'felino',
                raca: 'Siamês',
                idade: '2 anos',
                sexo: 'femea',
                peso: 4.2,
                tutor: 'João Santos',
                telefone: '(11) 88888-8888',
                email: 'joao@email.com',
                dataCadastro: '2024-01-12'
            }
        ];
        this.filteredPacientes = [...this.pacientesData];
    }
    
    renderMenu() {
        const menuContainer = document.getElementById('sidebarMenu');
        if (!menuContainer) return;
        
        menuContainer.innerHTML = this.menuItems.map(item => `
            <li class="menu-item" data-menu="${item.id}">
                <a href="#" onclick="planetVet.handleMenuClick('${item.id}')">
                    <span class="menu-icon">${item.icon}</span>
                    <span class="menu-text">${item.name}</span>
                    ${item.submenu.length > 0 ? '<span class="menu-arrow">▶</span>' : ''}
                </a>
                ${item.submenu.length > 0 ? `
                    <ul class="submenu">
                        ${item.submenu.map(subItem => `
                            <li class="submenu-item" data-submenu="${subItem.id}">
                                <a href="#" onclick="planetVet.handleSubmenuClick('${item.id}', '${subItem.id}')">
                                    ${subItem.name}
                                </a>
                            </li>
                        `).join('')}
                    </ul>
                ` : ''}
            </li>
        `).join('');
    }
    
    setupEventListeners() {
        const sidebarToggle = document.getElementById('sidebarToggle');
        const menuToggle = document.getElementById('menuToggle');
        
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => this.toggleSidebar());
        }
        if (menuToggle) {
            menuToggle.addEventListener('click', () => this.toggleMobileMenu());
        }
    }
    
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.toggle('collapsed');
    }
    
    toggleMobileMenu() {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.toggle('mobile-open');
    }
    
    handleMenuClick(menuId) {
        const menuItem = document.querySelector(`[data-menu="${menuId}"]`);
        const hasSubmenu = this.menuItems.find(item => item.id === menuId)?.submenu.length > 0;
        
        if (hasSubmenu && menuItem) {
            menuItem.classList.toggle('expanded');
        } else {
            this.navigateToModule(menuId);
        }
        this.setActiveMenu(menuId);
    }
    
    handleSubmenuClick(menuId, submenuId) {
        this.navigateToModule(menuId, submenuId);
        this.setActiveMenu(menuId, submenuId);
    }
    
    setActiveMenu(menuId, submenuId = null) {
        document.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
        document.querySelectorAll('.submenu-item').forEach(item => item.classList.remove('active'));
        
        const menuItem = document.querySelector(`[data-menu="${menuId}"]`);
        if (menuItem) menuItem.classList.add('active');
        
        if (submenuId) {
            const submenuItem = document.querySelector(`[data-submenu="${submenuId}"]`);
            if (submenuItem) submenuItem.classList.add('active');
        }
    }
    
    navigateToModule(moduleId, submoduleId = null) {
        this.currentModule = moduleId;
        console.log(`Navegando para: ${moduleId}${submoduleId ? ` -> ${submoduleId}` : ''}`);
        
        if (window.innerWidth <= 768) {
            this.toggleMobileMenu();
        }
        
        this.updateContent(moduleId, submoduleId);
    }
    

updateContent(moduleId, submoduleId = null) {
    const appElement = document.getElementById('app');
    if (!appElement) return;
    
    let content = '';
    switch(moduleId) {
        case 'dashboard':
            content = this.getDashboardContent();
            break;
        case 'pacientes':
            content = this.getPacientesContent(submoduleId);
            break;
        case 'consultas':
            content = this.getConsultasContent(submoduleId);
            break;
        case 'exames':
            content = this.getExamesContent(submoduleId);
            break;
        case 'vacinas':
            content = this.getVacinasContent(submoduleId);
            break;
        case 'financeiro':
            content = this.getFinanceiroContent(submoduleId);
            break;
        case 'estoque':
            content = this.getEstoqueContent(submoduleId);
            break;
        case 'relatorios':
            content = this.getRelatoriosContent(submoduleId);
            break;
        case 'configuracoes':
            content = this.getConfiguracoesContent(submoduleId);
            break;
        default:
            content = this.getDefaultContent(moduleId, submoduleId);
    }
    
    appElement.innerHTML = content;
    
    // 📍 CARREGAR DADOS ESPECÍFICOS
    if (moduleId === 'pacientes' && submoduleId === 'lista-pacientes') {
        setTimeout(() => this.carregarListaPacientes(), 100);
    }
    
    // 📍 CARREGAR DADOS DE CONSULTAS
    if (moduleId === 'consultas') {
        if (submoduleId === 'historico') {
            setTimeout(() => this.carregarHistoricoConsultas(), 100);
        }
        if (submoduleId === 'nova-consulta') {
            setTimeout(() => this.preencherDataConsulta(), 100);
        }
    }
    
    // 📍 CARREGAR DADOS DE EXAMES
    if (moduleId === 'exames') {
        if (submoduleId === 'solicitados') {
            setTimeout(() => this.carregarExamesSolicitados(), 100);
        }
        if (submoduleId === 'resultados') {
            setTimeout(() => this.carregarResultadosExames(), 100);
        }
    }
}

// 📍 ADICIONAR este método CORRETO para preencher data da consulta
preencherDataConsulta() {
    const dataInput = document.getElementById('consultaData');
    if (dataInput) {
        const hoje = new Date();
        dataInput.value = hoje.toISOString().split('T')[0];
        
        // Adicionar opções de data para os próximos 30 dias
        dataInput.min = hoje.toISOString().split('T')[0];
        const maxDate = new Date();
        maxDate.setDate(hoje.getDate() + 30);
        dataInput.max = maxDate.toISOString().split('T')[0];
    }
}

// 📍 ADICIONAR método para preencher formulário de consulta


   // 📍 SUBSTITUIR o método getDashboardContent existente por este:

    getDashboardContent() {
        // Calcular estatísticas em tempo real
        const totalPacientes = this.pacientesData.length;
        const consultasHoje = this.consultasData.filter(c => 
            c.data === new Date().toISOString().split('T')[0]
        ).length;
        const examesPendentes = this.examesData.filter(e => 
            ['solicitado', 'coleta', 'analise'].includes(e.status)
        ).length;
        const vacinasPendentes = 5; // Mock por enquanto

        return `
            <div class="module-header">
                <h2>📊 Dashboard</h2>
                <p>Visão geral do PlanetVet System</p>
            </div>
            
            <div class="cards-grid">
                <div class="stat-card">
                    <div class="stat-icon">🐕</div>
                    <div class="stat-info">
                        <div class="stat-number">${totalPacientes}</div>
                        <div class="stat-label">Pacientes Ativos</div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">📅</div>
                    <div class="stat-info">
                        <div class="stat-number">${consultasHoje}</div>
                        <div class="stat-label">Consultas Hoje</div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">🔬</div>
                    <div class="stat-info">
                        <div class="stat-number">${examesPendentes}</div>
                        <div class="stat-label">Exames Pendentes</div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">💉</div>
                    <div class="stat-info">
                        <div class="stat-number">${vacinasPendentes}</div>
                        <div class="stat-label">Vacinas Pendentes</div>
                    </div>
                </div>
            </div>

            <div class="module-section">
                <h3>📈 Atividade Recente</h3>
                <div class="activity-list">
                    ${this.getAtividadesRecentes()}
                </div>
            </div>

            <div class="module-section">
                <h3>🚨 Alertas do Sistema</h3>
                <div class="alertas-dashboard">
                    ${this.getAlertasDashboard()}
                </div>
            </div>
        `;
    }

    getAtividadesRecentes() {
        // Combinar atividades de todos os módulos
        const atividades = [];
        
        // Últimas consultas
        const ultimasConsultas = this.consultasData
            .slice(0, 3)
            .map(consulta => ({
                tipo: 'consulta',
                icone: '🩺',
                titulo: `Consulta - ${consulta.pacienteNome}`,
                descricao: `${consulta.procedimento} - ${consulta.veterinario}`,
                data: consulta.data,
                hora: consulta.horario
            }));
        
        // Últimos exames
        const ultimosExames = this.examesData
            .slice(0, 2)
            .map(exame => ({
                tipo: 'exame',
                icone: '🔬',
                titulo: `Exame - ${exame.pacienteNome}`,
                descricao: exame.descricaoExame,
                data: exame.dataSolicitacao,
                hora: ''
            }));

        const todasAtividades = [...ultimasConsultas, ...ultimosExames]
            .sort((a, b) => new Date(b.data) - new Date(a.data))
            .slice(0, 5);

        if (todasAtividades.length === 0) {
            return `
                <div class="no-activity">
                    <p>Nenhuma atividade recente</p>
                </div>
            `;
        }

        return todasAtividades.map(atividade => `
            <div class="activity-item">
                <span class="activity-icon">${atividade.icone}</span>
                <div class="activity-content">
                    <strong>${atividade.titulo}</strong>
                    <span>${atividade.descricao}</span>
                </div>
                <span class="activity-time">
                    ${atividade.data}${atividade.hora ? ` • ${atividade.hora}` : ''}
                </span>
            </div>
        `).join('');
    }

    getAlertasDashboard() {
        const alertas = [];
        
        // Alertas de exames urgentes
        const examesUrgentes = this.examesData.filter(e => 
            e.urgencia === 'urgente' && e.status !== 'finalizado'
        ).length;
        
        if (examesUrgentes > 0) {
            alertas.push(`
                <div class="alerta-dashboard urgente">
                    <span class="alerta-icon">🔬</span>
                    <div class="alerta-content">
                        <strong>${examesUrgentes} exame(s) urgente(s)</strong>
                        <span>Necessitam atenção imediata</span>
                    </div>
                </div>
            `);
        }

        // Alertas de consultas hoje
        const consultasHoje = this.consultasData.filter(c => 
            c.data === new Date().toISOString().split('T')[0] && 
            c.status === 'agendada'
        ).length;
        
        if (consultasHoje > 0) {
            alertas.push(`
                <div class="alerta-dashboard info">
                    <span class="alerta-icon">📅</span>
                    <div class="alerta-content">
                        <strong>${consultasHoje} consulta(s) hoje</strong>
                        <span>Verifique a agenda</span>
                    </div>
                </div>
            `);
        }

        if (alertas.length === 0) {
            return `
                <div class="no-alertas">
                    <p>✅ Nenhum alerta no momento</p>
                </div>
            `;
        }

        return alertas.join('');
    }

    getPacientesContent(submoduleId) {
        const tabContent = {
            'cadastro-pacientes': this.getCadastroPacientesContent(),
            'lista-pacientes': this.getListaPacientesContent(),
            'prontuarios': this.getProntuariosContent()
        };

        return `
            <div class="module-header">
                <h2>🐕 Pacientes</h2>
                <p>Gestão completa de pacientes</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'cadastro-pacientes' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('pacientes', 'cadastro-pacientes')">
                    📝 Cadastro
                </button>
                <button class="tab-btn ${submoduleId === 'lista-pacientes' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('pacientes', 'lista-pacientes')">
                    📋 Lista
                </button>
                <button class="tab-btn ${submoduleId === 'prontuarios' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('pacientes', 'prontuarios')">
                    🏥 Prontuários
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['cadastro-pacientes']}
        `;
    }

    getCadastroPacientesContent() {
        return `
            <div class="form-container">
                <div class="form-header">
                    <h3>📝 Cadastro de Paciente</h3>
                </div>
                <form class="vet-form" id="formCadastroPaciente">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Nome do Animal</label>
                            <input type="text" id="nomeAnimal" placeholder="Ex: Rex, Luna">
                        </div>
                        <div class="form-group">
                            <label>Espécie</label>
                            <select id="especie">
                                <option value="canino">Canino</option>
                                <option value="felino">Felino</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Nome do Tutor</label>
                            <input type="text" id="nomeTutor" placeholder="Nome completo">
                        </div>
                        <div class="form-group">
                            <label>Telefone</label>
                            <input type="tel" id="telefone" placeholder="(11) 99999-9999">
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="button" class="btn btn-primary" onclick="planetVet.cadastrarPaciente()">
                            💾 Cadastrar
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    getListaPacientesContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📋 Lista de Pacientes</h3>
                </div>
                <table class="vet-table">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Espécie</th>
                            <th>Tutor</th>
                            <th>Telefone</th>
                        </tr>
                    </thead>
                    <tbody id="tbodyPacientes">
                        <tr><td colspan="4">Carregando...</td></tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getProntuariosContent() {
        return `
            <div class="info-card">
                <h4>🏥 Prontuários</h4>
                <p>Módulo em desenvolvimento</p>
            </div>
        `;
    }

    // 📍 ADICIONAR estes métodos após o getProntuariosContent

// 📍 ENCONTRE este método existente e SUBSTITUA completamente por:

    getConsultasContent(submoduleId) {
        const tabContent = {
            'agenda': this.getAgendaContent(),
            'nova-consulta': this.getNovaConsultaContentIntegrada(),
            'historico': this.getHistoricoContentIntegrado()
        };

        return `
            <div class="module-header">
                <h2>🩺 Consultas</h2>
                <p>Agendamento e gestão de consultas veterinárias</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'agenda' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('consultas', 'agenda')">
                    📅 Agenda
                </button>
                <button class="tab-btn ${submoduleId === 'nova-consulta' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('consultas', 'nova-consulta')">
                    🆕 Nova Consulta
                </button>
                <button class="tab-btn ${submoduleId === 'historico' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('consultas', 'historico')">
                    📋 Histórico
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['agenda']}
        `;
    }

    getNovaConsultaContentIntegrada() {
        return `
            <div class="form-container">
                <div class="form-header">
                    <h3>🆕 Nova Consulta</h3>
                    <p>Agende uma nova consulta veterinária</p>
                </div>
                
                <form class="vet-form" id="formNovaConsulta">
                    <div class="form-section">
                        <h4>👤 Dados do Paciente</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Paciente</label>
                                <select id="consultaPaciente" required onchange="planetVet.carregarHistoricoPaciente()">
                                    <option value="">Selecione o paciente</option>
                                    ${this.pacientesData.map(paciente => `
                                        <option value="${paciente.id}">${paciente.nome} - ${paciente.tutor}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="required">Veterinário</label>
                                <select id="consultaVeterinario" required>
                                    <option value="">Selecione o veterinário</option>
                                    <option value="dr_silva">Dr. João Silva</option>
                                    <option value="dra_santos">Dra. Maria Santos</option>
                                    <option value="dr_oliveira">Dr. Pedro Oliveira</option>
                                </select>
                            </div>
                        </div>

                        <!-- Histórico do Paciente -->
                        <div id="historicoPaciente" style="display: none;">
                            <div class="historico-header">
                                <h5>📋 Histórico do Paciente</h5>
                            </div>
                            <div class="historico-content">
                                <div class="historico-item">
                                    <strong>Última Consulta:</strong> 
                                    <span id="ultimaConsulta">-</span>
                                </div>
                                <div class="historico-item">
                                    <strong>Exames Pendentes:</strong> 
                                    <span id="examesPendentes">0</span>
                                </div>
                                <div class="historico-item">
                                    <strong>Vacinação:</strong> 
                                    <span id="statusVacina">-</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📅 Data e Horário</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Data</label>
                                <input type="date" id="consultaData" required>
                            </div>
                            <div class="form-group">
                                <label class="required">Horário</label>
                                <select id="consultaHorario" required>
                                    <option value="">Selecione o horário</option>
                                    <option value="08:00">08:00</option>
                                    <option value="09:00">09:00</option>
                                    <option value="10:00">10:00</option>
                                    <option value="11:00">11:00</option>
                                    <option value="14:00">14:00</option>
                                    <option value="15:00">15:00</option>
                                    <option value="16:00">16:00</option>
                                    <option value="17:00">17:00</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📋 Tipo de Consulta</h4>
                        <div class="form-group">
                            <label class="required">Procedimento</label>
                            <select id="consultaProcedimento" required>
                                <option value="">Selecione o tipo</option>
                                <option value="rotina">Consulta de Rotina</option>
                                <option value="retorno">Retorno</option>
                                <option value="emergencia">Emergência</option>
                                <option value="vacina">Vacinação</option>
                                <option value="exame">Exame</option>
                                <option value="cirurgia">Pré-cirúrgico</option>
                                <option value="outro">Outro</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Motivo da Consulta</label>
                            <textarea id="consultaMotivo" rows="3" placeholder="Descreva o motivo principal da consulta..."></textarea>
                        </div>

                        <div class="form-group">
                            <label>Observações</label>
                            <textarea id="consultaObservacoes" rows="2" placeholder="Observações iniciais..."></textarea>
                        </div>
                    </div>

                    <!-- Seção de Exames (aparece se procedimento for "exame") -->
                    <div class="form-section" id="secaoExames" style="display: none;">
                        <h4>🔬 Exames Solicitados</h4>
                        <div class="exames-consulta">
                            <div class="exame-item">
                                <select class="exame-tipo">
                                    <option value="">Selecione o exame</option>
                                    <option value="hemograma">Hemograma Completo</option>
                                    <option value="bioquimico">Bioquímico</option>
                                    <option value="urina">Exame de Urina</option>
                                    <option value="fezes">Exame de Fezes</option>
                                    <option value="ultrassom">Ultrassom</option>
                                    <option value="radiografia">Radiografia</option>
                                </select>
                                <select class="exame-urgencia">
                                    <option value="rotina">Rotina</option>
                                    <option value="urgente">Urgente</option>
                                </select>
                                <button type="button" class="btn btn-sm btn-danger" onclick="planetVet.removerExame(this)">🗑️</button>
                            </div>
                        </div>
                        <button type="button" class="btn btn-outline btn-sm" onclick="planetVet.adicionarExame()">
                            + Adicionar Exame
                        </button>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" onclick="planetVet.limparFormularioConsulta()">
                            🗑️ Limpar
                        </button>
                        <button type="button" class="btn btn-primary" onclick="planetVet.agendarConsultaIntegrada()">
                            💾 Agendar Consulta
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    getHistoricoContentIntegrado() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📋 Histórico de Consultas</h3>
                    <div class="table-actions">
                        <div class="search-box">
                            <i>🔍</i>
                            <input type="text" id="searchConsultas" placeholder="Buscar consultas..." 
                                   onkeyup="planetVet.filtrarConsultas()">
                        </div>
                        <div class="filter-group">
                            <select id="filterStatus" onchange="planetVet.filtrarConsultas()">
                                <option value="">Todos os status</option>
                                <option value="agendada">Agendada</option>
                                <option value="confirmada">Confirmada</option>
                                <option value="realizada">Realizada</option>
                                <option value="cancelada">Cancelada</option>
                            </select>
                            <input type="date" id="filterData" onchange="planetVet.filtrarConsultas()">
                        </div>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="vet-table" id="tabelaConsultas">
                        <thead>
                            <tr>
                                <th>Data/Hora</th>
                                <th>Paciente</th>
                                <th>Tutor</th>
                                <th>Procedimento</th>
                                <th>Exames</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyConsultas">
                            <!-- Dados serão carregados via JavaScript -->
                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <div class="table-info" id="infoConsultas">
                        Carregando consultas...
                    </div>
                </div>
            </div>
        `;
    }

    getAgendaContent() {
        return `
            <div class="agenda-container">
                <div class="agenda-header">
                    <h3>📅 Agenda de Consultas</h3>
                    <div class="agenda-actions">
                        <button class="btn btn-outline" onclick="planetVet.hojeAgenda()">
                            📍 Hoje
                        </button>
                        <button class="btn btn-outline" onclick="planetVet.semanaAnterior()">
                            ◀️
                        </button>
                        <span class="agenda-periodo" id="periodoAgenda">15-21 Jan 2024</span>
                        <button class="btn btn-outline" onclick="planetVet.semanaProxima()">
                            ▶️
                        </button>
                        <button class="btn btn-primary" onclick="planetVet.novaConsultaRapida()">
                            🆕 Nova Consulta
                        </button>
                    </div>
                </div>

                <div class="agenda-semana">
                    ${this.getDiasSemana()}
                </div>

                <div class="agenda-horarios">
                    ${this.getHorariosAgenda()}
                </div>

                <div class="agenda-legend">
                    <div class="legend-item">
                        <span class="legend-color disponivel"></span>
                        <span>Disponível</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color agendada"></span>
                        <span>Agendada</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color realizada"></span>
                        <span>Realizada</span>
                    </div>
                    <div class="legend-item">
                        <span class="legend-color cancelada"></span>
                        <span>Cancelada</span>
                    </div>
                </div>
            </div>
        `;
    }

    getNovaConsultaContent() {
        return `
            <div class="form-container">
                <div class="form-header">
                    <h3>🆕 Nova Consulta</h3>
                    <p>Agende uma nova consulta veterinária</p>
                </div>
                
                <form class="vet-form" id="formNovaConsulta">
                    <div class="form-section">
                        <h4>👤 Dados do Paciente</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Paciente</label>
                                <select id="consultaPaciente" required>
                                    <option value="">Selecione o paciente</option>
                                    ${this.pacientesData.map(paciente => `
                                        <option value="${paciente.id}">${paciente.nome} - ${paciente.tutor}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="required">Veterinário</label>
                                <select id="consultaVeterinario" required>
                                    <option value="">Selecione o veterinário</option>
                                    <option value="dr_silva">Dr. João Silva</option>
                                    <option value="dra_santos">Dra. Maria Santos</option>
                                    <option value="dr_oliveira">Dr. Pedro Oliveira</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📅 Data e Horário</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Data</label>
                                <input type="date" id="consultaData" required>
                            </div>
                            <div class="form-group">
                                <label class="required">Horário</label>
                                <select id="consultaHorario" required>
                                    <option value="">Selecione o horário</option>
                                    <option value="08:00">08:00</option>
                                    <option value="09:00">09:00</option>
                                    <option value="10:00">10:00</option>
                                    <option value="11:00">11:00</option>
                                    <option value="14:00">14:00</option>
                                    <option value="15:00">15:00</option>
                                    <option value="16:00">16:00</option>
                                    <option value="17:00">17:00</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📋 Tipo de Consulta</h4>
                        <div class="form-group">
                            <label class="required">Procedimento</label>
                            <select id="consultaProcedimento" required>
                                <option value="">Selecione o tipo</option>
                                <option value="rotina">Consulta de Rotina</option>
                                <option value="retorno">Retorno</option>
                                <option value="emergencia">Emergência</option>
                                <option value="vacina">Vacinação</option>
                                <option value="exame">Exame</option>
                                <option value="cirurgia">Pré-cirúrgico</option>
                                <option value="outro">Outro</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Motivo da Consulta</label>
                            <textarea id="consultaMotivo" rows="3" placeholder="Descreva o motivo principal da consulta..."></textarea>
                        </div>

                        <div class="form-group">
                            <label>Observações</label>
                            <textarea id="consultaObservacoes" rows="2" placeholder="Observações iniciais..."></textarea>
                        </div>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" onclick="planetVet.limparFormularioConsulta()">
                            🗑️ Limpar
                        </button>
                        <button type="button" class="btn btn-primary" onclick="planetVet.agendarConsulta()">
                            💾 Agendar Consulta
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    getHistoricoContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📋 Histórico de Consultas</h3>
                    <div class="table-actions">
                        <div class="search-box">
                            <i>🔍</i>
                            <input type="text" id="searchConsultas" placeholder="Buscar consultas..." 
                                   onkeyup="planetVet.filtrarConsultas()">
                        </div>
                        <div class="filter-group">
                            <select id="filterStatus" onchange="planetVet.filtrarConsultas()">
                                <option value="">Todos os status</option>
                                <option value="agendada">Agendada</option>
                                <option value="confirmada">Confirmada</option>
                                <option value="realizada">Realizada</option>
                                <option value="cancelada">Cancelada</option>
                            </select>
                            <input type="date" id="filterData" onchange="planetVet.filtrarConsultas()">
                        </div>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="vet-table" id="tabelaConsultas">
                        <thead>
                            <tr>
                                <th>Data/Hora</th>
                                <th>Paciente</th>
                                <th>Tutor</th>
                                <th>Procedimento</th>
                                <th>Veterinário</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyConsultas">
                            <!-- Dados serão carregados via JavaScript -->
                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <div class="table-info" id="infoConsultas">
                        Carregando consultas...
                    </div>
                </div>
            </div>
        `;
    }
    // 📍 ADICIONAR estes métodos auxiliares

    getDiasSemana() {
        const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        const datas = this.getDatasSemana();
        
        return dias.map((dia, index) => {
            const data = datas[index];
            const hoje = new Date().toDateString() === data.toDateString();
            
            return `
                <div class="dia-semana ${hoje ? 'hoje' : ''}">
                    <div class="dia-nome">${dia}</div>
                    <div class="dia-numero">${data.getDate()}</div>
                    <div class="dia-mes">${data.toLocaleDateString('pt-BR', { month: 'short' })}</div>
                </div>
            `;
        }).join('');
    }

    getDatasSemana() {
        const hoje = new Date();
        const segunda = new Date(hoje);
        segunda.setDate(hoje.getDate() - hoje.getDay() + 1); // Começa na segunda
        
        const semana = [];
        for (let i = 0; i < 7; i++) {
            const data = new Date(segunda);
            data.setDate(segunda.getDate() + i);
            semana.push(data);
        }
        
        return semana;
    }

    getHorariosAgenda() {
        const horarios = ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
        const consultasExemplo = [
            { horario: '09:00', dia: 1, paciente: 'Rex', tipo: 'rotina', status: 'agendada' },
            { horario: '14:00', dia: 2, paciente: 'Luna', tipo: 'vacina', status: 'confirmada' },
            { horario: '11:00', dia: 3, paciente: 'Thor', tipo: 'retorno', status: 'realizada' }
        ];

        return horarios.map(horario => `
            <div class="linha-horario">
                <div class="horario-label">${horario}</div>
                <div class="horario-slots">
                    ${[0,1,2,3,4,5,6].map(diaIndex => {
                        const consulta = consultasExemplo.find(c => c.horario === horario && c.dia === diaIndex);
                        if (consulta) {
                            return `
                                <div class="slot-consulta ${consulta.status}" 
                                     onclick="planetVet.verConsulta('${consulta.paciente}')">
                                    <div class="consulta-paciente">${consulta.paciente}</div>
                                    <div class="consulta-tipo">${consulta.tipo}</div>
                                </div>
                            `;
                        } else {
                            return `<div class="slot-vazio" onclick="planetVet.abrirSlot('${horario}', ${diaIndex})"></div>`;
                        }
                    }).join('')}
                </div>
            </div>
        `).join('');
    }

// 📍 SUBSTITUIR o método getExamesContent existente por este:

    getExamesContent(submoduleId) {
        const tabContent = {
            'solicitados': this.getExamesSolicitadosContent(),
            'resultados': this.getResultadosContent(),
            'laboratorios': this.getLaboratoriosContent()
        };

        return `
            <div class="module-header">
                <h2>🔬 Exames</h2>
                <p>Solicitação, resultados e gestão de exames laboratoriais</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'solicitados' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('exames', 'solicitados')">
                    📋 Solicitados
                </button>
                <button class="tab-btn ${submoduleId === 'resultados' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('exames', 'resultados')">
                    📊 Resultados
                </button>
                <button class="tab-btn ${submoduleId === 'laboratorios' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('exames', 'laboratorios')">
                    🏥 Laboratórios
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['solicitados']}
        `;
    }

    getExamesSolicitadosContent() {
        return `
            <div class="exames-container">
                <div class="exames-header">
                    <h3>📋 Exames Solicitados</h3>
                    <div class="exames-actions">
                        <button class="btn btn-primary" onclick="planetVet.novaSolicitacaoExame()">
                            🆕 Nova Solicitação
                        </button>
                    </div>
                </div>

                <div class="filters">
                    <select id="filterStatusExame" onchange="planetVet.filtrarExames()">
                        <option value="">Todos os status</option>
                        <option value="solicitado">Solicitado</option>
                        <option value="coleta">Aguardando Coleta</option>
                        <option value="analise">Em Análise</option>
                        <option value="finalizado">Finalizado</option>
                        <option value="cancelado">Cancelado</option>
                    </select>
                    
                    <select id="filterUrgencia" onchange="planetVet.filtrarExames()">
                        <option value="">Todas as urgências</option>
                        <option value="rotina">Rotina</option>
                        <option value="urgente">Urgente</option>
                        <option value="emergencia">Emergência</option>
                    </select>
                    
                    <input type="date" id="filterDataExame" onchange="planetVet.filtrarExames()" placeholder="Filtrar por data">
                </div>

                <div class="exames-grid" id="gridExames">
                    <!-- Exames serão carregados via JavaScript -->
                    <div class="loading">
                        <div class="spinner"></div>
                        <p>Carregando exames solicitados...</p>
                    </div>
                </div>

                <div class="exames-stats">
                    <div class="stat-item">
                        <span class="stat-number" id="totalSolicitados">0</span>
                        <span class="stat-label">Solicitados</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number" id="totalPendentes">0</span>
                        <span class="stat-label">Pendentes</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number" id="totalUrgentes">0</span>
                        <span class="stat-label">Urgentes</span>
                    </div>
                </div>
            </div>

            <!-- Modal Nova Solicitação -->
            <div id="modalSolicitacaoExame" class="modal-overlay" style="display: none;">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>🆕 Solicitar Exame</h3>
                        <button class="close-modal" onclick="planetVet.fecharModalSolicitacao()">×</button>
                    </div>
                    <div class="modal-body">
                        <form class="vet-form" id="formSolicitacaoExame">
                            <div class="form-row">
                                <div class="form-group">
                                    <label class="required">Paciente</label>
                                    <select id="examePaciente" required>
                                        <option value="">Selecione o paciente</option>
                                        ${this.pacientesData.map(paciente => `
                                            <option value="${paciente.id}">${paciente.nome} - ${paciente.tutor}</option>
                                        `).join('')}
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="required">Tipo de Exame</label>
                                    <select id="exameTipo" required>
                                        <option value="">Selecione o tipo</option>
                                        <option value="hemograma">Hemograma Completo</option>
                                        <option value="bioquimico">Bioquímico</option>
                                        <option value="urina">Exame de Urina</option>
                                        <option value="fezes">Exame de Fezes</option>
                                        <option value="ultrassom">Ultrassom</option>
                                        <option value="radiografia">Radiografia</option>
                                        <option value="outro">Outro</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label class="required">Urgência</label>
                                    <select id="exameUrgencia" required>
                                        <option value="rotina">Rotina</option>
                                        <option value="urgente">Urgente</option>
                                        <option value="emergencia">Emergência</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Laboratório</label>
                                    <select id="exameLaboratorio">
                                        <option value="">Selecione o laboratório</option>
                                        <option value="lab_alpha">Lab Alpha Veterinário</option>
                                        <option value="lab_beta">Lab Beta Diagnósticos</option>
                                        <option value="lab_gamma">Lab Gamma Análises</option>
                                    </select>
                                </div>
                            </div>

                            <div class="form-group">
                                <label>Justificativa/Indicação</label>
                                <textarea id="exameJustificativa" rows="3" placeholder="Descreva a justificativa para o exame..."></textarea>
                            </div>

                            <div class="form-group">
                                <label>Observações</label>
                                <textarea id="exameObservacoes" rows="2" placeholder="Observações adicionais..."></textarea>
                            </div>

                            <div class="form-actions">
                                <button type="button" class="btn btn-outline" onclick="planetVet.fecharModalSolicitacao()">
                                    Cancelar
                                </button>
                                <button type="button" class="btn btn-primary" onclick="planetVet.solicitarExame()">
                                    💾 Solicitar Exame
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    getResultadosContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📊 Resultados de Exames</h3>
                    <div class="table-actions">
                        <div class="search-box">
                            <i>🔍</i>
                            <input type="text" id="searchResultados" placeholder="Buscar resultados..." 
                                   onkeyup="planetVet.filtrarResultados()">
                        </div>
                        <button class="btn btn-outline" onclick="planetVet.importarResultado()">
                            📥 Importar Resultado
                        </button>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="vet-table" id="tabelaResultados">
                        <thead>
                            <tr>
                                <th>Paciente</th>
                                <th>Exame</th>
                                <th>Data Solicitação</th>
                                <th>Data Resultado</th>
                                <th>Resultado</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyResultados">
                            <!-- Resultados serão carregados via JavaScript -->
                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <div class="table-info" id="infoResultados">
                        Carregando resultados...
                    </div>
                </div>
            </div>

            <!-- Modal Resultado -->
            <div id="modalResultadoExame" class="modal-overlay" style="display: none;">
                <div class="modal-content large">
                    <div class="modal-header">
                        <h3>📊 Resultado do Exame</h3>
                        <button class="close-modal" onclick="planetVet.fecharModalResultado()">×</button>
                    </div>
                    <div class="modal-body">
                        <div id="conteudoResultado">
                            <!-- Conteúdo do resultado será carregado aqui -->
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getLaboratoriosContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <div class="card-icon">🏥</div>
                    <h4>Lab Alpha Veterinário</h4>
                    <p>Especializado em exames de imagem e patologia</p>
                    <div class="card-meta">
                        <div>📞 (11) 3333-3333</div>
                        <div>📧 contato@labalpha.com.br</div>
                        <div>⏰ 24h - Plantão</div>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-outline">📞 Ligar</button>
                        <button class="btn btn-primary">📋 Solicitar</button>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">🔬</div>
                    <h4>Lab Beta Diagnósticos</h4>
                    <p>Exames laboratoriais e bioquímicos</p>
                    <div class="card-meta">
                        <div>📞 (11) 4444-4444</div>
                        <div>📧 beta@diagnosticos.com</div>
                        <div>⏰ 6h-20h</div>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-outline">📞 Ligar</button>
                        <button class="btn btn-primary">📋 Solicitar</button>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">🧪</div>
                    <h4>Lab Gamma Análises</h4>
                    <p>Exames especializados e genéticos</p>
                    <div class="card-meta">
                        <div>📞 (11) 5555-5555</div>
                        <div>📧 gamma@analises.com.br</div>
                        <div>⏰ 7h-19h</div>
                    </div>
                    <div class="card-actions">
                        <button class="btn btn-outline">📞 Ligar</button>
                        <button class="btn btn-primary">📋 Solicitar</button>
                    </div>
                </div>
            </div>

            <div class="module-section">
                <h3>📈 Estatísticas de Parcerias</h3>
                <div class="stats-grid-mini">
                    <div class="stat-mini-card">
                        <div class="stat-number">42</div>
                        <div class="stat-label">Exames/Mês</div>
                    </div>
                    <div class="stat-mini-card">
                        <div class="stat-number">98%</div>
                        <div class="stat-label">Entregues no Prazo</div>
                    </div>
                    <div class="stat-mini-card">
                        <div class="stat-number">24h</div>
                        <div class="stat-label">Tempo Médio</div>
                    </div>
                </div>
            </div>
        `;
    
}

getVacinasContent(submoduleId) {
    return `
        <div class="module-header">
            <h2>💉 Vacinas</h2>
            <p>Controle de vacinação e calendário</p>
        </div>
        <div class="info-card">
            <h4>Calendário de Vacinação</h4>
            <p>Controle completo do esquema vacinal dos pacientes</p>
            <div class="stats-mini">
                <div class="stat-mini">
                    <span class="stat-number">85%</span>
                    <span class="stat-label">Vacinação em Dia</span>
                </div>
                <div class="stat-mini">
                    <span class="stat-number">12</span>
                    <span class="stat-label">Vacinas Pendentes</span>
                </div>
            </div>
        </div>
    `;
}

getFinanceiroContent(submoduleId) {
    return `
        <div class="module-header">
            <h2>💰 Financeiro</h2>
            <p>Gestão financeira e controles</p>
        </div>
        <div class="cards-grid">
            <div class="stat-card">
                <div class="stat-icon">💰</div>
                <div class="stat-info">
                    <div class="stat-number">R$ 5.240</div>
                    <div class="stat-label">Faturamento do Mês</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📈</div>
                <div class="stat-info">
                    <div class="stat-number">R$ 12.380</div>
                    <div class="stat-label">A Receber</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📊</div>
                <div class="stat-info">
                    <div class="stat-number">42</div>
                    <div class="stat-label">Clientes Ativos</div>
                </div>
            </div>
        </div>
    `;
}

getEstoqueContent(submoduleId) {
    return `
        <div class="module-header">
            <h2>📦 Estoque</h2>
            <p>Controle de medicamentos e produtos</p>
        </div>
        <div class="info-card">
            <h4>Gestão de Estoque</h4>
            <p>Controle completo de medicamentos, vacinas e produtos</p>
            <div class="alert-warning">
                ⚠️ <strong>3 produtos com estoque baixo</strong>
            </div>
        </div>
    `;
}

getRelatoriosContent(submoduleId) {
    return `
        <div class="module-header">
            <h2>📈 Relatórios</h2>
            <p>Relatórios e analytics do sistema</p>
        </div>
        <div class="cards-grid">
            <div class="info-card">
                <h4>📊 Relatórios Clínicos</h4>
                <p>Relatórios de atendimentos e procedimentos</p>
            </div>
            <div class="info-card">
                <h4>💰 Relatórios Financeiros</h4>
                <p>Faturamento, despesas e fluxo de caixa</p>
            </div>
            <div class="info-card">
                <h4>⚙️ Relatórios Operacionais</h4>
                <p>Desempenho e métricas da clínica</p>
            </div>
        </div>
    `;
}

getConfiguracoesContent(submoduleId) {
    return `
        <div class="module-header">
            <h2>⚙️ Configurações</h2>
            <p>Configurações do sistema e usuários</p>
        </div>
        <div class="cards-grid">
            <div class="info-card">
                <h4>👥 Usuários</h4>
                <p>Gerenciamento de usuários e permissões</p>
            </div>
            <div class="info-card">
                <h4>🏥 Dados da Clínica</h4>
                <p>Configurações da clínica veterinária</p>
            </div>
            <div class="info-card">
                <h4>💾 Backup</h4>
                <p>Backup e restauração de dados</p>
            </div>
        </div>
    `;
}

// Métodos auxiliares para ações
novaConsulta() {
    alert('Funcionalidade de nova consulta em desenvolvimento!');
}

    getDefaultContent(moduleName, submoduleName) {
        return `
            <div class="module-header">
                <h2>${moduleName}</h2>
            </div>
            <div class="info-card">
                <h4>Módulo em Desenvolvimento</h4>
                <p>Esta funcionalidade está sendo desenvolvida.</p>
            </div>
        `;
    }

    cadastrarPaciente() {
        const nome = document.getElementById('nomeAnimal')?.value;
        const especie = document.getElementById('especie')?.value;
        const tutor = document.getElementById('nomeTutor')?.value;
        
        if (!nome || !especie || !tutor) {
            alert('Preencha todos os campos!');
            return;
        }

        const novoPaciente = {
            id: this.pacientesData.length + 1,
            nome,
            especie,
            tutor,
            telefone: document.getElementById('telefone')?.value || '',
            dataCadastro: new Date().toISOString().split('T')[0]
        };

        this.pacientesData.unshift(novoPaciente);
        this.filteredPacientes = [...this.pacientesData];
        
        alert('✅ Paciente cadastrado com sucesso!');
        document.getElementById('formCadastroPaciente').reset();
    }

    carregarListaPacientes() {
        const tbody = document.getElementById('tbodyPacientes');
        if (!tbody) return;

        if (this.pacientesData.length === 0) {
            tbody.innerHTML = '<tr><td colspan="4">Nenhum paciente cadastrado</td></tr>';
        } else {
            tbody.innerHTML = this.pacientesData.map(paciente => `
                <tr>
                    <td>${paciente.nome}</td>
                    <td>${paciente.especie}</td>
                    <td>${paciente.tutor}</td>
                    <td>${paciente.telefone}</td>
                </tr>
            `).join('');
        }
    }

// 📍 ADICIONAR estes métodos na classe PlanetVetSystem

    // Dados de exemplo para consultas
    consultasData = [
        {
            id: 1,
            pacienteId: 1,
            pacienteNome: 'Rex',
            tutor: 'Maria Silva',
            data: '2024-01-15',
            horario: '09:00',
            veterinario: 'Dr. João Silva',
            procedimento: 'Consulta de Rotina',
            motivo: 'Check-up anual',
            status: 'realizada',
            observacoes: 'Paciente em bom estado geral',
            dataAgendamento: '2024-01-10'
        },
        {
            id: 2,
            pacienteId: 2,
            pacienteNome: 'Luna',
            tutor: 'João Santos',
            data: '2024-01-16',
            horario: '14:00',
            veterinario: 'Dra. Maria Santos',
            procedimento: 'Vacinação',
            motivo: 'Aplicação de V10',
            status: 'agendada',
            observacoes: '',
            dataAgendamento: '2024-01-12'
        }
    ];

    filteredConsultas = [];

    // Métodos do módulo consultas
    agendarConsulta() {
        const form = document.getElementById('formNovaConsulta');
        if (!form.checkValidity()) {
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        const pacienteId = parseInt(document.getElementById('consultaPaciente').value);
        const paciente = this.pacientesData.find(p => p.id === pacienteId);
        
        if (!paciente) {
            alert('Paciente não encontrado!');
            return;
        }

        const novaConsulta = {
            id: this.consultasData.length + 1,
            pacienteId: pacienteId,
            pacienteNome: paciente.nome,
            tutor: paciente.tutor,
            data: document.getElementById('consultaData').value,
            horario: document.getElementById('consultaHorario').value,
            veterinario: document.getElementById('consultaVeterinario').value,
            procedimento: document.getElementById('consultaProcedimento').value,
            motivo: document.getElementById('consultaMotivo').value,
            observacoes: document.getElementById('consultaObservacoes').value,
            status: 'agendada',
            dataAgendamento: new Date().toISOString().split('T')[0]
        };

        this.consultasData.unshift(novaConsulta);
        this.limparFormularioConsulta();
        
        this.showNotification('✅ Consulta agendada com sucesso!', 'success');
        
        // Navega para a agenda
        setTimeout(() => {
            this.navigateToModule('consultas', 'agenda');
        }, 1500);
    }

    limparFormularioConsulta() {
        const form = document.getElementById('formNovaConsulta');
        if (form) {
            form.reset();
            // Define data padrão para hoje
            const dataInput = document.getElementById('consultaData');
            if (dataInput) {
                dataInput.value = new Date().toISOString().split('T')[0];
            }
        }
    }

    carregarHistoricoConsultas() {
        this.filteredConsultas = [...this.consultasData];
        this.renderizarTabelaConsultas();
    }

    renderizarTabelaConsultas() {
        const tbody = document.getElementById('tbodyConsultas');
        const infoElement = document.getElementById('infoConsultas');
        
        if (!tbody || !infoElement) return;

        if (this.filteredConsultas.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="no-data">
                        <div style="text-align: center; padding: 40px;">
                            <div style="font-size: 3rem; margin-bottom: 10px;">🩺</div>
                            <h4>Nenhuma consulta encontrada</h4>
                            <p>Agende a primeira consulta para começar.</p>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tbody.innerHTML = this.filteredConsultas.map(consulta => `
                <tr>
                    <td>
                        <div class="consulta-data">
                            <strong>${consulta.data}</strong>
                            <div>${consulta.horario}</div>
                        </div>
                    </td>
                    <td>
                        <div class="patient-cell">
                            <span class="patient-avatar">${this.getAnimalIcon(this.pacientesData.find(p => p.id === consulta.pacienteId)?.especie || 'outro')}</span>
                            <strong>${consulta.pacienteNome}</strong>
                        </div>
                    </td>
                    <td>${consulta.tutor}</td>
                    <td>${consulta.procedimento}</td>
                    <td>${consulta.veterinario}</td>
                    <td>
                        <span class="status-badge ${consulta.status}">
                            ${this.formatStatus(consulta.status)}
                        </span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-outline" onclick="planetVet.verDetalhesConsulta(${consulta.id})">
                                👁️
                            </button>
                            <button class="btn btn-sm btn-primary" onclick="planetVet.editarConsulta(${consulta.id})">
                                ✏️
                            </button>
                            ${consulta.status === 'agendada' ? `
                                <button class="btn btn-sm btn-danger" onclick="planetVet.cancelarConsulta(${consulta.id})">
                                    ❌
                                </button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        infoElement.textContent = `Mostrando ${this.filteredConsultas.length} consultas`;
    }

    filtrarConsultas() {
        const searchTerm = document.getElementById('searchConsultas')?.value.toLowerCase() || '';
        const filterStatus = document.getElementById('filterStatus')?.value || '';
        const filterData = document.getElementById('filterData')?.value || '';

        this.filteredConsultas = this.consultasData.filter(consulta => {
            const matchSearch = consulta.pacienteNome.toLowerCase().includes(searchTerm) ||
                              consulta.tutor.toLowerCase().includes(searchTerm) ||
                              consulta.procedimento.toLowerCase().includes(searchTerm);
            
            const matchStatus = !filterStatus || consulta.status === filterStatus;
            const matchData = !filterData || consulta.data === filterData;

            return matchSearch && matchStatus && matchData;
        });

        this.renderizarTabelaConsultas();
    }

    // Métodos auxiliares
    formatStatus(status) {
        const statusMap = {
            'agendada': 'Agendada',
            'confirmada': 'Confirmada', 
            'realizada': 'Realizada',
            'cancelada': 'Cancelada'
        };
        return statusMap[status] || status;
    }

    // Métodos de ação da agenda
    hojeAgenda() {
        this.showNotification('Mostrando agenda de hoje', 'info');
    }

    semanaAnterior() {
        this.showNotification('Semana anterior', 'info');
    }

    semanaProxima() {
        this.showNotification('Próxima semana', 'info');
    }

    novaConsultaRapida() {
        this.navigateToModule('consultas', 'nova-consulta');
    }

    verConsulta(paciente) {
        this.showNotification(`Visualizando consulta de ${paciente}`, 'info');
    }

    abrirSlot(horario, dia) {
        this.showNotification(`Abrindo slot: ${horario}, dia ${dia}`, 'info');
    }

    verDetalhesConsulta(id) {
        this.showNotification(`Detalhes da consulta ID: ${id}`, 'info');
    }

    editarConsulta(id) {
        this.showNotification(`Editando consulta ID: ${id}`, 'info');
    }

    cancelarConsulta(id) {
        if (confirm('Tem certeza que deseja cancelar esta consulta?')) {
            const consulta = this.consultasData.find(c => c.id === id);
            if (consulta) {
                consulta.status = 'cancelada';
                this.filtrarConsultas();
                this.showNotification('Consulta cancelada com sucesso!', 'success');
            }
        }
    }
// 📍 ADICIONAR este método na classe, pode ser no final antes do fechamento da classe

    showNotification(mensagem, tipo = 'info') {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification ${tipo}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(tipo)}</span>
                <span class="notification-message">${mensagem}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;

        // Adicionar ao body
        document.body.appendChild(notification);

        // Remover automaticamente após 5 segundos
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    getNotificationIcon(tipo) {
        const icons = {
            'success': '✅',
            'error': '❌',
            'warning': '⚠️',
            'info': 'ℹ️'
        };
        return icons[tipo] || 'ℹ️';
    }

    // 📍 ADICIONAR estes métodos na classe PlanetVetSystem

    // Dados de exemplo para exames
    examesData = [
        {
            id: 1,
            pacienteId: 1,
            pacienteNome: 'Rex',
            tutor: 'Maria Silva',
            tipoExame: 'hemograma',
            descricaoExame: 'Hemograma Completo',
            urgencia: 'rotina',
            laboratorio: 'lab_alpha',
            justificativa: 'Check-up anual',
            observacoes: 'Paciente em bom estado geral',
            status: 'finalizado',
            dataSolicitacao: '2024-01-10',
            dataResultado: '2024-01-12',
            resultado: 'Dentro dos parâmetros normais',
            interpretacao: 'Hemograma dentro da normalidade para a espécie e idade',
            anexos: [],
            veterinario: 'Dr. João Silva'
        },
        {
            id: 2,
            pacienteId: 2,
            pacienteNome: 'Luna',
            tutor: 'João Santos',
            tipoExame: 'ultrassom',
            descricaoExame: 'Ultrassom Abdominal',
            urgencia: 'urgente',
            laboratorio: 'lab_beta',
            justificativa: 'Vômitos frequentes',
            observacoes: 'Suspeita de corpo estranho',
            status: 'analise',
            dataSolicitacao: '2024-01-14',
            dataResultado: null,
            resultado: null,
            interpretacao: null,
            anexos: [],
            veterinario: 'Dra. Maria Santos'
        }
    ];

    filteredExames = [];

    // Métodos do módulo exames
    novaSolicitacaoExame() {
        const modal = document.getElementById('modalSolicitacaoExame');
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    fecharModalSolicitacao() {
        const modal = document.getElementById('modalSolicitacaoExame');
        if (modal) {
            modal.style.display = 'none';
            document.getElementById('formSolicitacaoExame').reset();
        }
    }

    solicitarExame() {
        const form = document.getElementById('formSolicitacaoExame');
        if (!form.checkValidity()) {
            this.showNotification('Por favor, preencha todos os campos obrigatórios!', 'error');
            return;
        }

        const pacienteId = parseInt(document.getElementById('examePaciente').value);
        const paciente = this.pacientesData.find(p => p.id === pacienteId);
        
        if (!paciente) {
            this.showNotification('Paciente não encontrado!', 'error');
            return;
        }

        const tipoExame = document.getElementById('exameTipo').value;
        const descricaoExame = document.getElementById('exameTipo').options[document.getElementById('exameTipo').selectedIndex].text;

        const novoExame = {
            id: this.examesData.length + 1,
            pacienteId: pacienteId,
            pacienteNome: paciente.nome,
            tutor: paciente.tutor,
            tipoExame: tipoExame,
            descricaoExame: descricaoExame,
            urgencia: document.getElementById('exameUrgencia').value,
            laboratorio: document.getElementById('exameLaboratorio').value || null,
            justificativa: document.getElementById('exameJustificativa').value,
            observacoes: document.getElementById('exameObservacoes').value,
            status: 'solicitado',
            dataSolicitacao: new Date().toISOString().split('T')[0],
            dataResultado: null,
            resultado: null,
            interpretacao: null,
            anexos: [],
            veterinario: 'Dr. Veterinário' // Poderia pegar do usuário logado
        };

        this.examesData.unshift(novoExame);
        this.fecharModalSolicitacao();
        
        this.showNotification('✅ Exame solicitado com sucesso!', 'success');
        this.carregarExamesSolicitados();
    }

    carregarExamesSolicitados() {
        this.filteredExames = [...this.examesData];
        this.renderizarGridExames();
        this.atualizarEstatisticasExames();
    }

    renderizarGridExames() {
        const grid = document.getElementById('gridExames');
        if (!grid) return;

        if (this.filteredExames.length === 0) {
            grid.innerHTML = `
                <div class="no-exames">
                    <div class="no-exames-icon">🔬</div>
                    <h4>Nenhum exame encontrado</h4>
                    <p>Não há exames solicitados com os filtros aplicados.</p>
                    <button class="btn btn-primary" onclick="planetVet.novaSolicitacaoExame()">
                        🆕 Solicitar Primeiro Exame
                    </button>
                </div>
            `;
        } else {
            grid.innerHTML = this.filteredExames.map(exame => `
                <div class="exame-card ${exame.urgencia} ${exame.status}" onclick="planetVet.verDetalhesExame(${exame.id})">
                    <div class="exame-header">
                        <div class="exame-info">
                            <h4>${exame.descricaoExame}</h4>
                            <div class="exame-paciente">
                                <span class="patient-avatar">${this.getAnimalIcon(this.pacientesData.find(p => p.id === exame.pacienteId)?.especie || 'outro')}</span>
                                ${exame.pacienteNome} - ${exame.tutor}
                            </div>
                        </div>
                        <div class="exame-status">
                            <span class="status-badge ${exame.status}">
                                ${this.formatStatusExame(exame.status)}
                            </span>
                            ${exame.urgencia !== 'rotina' ? `
                                <span class="urgencia-badge ${exame.urgencia}">
                                    ${this.formatUrgencia(exame.urgencia)}
                                </span>
                            ` : ''}
                        </div>
                    </div>
                    
                    <div class="exame-details">
                        <div class="exame-meta">
                            <span>📅 ${exame.dataSolicitacao}</span>
                            ${exame.laboratorio ? `<span>🏥 ${this.formatLaboratorio(exame.laboratorio)}</span>` : ''}
                        </div>
                        <div class="exame-justificativa">
                            ${exame.justificativa}
                        </div>
                    </div>

                    <div class="exame-actions">
                        <button class="btn btn-sm btn-outline" onclick="event.stopPropagation(); planetVet.editarExame(${exame.id})">
                            ✏️ Editar
                        </button>
                        ${exame.status === 'solicitado' ? `
                            <button class="btn btn-sm btn-danger" onclick="event.stopPropagation(); planetVet.cancelarExame(${exame.id})">
                                ❌ Cancelar
                            </button>
                        ` : ''}
                        ${exame.status === 'finalizado' ? `
                            <button class="btn btn-sm btn-success" onclick="event.stopPropagation(); planetVet.verResultado(${exame.id})">
                                📊 Ver Resultado
                            </button>
                        ` : ''}
                    </div>
                </div>
            `).join('');
        }
    }

    atualizarEstatisticasExames() {
        const totalSolicitados = this.filteredExames.length;
        const totalPendentes = this.filteredExames.filter(e => 
            ['solicitado', 'coleta', 'analise'].includes(e.status)
        ).length;
        const totalUrgentes = this.filteredExames.filter(e => 
            ['urgente', 'emergencia'].includes(e.urgencia)
        ).length;

        document.getElementById('totalSolicitados').textContent = totalSolicitados;
        document.getElementById('totalPendentes').textContent = totalPendentes;
        document.getElementById('totalUrgentes').textContent = totalUrgentes;
    }

    filtrarExames() {
        const filterStatus = document.getElementById('filterStatusExame')?.value || '';
        const filterUrgencia = document.getElementById('filterUrgencia')?.value || '';
        const filterData = document.getElementById('filterDataExame')?.value || '';

        this.filteredExames = this.examesData.filter(exame => {
            const matchStatus = !filterStatus || exame.status === filterStatus;
            const matchUrgencia = !filterUrgencia || exame.urgencia === filterUrgencia;
            const matchData = !filterData || exame.dataSolicitacao === filterData;

            return matchStatus && matchUrgencia && matchData;
        });

        this.renderizarGridExames();
        this.atualizarEstatisticasExames();
    }

    // Métodos auxiliares
    formatStatusExame(status) {
        const statusMap = {
            'solicitado': 'Solicitado',
            'coleta': 'Aguardando Coleta', 
            'analise': 'Em Análise',
            'finalizado': 'Finalizado',
            'cancelado': 'Cancelado'
        };
        return statusMap[status] || status;
    }

    formatUrgencia(urgencia) {
        const urgenciaMap = {
            'rotina': 'Rotina',
            'urgente': 'Urgente', 
            'emergencia': 'Emergência'
        };
        return urgenciaMap[urgencia] || urgencia;
    }

    formatLaboratorio(lab) {
        const labMap = {
            'lab_alpha': 'Lab Alpha',
            'lab_beta': 'Lab Beta', 
            'lab_gamma': 'Lab Gamma'
        };
        return labMap[lab] || lab;
    }

    // Métodos de ação
    verDetalhesExame(id) {
        this.showNotification(`Detalhes do exame ID: ${id}`, 'info');
    }

    editarExame(id) {
        this.showNotification(`Editando exame ID: ${id}`, 'info');
    }

    cancelarExame(id) {
        if (confirm('Tem certeza que deseja cancelar este exame?')) {
            const exame = this.examesData.find(e => e.id === id);
            if (exame) {
                exame.status = 'cancelado';
                this.filtrarExames();
                this.showNotification('Exame cancelado com sucesso!', 'success');
            }
        }
    }

    verResultado(id) {
        const exame = this.examesData.find(e => e.id === id);
        if (exame && exame.status === 'finalizado') {
            const modal = document.getElementById('modalResultadoExame');
            const conteudo = document.getElementById('conteudoResultado');
            
            if (modal && conteudo) {
                conteudo.innerHTML = `
                    <div class="resultado-header">
                        <h4>${exame.descricaoExame}</h4>
                        <div class="resultado-paciente">
                            <strong>Paciente:</strong> ${exame.pacienteNome} - ${exame.tutor}
                        </div>
                    </div>
                    
                    <div class="resultado-content">
                        <div class="resultado-section">
                            <h5>📋 Resultado</h5>
                            <div class="resultado-texto">
                                ${exame.resultado || 'Resultado não informado'}
                            </div>
                        </div>
                        
                        ${exame.interpretacao ? `
                            <div class="resultado-section">
                                <h5>🧪 Interpretação</h5>
                                <div class="interpretacao-texto">
                                    ${exame.interpretacao}
                                </div>
                            </div>
                        ` : ''}
                        
                        <div class="resultado-meta">
                            <div class="meta-item">
                                <strong>Data Solicitação:</strong> ${exame.dataSolicitacao}
                            </div>
                            <div class="meta-item">
                                <strong>Data Resultado:</strong> ${exame.dataResultado || 'Não disponível'}
                            </div>
                            <div class="meta-item">
                                <strong>Veterinário:</strong> ${exame.veterinario}
                            </div>
                        </div>
                    </div>
                `;
                
                modal.style.display = 'flex';
            }
        }
    }

    fecharModalResultado() {
        const modal = document.getElementById('modalResultadoExame');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    importarResultado() {
        this.showNotification('Funcionalidade de importação de resultados em desenvolvimento!', 'info');
    }

    carregarResultadosExames() {
        this.renderizarTabelaResultados();
    }

    renderizarTabelaResultados() {
        const tbody = document.getElementById('tbodyResultados');
        const infoElement = document.getElementById('infoResultados');
        
        if (!tbody || !infoElement) return;

        const examesComResultado = this.examesData.filter(e => e.status === 'finalizado');

        if (examesComResultado.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="7" class="no-data">
                        <div style="text-align: center; padding: 40px;">
                            <div style="font-size: 3rem; margin-bottom: 10px;">📊</div>
                            <h4>Nenhum resultado disponível</h4>
                            <p>Os resultados dos exames aparecerão aqui quando finalizados.</p>
                        </div>
                    </td>
                </tr>
            `;
        } else {
            tbody.innerHTML = examesComResultado.map(exame => `
                <tr>
                    <td>
                        <div class="patient-cell">
                            <span class="patient-avatar">${this.getAnimalIcon(this.pacientesData.find(p => p.id === exame.pacienteId)?.especie || 'outro')}</span>
                            <strong>${exame.pacienteNome}</strong>
                        </div>
                    </td>
                    <td>${exame.descricaoExame}</td>
                    <td>${exame.dataSolicitacao}</td>
                    <td>${exame.dataResultado || '-'}</td>
                    <td>
                        <div class="resultado-preview">
                            ${exame.resultado ? exame.resultado.substring(0, 50) + '...' : 'Não disponível'}
                        </div>
                    </td>
                    <td>
                        <span class="status-badge ${exame.status}">
                            ${this.formatStatusExame(exame.status)}
                        </span>
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-outline" onclick="planetVet.verResultado(${exame.id})">
                                👁️ Ver
                            </button>
                            <button class="btn btn-sm btn-primary" onclick="planetVet.editarResultado(${exame.id})">
                                ✏️ Editar
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        infoElement.textContent = `Mostrando ${examesComResultado.length} resultados`;
    }

    filtrarResultados() {
        // Implementação similar ao filtrarExames mas para resultados
        this.renderizarTabelaResultados();
    }

    editarResultado(id) {
        this.showNotification(`Editando resultado do exame ID: ${id}`, 'info');
    }

// 📍 ADICIONAR estes métodos na classe, pode ser no final antes do fechamento

    // Métodos auxiliares para ícones e formatação
    getAnimalIcon(especie) {
        const icons = {
            'canino': '🐕',
            'felino': '🐱',
            'ave': '🐦',
            'roedor': '🐹',
            'outro': '🐾'
        };
        return icons[especie] || '🐾';
    }

    formatEspecie(especie) {
        const especies = {
            'canino': 'Canino',
            'felino': 'Felino', 
            'ave': 'Ave',
            'roedor': 'Roedor',
            'outro': 'Outro'
        };
        return especies[especie] || especie;
    }

    formatStatus(status) {
        const statusMap = {
            'agendada': 'Agendada',
            'confirmada': 'Confirmada', 
            'realizada': 'Realizada',
            'cancelada': 'Cancelada'
        };
        return statusMap[status] || status;
    }

    formatStatusExame(status) {
        const statusMap = {
            'solicitado': 'Solicitado',
            'coleta': 'Aguardando Coleta', 
            'analise': 'Em Análise',
            'finalizado': 'Finalizado',
            'cancelado': 'Cancelado'
        };
        return statusMap[status] || status;
    }

    formatUrgencia(urgencia) {
        const urgenciaMap = {
            'rotina': 'Rotina',
            'urgente': 'Urgente', 
            'emergencia': 'Emergência'
        };
        return urgenciaMap[urgencia] || urgencia;
    }

    formatLaboratorio(lab) {
        const labMap = {
            'lab_alpha': 'Lab Alpha',
            'lab_beta': 'Lab Beta', 
            'lab_gamma': 'Lab Gamma'
        };
        return labMap[lab] || lab;
    }
// 📍 COLE isto no FINAL da classe PlanetVetSystem, ANTES do último }

    // Métodos auxiliares para ícones e formatação
    getAnimalIcon(especie) {
        const icons = {
            'canino': '🐕',
            'felino': '🐱',
            'ave': '🐦',
            'roedor': '🐹',
            'outro': '🐾'
        };
        return icons[especie] || '🐾';
    }

    formatEspecie(especie) {
        const especies = {
            'canino': 'Canino',
            'felino': 'Felino', 
            'ave': 'Ave',
            'roedor': 'Roedor',
            'outro': 'Outro'
        };
        return especies[especie] || especie;
    }

    formatStatus(status) {
        const statusMap = {
            'agendada': 'Agendada',
            'confirmada': 'Confirmada', 
            'realizada': 'Realizada',
            'cancelada': 'Cancelada'
        };
        return statusMap[status] || status;
    }

    formatStatusExame(status) {
        const statusMap = {
            'solicitado': 'Solicitado',
            'coleta': 'Aguardando Coleta', 
            'analise': 'Em Análise',
            'finalizado': 'Finalizado',
            'cancelado': 'Cancelado'
        };
        return statusMap[status] || status;
    }

    formatUrgencia(urgencia) {
        const urgenciaMap = {
            'rotina': 'Rotina',
            'urgente': 'Urgente', 
            'emergencia': 'Emergência'
        };
        return urgenciaMap[urgencia] || urgencia;
    }

    formatLaboratorio(lab) {
        const labMap = {
            'lab_alpha': 'Lab Alpha',
            'lab_beta': 'Lab Beta', 
            'lab_gamma': 'Lab Gamma'
        };
        return labMap[lab] || lab;
    }
    // 📍 COLE isto DEPOIS de todos os métodos existentes, mas DENTRO da classe

    // ========== MÉTODOS DE INTEGRAÇÃO ENTRE MÓDULOS ==========

    getNovaConsultaContentIntegrada() {
        return `
            <div class="form-container">
                <div class="form-header">
                    <h3>🆕 Nova Consulta</h3>
                    <p>Agende uma nova consulta veterinária</p>
                </div>
                
                <form class="vet-form" id="formNovaConsulta">
                    <div class="form-section">
                        <h4>👤 Dados do Paciente</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Paciente</label>
                                <select id="consultaPaciente" required onchange="planetVet.carregarHistoricoPaciente()">
                                    <option value="">Selecione o paciente</option>
                                    ${this.pacientesData.map(paciente => `
                                        <option value="${paciente.id}">${paciente.nome} - ${paciente.tutor}</option>
                                    `).join('')}
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="required">Veterinário</label>
                                <select id="consultaVeterinario" required>
                                    <option value="">Selecione o veterinário</option>
                                    <option value="dr_silva">Dr. João Silva</option>
                                    <option value="dra_santos">Dra. Maria Santos</option>
                                    <option value="dr_oliveira">Dr. Pedro Oliveira</option>
                                </select>
                            </div>
                        </div>

                        <!-- Histórico do Paciente -->
                        <div id="historicoPaciente" style="display: none;">
                            <div class="historico-header">
                                <h5>📋 Histórico do Paciente</h5>
                            </div>
                            <div class="historico-content">
                                <div class="historico-item">
                                    <strong>Última Consulta:</strong> 
                                    <span id="ultimaConsulta">-</span>
                                </div>
                                <div class="historico-item">
                                    <strong>Exames Pendentes:</strong> 
                                    <span id="examesPendentes">0</span>
                                </div>
                                <div class="historico-item">
                                    <strong>Vacinação:</strong> 
                                    <span id="statusVacina">-</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📅 Data e Horário</h4>
                        <div class="form-row">
                            <div class="form-group">
                                <label class="required">Data</label>
                                <input type="date" id="consultaData" required>
                            </div>
                            <div class="form-group">
                                <label class="required">Horário</label>
                                <select id="consultaHorario" required>
                                    <option value="">Selecione o horário</option>
                                    <option value="08:00">08:00</option>
                                    <option value="09:00">09:00</option>
                                    <option value="10:00">10:00</option>
                                    <option value="11:00">11:00</option>
                                    <option value="14:00">14:00</option>
                                    <option value="15:00">15:00</option>
                                    <option value="16:00">16:00</option>
                                    <option value="17:00">17:00</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="form-section">
                        <h4>📋 Tipo de Consulta</h4>
                        <div class="form-group">
                            <label class="required">Procedimento</label>
                            <select id="consultaProcedimento" required onchange="planetVet.toggleSecaoExames()">
                                <option value="">Selecione o tipo</option>
                                <option value="rotina">Consulta de Rotina</option>
                                <option value="retorno">Retorno</option>
                                <option value="emergencia">Emergência</option>
                                <option value="vacina">Vacinação</option>
                                <option value="exame">Exame</option>
                                <option value="cirurgia">Pré-cirúrgico</option>
                                <option value="outro">Outro</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label>Motivo da Consulta</label>
                            <textarea id="consultaMotivo" rows="3" placeholder="Descreva o motivo principal da consulta..."></textarea>
                        </div>

                        <div class="form-group">
                            <label>Observações</label>
                            <textarea id="consultaObservacoes" rows="2" placeholder="Observações iniciais..."></textarea>
                        </div>
                    </div>

                    <!-- Seção de Exames (aparece se procedimento for "exame") -->
                    <div class="form-section" id="secaoExames" style="display: none;">
                        <h4>🔬 Exames Solicitados</h4>
                        <div class="exames-consulta">
                            <div class="exame-item">
                                <select class="exame-tipo">
                                    <option value="">Selecione o exame</option>
                                    <option value="hemograma">Hemograma Completo</option>
                                    <option value="bioquimico">Bioquímico</option>
                                    <option value="urina">Exame de Urina</option>
                                    <option value="fezes">Exame de Fezes</option>
                                    <option value="ultrassom">Ultrassom</option>
                                    <option value="radiografia">Radiografia</option>
                                </select>
                                <select class="exame-urgencia">
                                    <option value="rotina">Rotina</option>
                                    <option value="urgente">Urgente</option>
                                </select>
                                <button type="button" class="btn btn-sm btn-danger" onclick="planetVet.removerExame(this)">🗑️</button>
                            </div>
                        </div>
                        <button type="button" class="btn btn-outline btn-sm" onclick="planetVet.adicionarExame()">
                            + Adicionar Exame
                        </button>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-outline" onclick="planetVet.limparFormularioConsulta()">
                            🗑️ Limpar
                        </button>
                        <button type="button" class="btn btn-primary" onclick="planetVet.agendarConsultaIntegrada()">
                            💾 Agendar Consulta
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    getHistoricoContentIntegrado() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📋 Histórico de Consultas</h3>
                    <div class="table-actions">
                        <div class="search-box">
                            <i>🔍</i>
                            <input type="text" id="searchConsultas" placeholder="Buscar consultas..." 
                                   onkeyup="planetVet.filtrarConsultas()">
                        </div>
                        <div class="filter-group">
                            <select id="filterStatus" onchange="planetVet.filtrarConsultas()">
                                <option value="">Todos os status</option>
                                <option value="agendada">Agendada</option>
                                <option value="confirmada">Confirmada</option>
                                <option value="realizada">Realizada</option>
                                <option value="cancelada">Cancelada</option>
                            </select>
                            <input type="date" id="filterData" onchange="planetVet.filtrarConsultas()">
                        </div>
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="vet-table" id="tabelaConsultas">
                        <thead>
                            <tr>
                                <th>Data/Hora</th>
                                <th>Paciente</th>
                                <th>Tutor</th>
                                <th>Procedimento</th>
                                <th>Exames</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody id="tbodyConsultas">
                            <!-- Dados serão carregados via JavaScript -->
                        </tbody>
                    </table>
                </div>

                <div class="table-footer">
                    <div class="table-info" id="infoConsultas">
                        Carregando consultas...
                    </div>
                </div>
            </div>
        `;
    }

    // Métodos de integração
    carregarHistoricoPaciente() {
        const pacienteId = parseInt(document.getElementById('consultaPaciente').value);
        const historicoDiv = document.getElementById('historicoPaciente');
        
        if (!pacienteId) {
            historicoDiv.style.display = 'none';
            return;
        }

        const paciente = this.pacientesData.find(p => p.id === pacienteId);
        if (!paciente) return;

        // Buscar última consulta do paciente
        const ultimaConsulta = this.consultasData
            .filter(c => c.pacienteId === pacienteId && c.status === 'realizada')
            .sort((a, b) => new Date(b.data) - new Date(a.data))[0];

        // Contar exames pendentes
        const examesPendentes = this.examesData
            .filter(e => e.pacienteId === pacienteId && 
                        ['solicitado', 'coleta', 'analise'].includes(e.status))
            .length;

        // Atualizar informações
        document.getElementById('ultimaConsulta').textContent = 
            ultimaConsulta ? `${ultimaConsulta.data} - ${ultimaConsulta.procedimento}` : 'Nenhuma';
        document.getElementById('examesPendentes').textContent = examesPendentes;
        document.getElementById('statusVacina').textContent = 'Em dia'; // Mock por enquanto

        historicoDiv.style.display = 'block';
    }

    toggleSecaoExames() {
        const procedimento = document.getElementById('consultaProcedimento').value;
        const secaoExames = document.getElementById('secaoExames');
        secaoExames.style.display = procedimento === 'exame' ? 'block' : 'none';
    }

    adicionarExame() {
        const examesContainer = document.querySelector('.exames-consulta');
        const novoExame = document.createElement('div');
        novoExame.className = 'exame-item';
        novoExame.innerHTML = `
            <select class="exame-tipo">
                <option value="">Selecione o exame</option>
                <option value="hemograma">Hemograma Completo</option>
                <option value="bioquimico">Bioquímico</option>
                <option value="urina">Exame de Urina</option>
                <option value="fezes">Exame de Fezes</option>
                <option value="ultrassom">Ultrassom</option>
                <option value="radiografia">Radiografia</option>
            </select>
            <select class="exame-urgencia">
                <option value="rotina">Rotina</option>
                <option value="urgente">Urgente</option>
            </select>
            <button type="button" class="btn btn-sm btn-danger" onclick="planetVet.removerExame(this)">🗑️</button>
        `;
        examesContainer.appendChild(novoExame);
    }

    removerExame(botao) {
        botao.parentElement.remove();
    }

    agendarConsultaIntegrada() {
        const form = document.getElementById('formNovaConsulta');
        if (!form.checkValidity()) {
            this.showNotification('Por favor, preencha todos os campos obrigatórios!', 'error');
            return;
        }

        const pacienteId = parseInt(document.getElementById('consultaPaciente').value);
        const paciente = this.pacientesData.find(p => p.id === pacienteId);
        
        if (!paciente) {
            this.showNotification('Paciente não encontrado!', 'error');
            return;
        }

        // Criar consulta
        const novaConsulta = {
            id: this.consultasData.length + 1,
            pacienteId: pacienteId,
            pacienteNome: paciente.nome,
            tutor: paciente.tutor,
            data: document.getElementById('consultaData').value,
            horario: document.getElementById('consultaHorario').value,
            veterinario: document.getElementById('consultaVeterinario').value,
            procedimento: document.getElementById('consultaProcedimento').value,
            motivo: document.getElementById('consultaMotivo').value,
            observacoes: document.getElementById('consultaObservacoes').value,
            status: 'agendada',
            dataAgendamento: new Date().toISOString().split('T')[0],
            examesSolicitados: []
        };

        // Adicionar exames se houver
        const examesItens = document.querySelectorAll('.exame-item');
        examesItens.forEach(item => {
            const tipoExame = item.querySelector('.exame-tipo').value;
            const urgencia = item.querySelector('.exame-urgencia').value;
            
            if (tipoExame) {
                const descricaoExame = item.querySelector('.exame-tipo').options[item.querySelector('.exame-tipo').selectedIndex].text;
                
                // Adicionar à consulta
                novaConsulta.examesSolicitados.push({
                    tipo: tipoExame,
                    descricao: descricaoExame,
                    urgencia: urgencia
                });

                // Criar exame no sistema
                const novoExame = {
                    id: this.examesData.length + 1,
                    pacienteId: pacienteId,
                    pacienteNome: paciente.nome,
                    tutor: paciente.tutor,
                    tipoExame: tipoExame,
                    descricaoExame: descricaoExame,
                    urgencia: urgencia,
                    laboratorio: null,
                    justificativa: `Solicitado na consulta: ${novaConsulta.motivo}`,
                    observacoes: novaConsulta.observacoes,
                    status: 'solicitado',
                    dataSolicitacao: new Date().toISOString().split('T')[0],
                    dataResultado: null,
                    resultado: null,
                    interpretacao: null,
                    anexos: [],
                    veterinario: novaConsulta.veterinario,
                    consultaOrigem: novaConsulta.id
                };

                this.examesData.unshift(novoExame);
            }
        });

        this.consultasData.unshift(novaConsulta);
        this.limparFormularioConsulta();
        
        this.showNotification('✅ Consulta agendada com sucesso!' + 
            (novaConsulta.examesSolicitados.length > 0 ? 
             ` ${novaConsulta.examesSolicitados.length} exame(s) solicitado(s).` : ''), 
            'success');
        
        // Navega para a agenda
        setTimeout(() => {
            this.navigateToModule('consultas', 'agenda');
        }, 1500);
    }

    // 📍 ADICIONAR estes métodos após os métodos existentes, DENTRO da classe

    // ========== MÓDULO VACINAS ==========
    getVacinasContent(submoduleId) {
        const tabContent = {
            'calendario': this.getCalendarioVacinasContent(),
            'aplicacao': this.getAplicacaoVacinasContent(),
            'controle': this.getControleVacinasContent()
        };

        return `
            <div class="module-header">
                <h2>💉 Vacinas</h2>
                <p>Controle de vacinação e calendário vacinal</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'calendario' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('vacinas', 'calendario')">
                    📅 Calendário
                </button>
                <button class="tab-btn ${submoduleId === 'aplicacao' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('vacinas', 'aplicacao')">
                    💉 Aplicação
                </button>
                <button class="tab-btn ${submoduleId === 'controle' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('vacinas', 'controle')">
                    📋 Controle
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['calendario']}
        `;
    }

    getCalendarioVacinasContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <div class="card-icon">🐕</div>
                    <h4>Calendário Canino</h4>
                    <p>Esquema vacinal para cães</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="planetVet.verCalendarioCanino()">
                            📅 Ver Calendário
                        </button>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">🐱</div>
                    <h4>Calendário Felino</h4>
                    <p>Esquema vacinal para gatos</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="planetVet.verCalendarioFelino()">
                            📅 Ver Calendário
                        </button>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">📊</div>
                    <h4>Estatísticas</h4>
                    <p>Cobertura vacinal da clínica</p>
                    <div class="stats-mini">
                        <div class="stat-mini">
                            <span class="stat-number">85%</span>
                            <span class="stat-label">Cobertura</span>
                        </div>
                        <div class="stat-mini">
                            <span class="stat-number">12</span>
                            <span class="stat-label">Pendentes</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAplicacaoVacinasContent() {
        return `
            <div class="form-container">
                <div class="form-header">
                    <h3>💉 Aplicar Vacina</h3>
                    <p>Registro de aplicação de vacinas</p>
                </div>
                
                <form class="vet-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Paciente</label>
                            <select>
                                <option value="">Selecione o paciente</option>
                                ${this.pacientesData.map(paciente => `
                                    <option value="${paciente.id}">${paciente.nome} - ${paciente.tutor}</option>
                                `).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Vacina</label>
                            <select>
                                <option value="">Selecione a vacina</option>
                                <option value="v10">V10 (Polivalente)</option>
                                <option value="v8">V8 (Polivalente)</option>
                                <option value="antirrabica">Antirrábica</option>
                                <option value="leishmaniose">Leishmaniose</option>
                                <option value="gripe">Gripe Canina</option>
                            </select>
                        </div>
                    </div>

                    <div class="form-row">
                        <div class="form-group">
                            <label>Data de Aplicação</label>
                            <input type="date">
                        </div>
                        <div class="form-group">
                            <label>Próxima Dose</label>
                            <input type="date">
                        </div>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-primary">
                            💾 Registrar Aplicação
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    getControleVacinasContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📋 Controle de Vacinação</h3>
                    <div class="table-actions">
                        <div class="search-box">
                            <i>🔍</i>
                            <input type="text" placeholder="Buscar vacinas...">
                        </div>
                    </div>
                </div>

                <div class="alert-warning">
                    ⚠️ <strong>5 vacinas vencem esta semana</strong>
                </div>

                <table class="vet-table">
                    <thead>
                        <tr>
                            <th>Paciente</th>
                            <th>Vacina</th>
                            <th>Última Dose</th>
                            <th>Próxima Dose</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Rex - Maria Silva</td>
                            <td>V10</td>
                            <td>15/01/2024</td>
                            <td>15/01/2025</td>
                            <td><span class="status-badge realizada">Em Dia</span></td>
                        </tr>
                        <tr>
                            <td>Luna - João Santos</td>
                            <td>Antirrábica</td>
                            <td>10/12/2023</td>
                            <td>10/12/2024</td>
                            <td><span class="status-badge realizada">Em Dia</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    // ========== MÓDULO FINANCEIRO ==========
    getFinanceiroContent(submoduleId) {
        const tabContent = {
            'caixa': this.getCaixaContent(),
            'faturamento': this.getFaturamentoContent(),
            'relatorios-fin': this.getRelatoriosFinanceirosContent()
        };

        return `
            <div class="module-header">
                <h2>💰 Financeiro</h2>
                <p>Gestão financeira e controles</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'caixa' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('financeiro', 'caixa')">
                    💰 Caixa
                </button>
                <button class="tab-btn ${submoduleId === 'faturamento' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('financeiro', 'faturamento')">
                    📈 Faturamento
                </button>
                <button class="tab-btn ${submoduleId === 'relatorios-fin' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('financeiro', 'relatorios-fin')">
                    📊 Relatórios
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['caixa']}
        `;
    }

    getCaixaContent() {
        return `
            <div class="cards-grid">
                <div class="stat-card">
                    <div class="stat-icon">💰</div>
                    <div class="stat-info">
                        <div class="stat-number">R$ 2.850</div>
                        <div class="stat-label">Caixa Hoje</div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">📈</div>
                    <div class="stat-info">
                        <div class="stat-number">R$ 18.420</div>
                        <div class="stat-label">Faturamento Mês</div>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">📊</div>
                    <div class="stat-info">
                        <div class="stat-number">R$ 5.300</div>
                        <div class="stat-label">A Receber</div>
                    </div>
                </div>
            </div>

            <div class="module-section">
                <h3>💳 Movimentações de Hoje</h3>
                <div class="movimentacoes-list">
                    <div class="movimentacao-item receita">
                        <span class="movimentacao-icon">💵</span>
                        <div class="movimentacao-content">
                            <strong>Consulta - Rex</strong>
                            <span>Dr. Silva</span>
                        </div>
                        <span class="movimentacao-valor">+ R$ 150,00</span>
                    </div>
                    <div class="movimentacao-item receita">
                        <span class="movimentacao-icon">💵</span>
                        <div class="movimentacao-content">
                            <strong>Vacina - Luna</strong>
                            <span>Dra. Santos</span>
                        </div>
                        <span class="movimentacao-valor">+ R$ 80,00</span>
                    </div>
                </div>
            </div>
        `;
    }

    getFaturamentoContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>📈 Faturamento</h3>
                    <div class="table-actions">
                        <select>
                            <option>Janeiro 2024</option>
                            <option>Dezembro 2023</option>
                            <option>Novembro 2023</option>
                        </select>
                    </div>
                </div>

                <table class="vet-table">
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Descrição</th>
                            <th>Paciente</th>
                            <th>Valor</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>15/01/2024</td>
                            <td>Consulta de Rotina</td>
                            <td>Rex - Maria Silva</td>
                            <td>R$ 150,00</td>
                            <td><span class="status-badge realizada">Pago</span></td>
                        </tr>
                        <tr>
                            <td>14/01/2024</td>
                            <td>Ultrassom Abdominal</td>
                            <td>Luna - João Santos</td>
                            <td>R$ 280,00</td>
                            <td><span class="status-badge agendada">Pendente</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getRelatoriosFinanceirosContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <h4>📊 Relatório Mensal</h4>
                    <p>Resumo financeiro do mês atual</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>💰 Fluxo de Caixa</h4>
                    <p>Entradas e saídas detalhadas</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>📈 Desempenho</h4>
                    <p>Métricas e indicadores</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>
            </div>
        `;
    }

    // ========== MÓDULO ESTOQUE ==========
    getEstoqueContent(submoduleId) {
        const tabContent = {
            'medicamentos': this.getMedicamentosContent(),
            'produtos': this.getProdutosContent(),
            'controle-estoque': this.getControleEstoqueContent()
        };

        return `
            <div class="module-header">
                <h2>📦 Estoque</h2>
                <p>Controle de medicamentos e produtos</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'medicamentos' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('estoque', 'medicamentos')">
                    💊 Medicamentos
                </button>
                <button class="tab-btn ${submoduleId === 'produtos' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('estoque', 'produtos')">
                    🏷️ Produtos
                </button>
                <button class="tab-btn ${submoduleId === 'controle-estoque' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('estoque', 'controle-estoque')">
                    📋 Controle
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['medicamentos']}
        `;
    }

    getMedicamentosContent() {
        return `
            <div class="table-container">
                <div class="table-header">
                    <h3>💊 Medicamentos</h3>
                    <div class="table-actions">
                        <button class="btn btn-primary">➕ Novo Medicamento</button>
                    </div>
                </div>

                <div class="alert-warning">
                    ⚠️ <strong>3 medicamentos com estoque baixo</strong>
                </div>

                <table class="vet-table">
                    <thead>
                        <tr>
                            <th>Medicamento</th>
                            <th>Princípio Ativo</th>
                            <th>Estoque</th>
                            <th>Mínimo</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Antibiótico X</td>
                            <td>Amoxicilina</td>
                            <td>15</td>
                            <td>20</td>
                            <td><span class="status-badge agendada">Baixo</span></td>
                        </tr>
                        <tr>
                            <td>Analgésico Y</td>
                            <td>Carprofeno</td>
                            <td>42</td>
                            <td>15</td>
                            <td><span class="status-badge realizada">Normal</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getProdutosContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <div class="card-icon">🥫</div>
                    <h4>Rações</h4>
                    <p>Estoque de alimentos</p>
                    <div class="card-meta">
                        <div>📦 12 produtos</div>
                        <div>⚠️ 2 com estoque baixo</div>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">🧴</div>
                    <h4>Higiene</h4>
                    <p>Produtos de limpeza</p>
                    <div class="card-meta">
                        <div>📦 8 produtos</div>
                        <div>✅ Estoque normal</div>
                    </div>
                </div>

                <div class="info-card">
                    <div class="card-icon">🎪</div>
                    <h4>Acessórios</h4>
                    <p>Brinquedos e coleiras</p>
                    <div class="card-meta">
                        <div>📦 25 produtos</div>
                        <div>⚠️ 1 com estoque baixo</div>
                    </div>
                </div>
            </div>
        `;
    }

    getControleEstoqueContent() {
        return `
            <div class="module-section">
                <h3>📊 Controle de Estoque</h3>
                <div class="stats-grid-mini">
                    <div class="stat-mini-card">
                        <div class="stat-number">87</div>
                        <div class="stat-label">Itens no Estoque</div>
                    </div>
                    <div class="stat-mini-card">
                        <div class="stat-number">6</div>
                        <div class="stat-label">Itens Baixos</div>
                    </div>
                    <div class="stat-mini-card">
                        <div class="stat-number">R$ 8.420</div>
                        <div class="stat-label">Valor Total</div>
                    </div>
                </div>
            </div>

            <div class="module-section">
                <h3>📈 Movimentações Recentes</h3>
                <div class="movimentacoes-list">
                    <div class="movimentacao-item">
                        <span class="movimentacao-icon">📥</span>
                        <div class="movimentacao-content">
                            <strong>Entrada - Antibiótico X</strong>
                            <span>Compra - 50 unidades</span>
                        </div>
                        <span class="movimentacao-data">15/01</span>
                    </div>
                    <div class="movimentacao-item">
                        <span class="movimentacao-icon">📤</span>
                        <div class="movimentacao-content">
                            <strong>Saída - Analgésico Y</strong>
                            <span>Uso - 2 unidades</span>
                        </div>
                        <span class="movimentacao-data">14/01</span>
                    </div>
                </div>
            </div>
        `;
    }

    // ========== MÓDULO RELATÓRIOS ==========
    getRelatoriosContent(submoduleId) {
        const tabContent = {
            'clinicos': this.getRelatoriosClinicosContent(),
            'financeiros': this.getRelatoriosFinanceirosGeralContent(),
            'operacionais': this.getRelatoriosOperacionaisContent()
        };

        return `
            <div class="module-header">
                <h2>📈 Relatórios</h2>
                <p>Relatórios e analytics do sistema</p>
            </div>
            <div class="tab-navigation">
                <button class="tab-btn ${submoduleId === 'clinicos' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('relatorios', 'clinicos')">
                    🏥 Clínicos
                </button>
                <button class="tab-btn ${submoduleId === 'financeiros' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('relatorios', 'financeiros')">
                    💰 Financeiros
                </button>
                <button class="tab-btn ${submoduleId === 'operacionais' ? 'active' : ''}" 
                        onclick="planetVet.navigateToModule('relatorios', 'operacionais')">
                    ⚙️ Operacionais
                </button>
            </div>
            ${tabContent[submoduleId] || tabContent['clinicos']}
        `;
    }

    getRelatoriosClinicosContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <h4>📋 Relatório de Atendimentos</h4>
                    <p>Consultas e procedimentos realizados</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>🔬 Relatório de Exames</h4>
                    <p>Exames solicitados e resultados</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>💉 Relatório de Vacinação</h4>
                    <p>Cobertura vacinal e aplicações</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>
            </div>
        `;
    }

    getRelatoriosFinanceirosGeralContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <h4>💰 Faturamento Detalhado</h4>
                    <p>Receitas e despesas mensais</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>💳 Fluxo de Caixa</h4>
                    <p>Movimentações financeiras</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>📊 Métricas Financeiras</h4>
                    <p>Indicadores de desempenho</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>
            </div>
        `;
    }

    getRelatoriosOperacionaisContent() {
        return `
            <div class="cards-grid">
                <div class="info-card">
                    <h4>👥 Relatório de Pacientes</h4>
                    <p>Cadastro e evolução de pacientes</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>📦 Relatório de Estoque</h4>
                    <p>Movimentação e controle</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>

                <div class="info-card">
                    <h4>⚙️ Relatório do Sistema</h4>
                    <p>Uso e performance</p>
                    <div class="card-actions">
                        <button class="btn btn-primary">📥 Gerar Relatório</button>
                    </div>
                </div>
            </div>
        `;
    }

    // ========== MÉTODOS AUXILIARES BÁSICOS ==========
    verCalendarioCanino() {
        this.showNotification('Abrindo calendário vacinal canino', 'info');
    }

    verCalendarioFelino() {
        this.showNotification('Abrindo calendário vacinal felino', 'info');
    }

}


// Inicializar sistema
document.addEventListener('DOMContentLoaded', function() {
    window.planetVet = new PlanetVetSystem();
});