// app.js — ringkas (Vanilla)
document.addEventListener('DOMContentLoaded', ()=> {
  const donateBtn = document.getElementById('donateBtn');
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');

  donateBtn.addEventListener('click', ()=> modal.classList.remove('hidden'));
  closeModal.addEventListener('click', ()=> modal.classList.add('hidden'));

  // Contoh: fetch waktu solat menggunakan API (placeholder)
  // Gantikan CITY / LAT/LON dengan data sebenar atau gunakan API waktu solat.
  const prayerTimesEl = document.getElementById('prayerTimes');
  fetch('https://api.aladhan.com/v1/timingsByCity?city=Kuala%20Kangsar&country=Malaysia&method=2')
    .then(r=>r.json())
    .then(data=>{
      if (data && data.data && data.data.timings){
        const t = data.data.timings;
        prayerTimesEl.innerHTML = `
          <div>Subuh: ${t.Fajr}</div>
          <div>Zohor: ${t.Dhuhr}</div>
          <div>Asar: ${t.Asr}</div>
          <div>Maghrib: ${t.Maghrib}</div>
          <div>Isyak: ${t.Isha}</div>
        `;
        document.getElementById('nowPrayer').textContent = t.Fajr; // contoh ringkas
      } else prayerTimesEl.textContent = 'Tidak dapat memuatkan waktu solat.'
    })
    .catch(()=> prayerTimesEl.textContent = 'Ralat memuat data waktu solat.');

  // Derma form submit (client-side only) — hantar ke server / payment gateway sebenar nanti
  document.getElementById('donationForm').addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    alert('Terima kasih, permintaan anda telah diterima. (Demo sahaja)');
    modal.classList.add('hidden');
    e.target.reset();
  });
});
