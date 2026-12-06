const container = document.querySelector("#submitted-summary");
const params = new URLSearchParams(window.location.search);

const fields = [
    { key: "coordinator", label: "Coordinator / Enumerator" },
    { key: "district", label: "District / Cluster" },
    { key: "focusArea", label: "Primary Focus Area" },
    { key: "plotCount", label: "Target Farmer Plots" },
    { key: "startDate", label: "Planned Start Date" },
    { key: "notes", label: "Measurement & Quality Notes" }
];

function escapeHtml(text) {
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
}

if (container) {
    const hasValues = fields.some((field) => params.has(field.key));

    if (!hasValues) {
        container.innerHTML = `<p>No survey parameters were submitted yet. <a href="survey.html">Complete the survey request form</a> to preview your entries.</p>`;
    } else {
        container.innerHTML = `
            <h2>Request Summary</h2>
            <dl class="spec-definitions">
                ${fields
                .map((field) => {
                    const rawValue = (params.get(field.key) || "").trim();
                    const displayValue = rawValue ? escapeHtml(rawValue) : "Not provided";
                    return `
                            <div>
                                <dt>${field.label}</dt>
                                <dd>${displayValue}</dd>
                            </div>
                        `;
                })
                .join("")}
            </dl>
        `;
    }
}