let map;

let routeLine;

let zoneLayers = [];

let shelterLayers = [];

let resourceLayers = [];


// ========================================
// INITIALIZATION
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setTimeout(() => {

            document
                .getElementById("loader")
                .classList.add("hidden");

        }, 1500);


        initializeMap();

        animateCounters();

        calculatePriority();

        displayResourceCards();

    }
);


// ========================================
// MAP
// ========================================

function initializeMap() {

    map = L.map("map").setView(
        [11.3410, 77.7200],
        14
    );


    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);


    displayZones();

    displayShelters();

    displayResources();

}


// ========================================
// FLOOD ZONES
// ========================================

function displayZones() {

    affectedZones.forEach(zone => {

        let color;

        let riskText;


        if (zone.severity >= 8) {

            color = "#ef4444";

            riskText = "HIGH RISK";

        } else if (zone.severity >= 6) {

            color = "#f59e0b";

            riskText = "CAUTION";

        } else {

            color = "#22c55e";

            riskText = "SAFE";

        }


        const circle =
            L.circle(
                [
                    zone.lat,
                    zone.lng
                ],
                {
                    radius: 500,
                    color: color,
                    fillColor: color,
                    fillOpacity: 0.20,
                    weight: 3
                }
            )
            .addTo(map);


        circle.bindPopup(`

            <div class="map-popup">

                <span class="popup-risk">
                    ${riskText}
                </span>

                <h3>
                    ${zone.name}
                </h3>

                <p>
                    🌊 Flood Severity:
                    <strong>
                        ${zone.severity}/10
                    </strong>
                </p>

                <p>
                    👥 Population:
                    <strong>
                        ${zone.population}
                    </strong>
                </p>

                <p>
                    ♿ Accessibility Risk:
                    <strong>
                        ${zone.accessibility}/10
                    </strong>
                </p>

                <p>
                    🚑 Critical Need:
                    <strong>
                        ${zone.criticalNeed}/10
                    </strong>
                </p>

            </div>

        `);


        zoneLayers.push(circle);

    });

}


// ========================================
// SHELTERS
// ========================================

function displayShelters() {

    shelters.forEach(
        (shelter, index) => {

            const icon =
                L.divIcon({

                    className:
                        "custom-map-marker",

                    html:
                        `<div class="shelter-marker">
                            🏠
                        </div>`,

                    iconSize:
                        [40, 40],

                    iconAnchor:
                        [20, 20]

                });


            const marker =
                L.marker(

                    [
                        shelter.lat,
                        shelter.lng
                    ],

                    {
                        icon: icon
                    }

                )
                .addTo(map);


            const percentage =
                Math.round(
                    (
                        shelter.available /
                        shelter.capacity
                    ) * 100
                );


            marker.bindPopup(`

                <div class="map-popup">

                    <span class="popup-safe">
                        SHELTER
                    </span>

                    <h3>
                        ${shelter.name}
                    </h3>

                    <p>
                        Total Capacity:
                        <strong>
                            ${shelter.capacity}
                        </strong>
                    </p>

                    <p>
                        Available:
                        <strong>
                            ${shelter.available}
                        </strong>
                    </p>

                    <p>
                        Availability:
                        <strong>
                            ${percentage}%
                        </strong>
                    </p>

                </div>

            `);


            shelterLayers.push(marker);

        }
    );

}


// ========================================
// RESOURCES
// ========================================

function displayResources() {

    resources.forEach(resource => {

        const icon =
            L.divIcon({

                className:
                    "custom-map-marker",

                html:
                    `<div class="resource-marker">
                        ${resource.icon}
                    </div>`,

                iconSize:
                    [40, 40],

                iconAnchor:
                    [20, 20]

            });


        const marker =
            L.marker(

                [
                    resource.lat,
                    resource.lng
                ],

                {
                    icon: icon
                }

            )
            .addTo(map);


        marker.bindPopup(`

            <div class="map-popup">

                <span class="popup-resource">
                    RESOURCE
                </span>

                <h3>
                    ${resource.type}
                </h3>

                <p>
                    Quantity:
                    <strong>
                        ${resource.quantity}
                        ${resource.unit}
                    </strong>
                </p>

                <p>
                    Status:
                    <strong>
                        ${resource.status}
                    </strong>
                </p>

            </div>

        `);


        resourceLayers.push(marker);

    });

}


// ========================================
// MAP FILTERS
// ========================================

function clearActiveButtons() {

    document
        .querySelectorAll(".map-control")
        .forEach(button => {

            button.classList.remove(
                "active"
            );

        });

}


function showAllLayers(button) {

    clearActiveButtons();

    button.classList.add("active");


    zoneLayers.forEach(
        layer => layer.addTo(map)
    );

    shelterLayers.forEach(
        layer => layer.addTo(map)
    );

    resourceLayers.forEach(
        layer => layer.addTo(map)
    );

}


function showZonesOnly(button) {

    clearActiveButtons();

    button.classList.add("active");


    zoneLayers.forEach(
        layer => layer.addTo(map)
    );

    shelterLayers.forEach(
        layer => map.removeLayer(layer)
    );

    resourceLayers.forEach(
        layer => map.removeLayer(layer)
    );

}


function showSheltersOnly(button) {

    clearActiveButtons();

    button.classList.add("active");


    zoneLayers.forEach(
        layer => map.removeLayer(layer)
    );

    shelterLayers.forEach(
        layer => layer.addTo(map)
    );

    resourceLayers.forEach(
        layer => map.removeLayer(layer)
    );

}


function showResourcesOnly(button) {

    clearActiveButtons();

    button.classList.add("active");


    zoneLayers.forEach(
        layer => map.removeLayer(layer)
    );

    shelterLayers.forEach(
        layer => map.removeLayer(layer)
    );

    resourceLayers.forEach(
        layer => layer.addTo(map)
    );

}


// ========================================
// DISTANCE
// ========================================

function calculateDistance(
    lat1,
    lon1,
    lat2,
    lon2
) {

    const R = 6371;


    const dLat =
        (lat2 - lat1) *
        Math.PI / 180;


    const dLon =
        (lon2 - lon1) *
        Math.PI / 180;


    const a =

        Math.sin(dLat / 2) *
        Math.sin(dLat / 2)

        +

        Math.cos(
            lat1 *
            Math.PI / 180
        )

        *

        Math.cos(
            lat2 *
            Math.PI / 180
        )

        *

        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);


    const c =
        2 *
        Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );


    return R * c;

}


// ========================================
// ROUTE
// ========================================

function findRoute() {

    const originValue =
        document
            .getElementById("origin")
            .value;


    const shelterValue =
        document
            .getElementById("shelter")
            .value;


    const origins = {

        origin1: {
            name: "Gandhi Nagar",
            lat: 11.3410,
            lng: 77.7172
        },

        origin2: {
            name: "Railway Colony",
            lat: 11.3450,
            lng: 77.7240
        },

        origin3: {
            name: "Bus Stand Area",
            lat: 11.3418,
            lng: 77.7265
        }

    };


    const index =
        Number(
            shelterValue.replace(
                "shelter",
                ""
            )
        ) - 1;


    const origin =
        origins[originValue];


    const destination =
        shelters[index];


    const distance =
        calculateDistance(

            origin.lat,
            origin.lng,

            destination.lat,
            destination.lng

        );


    const risk =
        getRouteRisk(
            origin,
            destination
        );


    let riskLevel;

    let riskClass;

    let recommendation;


    if (risk >= 8) {

        riskLevel = "HIGH RISK";

        riskClass = "danger";

        recommendation =
            "This route passes near high-risk areas. Consider another shelter if capacity is available.";

    } else if (risk >= 5) {

        riskLevel = "CAUTION";

        riskClass = "warning";

        recommendation =
            "Proceed carefully and avoid flooded road segments.";

    } else {

        riskLevel = "LOW RISK";

        riskClass = "safe";

        recommendation =
            "This route has relatively low simulated flood exposure.";

    }


    showRouteOnMap(
        origin,
        destination
    );


    const result =
        document.getElementById(
            "routeResult"
        );


    result.innerHTML = `

        <div class="route-success">

            <div class="result-top">

                <div class="success-icon">
                    ✓
                </div>

                <div>

                    <span class="success-label">
                        ROUTE RECOMMENDATION
                    </span>

                    <h3>
                        Safer Route Identified
                    </h3>

                </div>

            </div>


            <div class="route-path">

                <div class="route-location">

                    <span class="route-dot start"></span>

                    <div>

                        <small>
                            START
                        </small>

                        <strong>
                            ${origin.name}
                        </strong>

                    </div>

                </div>


                <div class="route-connector"></div>


                <div class="route-location">

                    <span class="route-dot end"></span>

                    <div>

                        <small>
                            DESTINATION
                        </small>

                        <strong>
                            ${destination.name}
                        </strong>

                    </div>

                </div>

            </div>


            <div class="route-metrics">

                <div>

                    <span>
                        📏 Distance
                    </span>

                    <strong>
                        ${distance.toFixed(2)}
                        km
                    </strong>

                </div>


                <div>

                    <span>
                        ⚠️ Risk Level
                    </span>

                    <strong
                        class="${riskClass}"
                    >
                        ${riskLevel}
                    </strong>

                </div>


                <div>

                    <span>
                        🏠 Capacity
                    </span>

                    <strong>
                        ${destination.available}
                        available
                    </strong>

                </div>

            </div>


            <div class="recommendation-box">

                <div>
                    💡
                </div>

                <div>

                    <strong>
                        Recommendation
                    </strong>

                    <p>
                        ${recommendation}
                    </p>

                </div>

            </div>


            <div class="route-actions">

                <button
                    onclick="focusRoute()"
                >
                    🗺️ View on Map
                </button>

                <button
                    onclick="showShelterInfo()"
                >
                    🏠 Shelter Details
                </button>

            </div>

        </div>

    `;


    showToast(
        "Route Found",
        "A safer route recommendation has been generated.",
        "🛣️"
    );

}


// ========================================
// ROUTE RISK
// ========================================

function getRouteRisk(
    origin,
    destination
) {

    let totalRisk = 0;

    let count = 0;


    affectedZones.forEach(zone => {

        const distance =
            calculateDistance(

                origin.lat,
                origin.lng,

                zone.lat,
                zone.lng

            );


        if (distance < 1.5) {

            totalRisk +=
                zone.severity;

            count++;

        }

    });


    if (count === 0) {

        return 3;

    }


    return totalRisk / count;

}


// ========================================
// SHOW ROUTE
// ========================================

function showRouteOnMap(
    origin,
    destination
) {

    if (routeLine) {

        map.removeLayer(routeLine);

    }


    routeLine =
        L.polyline(

            [

                [
                    origin.lat,
                    origin.lng
                ],

                [
                    destination.lat,
                    destination.lng
                ]

            ],

            {
                color: "#0284c7",
                weight: 7,
                opacity: 0.9,
                dashArray: "12, 10"
            }

        ).addTo(map);


    map.fitBounds(
        routeLine.getBounds(),
        {
            padding: [
                70,
                70
            ]
        }
    );

}


// ========================================
// FOCUS ROUTE
// ========================================

function focusRoute() {

    if (!routeLine) {

        showToast(
            "No Route",
            "Please generate a route first.",
            "🗺️"
        );

        return;

    }


    map.fitBounds(
        routeLine.getBounds(),
        {
            padding: [
                70,
                70
            ],
            animate: true
        }
    );


    scrollToSection(
        "map-section"
    );

}


// ========================================
// PRIORITY
// ========================================

function calculatePriority() {

    const severityAdjustment =
        Number(
            document
                .getElementById(
                    "severityRange"
                )
                .value
        );


    const results =
        affectedZones.map(zone => {

            const severity =
                Math.min(

                    10,

                    Math.max(

                        1,

                        zone.severity +
                        (
                            severityAdjustment -
                            7
                        )

                    )

                );


            const populationScore =
                normalizePopulation(
                    zone.population
                );


            const score =

                0.35 *
                severity

                +

                0.25 *
                populationScore

                +

                0.20 *
                zone.accessibility

                +

                0.20 *
                zone.criticalNeed;


            return {

                ...zone,

                currentSeverity:
                    severity,

                populationScore:
                    populationScore,

                score:
                    score

            };

        });


    results.sort(
        (a, b) =>
            b.score - a.score
    );


    displayPriorityTable(
        results
    );


    displayPriorityCards(
        results
    );

}


// ========================================
// NORMALIZE POPULATION
// ========================================

function normalizePopulation(
    population
) {

    const maxPopulation =
        Math.max(

            ...affectedZones.map(
                zone =>
                    zone.population
            )

        );


    return (
        population /
        maxPopulation
    ) * 10;

}


// ========================================
// PRIORITY TABLE
// ========================================

function displayPriorityTable(
    zones
) {

    const table =
        document.getElementById(
            "priorityTable"
        );


    table.innerHTML = "";


    zones.forEach(
        (zone, index) => {

            let priority;

            let priorityClass;


            if (zone.score >= 7.5) {

                priority =
                    "CRITICAL";

                priorityClass =
                    "critical";

            } else if (
                zone.score >= 5.5
            ) {

                priority =
                    "HIGH";

                priorityClass =
                    "high";

            } else {

                priority =
                    "MEDIUM";

                priorityClass =
                    "medium";

            }


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>

                    <span class="rank">
                        #${index + 1}
                    </span>

                </td>

                <td>
                    <strong>
                        ${zone.name}
                    </strong>
                </td>

                <td>
                    ${zone.currentSeverity.toFixed(1)}
                </td>

                <td>
                    ${zone.population}
                </td>

                <td>
                    ${zone.accessibility}/10
                </td>

                <td>
                    ${zone.criticalNeed}/10
                </td>

                <td>

                    <strong class="score">
                        ${zone.score.toFixed(2)}
                    </strong>

                </td>

                <td>

                    <span
                        class="priority ${priorityClass}"
                    >
                        ${priority}
                    </span>

                </td>

            `;


            table.appendChild(row);

        }
    );

}


// ========================================
// PRIORITY CARDS
// ========================================

function displayPriorityCards(
    zones
) {

    const container =
        document.getElementById(
            "priorityCards"
        );


    container.innerHTML = "";


    zones
        .slice(0, 3)
        .forEach(
            (zone, index) => {

                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "priority-card";


                card.innerHTML = `

                    <div class="priority-rank">
                        #${index + 1}
                    </div>

                    <div class="priority-card-content">

                        <span>
                            ${
                                index === 0
                                ? "MOST URGENT"
                                : "HIGH ATTENTION"
                            }
                        </span>

                        <h3>
                            ${zone.name}
                        </h3>

                        <p>
                            ${zone.population}
                            people affected
                        </p>

                    </div>

                    <div class="priority-score">

                        <strong>
                            ${zone.score.toFixed(1)}
                        </strong>

                        <small>
                            / 10
                        </small>

                    </div>

                `;


                container.appendChild(
                    card
                );

            }
        );

}


// ========================================
// SEVERITY
// ========================================

function updateScenario() {

    const value =
        document
            .getElementById(
                "severityRange"
            )
            .value;


    document
        .getElementById(
            "severityValue"
        )
        .textContent = value;


    calculatePriority();

}


// ========================================
// RESOURCE CARDS
// ========================================

function displayResourceCards() {

    const container =
        document.getElementById(
            "resourceCards"
        );


    container.innerHTML = "";


    resources.forEach(resource => {

        const card =
            document.createElement(
                "div"
            );


        card.className =
            "resource-card";


        card.innerHTML = `

            <div class="resource-icon">
                ${resource.icon}
            </div>

            <div class="resource-info">

                <h3>
                    ${resource.type}
                </h3>

                <p>
                    ${resource.quantity}
                    ${resource.unit}
                </p>

            </div>

            <span class="resource-status">
                ● ${resource.status}
            </span>

        `;


        container.appendChild(card);

    });

}


// ========================================
// SHELTER INFO
// ========================================

function showShelterInfo() {

    const best =
        shelters.reduce(
            (a, b) =>
                a.available >
                b.available
                ? a
                : b
        );


    showToast(

        "Shelter Available",

        `${best.name} has ${best.available} spaces available.`,

        "🏠"

    );

}


// ========================================
// MY LOCATION
// ========================================

function useMyLocation() {

    showToast(

        "Location Simulation",

        "Using Gandhi Nagar as your simulated current location.",

        "📍"

    );


    document
        .getElementById(
            "origin"
        )
        .value =
            "origin1";

}


// ========================================
// EMERGENCY
// ========================================

function showEmergencyMessage() {

    showToast(

        "Emergency Notice",

        "For real emergencies, follow official emergency instructions and contact local emergency services.",

        "🚨"

    );

}


// ========================================
// TOAST
// ========================================

function showToast(
    title,
    message,
    icon = "✓"
) {

    const toast =
        document.getElementById(
            "toast"
        );


    document
        .getElementById(
            "toastTitle"
        )
        .textContent =
            title;


    document
        .getElementById(
            "toastMessage"
        )
        .textContent =
            message;


    document
        .getElementById(
            "toastIcon"
        )
        .textContent =
            icon;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        4500
    );

}


// ========================================
// COUNTER ANIMATION
// ========================================

function animateCounters() {

    const counters =
        document.querySelectorAll(
            "[data-target]"
        );


    counters.forEach(counter => {

        const target =
            Number(
                counter.dataset.target
            );


        let current = 0;


        const increment =
            Math.max(
                1,
                Math.ceil(
                    target / 20
                )
            );


        const timer =
            setInterval(
                () => {

                    current +=
                        increment;


                    if (
                        current >=
                        target
                    ) {

                        current =
                            target;

                        clearInterval(
                            timer
                        );

                    }


                    counter.textContent =
                        current;

                },
                60
            );

    });

}


// ========================================
// MOBILE MENU
// ========================================

function toggleMenu() {

    document
        .getElementById(
            "navigation"
        )
        .classList.toggle(
            "open"
        );

}


function closeMenu() {

    document
        .getElementById(
            "navigation"
        )
        .classList.remove(
            "open"
        );

}


// ========================================
// SCROLL
// ========================================

function scrollToSection(
    id
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.scrollIntoView({

            behavior:
                "smooth",

            block:
                "start"

        });

    }

}