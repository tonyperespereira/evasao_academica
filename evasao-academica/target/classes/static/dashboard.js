const API_URL_STUDENTS = '/api/students';

async function carregarAlunosRiscoDashboard() {
    const container = document.getElementById('dashboard-risk-list');
    const loading = document.getElementById('dashboard-loading');

    try {
        const response = await fetch(API_URL_STUDENTS, { headers: { Accept: 'application/json' } });

        if (!response.ok) {
            loading.innerHTML = 'Erro ao carregar dados.';
            return;
        }

        const data = await response.json() ?? [];

        const normalizar = t => (t || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

        const filtrados = data.filter(s => {
            const r = normalizar(s.risk);
            return r === 'alto' || r.startsWith('medio');
        });

        loading.style.display = 'none';
        container.innerHTML = '';

        if (filtrados.length === 0) {
            container.innerHTML = '<p>Nenhum aluno em risco imediato encontrado.</p>';
            return;
        }

        filtrados.slice(0, 5).forEach(student => {
            const perc = student.percentage ? student.percentage + '%' : '';
            const div = document.createElement('div');
            div.className = 'risk-student-card';
            div.innerHTML = `
                <strong>${student.name}</strong><br>
                ${student.course}<br>
                Risco: ${student.risk} (${perc})
            `;
            container.appendChild(div);
        });

    } catch (e) {
        loading.innerHTML = 'Erro ao conectar com a API.';
    }
}

document.addEventListener('DOMContentLoaded', carregarAlunosRiscoDashboard);
