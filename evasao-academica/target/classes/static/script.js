const API_URL_STUDENTS = '/api/students';

async function carregarAlunos() {
    try {
        const response = await fetch(API_URL_STUDENTS, {
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
            throw new Error('Erro ao buscar alunos: ' + response.status + ' ' + response.statusText);
        }

        const data = await response.json() ?? [];

        const tbody = document.getElementById('students-table-body');
        if (tbody) {
            tbody.innerHTML = '';
            data.forEach(student => {
                const percRaw = (student.percentage ?? '').toString();
                const perc = percRaw.includes('%') ? percRaw : percRaw + '%';

                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${student.id ?? ''}</td>
                    <td>${student.name ?? ''}</td>
                    <td>${student.course ?? ''}</td>
                    <td>${student.risk ?? ''}</td>
                    <td>${perc}</td>
                    <td>${student.reason || ''}</td>
                    <td>${student.mentor || ''}</td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (err) {
        console.error('Erro ao carregar alunos da API:', err);
        const errorSpan = document.getElementById('students-error');
        if (errorSpan) {
            errorSpan.textContent = 'Erro ao carregar alunos da API.';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    carregarAlunos();
});
