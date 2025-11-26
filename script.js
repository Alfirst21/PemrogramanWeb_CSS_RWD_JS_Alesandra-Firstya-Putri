document.addEventListener('DOMContentLoaded', () => {
    // Interaksi Judul (Sembunyikan/Tampilkan)
    const toggleHeadings = document.querySelectorAll('.toggle-explanation');

    toggleHeadings.forEach(heading => {
        heading.addEventListener('click', () => {
            const explanation = heading.nextElementSibling;
            
            if (explanation.classList.contains('hidden')) {
                // Saat penjelasan tersembunyi, munculkan pertanyaan untuk menampilkan 
                const show = confirm("Apakah Anda ingin menampilkan penjelasan ini?");
                if (show) {
                    explanation.classList.remove('hidden');
                }
            } else {
                // Saat penjelasan terlihat, munculkan pertanyaan untuk menyembunyikan 
                const hide = confirm("Apakah Anda ingin menyembunyikan penjelasan ini?");
                if (hide) {
                    explanation.classList.add('hidden');
                }
            }
        });
    });

    // Pengubah Mode Tampilan
    const modeToggleBtn = document.getElementById('mode-toggle-btn');
    const body = document.body;
    let isMessyMode = false;

    // Fungsi untuk mengubah teks tombol
    function updateButtonText() {
        if (isMessyMode) {
            modeToggleBtn.textContent = 'Ubah ke Mode Rapi';
        } else {
            modeToggleBtn.textContent = 'Ubah ke Mode Berantakan';
        }
    }

    modeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('messy'); // Mengganti mode tampilan 
        isMessyMode = body.classList.contains('messy');
        updateButtonText();
    });

    // Inisialisasi teks tombol
    updateButtonText();
});