// CHO Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();

    // Set up event listeners
    setupEventListeners();

    // Update datetime
    updateDateTime();

    // Initialize charts
    initializeCharts();

    // Start health tips carousel
    startHealthTipsCarousel();
});

function initializeDashboard() {
    // Check for dark mode preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        document.getElementById('dark-mode-toggle').innerHTML = '<i class="fas fa-sun"></i>';
    }

    // Load notifications
    loadNotifications();

    // Load activities
    loadActivities();
}

function setupEventListeners() {
    // Dark mode toggle
    document.getElementById('dark-mode-toggle').addEventListener('click', toggleDarkMode);

    // Notification button
    document.getElementById('notification-btn').addEventListener('click', toggleNotifications);

    // Dismiss notification buttons
    document.querySelectorAll('.dismiss-btn').forEach(btn => {
        btn.addEventListener('click', dismissNotification);
    });

    // Search functionality
    document.getElementById('search-btn').addEventListener('click', performSearch);
    document.getElementById('search-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Activity filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', filterActivities);
    });

    // Action buttons
    document.getElementById('add-barangay-btn').addEventListener('click', openAddBarangayModal);
    document.getElementById('import-data-btn').addEventListener('click', openImportDataModal);
    document.getElementById('send-alert-btn').addEventListener('click', openSendAlertModal);
    document.getElementById('generate-report-btn').addEventListener('click', openGenerateReportModal);

    // Modal close
    document.getElementById('close-modal').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Health tips carousel
    document.getElementById('prev-tip').addEventListener('click', previousTip);
    document.getElementById('next-tip').addEventListener('click', nextTip);

    // Card interactions
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', expandCard);
    });
}

function toggleDarkMode() {
    const body = document.body;
    const toggleBtn = document.getElementById('dark-mode-toggle');

    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');

    toggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('darkMode', isDark);
}

function toggleNotifications() {
    const dropdown = document.getElementById('notification-dropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}

function dismissNotification(e) {
    e.stopPropagation();
    const notificationItem = e.target.closest('.notification-item');
    notificationItem.remove();

    // Update notification badge
    updateNotificationBadge();

    // Hide dropdown if no notifications left
    const dropdown = document.getElementById('notification-dropdown');
    if (dropdown.children.length === 0) {
        dropdown.style.display = 'none';
    }
}

function updateNotificationBadge() {
    const badge = document.querySelector('.notification-badge');
    const notificationCount = document.querySelectorAll('.notification-item').length;

    if (notificationCount > 0) {
        badge.textContent = notificationCount;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
}

function performSearch() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const activities = document.querySelectorAll('#activities-list li');

    activities.forEach(activity => {
        const text = activity.textContent.toLowerCase();
        activity.style.display = text.includes(query) ? 'flex' : 'none';
    });
}

function filterActivities(e) {
    const filter = e.target.dataset.filter;
    const activities = document.querySelectorAll('#activities-list li');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Filter activities
    activities.forEach(activity => {
        if (filter === 'all' || activity.dataset.category === filter) {
            activity.style.display = 'flex';
        } else {
            activity.style.display = 'none';
        }
    });
}

function updateDateTime() {
    const datetimeElement = document.getElementById('datetime');
    const now = new Date();

    const options = {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };

    datetimeElement.textContent = now.toLocaleDateString('en-US', options);

    // Update every minute
    setTimeout(updateDateTime, 60000);
}

function initializeCharts() {
    // Coverage Chart with interactivity
    const coverageCtx = document.getElementById('coverage-chart').getContext('2d');
    const coverageChart = new Chart(coverageCtx, {
        type: 'bar',
        data: {
            labels: ['Zone A', 'Zone B', 'Zone C'],
            datasets: [{
                label: 'Health Coverage (%)',
                data: [96, 89, 92],
                backgroundColor: [
                    'rgba(2, 44, 67, 0.8)',
                    'rgba(17, 81, 115, 0.8)',
                    'rgba(2, 44, 67, 0.6)'
                ],
                borderColor: [
                    'rgba(2, 44, 67, 1)',
                    'rgba(17, 81, 115, 1)',
                    'rgba(2, 44, 67, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const zone = ['Zone A', 'Zone B', 'Zone C'][index];
                    showZoneDetails(zone);
                }
            },
            plugins: {
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            return `Click for ${context.label} details`;
                        }
                    }
                }
            }
        }
    });

    // Disease Chart with interactivity
    const diseaseCtx = document.getElementById('disease-chart').getContext('2d');
    const diseaseChart = new Chart(diseaseCtx, {
        type: 'doughnut',
        data: {
            labels: ['COVID-19', 'Dengue', 'Tuberculosis'],
            datasets: [{
                data: [12, 8, 15],
                backgroundColor: [
                    'rgba(231, 76, 60, 0.8)',
                    'rgba(230, 126, 34, 0.8)',
                    'rgba(52, 152, 219, 0.8)'
                ],
                borderColor: [
                    'rgba(231, 76, 60, 1)',
                    'rgba(230, 126, 34, 1)',
                    'rgba(52, 152, 219, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                },
                tooltip: {
                    callbacks: {
                        afterLabel: function(context) {
                            return `Click for ${context.label} details`;
                        }
                    }
                }
            },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    const index = elements[0].index;
                    const disease = ['COVID-19', 'Dengue', 'Tuberculosis'][index];
                    showDiseaseDetails(disease);
                }
            }
        }
    });

    // Simulate live data updates
    setInterval(() => {
        updateChartData(coverageChart, diseaseChart);
    }, 30000); // Update every 30 seconds
}

function showZoneDetails(zone) {
    openModal(`${zone} Details`, `
        <div class="zone-details">
            <h4>Health Coverage Statistics</h4>
            <p><strong>Zone:</strong> ${zone}</p>
            <p><strong>Population:</strong> ${Math.floor(Math.random() * 50000) + 20000}</p>
            <p><strong>Health Facilities:</strong> ${Math.floor(Math.random() * 10) + 5}</p>
            <p><strong>Vaccination Rate:</strong> ${Math.floor(Math.random() * 20) + 80}%</p>
            <button class="btn-secondary" onclick="viewZoneMap('${zone}')">View Map</button>
        </div>
    `);
}

function showDiseaseDetails(disease) {
    openModal(`${disease} Surveillance`, `
        <div class="disease-details">
            <h4>Disease Monitoring Data</h4>
            <p><strong>Disease:</strong> ${disease}</p>
            <p><strong>Active Cases:</strong> ${Math.floor(Math.random() * 50) + 10}</p>
            <p><strong>Recovery Rate:</strong> ${Math.floor(Math.random() * 30) + 70}%</p>
            <p><strong>Risk Level:</strong> ${['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]}</p>
            <button class="btn-secondary" onclick="generateDiseaseReport('${disease}')">Generate Report</button>
        </div>
    `);
}

function viewZoneMap(zone) {
    alert(`Opening map for ${zone}...`);
    // In a real app, this would open a map modal or navigate to a map page
}

function generateDiseaseReport(disease) {
    alert(`Generating ${disease} surveillance report...`);
    setTimeout(() => {
        alert('Report generated and downloaded!');
        closeModal();
    }, 2000);
}

function updateChartData(coverageChart, diseaseChart) {
    // Simulate data updates
    const newCoverageData = coverageChart.data.datasets[0].data.map(val => val + (Math.random() - 0.5) * 2);
    const newDiseaseData = diseaseChart.data.datasets[0].data.map(val => Math.max(0, val + Math.floor(Math.random() * 3 - 1)));

    coverageChart.data.datasets[0].data = newCoverageData;
    diseaseChart.data.datasets[0].data = newDiseaseData;

    coverageChart.update();
    diseaseChart.update();

    // Update card values
    updateCardValues(newCoverageData, newDiseaseData);
}

function updateCardValues(coverageData, diseaseData) {
    const cards = document.querySelectorAll('.card p');
    if (cards.length >= 4) {
        cards[0].textContent = Math.floor(coverageData.reduce((a, b) => a + b, 0) / coverageData.length);
        cards[1].textContent = Math.floor(Math.random() * 10000) + 50000;
        cards[2].textContent = diseaseData.reduce((a, b) => a + b, 0);
        cards[3].textContent = Math.floor(Math.random() * 500) + 200;
    }
}

let currentTipIndex = 0;
const tips = document.querySelectorAll('.tip');

function startHealthTipsCarousel() {
    showTip(currentTipIndex);
    setInterval(nextTip, 5000); // Change tip every 5 seconds
}

function showTip(index) {
    tips.forEach((tip, i) => {
        tip.classList.toggle('active', i === index);
    });
}

function nextTip() {
    currentTipIndex = (currentTipIndex + 1) % tips.length;
    showTip(currentTipIndex);
}

function previousTip() {
    currentTipIndex = (currentTipIndex - 1 + tips.length) % tips.length;
    showTip(currentTipIndex);
}

function expandCard(e) {
    const card = e.currentTarget;
    card.classList.toggle('expanded');

    // Add interactive details on expansion
    if (card.classList.contains('expanded')) {
        const details = document.createElement('div');
        details.className = 'card-details';
        details.innerHTML = `
            <p><strong>Details:</strong> This metric shows real-time data from the city's health monitoring system.</p>
            <button class="detail-btn" onclick="viewMoreDetails('${card.querySelector('h2').textContent}')">View More</button>
        `;
        card.appendChild(details);
    } else {
        const details = card.querySelector('.card-details');
        if (details) details.remove();
    }
}

function viewMoreDetails(metric) {
    openModal(`Detailed ${metric}`, `
        <div class="detailed-metrics">
            <h4>Historical Data</h4>
            <canvas id="detail-chart" width="400" height="200"></canvas>
            <p>This section provides in-depth analysis of the ${metric.toLowerCase()} metric over time.</p>
            <button class="btn-secondary" onclick="exportData('${metric}')">Export Data</button>
        </div>
    `);
}

function exportData(metric) {
    alert(`Exporting ${metric} data...`);
    // Simulate export
    setTimeout(() => {
        alert('Data exported successfully!');
        closeModal();
    }, 2000);
}

function openAddBarangayModal() {
    openModal('Add New Barangay', `
        <form id="add-barangay-form">
            <div class="form-group">
                <label for="barangay-name">Barangay Name:</label>
                <input type="text" id="barangay-name" required>
            </div>
            <div class="form-group">
                <label for="barangay-zone">Zone:</label>
                <select id="barangay-zone" required>
                    <option value="">Select Zone</option>
                    <option value="A">Zone A</option>
                    <option value="B">Zone B</option>
                    <option value="C">Zone C</option>
                </select>
            </div>
            <div class="form-group">
                <label for="barangay-population">Population:</label>
                <input type="number" id="barangay-population" required>
            </div>
            <button type="submit" class="btn-primary">Add Barangay</button>
        </form>
    `);

    document.getElementById('add-barangay-form').addEventListener('submit', function(e) {
        e.preventDefault();
        // Add logic to submit form data
        alert('Barangay added successfully!');
        closeModal();
    });
}

function openImportDataModal() {
    openModal('Import Health Data', `
        <div class="import-options">
            <div class="import-option">
                <i class="fas fa-file-excel"></i>
                <h4>Excel File</h4>
                <p>Import data from Excel spreadsheet</p>
                <input type="file" accept=".xlsx,.xls" id="excel-file">
            </div>
            <div class="import-option">
                <i class="fas fa-file-csv"></i>
                <h4>CSV File</h4>
                <p>Import data from CSV file</p>
                <input type="file" accept=".csv" id="csv-file">
            </div>
            <div class="import-option">
                <i class="fas fa-database"></i>
                <h4>Database</h4>
                <p>Import from external database</p>
                <button class="btn-secondary">Connect Database</button>
            </div>
        </div>
        <div class="import-progress" style="display: none;">
            <div class="progress-bar">
                <div class="progress-fill" id="progress-fill"></div>
            </div>
            <p id="progress-text">Importing data...</p>
        </div>
    `);
}

function openSendAlertModal() {
    openModal('Send Health Alert', `
        <form id="send-alert-form">
            <div class="form-group">
                <label for="alert-type">Alert Type:</label>
                <select id="alert-type" required>
                    <option value="">Select Alert Type</option>
                    <option value="health">Health Emergency</option>
                    <option value="disease">Disease Outbreak</option>
                    <option value="vaccination">Vaccination Campaign</option>
                    <option value="general">General Alert</option>
                </select>
            </div>
            <div class="form-group">
                <label for="alert-priority">Priority:</label>
                <select id="alert-priority" required>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                </select>
            </div>
            <div class="form-group">
                <label for="alert-message">Message:</label>
                <textarea id="alert-message" rows="4" required></textarea>
            </div>
            <div class="form-group">
                <label for="target-barangays">Target Barangays:</label>
                <div class="checkbox-group">
                    <label><input type="checkbox" value="all"> All Barangays</label>
                    <label><input type="checkbox" value="zone-a"> Zone A</label>
                    <label><input type="checkbox" value="zone-b"> Zone B</label>
                    <label><input type="checkbox" value="zone-c"> Zone C</label>
                </div>
            </div>
            <button type="submit" class="btn-primary">Send Alert</button>
        </form>
    `);

    document.getElementById('send-alert-form').addEventListener('submit', function(e) {
        e.preventDefault();
        // Add logic to send alert
        alert('Alert sent successfully!');
        closeModal();
    });
}

function openGenerateReportModal() {
    openModal('Generate Health Reports', `
        <div class="report-options">
            <div class="report-option">
                <i class="fas fa-chart-bar"></i>
                <h4>Monthly Health Report</h4>
                <p>Comprehensive monthly health statistics</p>
                <button class="btn-secondary" onclick="generateReport('monthly')">Generate</button>
            </div>
            <div class="report-option">
                <i class="fas fa-virus"></i>
                <h4>Disease Surveillance Report</h4>
                <p>Detailed disease monitoring data</p>
                <button class="btn-secondary" onclick="generateReport('disease')">Generate</button>
            </div>
            <div class="report-option">
                <i class="fas fa-users"></i>
                <h4>Population Health Report</h4>
                <p>Health coverage and demographics</p>
                <button class="btn-secondary" onclick="generateReport('population')">Generate</button>
            </div>
            <div class="report-option">
                <i class="fas fa-brain"></i>
                <h4>AI Insights Report</h4>
                <p>AI-generated health intelligence</p>
                <button class="btn-secondary" onclick="generateReport('ai')">Generate</button>
            </div>
        </div>
        <div class="report-status" id="report-status" style="display: none;">
            <div class="loading"></div>
            <p>Generating report...</p>
        </div>
    `);
}

function openModal(title, content) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    document.getElementById('modal-overlay').classList.add('show');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('show');
}

function generateReport(type) {
    const statusDiv = document.getElementById('report-status');
    statusDiv.style.display = 'block';

    // Simulate report generation
    setTimeout(() => {
        statusDiv.innerHTML = '<i class="fas fa-check-circle" style="color: green;"></i><p>Report generated successfully!</p>';
        setTimeout(() => {
            closeModal();
        }, 2000);
    }, 3000);
}

function loadNotifications() {
    // This would typically load from an API
    // For demo purposes, notifications are already in the HTML
    updateNotificationBadge();
}

function loadActivities() {
    // This would typically load from an API
    // For demo purposes, activities are already in the HTML
}

// Utility functions
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Export functions for potential use in other scripts
window.CHODashboard = {
    openAddBarangayModal,
    openImportDataModal,
    openSendAlertModal,
    openGenerateReportModal,
    closeModal,
    toggleDarkMode
};
