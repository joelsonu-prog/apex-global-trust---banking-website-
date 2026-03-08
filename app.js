/**
 * Apex Global Core logic
 */
const MOCK_DATA = {
    user: { name: "Alin Devis", balance: 124502000.82 },
    movements: [
        { title: "Art Acquisition: Sotheby's London", date: "March 14, 2024", amount: -12400000, type: "Private Asset" },
        { title: "Venture Capital: Starlink Alpha", date: "March 10, 2024", amount: -45000000, type: "Series B Stake" },
        { title: "Dividend Credit: BlackRock ESG", date: "March 05, 2024", amount: 852000.50, type: "Indices" },
        { title: "Global Wire: Zurich Hub", date: "Feb 28, 2024", amount: -250000, type: "Liquidity" }
    ]
};
document.addEventListener('DOMContentLoaded', () => {
    // Nav Scroll
    const nav = document.getElementById('navbar');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) nav.classList.add('nav-scrolled');
            else nav.classList.remove('nav-scrolled');
        });
    }
    // Login
    const loginForm = document.getElementById('login-entry');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('apex_user', JSON.stringify(MOCK_DATA.user));
            window.location.href = 'dashboard.html';
        });
    }
    // Dashboard Data
    const movementList = document.getElementById('movement-list');
    if (movementList) {
        renderMovements();
    }
});
function renderMovements() {
    const list = document.getElementById('movement-list');
    if (!list) return;
    list.innerHTML = MOCK_DATA.movements.map(m => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 25px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
            <div>
                <p style="font-weight: 700; font-size: 1.1rem; margin-bottom: 5px;">${m.title}</p>
                <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1px;">${m.date} • ${m.type}</p>
            </div>
            <p class="serif" style="font-size: 1.5rem; color: ${m.amount < 0 ? '#fff' : '#4ade80'}">
                ${m.amount < 0 ? '-' : '+'}$${Math.abs(m.amount).toLocaleString()}
            </p>
        </div>
    `).join('');
}
