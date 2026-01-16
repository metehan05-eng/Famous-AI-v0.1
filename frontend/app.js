// Famous AI Frontend App
const API_BASE = 'http://localhost:3000';

let currentUser = null;
let authToken = null;

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const mainApp = document.getElementById('main-app');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const famcoinsEl = document.getElementById('famcoins');
const loading = document.getElementById('loading');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Navigation
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    checkAuth();
});

// Setup event listeners
function setupEventListeners() {
    // Login form
    loginForm.addEventListener('submit', handleLogin);

    // Logout
    logoutBtn.addEventListener('click', handleLogout);

    // Navigation
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => switchView(btn.id.replace('nav-', '')));
    });

    // Allocate
    document.getElementById('allocate-btn').addEventListener('click', handleAllocate);
}

// Check if user is authenticated
function checkAuth() {
    const storedUser = localStorage.getItem('famousAI_user');
    const storedToken = localStorage.getItem('famousAI_token');

    if (storedUser && storedToken) {
        currentUser = JSON.parse(storedUser);
        authToken = storedToken;
        showMainApp();
        loadDashboard();
    } else {
        showLogin();
    }
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const displayName = document.getElementById('displayName').value;

    if (!email || !displayName) return;

    showLoading();

    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                idToken: `mock-${email}-${Date.now()}` // Mock token
            })
        });

        const data = await response.json();

        if (response.ok) {
            currentUser = data.user;
            authToken = `mock-${email}-${Date.now()}`;

            // Store in localStorage
            localStorage.setItem('famousAI_user', JSON.stringify(currentUser));
            localStorage.setItem('famousAI_token', authToken);

            showToast('Welcome to Famous AI!', 'success');
            showMainApp();
            loadDashboard();
        } else {
            showToast(data.error || 'Login failed', 'error');
        }
    } catch (error) {
        console.error('Login error:', error);
        showToast('Network error. Please try again.', 'error');
    }

    hideLoading();
}

// Handle logout
function handleLogout() {
    currentUser = null;
    authToken = null;
    localStorage.removeItem('famousAI_user');
    localStorage.removeItem('famousAI_token');
    showLogin();
    showToast('Logged out successfully', 'success');
}

// Show login screen
function showLogin() {
    loginScreen.classList.remove('hidden');
    mainApp.classList.add('hidden');
}

// Show main app
function showMainApp() {
    loginScreen.classList.add('hidden');
    mainApp.classList.remove('hidden');
    updateUI();
}

// Update UI with user data
function updateUI() {
    if (currentUser) {
        famcoinsEl.textContent = currentUser.famCoins;
    }
}

// Switch views
function switchView(viewName) {
    // Update navigation
    navButtons.forEach(btn => {
        btn.classList.remove('active', 'bg-white', 'bg-opacity-20');
    });
    document.getElementById(`nav-${viewName}`).classList.add('active', 'bg-white', 'bg-opacity-20');

    // Show view
    views.forEach(view => view.classList.add('hidden'));
    document.getElementById(`${viewName}-view`).classList.remove('hidden');

    // Load data for view
    switch (viewName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'famous':
            loadFamous();
            break;
        case 'allocate':
            loadAllocate();
            break;
        case 'disclaimer':
            loadDisclaimer();
            break;
    }
}

// Load dashboard
async function loadDashboard() {
    showLoading();

    try {
        const response = await fetch(`${API_BASE}/dashboard`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            displayDashboard(data);
        } else {
            showToast(data.error || 'Failed to load dashboard', 'error');
        }
    } catch (error) {
        console.error('Dashboard error:', error);
        showToast('Network error', 'error');
    }

    hideLoading();
}

// Display dashboard
function displayDashboard(data) {
    // Update FamCoins
    famcoinsEl.textContent = data.user.famCoins;

    // Performance
    const performanceList = document.getElementById('performance-list');
    performanceList.innerHTML = '';

    if (data.performance && data.performance.length > 0) {
        data.performance.forEach(item => {
            const div = document.createElement('div');
            div.className = 'flex justify-between items-center p-3 bg-white bg-opacity-10 rounded-lg';
            div.innerHTML = `
                <div>
                    <div class="font-semibold">${item.name}</div>
                    <div class="text-sm text-gray-300">Allocated: ${item.allocated}</div>
                </div>
                <div class="text-right">
                    <div class="font-bold ${item.gain >= 0 ? 'text-green-400' : 'text-red-400'}">
                        ${item.gain >= 0 ? '+' : ''}${item.gain}
                    </div>
                    <div class="text-sm">Current: ${item.currentValue}</div>
                </div>
            `;
            performanceList.appendChild(div);
        });
    } else {
        performanceList.innerHTML = '<p class="text-gray-400">No allocations yet. Start by allocating FamCoins!</p>';
    }

    // Allocations
    const allocationsList = document.getElementById('allocations-list');
    allocationsList.innerHTML = '';

    if (data.allocations && data.allocations.length > 0) {
        data.allocations.forEach(alloc => {
            const div = document.createElement('div');
            div.className = 'p-3 bg-white bg-opacity-10 rounded-lg';
            div.innerHTML = `
                <div class="font-semibold">${alloc.profileId}</div>
                <div class="text-sm text-gray-300">Amount: ${alloc.allocatedFamCoins} FamCoins</div>
                <div class="text-xs text-gray-400">${new Date(alloc.allocatedAt).toLocaleDateString()}</div>
            `;
            allocationsList.appendChild(div);
        });
    } else {
        allocationsList.innerHTML = '<p class="text-gray-400">No allocations yet.</p>';
    }
}

// Load famous profiles
async function loadFamous() {
    showLoading();

    try {
        const response = await fetch(`${API_BASE}/famous`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            displayFamous(data.profiles);
        } else {
            showToast(data.error || 'Failed to load profiles', 'error');
        }
    } catch (error) {
        console.error('Famous error:', error);
        showToast('Network error', 'error');
    }

    hideLoading();
}

// Display famous profiles
function displayFamous(profiles) {
    const grid = document.getElementById('profiles-grid');
    grid.innerHTML = '';

    profiles.forEach(profile => {
        const card = document.createElement('div');
        card.className = 'bg-white bg-opacity-10 backdrop-blur-lg rounded-xl p-6 hover:bg-opacity-20 transition-all cursor-pointer slide-up';
        card.onclick = () => showProfileDetail(profile);

        card.innerHTML = `
            <div class="flex items-center space-x-4">
                <div class="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl font-bold text-black">
                    ${profile.name.charAt(0)}
                </div>
                <div class="flex-1">
                    <h3 class="text-lg font-bold">${profile.name}</h3>
                    <p class="text-sm text-gray-300 capitalize">${profile.category}</p>
                    <div class="flex items-center mt-2">
                        <div class="flex-1 bg-gray-700 rounded-full h-2">
                            <div class="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full" style="width: ${profile.currentFameScore / 10}%"></div>
                        </div>
                        <span class="ml-2 text-sm font-bold">${profile.currentFameScore}</span>
                    </div>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Show profile detail (simple modal or alert for now)
function showProfileDetail(profile) {
    alert(`${profile.name}\n\nCategory: ${profile.category}\nFame Score: ${profile.currentFameScore}\n\n${profile.description}`);
}

// Load allocate view
async function loadAllocate() {
    const select = document.getElementById('profile-select');
    select.innerHTML = '<option value="">Choose a famous person...</option>';

    try {
        const response = await fetch(`${API_BASE}/famous`, {
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });

        const data = await response.json();

        if (response.ok) {
            data.profiles.forEach(profile => {
                const option = document.createElement('option');
                option.value = profile.id;
                option.textContent = `${profile.name} (${profile.category})`;
                select.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Load allocate error:', error);
    }
}

// Handle allocate
async function handleAllocate() {
    const profileId = document.getElementById('profile-select').value;
    const amount = parseInt(document.getElementById('allocate-amount').value);

    if (!profileId || !amount || amount < 1) {
        showToast('Please select a profile and enter a valid amount', 'error');
        return;
    }

    if (amount > currentUser.famCoins) {
        showToast('Insufficient FamCoins', 'error');
        return;
    }

    showLoading();

    try {
        const response = await fetch(`${API_BASE}/allocate`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ profileId, amount })
        });

        const data = await response.json();

        if (response.ok) {
            currentUser.famCoins = data.remainingFamCoins;
            localStorage.setItem('famousAI_user', JSON.stringify(currentUser));
            updateUI();
            showToast('FamCoins allocated successfully!', 'success');
            document.getElementById('allocate-amount').value = '';
            loadDashboard(); // Refresh dashboard
        } else {
            showToast(data.error || 'Allocation failed', 'error');
        }
    } catch (error) {
        console.error('Allocate error:', error);
        showToast('Network error', 'error');
    }

    hideLoading();
}

// Load disclaimer
async function loadDisclaimer() {
    try {
        const response = await fetch(`${API_BASE}/disclaimer`);
        const data = await response.json();

        if (response.ok) {
            document.getElementById('disclaimer-content').innerHTML = `
                <h3 class="text-xl font-bold mb-4">${data.title}</h3>
                <div class="text-sm leading-relaxed whitespace-pre-line">${data.content}</div>
            `;
        }
    } catch (error) {
        console.error('Disclaimer error:', error);
    }
}

// Utility functions
function showLoading() {
    loading.classList.remove('hidden');
}

function hideLoading() {
    loading.classList.add('hidden');
}

function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `fixed bottom-4 right-4 px-4 py-2 rounded-lg shadow-lg transform transition-transform duration-300 text-white ${
        type === 'success' ? 'bg-green-600' : 'bg-red-600'
    }`;
    toast.classList.remove('hidden', 'translate-y-full');

    setTimeout(() => {
        toast.classList.add('translate-y-full');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 3000);
}