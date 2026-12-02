
let reports = [];
let reportId = 1;

// Submit Report
document.getElementById("reportForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let report = {
        id: reportId,
        name: document.getElementById("name").value,
        location: document.getElementById("location").value,
        date: document.getElementById("date").value,
        trees: document.getElementById("trees").value,
        type: document.getElementById("type").value,
        description: document.getElementById("description").value,
        status: "Pending"
    };

    reports.push(report);

    reportId++;

    displayReports(reports);
    updateDashboard();

    this.reset();

    alert("Report submitted successfully!");
});

// Display Reports
function displayReports(data) {

    let list = document.getElementById("reportList");

    list.innerHTML = "";

    if (data.length === 0) {
        list.innerHTML = "<p>No matching reports found.</p>";
        return;
    }

    data.forEach(function(report) {

        let statusClass = "pending";

        if (report.status === "Under Investigation") {
            statusClass = "investigation";
        }

        if (report.status === "Resolved") {
            statusClass = "resolved";
        }

        let div = document.createElement("div");

        div.className = "report";

        let heading = document.createElement("h3");
        heading.textContent = "Report ID: " + report.id;

        div.appendChild(heading);

        let details = [
            ["Reporter", report.name],
            ["Location", report.location],
            ["Date", report.date],
            ["Trees Affected", report.trees],
            ["Incident Type", report.type],
            ["Description", report.description]
        ];

        details.forEach(function(item) {
            let p = document.createElement("p");
            let b = document.createElement("b");

            b.textContent = item[0] + ": ";
            p.appendChild(b);
            p.appendChild(document.createTextNode(item[1]));

            div.appendChild(p);
        });

        let status = document.createElement("p");
        let bold = document.createElement("b");
        let span = document.createElement("span");

        bold.textContent = "Status: ";
        span.className = statusClass;
        span.textContent = report.status;

        status.appendChild(bold);
        status.appendChild(span);

        div.appendChild(status);

        list.appendChild(div);

    });
}

// Update Dashboard
function updateDashboard() {

    let total = reports.length;

    let pending = reports.filter(
        r => r.status === "Pending"
    ).length;

    let investigating = reports.filter(
        r => r.status === "Under Investigation"
    ).length;

    let resolved = reports.filter(
        r => r.status === "Resolved"
    ).length;

    document.getElementById("total").textContent = total;

    document.getElementById("pending").textContent = pending;

    document.getElementById("investigating").textContent = investigating;

    document.getElementById("resolved").textContent = resolved;
}

// Search Reports
function searchReports() {

    let search = document.getElementById("search").value.toLowerCase();

    let filtered = reports.filter(function(report) {
        return report.location.toLowerCase().includes(search);
    });

    displayReports(filtered);
}

// Show All Reports
function showAll() {

    document.getElementById("search").value = "";

    displayReports(reports);
}
