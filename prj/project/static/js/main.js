/**
 * SAFERIDE - AI Women Safety Monitoring System
 * Main JavaScript File
 *
 * This file handles:
 * 1. Real-time emotion updates from backend
 * 2. Alert display and management
 * 3. Bus route display
 * 4. Police station mapping
 * 5. System statistics
 */

// ========================================
// GLOBAL VARIABLES
// ========================================

let detectionCount = 0;
let alertCount = 0;
let startTime = Date.now();
let map;
let markers = [];

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚍 Saferide System Initialized');

    // Start all monitoring functions
    updateEmotionStatus();
    loadBusRoutes();
    loadPoliceStations();
    updateUptime();
    loadRecentAlerts();

    // Set up event listeners
    setupEventListeners();

    // Initialize Google Map
    initMap();
});

// ========================================
// EVENT LISTENERS
// ========================================

function setupEventListeners() {
    // Bus selection change
    const busSelect = document.getElementById('busSelect');
    if (busSelect) {
        busSelect.addEventListener('change', function() {
            const busId = this.value;
            changeBus(busId);
        });
    }

    // Reset alert button
    const resetButton = document.getElementById('resetAlert');
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            resetAlert();
        });
    }
}

// ========================================
// EMOTION DETECTION UPDATES
// ========================================

/**
 * Fetch and update emotion status from backend
 * Runs every 500ms for real-time updates
 */
function updateEmotionStatus() {
    fetch('/api/emotion')
        .then(response => response.json())
        .then(data => {
            // Update emotion text
            const emotionElement = document.getElementById('currentEmotion');
            if (emotionElement) {
                emotionElement.textContent = data.emotion.toUpperCase();

                // Change color based on emotion
                if (['fear', 'sad', 'angry'].includes(data.emotion)) {
                    emotionElement.style.color = '#dc2626'; // Red for distress
                } else if (data.emotion === 'happy') {
                    emotionElement.style.color = '#16a34a'; // Green for happy
                } else {
                    emotionElement.style.color = '#1e3a8a'; // Blue for neutral
                }
            }

            // Update confidence bar
            const confidenceBar = document.getElementById('confidenceBar');
            const confidenceText = document.getElementById('confidenceText');
            if (confidenceBar && confidenceText) {
                const confidence = Math.round(data.confidence);
                confidenceBar.style.width = confidence + '%';
                confidenceText.textContent = confidence + '%';

                // Change progress bar color based on confidence
                if (confidence > 70) {
                    confidenceBar.className = 'progress-bar bg-success';
                } else if (confidence > 40) {
                    confidenceBar.className = 'progress-bar bg-warning';
                } else {
                    confidenceBar.className = 'progress-bar bg-danger';
                }
            }

            // Update alert status
            const alertStatus = document.getElementById('alertStatus');
            if (data.alert_triggered && alertStatus) {
                alertStatus.innerHTML = '<i class="fas fa-exclamation-triangle me-2"></i><span>ALERT TRIGGERED!</span>';
                alertStatus.style.background = 'rgba(239, 68, 68, 0.9)';
                alertStatus.style.animation = 'pulse 1s infinite';

                // Reload alerts list
                loadRecentAlerts();
                alertCount++;
                updateStats();
            }

            // Increment detection count
            detectionCount++;
            updateStats();
        })
        .catch(error => {
            console.error('Error fetching emotion data:', error);
        });

    // Run this function every 500ms for real-time updates
    setTimeout(updateEmotionStatus, 500);
}

// ========================================
// BUS ROUTES
// ========================================

/**
 * Load and display bus routes from database
 */
function loadBusRoutes() {
    fetch('/api/bus_routes')
        .then(response => response.json())
        .then(data => {
            const tableBody = document.getElementById('routesTable');
            if (!tableBody) return;

            if (data.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No routes available</td></tr>';
                return;
            }

            // Build table rows
            let html = '';
            data.forEach(route => {
                html += `
                    <tr>
                        <td><strong>${route.bus_id}</strong></td>
                        <td>${route.route_name}</td>
                        <td><i class="fas fa-map-marker-alt text-success me-2"></i>${route.start_point}</td>
                        <td><i class="fas fa-flag-checkered text-danger me-2"></i>${route.end_point}</td>
                        <td><i class="fas fa-phone text-primary me-2"></i>${route.conductor_phone}</td>
                        <td><span class="badge bg-success">${route.status}</span></td>
                    </tr>
                `;
            });

            tableBody.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading bus routes:', error);
        });
}

/**
 * Change current bus
 */
function changeBus(busId) {
    fetch('/api/set_bus', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ bus_id: busId })
    })
    .then(response => response.json())
    .then(data => {
        console.log('Bus changed to:', data.bus_id);
        showNotification('Bus changed to ' + data.bus_id, 'success');
    })
    .catch(error => {
        console.error('Error changing bus:', error);
        showNotification('Error changing bus', 'danger');
    });
}

// ========================================
// POLICE STATIONS & MAP
// ========================================

/**
 * Initialize Google Map
 */
function initMap() {
    // Default location (San Francisco for demo)
    const defaultLocation = { lat: 37.7749, lng: -122.4194 };

    // Create map
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 12,
        center: defaultLocation,
        styles: [
            {
                featureType: 'all',
                elementType: 'geometry',
                stylers: [{ color: '#e0f2fe' }]
            },
            {
                featureType: 'water',
                elementType: 'geometry',
                stylers: [{ color: '#3b82f6' }]
            }
        ]
    });

    // Add user location marker
    new google.maps.Marker({
        position: defaultLocation,
        map: map,
        title: 'Your Location',
        icon: {
            url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
        }
    });
}

/**
 * Load and display police stations
 */
function loadPoliceStations() {
    fetch('/api/police_stations')
        .then(response => response.json())
        .then(data => {
            displayPoliceStations(data);
            addPoliceMarkers(data);
        })
        .catch(error => {
            console.error('Error loading police stations:', error);
        });
}

/**
 * Display police stations in the list
 */
function displayPoliceStations(stations) {
    const policeList = document.getElementById('policeList');
    if (!policeList) return;

    if (stations.length === 0) {
        policeList.innerHTML = '<p class="text-center text-muted">No police stations found</p>';
        return;
    }

    let html = '';
    stations.forEach((station, index) => {
        html += `
            <div class="police-card">
                <h5><i class="fas fa-shield-alt"></i> ${station.station_name}</h5>
                <p><i class="fas fa-map-marker-alt"></i> ${station.address}</p>
                <p><i class="fas fa-phone"></i> ${station.phone}</p>
                <p class="text-muted small mb-0">
                    <i class="fas fa-location-arrow"></i>
                    Lat: ${station.latitude.toFixed(4)}, Long: ${station.longitude.toFixed(4)}
                </p>
            </div>
        `;
    });

    policeList.innerHTML = html;
}

/**
 * Add police station markers to map
 */
function addPoliceMarkers(stations) {
    if (!map) return;

    // Clear existing markers
    markers.forEach(marker => marker.setMap(null));
    markers = [];

    // Add new markers
    stations.forEach(station => {
        const marker = new google.maps.Marker({
            position: { lat: station.latitude, lng: station.longitude },
            map: map,
            title: station.station_name,
            icon: {
                url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
            }
        });

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px;">
                    <h6 style="color: #1e3a8a; margin-bottom: 10px;">
                        <i class="fas fa-shield-alt"></i> ${station.station_name}
                    </h6>
                    <p style="margin: 5px 0;"><strong>Address:</strong> ${station.address}</p>
                    <p style="margin: 5px 0;"><strong>Phone:</strong> ${station.phone}</p>
                </div>
            `
        });

        marker.addListener('click', () => {
            infoWindow.open(map, marker);
        });

        markers.push(marker);
    });
}

// ========================================
// ALERTS
// ========================================

/**
 * Load and display recent alerts
 */
function loadRecentAlerts() {
    fetch('/api/alerts')
        .then(response => response.json())
        .then(data => {
            const alertsList = document.getElementById('alertsList');
            if (!alertsList) return;

            if (data.length === 0) {
                alertsList.innerHTML = `
                    <div class="text-center text-muted">
                        <i class="fas fa-inbox fa-3x mb-3"></i>
                        <p>No alerts yet</p>
                    </div>
                `;
                return;
            }

            let html = '';
            data.forEach(alert => {
                const date = new Date(alert.created_at);
                const timeStr = date.toLocaleTimeString();

                html += `
                    <div class="alert-item">
                        <strong>${alert.emotion_detected.toUpperCase()}</strong>
                        <p class="mb-1">Bus: ${alert.bus_id}</p>
                        <p class="mb-1">Confidence: ${Math.round(alert.confidence_level)}%</p>
                        <small class="text-muted">${timeStr}</small>
                    </div>
                `;
            });

            alertsList.innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading alerts:', error);
        });
}

/**
 * Reset alert status
 */
function resetAlert() {
    fetch('/api/reset_alert', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log('Alert reset successful');

        // Reset UI
        const alertStatus = document.getElementById('alertStatus');
        if (alertStatus) {
            alertStatus.innerHTML = '<i class="fas fa-check-circle me-2"></i><span>System Active - Monitoring</span>';
            alertStatus.style.background = 'rgba(255, 255, 255, 0.2)';
            alertStatus.style.animation = 'pulse 2s infinite';
        }

        showNotification('Alert status reset', 'success');
    })
    .catch(error => {
        console.error('Error resetting alert:', error);
        showNotification('Error resetting alert', 'danger');
    });
}

// ========================================
// STATISTICS
// ========================================

/**
 * Update system statistics display
 */
function updateStats() {
    // Update detection count
    const detectionElement = document.getElementById('detectionCount');
    if (detectionElement) {
        detectionElement.textContent = detectionCount;
    }

    // Update alert count
    const alertElement = document.getElementById('alertCount');
    if (alertElement) {
        alertElement.textContent = alertCount;
    }
}

/**
 * Update system uptime display
 */
function updateUptime() {
    const uptimeElement = document.getElementById('uptime');
    if (!uptimeElement) return;

    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    const hours = Math.floor(elapsed / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((elapsed % 3600) / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');

    uptimeElement.textContent = `${hours}:${minutes}:${seconds}`;

    // Update every second
    setTimeout(updateUptime, 1000);
}

// ========================================
// NOTIFICATIONS
// ========================================

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 end-0 m-3`;
    notification.style.zIndex = '9999';
    notification.innerHTML = `
        <strong>${message}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Format date to readable string
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString();
}

/**
 * Calculate distance between two coordinates
 */
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

console.log('✅ Saferide JavaScript loaded successfully');
