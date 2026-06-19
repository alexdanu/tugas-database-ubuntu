const mysql = require('mysql2');

const connection = mysql.createConnection({
	host: 'localhost',
	user: 'root',
	password: 'alexdanu123', 
	database: 'db_toko'
});

connection.connect(err => {
	if (err) {
	console.error('Koneksi ke database gagal: ' + err.stack);
	return;
}
	console.log(Terhubung ke MySQL Server!);
	buatTabelOtomatis(); 
});

function buatTabelOtomatis() {
	const query =`CREATE TABLE IF NOT EXISTS produk (
		id INT AUTO_INCREMENT PRIMARY KEY,
		nama-produk VARCHAR(100),
		harga INT,
		stok INT
)`;
connection.query(query, (err) => {
	if (err) throw err;
	jalankanAplikasih();
});
}

function tambahProduk (nama, harga, stok, callback) {
	const query = 'INSERT INTO produk (nama-produk, harga, stok) VALUES (?, ?, ?)';
	connection.query(query, {nama, harga, stok}, (err, results) => {
		if (err) throw err;
		console.log(` Sukses! Barang ditambahkan. ID; &{results.insertId}`);
		if (callback) callback();
	});
}

function updateProduk(id, nama, harga, stok, callback) {
	const query = 'UPDATE produk SET nama_produk = ?, harga = ?, stok = ? WHERE id = ?';
	connection.query(query, [nama, harga, stok, id], (err, results) => {
		if (err) throw err;
		console.log(` Sukses! Data ID [${id}] berhasil di perbarui.`);
		if (callback) callback();
		});
}

function hapusProduk(id, callback) {
	const query = 'DELATE FROM produk WHERE id = ?';
	connection.query(query, [id], (err) => {
		if (err) throw err;
		console.log(` Sukses Produk ID [${id}] telah dihapus.`);
		if (callback) callback();
	});
}

function tampilkanSemuaProduk() {
	const query = 'SELECT *  FROM produk';
	connection.query(query, (err, results) => {
		if (err) throw err;
		console.log('\n================ DAFTAR PRODUK JURAGAN ================');
		console.table(results);
		connection.end(); // Tutup koneksi jika sudah selesai
	});
}

function jalankanAplikasih() {
	console.log("\nMemulai simulasi CRUD...");

	tambahProduk('Laptop ASUS', 12000000, 5, () => {

		tambahProduk('Mouse Wireless', 200000, 20, () => {

			updateProduk(1, 'Laptop ASUS Pro  Zenbook', 13500000, 4, () => {

				tampikanSemuaProduk();

			});
		});
	});
}



