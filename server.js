const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = req.url === '/' ? '/login.html' : req.url;
    filePath = path.join(__dirname, filePath);
    
    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    switch (extname) {
        case '.js':
            contentType = 'text/javascript';
            break;
        case '.css':
            contentType = 'text/css';
            break;
        case '.json':
            contentType = 'application/json';
            break;
        case '.png':
            contentType = 'image/png';
            break;
        case '.jpg':
            contentType = 'image/jpg';
            break;
    }
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 8081;
server.listen(PORT, () => {
    console.log(`🚀 Serveur PTI démarré sur http://localhost:${PORT}`);
    console.log(`🔐 Page de connexion: http://localhost:${PORT}`);
    console.log(`📱 Application mobile: http://localhost:${PORT}/mobile-dashboard.html`);
    console.log(`🖥️ Interface supervision: http://localhost:${PORT}/supervision-dashboard.html`);
    console.log(`🆘 Bouton SOS fonctionnel`);
    console.log(`📊 Interface complète prête`);
    console.log(`\n📋 Comptes de test:`);
    console.log(`   Travailleur: admin@pti.com / 123456`);
    console.log(`   Superviseur: supervisor@pti.com / 123456`);
    console.log(`   Ou créez un nouveau compte via l'inscription`);
    console.log(`\n🎯 Interfaces disponibles:`);
    console.log(`   • login.html - Connexion/Inscription`);
    console.log(`   • mobile-dashboard.html - Interface mobile (Travailleur)`);
    console.log(`   • supervision-dashboard.html - Interface web (Superviseur)`);
    console.log(`   • index.html - Démo générale`);
}); 