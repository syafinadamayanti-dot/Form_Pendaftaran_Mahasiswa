$(document).ready(function() {

    // Tampilkan pesan error + border merah + animasi getar
    function tampilkanError(element, pesan, inputElement) {
        $(element).text(pesan).css('display', 'block'); // munculin teks error

        if (inputElement) {
            let nilai = $(inputElement).val().trim();
            $(inputElement).addClass('input-error'); // border merah
            if (nilai !== "") {
                $(inputElement).addClass('shake'); // getar kalau sudah diisi tapi salah
                setTimeout(function() {
                    $(inputElement).removeClass('shake'); // hapus getar setelah 500ms
                }, 500);
            }
        }
    }

    // Bersihkan semua error
    function bersihkanError() {
        $("small").css('display', 'none').text('');
        $("input, select, textarea").removeClass('input-error shake');
    }

    $("small").css('display', 'none'); // sembunyiin error saat pertama load

    // Preview foto langsung saat dipilih
    $("#foto").change(function() {
        let file = this.files[0];
        if (!file) return;

        if (file.type != "image/jpeg" && file.type != "image/png") {
            $("#errorFoto").text("File harus JPG, JPEG atau PNG").css('display', 'block');
            $("#preview").attr("src", "upload/avatar.png");
            $(this).val("");
            return;
        }
        if (file.size > 2097152) { // 2MB
            $("#errorFoto").text("Ukuran maksimal 2 MB").css('display', 'block');
            $("#preview").attr("src", "upload/avatar.png");
            $(this).val("");
            return;
        }

        $("#errorFoto").css('display', 'none').text('');
        let reader = new FileReader();
        reader.onload = function(e) { $("#preview").attr("src", e.target.result); }
        reader.readAsDataURL(file);
    });

    // Submit & validasi
    $("#formDaftar").submit(function(e) {
        e.preventDefault(); // stop reload halaman

        let nim    = $("#nim").val().trim();
        let nama   = $("#nama").val().trim();
        let email  = $("#email").val().trim();
        let hp     = $("#hp").val().trim();
        let jk     = $("input[name='jk']:checked").val();
        let prodi  = $("#prodi").val();
        let alamat = $("#alamat").val().trim();

        let valid = true;
        let firstErrorField = null; // field error paling atas, untuk auto scroll

        bersihkanError();

        // Validasi NIM
        if (nim == "") {
            tampilkanError("#errorNim", "NIM wajib diisi", "#nim");
            if (!firstErrorField) firstErrorField = "#nim";
            valid = false;
        } else if (!/^[0-9]+$/.test(nim)) { // regex: harus angka semua
            tampilkanError("#errorNim", "NIM harus angka", "#nim");
            if (!firstErrorField) firstErrorField = "#nim";
            valid = false;
        } else if (nim.length < 8) {
            tampilkanError("#errorNim", "NIM minimal 8 digit", "#nim");
            if (!firstErrorField) firstErrorField = "#nim";
            valid = false;
        }

        // Validasi Nama
        if (nama == "") {
            tampilkanError("#errorNama", "Nama wajib diisi", "#nama");
            if (!firstErrorField) firstErrorField = "#nama";
            valid = false;
        } else if (nama.length < 5) {
            tampilkanError("#errorNama", "Nama minimal 5 karakter", "#nama");
            if (!firstErrorField) firstErrorField = "#nama";
            valid = false;
        }

        // Validasi Email
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // regex format email
        if (!emailPattern.test(email)) {
            tampilkanError("#errorEmail", "Format email tidak valid", "#email");
            if (!firstErrorField) firstErrorField = "#email";
            valid = false;
        }

        // Validasi HP
        if (hp == "") {
            tampilkanError("#errorHp", "Nomor HP wajib diisi", "#hp");
            if (!firstErrorField) firstErrorField = "#hp";
            valid = false;
        } else if (!/^[0-9]+$/.test(hp)) {
            tampilkanError("#errorHp", "Nomor HP harus angka", "#hp");
            if (!firstErrorField) firstErrorField = "#hp";
            valid = false;
        } else if (hp.length < 10) {
            tampilkanError("#errorHp", "Nomor HP minimal 10 digit", "#hp");
            if (!firstErrorField) firstErrorField = "#hp";
            valid = false;
        }

        // Validasi Jenis Kelamin
        if (!jk) {
            tampilkanError("#errorJk", "Pilih jenis kelamin", null);
            if (!firstErrorField) firstErrorField = "#laki";
            valid = false;
        }

        // Validasi Prodi
        if (prodi == "") {
            tampilkanError("#errorProdi", "Pilih program studi", "#prodi");
            if (!firstErrorField) firstErrorField = "#prodi";
            valid = false;
        }

        // Validasi Alamat
        if (alamat == "") {
            tampilkanError("#errorAlamat", "Alamat wajib diisi", "#alamat");
            if (!firstErrorField) firstErrorField = "#alamat";
            valid = false;
        } else if (alamat.length < 10) {
            tampilkanError("#errorAlamat", "Alamat minimal 10 karakter", "#alamat");
            if (!firstErrorField) firstErrorField = "#alamat";
            valid = false;
        }

        // Validasi Foto
        if ($("#foto").val() == "") {
            tampilkanError("#errorFoto", "Pas foto wajib diupload", "#foto");
            if (!firstErrorField) firstErrorField = "#foto";
            valid = false;
        }

        if (valid) {
            // Isi card data lalu animasi form → card
            $("#dataNim").text(nim); $("#dataNama").text(nama);
            $("#dataEmail").text(email); $("#dataHp").text(hp);
            $("#dataJk").text(jk); $("#dataProdi").text(prodi);
            $("#dataAlamat").text(alamat);
            $("#fotoCard").attr("src", $("#preview").attr("src"));

            $("#formDaftar").fadeOut(500, function() { // form hilang
                $("#cardData").fadeIn(500);             // card muncul
            });

        } else {
            // Auto scroll ke field error pertama
            if (firstErrorField) {
                var el = document.querySelector(firstErrorField);
                var top = el.getBoundingClientRect().top + window.pageYOffset - 120;
                window.scrollTo({ top: top, behavior: 'smooth' });
                setTimeout(function() { el.focus(); }, 400); // fokus setelah scroll
            }
        }
    });

    // Tombol Edit → card hilang, form muncul lagi dengan data lama
    $("#editData").click(function() {
        $("#cardData").fadeOut(500, function() {
            $("#nim").val($("#dataNim").text());
            $("#nama").val($("#dataNama").text());
            $("#email").val($("#dataEmail").text());
            $("#hp").val($("#dataHp").text());
            let jkVal = $("#dataJk").text();
            if (jkVal == "Laki-laki") $("#laki").prop("checked", true);
            else if (jkVal == "Perempuan") $("#perempuan").prop("checked", true);
            $("#prodi").val($("#dataProdi").text());
            $("#alamat").val($("#dataAlamat").text());
            $("#preview").attr("src", $("#fotoCard").attr("src"));
            bersihkanError();
            $("#formDaftar").fadeIn(500);
        });
    });

    // Tombol Reset → bersihkan preview dan error
    $("button[type='reset']").click(function() {
        setTimeout(function() {
            $("#preview").attr("src", "upload/avatar.png");
            bersihkanError();
            $("input[name='jk']").prop("checked", false);
        }, 10); // setTimeout 10ms: tunggu reset HTML selesai dulu
    });

});