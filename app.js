// Class Pelanggan
class Pelanggan {
  constructor(nama, nomorTelepon, kendaraanDisewa) {
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.kendaraanDisewa = kendaraanDisewa;
  }

  // Method untuk menampilkan data pelanggan
  getInfo() {
    return `Nama: ${this.nama}, No HP: ${this.nomorTelepon}, Kendaraan: ${this.kendaraanDisewa}`;
  }
}

// Class Sistem Manajemen Transportasi
class SistemTransportasi {
  constructor() {
    this.daftarPelanggan = [];
  }

  // Method untuk mencatat transaksi penyewaan
  sewaKendaraan(nama, nomorTelepon, kendaraan) {
    const pelangganBaru = new Pelanggan(nama, nomorTelepon, kendaraan);
    this.daftarPelanggan.push(pelangganBaru);
    console.log(`Transaksi berhasil! ${nama} menyewa ${kendaraan}.`);
  }

  // Method untuk menampilkan daftar pelanggan
  tampilkanPelanggan() {
    console.log("=== Daftar Pelanggan yang Sedang Menyewa Kendaraan ===");
    if (this.daftarPelanggan.length === 0) {
      console.log("Belum ada pelanggan yang menyewa kendaraan.");
    } else {
      this.daftarPelanggan.forEach((pelanggan, index) => {
        console.log(`${index + 1}. ${pelanggan.getInfo()}`);
      });
    }
  }
}

// --- Contoh penggunaan sistem ---
const sistem = new SistemTransportasi();

// Mencatat transaksi penyewaan
sistem.sewaKendaraan("Mamat", "08123456789", "Mobil");
sistem.sewaKendaraan("Jono", "082233445566", "Motor");
sistem.sewaKendaraan("Sinta", "083344556677", "Bus");
sistem.sewaKendaraan("Asep", "0833343470934", "Minibus");

// Menampilkan daftar pelanggan
sistem.tampilkanPelanggan();
