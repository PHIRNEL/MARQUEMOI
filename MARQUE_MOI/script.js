let scanner = new Instascan.Scanner({ video: document.getElementById('preview') });

scanner.addListener('scan', function (content) {
    document.getElementById('status').innerText = "QR scanné : " + content;
    
    // Envoi au backend pour enregistrement
    fetch('save_presence.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'qr_code=' + encodeURIComponent(content)
    })
    .then(response => response.json())
    .then(data => {
        if(data.success){
            alert("Présence enregistrée pour : " + data.nom + " " + data.prenom);
            loadPresenceTable(); // Actualise la liste
        } else {
            alert("Erreur : " + data.message);
        }
    });
});

Instascan.Camera.getCameras().then(function (cameras) {
    if (cameras.length > 0) {
        scanner.start(cameras[0]);
    } else {
        console.error('Aucune caméra trouvée.');
    }
}).catch(function (e) {
    console.error(e);
});

// Fonction pour charger la liste de présence
function loadPresenceTable(){
    fetch('save_presence.php?list=1')
    .then(res => res.json())
    .then(data => {
        let tbody = document.querySelector('#presenceTable tbody');
        tbody.innerHTML = '';
        data.forEach(user => {
            tbody.innerHTML += `
                <tr>
                    <td><img src="images/${user.photo}" width="50"></td>
                    <td>${user.nom}</td>
                    <td>${user.prenom}</td>
                    <td>${user.poste}</td>
                    <td>${user.heure_arrivee || ''}</td>
                    <td>${user.heure_depart || ''}</td>
                </tr>
            `;
        });
    });
}


let scanner = new Instascan.Scanner({ video: document.getElementById('preview'), mirror: false });

scanner.addListener('scan', function (content) {
    document.getElementById('status').innerText = "QR scanné : " + content;

    fetch('save_presence.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'qr_code=' + encodeURIComponent(content)
    })
    .then(response => response.json())
    .then(data => {
        if(data.success){
            showNotification("Présence enregistrée : " + data.nom + " " + data.prenom);
            loadPresenceTable();
        } else {
            showNotification("Erreur : " + data.message, true);
        }
    });
});

// Caméras disponibles
Instascan.Camera.getCameras().then(function (cameras) {
    if (cameras.length > 0) {
        scanner.start(cameras[0]);
    } else {
        alert('Aucune caméra trouvée.');
    }
}).catch(function (e) {
    console.error(e);
});

// Fonction pour charger la table de présence
function loadPresenceTable(){
    fetch('save_presence.php?list=1')
    .then(res => res.json())
    .then(data => {
        let tbody = document.querySelector('#presenceTable tbody');
        tbody.innerHTML = '';
        data.forEach(user => {
            tbody.innerHTML += `
                <tr>
                    <td><img src="images/${user.photo}" width="50" height="50"></td>
                    <td>${user.nom}</td>
                    <td>${user.prenom}</td>
                    <td>${user.poste}</td>
                    <td>${user.heure_arrivee || ''}</td>
                    <td>${user.heure_depart || ''}</td>
                </tr>
            `;
        });
    });
}

// Rafraîchissement automatique toutes les 10 secondes
setInterval(loadPresenceTable, 10000);
loadPresenceTable();

// Notification simple
function showNotification(msg, isError=false){
    let status = document.getElementById('status');
    status.innerText = msg;
    status.style.color = isError ? 'red' : '#2e7d32';
    setTimeout(()=>{status.innerText='';}, 3000);
}


let scanner = new Instascan.Scanner({ video: document.getElementById('preview'), mirror: false });

scanner.addListener('scan', function (content) {
    capturePhoto().then(photoBlob => {
        let formData = new FormData();
        formData.append('qr_code', content);
        formData.append('photo', photoBlob, 'photo.jpg');

        fetch('save_presence.php', { method: 'POST', body: formData })
        .then(res => res.json())
        .then(data => {
            if(data.success){
                showNotification("Présence enregistrée : " + data.nom + " " + data.prenom);
                loadPresenceTable();
            } else {
                showNotification("Erreur : " + data.message, true);
            }
        });
    });
});

// Caméras disponibles
Instascan.Camera.getCameras().then(function (cameras) {
    if (cameras.length > 0) {
        scanner.start(cameras[0]);
    } else { alert('Aucune caméra trouvée.'); }
}).catch(e => console.error(e));

// Capture photo depuis webcam
function capturePhoto(){
    return new Promise((resolve, reject)=>{
        let video = document.getElementById('preview');
        let canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext('2d').drawImage(video,0,0);
        canvas.toBlob(resolve, 'image/jpeg');
    });
}

// Charger liste présence
function loadPresenceTable(){
    fetch('save_presence.php?list=1')
    .then(res => res.json())
    .then(data => {
        let tbody = document.querySelector('#presenceTable tbody');
        tbody.innerHTML = '';
        data.forEach(user => {
            tbody.innerHTML += `
                <tr>
                    <td><img src="images/${user.photo}" width="50" height="50"></td>
                    <td>${user.nom}</td>
                    <td>${user.prenom}</td>
                    <td>${user.poste}</td>
                    <td>${user.heure_arrivee || ''}</td>
                    <td>${user.heure_depart || ''}</td>
                </tr>
            `;
        });
    });
}

setInterval(loadPresenceTable, 10000);
loadPresenceTable();

// Notification simple
function showNotification(msg, isError=false){
    let status = document.getElementById('status');
    status.innerText = msg;
    status.style.color = isError ? 'red' : '#2e7d32';
    setTimeout(()=>{status.innerText='';}, 3000);
}
// Charger la table toutes les 10 secondes
setInterval(loadPresenceTable, 10000);
loadPresenceTable();