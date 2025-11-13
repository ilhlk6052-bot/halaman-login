document.addEventListener('DOMContentLoaded', function() {
    // Ambil elemen form dan tombol
    const loginForm = document.getElementById('loginForm');
    const messageElement = document.getElementById('message');

    // Tambahkan event listener untuk menangani submission form
    loginForm.addEventListener('submit', function(event) {
        // Mencegah form melakukan reload halaman
        event.preventDefault(); 
        
        // Ambil nilai dari input
        const usernameInput = document.getElementById('username').value.trim();
        const passwordInput = document.getElementById('password').value.trim();
        
        // Logika Validasi (Sangat Sederhana untuk Contoh)
        let messageText = '';
        let messageClass = '';
        
        // Contoh: Cek apakah username dan password tidak kosong
        if (usernameInput === '' || passwordInput === '') {
            messageText = '❌ Username dan Password harus diisi.';
            messageClass = 'error';
        } 
        // Contoh: Validasi berdasarkan nilai tertentu (simulasi)
        else if (usernameInput === 'userku' && passwordInput === 'passwordku') {
            messageText = '✅ Login Berhasil! Mengarahkan Anda...';
            messageClass = 'success';
            // Di sini Anda bisa menambahkan window.location.href = 'halaman_dashboard.html';
        } else {
            messageText = '🛑 Username atau Password salah. Silakan coba lagi.';
            messageClass = 'error';
        }

        // Tampilkan pesan di halaman
        messageElement.textContent = messageText;
        // Hapus kelas sebelumnya (jika ada) dan tambahkan kelas yang sesuai
        messageElement.className = 'message ' + messageClass;
        // Pastikan pesan terlihat
        messageElement.style.display = 'block';

        // Jika berhasil, reset form setelah beberapa detik
        if (messageClass === 'success') {
            setTimeout(() => {
                loginForm.reset();
                messageElement.style.display = 'none'; // Sembunyikan pesan setelah reset
            }, 3000); // 3 detik
        }
    });
});