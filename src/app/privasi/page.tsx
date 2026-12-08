import type { Metadata } from "next";
import { situs } from "@/lib/situs";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi aplikasi YenRapi: catatan keuangan disimpan terenkripsi " +
    "di HP pengguna. Tanpa akun YenRapi, iklan, atau pelacakan.",
};

/** Alamat tetap: /privasi.html (dipakai di Google Play dan App Store). */
export default function PrivasiPage() {
  return (
    <div className="wrap page">
      <div className="prose">
      <article id="id">
        <h1>Kebijakan Privasi</h1>
        <p className="meta">Diperbarui 8 Desember 2026 (termasuk cadangan Google Drive, mulai versi 2.3.0) · Berlaku sejak 8 Desember 2026 · Aplikasi YenRapi untuk Android dan iPhone</p>

        <div className="note">
          <strong>Singkatnya:</strong> catatan keuangan dan fotomu disimpan <strong>terenkripsi di HP-mu</strong> dan
          tidak dikirim ke kami. Tidak ada akun YenRapi, iklan, atau pelacakan. Internet dipakai untuk mengambil angka
          kurs ¥ → Rp (bisa dimatikan) dan, hanya kalau kamu menyalakannya, untuk menyimpan cadangan terkunci ke
          Google Drive milikmu. Pustaka Google di dalam aplikasi dapat mengirim data teknis ke Google.
        </div>

        <h2>1. Siapa kami</h2>
        <p>YenRapi dibuat oleh pengembang perorangan untuk membantu orang Indonesia yang tinggal di Jepang
        mengelola keuangan. Kontak: <a href={`mailto:${situs.email}`}>{situs.email}</a>.</p>

        <h2>2. Data yang kamu masukkan</h2>
        <p>Data yang kamu catat di aplikasi — misalnya transaksi, saldo rekening, slip gaji, anggaran, target,
        utang, kiriman uang, tagihan, aset, dan foto dokumen — disimpan di penyimpanan internal HP-mu dalam
        database yang <strong>dienkripsi</strong>. Kunci enkripsinya disimpan di penyimpanan aman HP (Android
        Keystore, atau Keychain di iPhone). Di iPhone, sisa kunci di Keychain dibersihkan saat aplikasi dipasang
        ulang. Catatan ini tidak dikirim ke pengembang.</p>

        <h2>3. Internet, tanpa akun YenRapi, tanpa pelacakan</h2>
        <ul>
          <li>YenRapi sendiri memakai internet untuk mengambil kurs pasar ¥ → Rp dan, bila kamu menyalakannya, untuk cadangan Google Drive (bagian 7). Selain itu, pustaka Google
          ML Kit di dalam aplikasi dapat menghubungi Google (lihat bagian 4).</li>
          <li>Saat aplikasi dibuka dan kurs tersimpan sudah lebih dari 6 jam, aplikasi meminta angka kurs ke
          layanan kurs publik: <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a> (kurs acuan
          Bank Sentral Eropa), dengan <a href="https://www.exchangerate-api.com" rel="noopener">ExchangeRate-API</a>{" "}
          sebagai cadangan di Android (di iPhone hanya Frankfurter). Permintaan itu <strong>tidak berisi</strong> data keuanganmu, nama, atau ID
          perangkat. Seperti koneksi internet pada umumnya, layanan tersebut dapat melihat alamat IP HP-mu;
          YenRapi tidak menerima atau menyimpan alamat itu.</li>
          <li>Kamu bisa mematikannya di <strong>Pengaturan → Kurs otomatis</strong>. Setelah dimatikan,
          YenRapi tidak lagi mengambil kurs dan memakai kurs dari kiriman terakhirmu atau kurs perkiraan.</li>
          <li>Tidak ada pendaftaran di YenRapi. Masuk dengan Google hanya opsional, untuk cadangan ke Google Drive
          (lihat bagian 7).</li>
          <li>Tidak ada iklan dan tidak ada pelacakan.</li>
          <li>Kami (pengembang) tidak mengumpulkan, menjual, atau membagikan catatanmu.</li>
        </ul>

        <h2>4. Kamera, foto, dan Google ML Kit</h2>
        <p>Kamera atau galeri hanya dibuka saat kamu memilihnya, misalnya untuk memotret slip gaji, bukti
        kiriman, atau dokumen. Teks dari foto dibaca <strong>di HP</strong> memakai Google ML Kit. Menurut
        Google, foto dan hasil bacaannya tidak dikirim ke server Google.</p>
        <p>Namun ML Kit <strong>mengirim data teknis</strong> kepada Google, antara lain informasi perangkat dan
        aplikasi, pengenal per pemasangan, performa, pengaturan fitur, jenis kejadian, dan kode kesalahan.
        Google memakainya untuk mengukur performa, memperbaiki dan merawat layanannya, serta mendeteksi
        penyalahgunaan. Pemrosesan ini mengikuti{" "}
        <a href="https://policies.google.com/privacy" rel="noopener">Kebijakan Privasi Google</a>.</p>
        <p>Foto hanya disimpan jika kamu memilih menyimpannya, dan disimpan terenkripsi.</p>

        <h2>5. Kunci aplikasi dan biometrik</h2>
        <p>Jika kamu menyalakan kunci aplikasi, pemeriksaan sidik jari, wajah, PIN, atau kode sandi dilakukan
        oleh sistem HP (Android atau iOS). YenRapi hanya menerima hasil “berhasil” atau “gagal”; data biometrik
        tidak pernah diterima atau disimpan oleh aplikasi.</p>

        <h2>6. Pengingat</h2>
        <p>Pengingat tagihan dan dokumen adalah notifikasi lokal yang dijadwalkan di HP-mu. Pengingat mati
        secara bawaan dan bisa dinyalakan atau dimatikan di Pengaturan.</p>

        <h2>7. File backup</h2>
        <p>File backup hanya dibuat jika kamu memintanya. File itu dienkripsi dengan password yang kamu
        pilih (untuk file backup manual, password tidak disimpan oleh aplikasi) dan disimpan di tempat yang kamu pilih. Jika kamu
        menyimpannya di layanan penyimpanan lain (misalnya Google Drive), file tersebut tunduk pada
        kebijakan layanan itu, tetapi isinya tetap terenkripsi.</p>
        <p><strong>Cadangan ke Google Drive (opsional, mati secara bawaan).</strong> Kalau kamu menyalakannya, kamu
        masuk dengan akun Google dan memberi izin hanya ke folder tersembunyi milik aplikasi di Google Drive-mu.
        YenRapi tidak bisa melihat file Drive lainnya. Cadangan dikunci di HP dengan passwordmu sebelum diunggah.
        Cadangan otomatis berjalan saat aplikasi dibuka, paling sering seminggu sekali, bila ada perubahan data.
        Supaya bisa otomatis, password disimpan di penyimpanan aman HP-mu dan dihapus saat cadangan otomatis
        dimatikan. Alamat email akunmu ditampilkan di aplikasi. Kami tidak menerima email, password, atau isi
        cadanganmu. Proses masuk ditangani pustaka Google, yang dapat mengumpulkan data akun dan perangkat menurut{" "}
        <a href="https://policies.google.com/privacy" rel="noopener">Kebijakan Privasi Google</a>.</p>

        <h2>8. Menghapus data</h2>
        <ul>
          <li>Buka <strong>Pengaturan → Hapus semua data</strong> untuk menghapus semua data dan foto dari HP.</li>
          <li>Menghapus (uninstall) aplikasi juga menghapus semua datanya dari HP.</li>
          <li>Cadangan di Google Drive bisa dihapus lewat <strong>Backup → Matikan → “Hapus juga”</strong>, atau lewat
          pengaturan akun Google.</li>
          <li>File backup yang kamu simpan sendiri tidak ikut terhapus; hapus file itu secara manual jika
          tidak diperlukan.</li>
        </ul>
        <p>Karena kami tidak menyimpan datamu, kami tidak dapat memulihkan data yang sudah dihapus atau
        password backup yang terlupa.</p>

        <h2>9. Anak-anak</h2>
        <p>YenRapi tidak ditujukan untuk anak di bawah 13 tahun.</p>

        <h2>10. Perubahan kebijakan</h2>
        <p>Jika nanti ada fitur lain yang menggunakan internet (misalnya sinkronisasi cloud opsional), fitur
        itu akan bersifat pilihan, dan kebijakan ini akan diperbarui <strong>sebelum</strong> fitur tersebut
        dirilis, seperti yang dilakukan untuk kurs otomatis di versi 2.0.0. Tanggal di bagian atas halaman ini menunjukkan versi terbaru.</p>

        <h2>11. Kontak</h2>
        <p>Pertanyaan tentang privasi: <a href={`mailto:${situs.email}`}>{situs.email}</a>.</p>

        {situs.goatcounter && (
          <>
            <h2>12. Website</h2>
            <p>Kebijakan di atas berlaku untuk aplikasi. Website ini memakai{" "}
            <a href="https://www.goatcounter.com" rel="noopener">GoatCounter</a> untuk menghitung jumlah
            pengunjung per halaman. GoatCounter tidak memakai cookie, tidak menyimpan alamat IP, dan tidak
            mengikuti kamu ke situs lain. Yang tercatat hanya halaman yang dibuka, situs asal, jenis
            browser, ukuran layar, dan negara. Angka ini dipakai untuk menunjukkan jangkauan YenRapi kepada
            calon sponsor. Aplikasi YenRapi tidak terhubung dengan penghitung ini.</p>
          </>
        )}
      </article>

      <hr />

      <article id="en" lang="en">
        <h1>Privacy Policy</h1>
        <p className="meta">Updated December 8, 2026 (includes Google Drive backup, from version 2.3.0) · Effective December 8, 2026 · YenRapi for Android and iPhone</p>

        <div className="note">
          <strong>In short:</strong> your financial records and photos are stored <strong>encrypted on your
          phone</strong> and are not sent to us. No YenRapi account, no ads, no tracking. The internet is used to fetch
          the ¥ → Rp exchange rate (can be turned off) and, only if you turn it on, to keep a locked backup in your
          own Google Drive. Google libraries inside the app may send technical data to Google.
        </div>

        <h2>1. Who we are</h2>
        <p>YenRapi is made by an individual developer to help Indonesians living in Japan manage their money.
        Contact: <a href={`mailto:${situs.email}`}>{situs.email}</a>.</p>

        <h2>2. Data you enter</h2>
        <p>Everything you record in the app — such as transactions, account balances, payslips, budgets,
        goals, debts, remittances, bills, assets and document photos — is stored in your phone’s internal
        storage in an <strong>encrypted</strong> database. The encryption key is kept in your phone’s secure
        storage (Android Keystore, or the Keychain on iPhone). On iPhone, leftover Keychain keys are cleared when
        the app is reinstalled. These records are not sent to the developer.</p>

        <h2>3. Internet, no YenRapi account, no tracking</h2>
        <ul>
          <li>YenRapi itself uses the internet to fetch the market ¥ → Rp rate and, if you turn it on, for Google Drive backup (section 7). In addition, the Google ML Kit
          library inside the app may contact Google (see section 4).</li>
          <li>When the app is opened and the saved rate is more than 6 hours old, it asks a public exchange-rate
          service for the rate: <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a> (European
          Central Bank reference rates), with <a href="https://www.exchangerate-api.com" rel="noopener">ExchangeRate-API</a>{" "}
          as a fallback on Android (iPhone uses Frankfurter only). The request <strong>contains none</strong> of your financial data, name or device ID.
          As with any internet connection, the service can see your phone&rsquo;s IP address; YenRapi does not
          receive or store it.</li>
          <li>You can turn this off in <strong>Settings → Automatic rate</strong> (Pengaturan → Kurs otomatis).
          When it is off, YenRapi no longer fetches rates and uses the rate from your last remittance or an
          estimated rate.</li>
          <li>There is no YenRapi sign-up. Signing in with Google is optional and only used for Google Drive backup
          (see section 7).</li>
          <li>No ads and no tracking.</li>
          <li>We (the developer) do not collect, sell, or share your records.</li>
        </ul>

        <h2>4. Camera, photos, and Google ML Kit</h2>
        <p>The camera or gallery opens only when you choose to, for example to photograph a payslip, a
        remittance receipt or a document. Text is read <strong>on your phone</strong> using Google ML Kit.
        According to Google, your images and the recognition results are not sent to Google’s servers.</p>
        <p>ML Kit <strong>does send technical data</strong> to Google, such as device and app information,
        per-installation identifiers, performance, feature settings, event types, and error codes. Google uses it
        to measure performance, improve and maintain its services, and detect misuse. This processing is covered
        by{" "}<a href="https://policies.google.com/privacy" rel="noopener">Google’s Privacy Policy</a>.</p>
        <p>Photos are kept only if you choose to save them, and are stored encrypted.</p>

        <h2>5. App lock and biometrics</h2>
        <p>If you turn on the app lock, fingerprint, face, PIN or passcode checks are performed by your phone’s
        system (Android or iOS). YenRapi only receives a “success” or “failure” result; biometric data is never
        received or stored by the app.</p>

        <h2>6. Reminders</h2>
        <p>Bill and document reminders are local notifications scheduled on your phone. They are off by
        default and can be turned on or off in Settings.</p>

        <h2>7. Backup files</h2>
        <p>A backup file is created only when you ask for one. It is encrypted with a password you choose (for manual backup files, the app does not store the password) and saved wherever you choose. If you keep it in another storage
        service (such as Google Drive), that service’s policy applies to the file, but its contents remain
        encrypted.</p>
        <p><strong>Google Drive backup (optional, off by default).</strong> If you turn it on, you sign in with Google
        and grant access only to the app’s own hidden folder in your Google Drive. YenRapi cannot see your other
        Drive files. Backups are locked on your phone with your password before upload. Automatic backup runs when
        the app is opened, at most once a week, if your data changed. To make this possible, the password is kept in
        your phone’s secure storage and removed when automatic backup is turned off. Your account email is shown in
        the app. We never receive your email, password, or backup contents. Sign-in is handled by Google’s library,
        which may collect account and device data under{" "}
        <a href="https://policies.google.com/privacy" rel="noopener">Google’s Privacy Policy</a>.</p>

        <h2>8. Deleting your data</h2>
        <ul>
          <li>Open <strong>Settings → Delete all data</strong> (Pengaturan → Hapus semua data) to erase all
          data and photos from the phone.</li>
          <li>Uninstalling the app also removes all of its data from the phone.</li>
          <li>You can delete Drive backups via <strong>Backup → Turn off → “Delete too”</strong> (Matikan → “Hapus
          juga”), or in your Google account settings.</li>
          <li>Backup files you saved yourself are not deleted automatically; delete them manually if no
          longer needed.</li>
        </ul>
        <p>Because we do not store your data, we cannot recover deleted data or a forgotten backup
        password.</p>

        <h2>9. Children</h2>
        <p>YenRapi is not directed to children under 13.</p>

        <h2>10. Changes</h2>
        <p>If another feature that uses the internet is added later (for example optional cloud sync), it
        will be optional, and this policy will be updated <strong>before</strong> that feature is released,
        as was done for automatic exchange rates in version 2.0.0. The date
        at the top of this page shows the latest version.</p>

        <h2>11. Contact</h2>
        <p>Privacy questions: <a href={`mailto:${situs.email}`}>{situs.email}</a>.</p>

        {situs.goatcounter && (
          <>
            <h2>12. Website</h2>
            <p>The policy above covers the app. This website uses{" "}
            <a href="https://www.goatcounter.com" rel="noopener">GoatCounter</a> to count visitors per
            page. GoatCounter sets no cookies, does not store IP addresses, and does not follow you to other
            sites. It records only the page viewed, the referring site, browser type, screen size, and
            country. These numbers show YenRapi&rsquo;s reach to potential sponsors. The YenRapi app is not
            connected to this counter.</p>
          </>
        )}
      </article>
      </div>
    </div>
  );
}
