(function () {
  'use strict';
  var form = document.getElementById('regForm');
  var toast = document.getElementById('toast');
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  var alasan = document.getElementById('alasan');
  var count = document.getElementById('count');

  // Menu mobile
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });

  // Pratinjau kartu anggota real-time
  var pv = {
    nama: [document.getElementById('pvNama'), 'Nama lengkap'],
    nim: [document.getElementById('pvNim'), '00000000'],
    prodi: [document.getElementById('pvProdi'), 'Program studi'],
    email: [document.getElementById('pvEmail'), 'nama@kampus.ac.id']
  };
  var avatar = document.getElementById('pvAvatar');
  var stamp = document.getElementById('stamp');
  function updatePreview() {
    Object.keys(pv).forEach(function (k) {
      pv[k][0].textContent = form.elements[k].value.trim() || pv[k][1];
    });
    var n = form.elements.nama.value.trim();
    avatar.textContent = n ? n.charAt(0).toUpperCase() : '?';
    stamp.classList.remove('show');
  }
  form.addEventListener('input', updatePreview);
  form.addEventListener('change', updatePreview);

  // Penghitung karakter
  alasan.addEventListener('input', function () { count.textContent = alasan.value.length; });
  alasan.setAttribute('maxlength', '300');

  // Aturan validasi tiap field: mengembalikan pesan error atau '' jika valid
  var rules = {
    nama: function (v) {
      if (!v) return 'Nama lengkap wajib diisi.';
      if (v.length < 3) return 'Nama minimal 3 karakter.';
      if (!/^[A-Za-z .,'-]+$/.test(v)) return 'Nama hanya boleh berisi huruf.';
      return '';
    },
    nim: function (v) {
      if (!v) return 'NIM wajib diisi.';
      if (!/^\d{8,12}$/.test(v)) return 'NIM harus berupa 8–12 digit angka.';
      return '';
    },
    email: function (v) {
      if (!v) return 'Email wajib diisi.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Format email tidak sesuai. Contoh: nama@kampus.ac.id';
      return '';
    },
    prodi: function (v) { return v ? '' : 'Pilih program studi.'; },
    alasan: function (v) {
      if (!v) return 'Alasan bergabung wajib diisi.';
      if (v.length < 20) return 'Alasan minimal 20 karakter (sekarang ' + v.length + ').';
      return '';
    }
  };

  function check(name) {
    var el = form.elements[name];
    var msg = rules[name](el.value.trim());
    document.getElementById('err-' + name).textContent = msg;
    el.classList.toggle('invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  Object.keys(rules).forEach(function (name) {
    var el = form.elements[name];
    el.addEventListener('blur', function () { check(name); });
    el.addEventListener('input', function () { if (el.classList.contains('invalid')) check(name); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      if (!check(name) && !firstBad) firstBad = form.elements[name];
    });
    if (firstBad) {
      showToast('Pendaftaran belum terkirim. Periksa kolom yang ditandai merah.', false);
      firstBad.focus();
      return;
    }
    var data = {
      nama: form.nama.value.trim(), nim: form.nim.value.trim(), email: form.email.value.trim(),
      prodi: form.prodi.value, alasan: form.alasan.value.trim(), waktu: new Date().toISOString()
    };
    saveLocal(data);
    showToast('Terima kasih, ' + data.nama + '! Pendaftaran Anda berhasil dikirim. Konfirmasi akan dikirim ke ' + data.email + '.', true);
    form.reset();
    count.textContent = '0';
    updatePreview();
    // tampilkan stempel setelah kartu dikosongkan agar data terakhir tetap terlihat
    pv.nama[0].textContent = data.nama;
    pv.nim[0].textContent = data.nim;
    pv.prodi[0].textContent = data.prodi;
    pv.email[0].textContent = data.email;
    avatar.textContent = data.nama.charAt(0).toUpperCase();
    stamp.classList.add('show');
  });

  form.addEventListener('reset', function () {
    Object.keys(rules).forEach(function (name) {
      document.getElementById('err-' + name).textContent = '';
      form.elements[name].classList.remove('invalid');
    });
    count.textContent = '0';
    toast.hidden = true;
    setTimeout(updatePreview, 0);
  });

  function saveLocal(data) {
    // Demo tanpa server: simpan di browser. Ganti dengan fetch() ke API bila ada backend.
    try {
      var list = JSON.parse(localStorage.getItem('pendaftar') || '[]');
      list.push(data);
      localStorage.setItem('pendaftar', JSON.stringify(list));
    } catch (err) { /* penyimpanan tidak tersedia, abaikan */ }
  }

  function showToast(text, ok) {
    toast.textContent = text;
    toast.classList.toggle('bad', !ok);
    toast.hidden = false;
    toast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
})();
