document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    // Mengambil value password
    const password = document.getElementById('password').value;

    // Cek apakah nama diisi dan password adalah "webgis"
    if (name && password) {
        if (password === "webgis") {
            // Jika password benar
            localStorage.setItem('webgisUser', name);
            alert(`Selamat datang, ${name}! Akses diterima.`);
            
            // Arahkan ke link peta
            window.location.href = "https://sukma.nextgis.com/resource/86/display?panel=layers";
        } else {
            // Jika password salah
            alert("Kata sandi salah! Silakan coba lagi.");
        }
    } else {
        alert("Mohon lengkapi nama dan kata sandi!");
    }
});