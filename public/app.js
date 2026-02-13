async function fetchRoutes() {
    const res = await fetch("/api/list");
    const data = await res.json();

    const table = document.getElementById("routeList");
    table.innerHTML = "";

    data.forEach(r => {
        table.innerHTML += `
      <tr>
        <td>${r.method}</td>
        <td>${r.route}</td>
       <td class="actions">
  <button onclick="editRoute('${r.method}','${r.route}')">Edit</button>
  <button class="delete-btn" onclick="deleteRoute('${r.method}','${r.route}')">Delete</button>
  <button onclick="copyCurl('${r.method}','${r.route}')">Copy CURL</button>
</td>

      </tr>
    `;
    });
}

async function saveRoute() {
    const method = document.getElementById("method").value;
    const route = document.getElementById("route").value;
    const statusInput = document.getElementById("status").value;
    const body = JSON.parse(document.getElementById("body").value);

    const status = parseInt(statusInput);
    if (isNaN(status)) {
        alert("Invalid status code. Please enter a valid integer.");
        return;
    }

    await fetch("/api/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, route, status, body })
    });

    alert("Saved!");
    fetchRoutes();
}

async function copyCurl(method, route) {

    const url = `http://localhost:5000${route}`;
    let curlCommand = "";

    if (method === "GET" || method === "DELETE") {
        curlCommand = `curl -X ${method} ${url}`;
    } else {
        // For POST / PUT include sample body
        const bodyText = document.getElementById("body").value || "{}";

        curlCommand = `curl -X ${method} ${url} \\
  -H "Content-Type: application/json" \\
  -d '${bodyText.replace(/\n/g, "")}'`;
    }

    navigator.clipboard.writeText(curlCommand);

    alert("CURL copied to clipboard!");
}

async function deleteRoute(method, route) {
    await fetch("/api/delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, route })
    });

    fetchRoutes();
}

async function editRoute(method, route) {
    document.getElementById("method").value = method;
    document.getElementById("route").value = route;
    alert("Edit the JSON & click Save");
}

fetchRoutes();
