// ---------- DADOS REALISTAS RESUMIDOS ----------
const dataCountries = {
    br: {
        name: "Brasil (1964–1985)",
        flag: "https://flagcdn.com/w80/br.png",
        victims: [400, 800, 1200, 3500, 4500, 4341],
        decades: ["1964","1968","1970","1975","1980","1985"],
        violence: [20, 60, 90, 80, 55, 30],
        info: {
            periodo: "1964–1985",
            vitimas: "4.341 mortos e desaparecidos",
            periodoViolento: "1969–1975 (AI-5, DOI-CODI)",
            economia: "Milagre Econômico, dívida externa recorde, recessão final."
        },
        coords: [-15.78, -47.93]
    },
    ar: {
        name: "Argentina (1976–1983)",
        flag: "https://flagcdn.com/w80/ar.png",
        victims: [5000, 9000, 15000, 20000, 30000],
        decades: ["1976","1977","1978","1979","1980"],
        violence: [70, 80, 100, 90, 85],
        info: {
            periodo: "1976–1983",
            vitimas: "Cerca de 30.000 desaparecidos",
            periodoViolento: "1976–1978",
            economia: "Hiperinflação, dívida explosiva e recessão profunda."
        },
        coords: [-34.6, -58.38]
    },
    cl: {
        name: "Chile (1973–1990)",
        flag: "https://flagcdn.com/w80/cl.png",
        victims: [2000, 4000, 4500, 5000],
        decades: ["1973","1975","1980","1985"],
        violence: [90, 85, 70, 50],
        info: {
            periodo: "1973–1990",
            vitimas: "3.227 mortos/desaparecidos",
            periodoViolento: "1973–1976",
            economia: "Privatizações rápidas e desigualdade acentuada."
        },
        coords: [-33.45, -70.66]
    },
    uy: {
        name: "Uruguai (1973–1985)",
        flag: "https://flagcdn.com/w80/uy.png",
        victims: [200, 400, 800, 1200],
        decades: ["1973","1975","1978","1980"],
        violence: [30, 50, 65, 40],
        info: {
            periodo: "1973–1985",
            vitimas: "Entre 1.000 e 1.200",
            periodoViolento: "1974–1978",
            economia: "Crise fiscal, contração econômica e desemprego alto."
        },
        coords: [-34.9, -56.2]
    }
};

// ---------------- MAPA ----------------
const map = L.map("map").setView([-15, -55], 3);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(map);
let mapMarker;

// ---------------- GRÁFICOS ----------------
let mainChart, secondaryChart, comparisonChart;

function loadCharts(country) {
    const c = dataCountries[country];

    // Atualizar InfoBox
    document.getElementById("infoBox").innerHTML = `
        <img src="${c.flag}" class="flag">
        <div class="infoLine"><b>Período:</b> ${c.info.periodo}</div>
        <div class="infoLine"><b>Vítimas:</b> ${c.info.vitimas}</div>
        <div class="infoLine"><b>Período mais violento:</b> ${c.info.periodoViolento}</div>
        <div class="infoLine"><b>Situação econômica:</b> ${c.info.economia}</div>
    `;

    // Atualizar mapa
    if (mapMarker) map.removeLayer(mapMarker);
    mapMarker = L.marker(c.coords).addTo(map);
    map.setView(c.coords, 4);

    // Destruir gráficos anteriores
    if (mainChart) mainChart.destroy();
    if (secondaryChart) secondaryChart.destroy();
    if (comparisonChart) comparisonChart.destroy();

    // GRÁFICO PRINCIPAL
    mainChart = new Chart(document.getElementById("mainChart"), {
        type: "line",
        data: {
            labels: c.decades,
            datasets: [{
                label: "Vítimas",
                data: c.victims,
                borderWidth: 3,
                tension: 0.35
            }]
        }
    });

    // SECUNDÁRIO (violência)
    secondaryChart = new Chart(document.getElementById("secondaryChart"), {
        type: "line",
        data: {
            labels: c.decades,
            datasets: [{
                label: "Intensidade da Violência",
                data: c.violence,
                borderWidth: 3,
                tension: 0.35
            }]
        }
    });

    // COMPARAÇÃO ENTRE PAÍSES
    comparisonChart = new Chart(document.getElementById("comparisonChart"), {
        type: "line",
        data: {
            labels: ["Brasil","Argentina","Chile","Uruguai"],
            datasets: [{
                label: "Total de Vítimas Estimadas",
                data: [
                    dataCountries.br.victims.slice(-1)[0],
                    dataCountries.ar.victims.slice(-1)[0],
                    dataCountries.cl.victims.slice(-1)[0],
                    dataCountries.uy.victims.slice(-1)[0]
                ],
                borderWidth: 3,
                tension: 0.35
            }]
        }
    });
}

// ---------------- EXPORTAR PDF ----------------
function exportPDF() {
    const element = document.getElementById("pdfArea");
    html2pdf().from(element).save("Ditaduras-Americas.pdf");
}

// Inicialização
loadCharts("br");
document.getElementById("countrySelect").addEventListener("change", e => {
    loadCharts(e.target.value);
});