document.addEventListener('DOMContentLoaded', () => {
    // === 1. AMBIL ELEMENT DARI HTML ===
    const powerBtn = document.querySelector('.power-btn');
    const innerRim = document.querySelector('.inner-rim');
    const tempDisplay = document.querySelector('.temperature');
    
    const rainBtn = document.querySelector('.icon-rain');
    const sunBtn = document.querySelector('.icon-sun');
    const settingsBtn = document.querySelector('.settings-btn');

    // Elemen SVG (Gambar)
    const sky = document.querySelector('.sky-color');
    const sunMoon = document.querySelector('.sun-or-moon');
    const rainGroup = document.querySelector('.rain-group');

    // === 2. STATUS VARIABLE (State) ===
    let isOn = true;           // Apakah dashboard nyala?
    let isCelsius = false;     // Apakah pakai Celcius?
    let currentTempF = 75;     // Suhu saat ini (dalam F)

    // === 3. FUNGSI PENDUKUNG ===

    // Fungsi untuk update teks suhu di layar
    function updateTempDisplay() {
        if (!isOn) return; // Jangan update kalau mati

        if (isCelsius) {
            // Konversi Fahrenheit ke Celcius: (F - 32) * 5/9
            const valC = Math.round((currentTempF - 32) * 5 / 9);
            tempDisplay.textContent = `${valC}°C`;
        } else {
            tempDisplay.textContent = `${currentTempF}°F`;
        }
    }

    // === 4. EVENT LISTENERS (Tombol Ditekan) ===

    // --- A. TOMBOL POWER ---
    powerBtn.addEventListener('click', () => {
        isOn = !isOn;
        innerRim.classList.toggle('off'); // Tambah/Hapus class 'off' di CSS
        
        if (isOn) {
            updateTempDisplay();
        } else {
            // Jika mati, kosongkan teks suhu atau tulis OFF
            tempDisplay.textContent = ""; 
        }
    });

    // --- B. TOMBOL MATAHARI (Cerah) ---
    sunBtn.addEventListener('click', () => {
        if (!isOn) return; // Cek harus nyala dulu

        // Ubah Visual
        sky.style.fill = "#87CEEB";   // Langit Biru
        sunMoon.style.fill = "#FFD700"; // Matahari Kuning
        
        // Matikan Hujan
        rainGroup.style.display = "none";
        rainGroup.classList.remove('rain-active');

        // Ubah Data Suhu
        currentTempF = 85; // Jadi panas
        updateTempDisplay();
    });

    // --- C. TOMBOL HUJAN ---
    rainBtn.addEventListener('click', () => {
        if (!isOn) return;

        // Ubah Visual
        sky.style.fill = "#4a5b6c";   // Langit Abu-abu gelap
        sunMoon.style.fill = "#bdc3c7"; // Matahari jadi redup (seperti bulan/ketutup awan)

        // Nyalakan Hujan
        rainGroup.style.display = "block";
        rainGroup.classList.add('rain-active'); // Jalankan animasi hujan CSS

        // Ubah Data Suhu
        currentTempF = 60; // Jadi dingin
        updateTempDisplay();
    });

    // --- D. TOMBOL SETTINGS (Ganti C / F) ---
    settingsBtn.addEventListener('click', () => {
        if (!isOn) return;

        isCelsius = !isCelsius; // Balik status (True jadi False, dst)
        updateTempDisplay();
    });
    
    // Inisialisasi tampilan awal
    updateTempDisplay();
});