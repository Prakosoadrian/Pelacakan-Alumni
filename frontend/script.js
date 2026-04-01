async function loadAlumni() {

    const res = await fetch('http://localhost:3000/api/alumni');
    const data = await res.json();

    let html = '';

    data.forEach(a => {
        html += `
            <tr>
                <td>${a.nama_lengkap}</td>
                <td>${a.status}</td>
                <td>${a.confidence}%</td>
                <td>
                    <button onclick="track(${a.id})">Lacak</button>
                </td>
            </tr>
        `;
    });

    document.getElementById('data').innerHTML = html;
}

async function track(id) {
    await fetch(`http://localhost:3000/api/tracking/${id}`, {
        method: 'POST'
    });
    alert("Tracking selesai");
    loadAlumni();
}

loadAlumni();