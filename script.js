const mockData = {
    metrics: {
        '7': {
            uptime: { value: 99.9, trend: '+0.2%', positive: true, history: [99.8, 99.9, 99.7, 100, 99.9, 100, 99.9] },
            latency: { value: 142, trend: '-8ms', positive: true, history: [155, 148, 145, 140, 138, 135, 142] },
            errors: { value: 0.12, trend: '-0.05%', positive: true, history: [0.18, 0.15, 0.14, 0.13, 0.11, 0.10, 0.12] },
            deploys: { value: 47, trend: '+12', positive: true, history: [5, 8, 6, 9, 7, 6, 6] }
        },
        '30': {
            uptime: { value: 99.8, trend: '+0.1%', positive: true, history: [99.7, 99.8, 99.6, 99.9, 99.8, 99.7, 99.8] },
            latency: { value: 156, trend: '+12ms', positive: false, history: [142, 148, 152, 155, 158, 160, 156] },
            errors: { value: 0.18, trend: '+0.03%', positive: false, history: [0.14, 0.15, 0.16, 0.17, 0.19, 0.20, 0.18] },
            deploys: { value: 189, trend: '+34', positive: true, history: [25, 28, 30, 27, 32, 24, 23] }
        },
        '90': {
            uptime: { value: 99.7, trend: '-0.1%', positive: false, history: [99.8, 99.7, 99.6, 99.8, 99.7, 99.6, 99.7] },
            latency: { value: 168, trend: '+24ms', positive: false, history: [145, 152, 158, 162, 165, 170, 168] },
            errors: { value: 0.21, trend: '+0.06%', positive: false, history: [0.15, 0.17, 0.18, 0.19, 0.20, 0.22, 0.21] },
            deploys: { value: 542, trend: '+89', positive: true, history: [55, 62, 58, 65, 70, 68, 64] }
        }
    },
    
    performance: {
        '7': {
            labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
            latency: [145, 138, 142, 150, 148, 135, 142],
            uptime: [99.9, 100, 99.8, 99.9, 100, 100, 99.9]
        },
        '30': {
            labels: Array.from({length: 30}, (_, i) => `Dia ${i + 1}`),
            latency: Array.from({length: 30}, () => 140 + Math.random() * 40),
            uptime: Array.from({length: 30}, () => 99.5 + Math.random() * 0.5)
        },
        '90': {
            labels: Array.from({length: 12}, (_, i) => `Sem ${i + 1}`),
            latency: Array.from({length: 12}, () => 150 + Math.random() * 50),
            uptime: Array.from({length: 12}, () => 99.3 + Math.random() * 0.7)
        }
    },
    
    errors: {
        '7': {
            labels: ['404', '500', '503', 'Timeout'],
            values: [45, 23, 12, 8]
        },
        '30': {
            labels: ['404', '500', '503', 'Timeout', '401', '403'],
            values: [156, 89, 45, 34, 23, 12]
        },
        '90': {
            labels: ['404', '500', '503', 'Timeout', '401', '403', '429'],
            values: [423, 234, 156, 98, 67, 45, 23]
        }
    },
    
    activities: [
        {
            type: 'deploy',
            title: 'Deploy realizado em produção',
            time: 'Há 2 horas',
            icon: 'fa-rocket'
        },
        {
            type: 'error',
            title: 'Erro 500 detectado na API /users',
            time: 'Há 4 horas',
            icon: 'fa-exclamation-circle'
        },
        {
            type: 'update',
            title: 'Atualização de dependências concluída',
            time: 'Há 6 horas',
            icon: 'fa-sync'
        },
        {
            type: 'deploy',
            title: 'Deploy realizado em staging',
            time: 'Há 8 horas',
            icon: 'fa-rocket'
        },
        {
            type: 'error',
            title: 'Timeout na conexão com banco de dados',
            time: 'Há 12 horas',
            icon: 'fa-exclamation-circle'
        }
    ]
};

let currentPeriod = '7';
let performanceChart = null;
let errorsChart = null;

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function updateThemeButton(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = 'Modo Claro';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Modo Escuro';
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
    
    updateCharts();
}

function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    const isDecimal = end % 1 !== 0;
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = start + (end - start) * easeOut;
        
        element.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function updateMetrics() {
    const metrics = mockData.metrics[currentPeriod];
    const cards = document.querySelectorAll('.metric-card');
    
    cards.forEach(card => {
        const metricType = card.dataset.metric;
        const metricData = metrics[metricType];
        const valueElement = card.querySelector('.metric-value');
        const trendElement = card.querySelector('.metric-trend');
        
        valueElement.dataset.target = metricData.value;
        const targetValue = parseFloat(valueElement.dataset.target);
        animateValue(valueElement, 0, targetValue, 1000);
        
        trendElement.className = `metric-trend ${metricData.positive ? 'positive' : 'negative'}`;
        trendElement.querySelector('span').textContent = metricData.trend;
        
        const icon = trendElement.querySelector('i');
        if (metricData.positive) {
            icon.className = metricType === 'latency' || metricType === 'errors' 
                ? 'fas fa-arrow-down' 
                : 'fas fa-arrow-up';
        } else {
            icon.className = metricType === 'latency' || metricType === 'errors' 
                ? 'fas fa-arrow-up' 
                : 'fas fa-arrow-down';
        }
    });
}

function createPerformanceChart() {
    const ctx = document.getElementById('performanceChart').getContext('2d');
    const data = mockData.performance[currentPeriod];
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (performanceChart) {
        performanceChart.destroy();
    }
    
    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [
                {
                    label: 'Latência (ms)',
                    data: data.latency,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y'
                },
                {
                    label: 'Uptime (%)',
                    data: data.uptime,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: isDark ? '#1e293b' : '#ffffff',
                    titleColor: isDark ? '#f1f5f9' : '#111827',
                    bodyColor: isDark ? '#cbd5e1' : '#6b7280',
                    borderColor: isDark ? '#334155' : '#e5e7eb',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    grid: {
                        color: isDark ? '#334155' : '#e5e7eb'
                    },
                    ticks: {
                        color: isDark ? '#cbd5e1' : '#6b7280'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    grid: {
                        color: isDark ? '#334155' : '#e5e7eb'
                    },
                    ticks: {
                        color: isDark ? '#cbd5e1' : '#6b7280',
                        callback: value => value + 'ms'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    },
                    ticks: {
                        color: isDark ? '#cbd5e1' : '#6b7280',
                        callback: value => value + '%'
                    },
                    min: 99,
                    max: 100
                }
            }
        }
    });
}

function createErrorsChart() {
    const ctx = document.getElementById('errorsChart').getContext('2d');
    const data = mockData.errors[currentPeriod];
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (errorsChart) {
        errorsChart.destroy();
    }
    
    errorsChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.values,
                backgroundColor: [
                    '#6366f1',
                    '#ef4444',
                    '#f59e0b',
                    '#10b981',
                    '#8b5cf6',
                    '#ec4899',
                    '#14b8a6'
                ],
                borderColor: isDark ? '#1e293b' : '#ffffff',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: isDark ? '#cbd5e1' : '#6b7280',
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? '#1e293b' : '#ffffff',
                    titleColor: isDark ? '#f1f5f9' : '#111827',
                    bodyColor: isDark ? '#cbd5e1' : '#6b7280',
                    borderColor: isDark ? '#334155' : '#e5e7eb',
                    borderWidth: 1,
                    padding: 12
                }
            }
        }
    });
}

function updateCharts() {
    createPerformanceChart();
    createErrorsChart();
}

function renderActivities() {
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '';
    
    mockData.activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        
        activityElement.innerHTML = `
            <div class="activity-icon ${activity.type}">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        
        activityList.appendChild(activityElement);
    });
}

function showMetricModal(metricType) {
    const modal = document.getElementById('metricModal');
    const overlay = document.getElementById('modalOverlay');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    
    const metricNames = {
        uptime: 'Uptime',
        latency: 'Latência Média',
        errors: 'Taxa de Erros',
        deploys: 'Deploys'
    };
    
    const metrics = mockData.metrics[currentPeriod];
    const metricData = metrics[metricType];
    
    title.textContent = `Detalhes: ${metricNames[metricType]}`;
    
    const sparklineId = `sparkline-${metricType}`;
    
    body.innerHTML = `
        <div class="modal-stat">
            <span class="modal-stat-label">Valor Atual</span>
            <span class="modal-stat-value">${metricData.value}</span>
        </div>
        <div class="modal-stat">
            <span class="modal-stat-label">Tendência</span>
            <span class="modal-stat-value">${metricData.trend}</span>
        </div>
        <div class="modal-stat">
            <span class="modal-stat-label">Período</span>
            <span class="modal-stat-value">Últimos ${currentPeriod} dias</span>
        </div>
        <div class="modal-stat">
            <span class="modal-stat-label">Status</span>
            <span class="modal-stat-value">${metricData.positive ? 'Positivo' : 'Atenção'}</span>
        </div>
        <div class="modal-chart-container">
            <div class="modal-chart-title">Últimos 7 registros</div>
            <div class="modal-mini-chart">
                <canvas id="${sparklineId}"></canvas>
            </div>
        </div>
    `;
    
    overlay.classList.add('active');
    
    setTimeout(() => {
        createSparkline(sparklineId, metricData.history, metricType);
    }, 100);
}

function createSparkline(canvasId, data, metricType) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;
    
    const colors = {
        uptime: '#10b981',
        latency: '#6366f1',
        errors: '#ef4444',
        deploys: '#f59e0b'
    };
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map((_, i) => i + 1),
            datasets: [{
                data: data,
                borderColor: colors[metricType],
                backgroundColor: colors[metricType] + '20',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 3,
                pointBackgroundColor: colors[metricType]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 8,
                    displayColors: false
                }
            },
            scales: {
                x: { display: false },
                y: { display: false }
            }
        }
    });
}

function closeModal() {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('active');
}

function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const icons = {
        success: 'fa-check',
        info: 'fa-info'
    };
    
    toast.innerHTML = `
        <div class="toast-icon ${type}">
            <i class="fas ${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function setupEventListeners() {
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentPeriod = e.target.dataset.period;
            
            updateMetrics();
            updateCharts();
            
            showToast('info', 'Período alterado', `Exibindo dados dos últimos ${currentPeriod} dias`);
        });
    });
    
    document.querySelectorAll('.metric-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.addEventListener('click', () => {
            showMetricModal(card.dataset.metric);
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showMetricModal(card.dataset.metric);
            }
        });
    });
    
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target.id === 'modalOverlay') {
            closeModal();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    menuToggle.addEventListener('click', () => {
        sidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
    });
    
    const closeSidebar = () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    };
    
    sidebarToggle.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
    
    document.getElementById('refreshBtn').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        btn.classList.add('spinning');
        
        setTimeout(() => {
            btn.classList.remove('spinning');
            updateMetrics();
            updateCharts();
            showToast('success', 'Dados atualizados', 'As métricas foram atualizadas com sucesso');
        }, 1000);
    });
    
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');
        });
    });
}

function init() {
    initTheme();
    updateMetrics();
    updateCharts();
    renderActivities();
    setupEventListeners();
}

document.addEventListener('DOMContentLoaded', init);
