const fs = require("fs");
const path = require("path");

const count = Number(process.argv[2]) || 5;
const outputPath = path.join(__dirname, "../src/module-data.js");

if (fs.existsSync(outputPath)) {
	console.log("Plik module-data.js już istnieje. Generowanie pominięte.");
	return;
}

fs.readFile("./names.txt", "utf8", (err, data) => {
	if (err) {
		console.error("Błąd odczytu names.txt:", err);
		return;
	}

	const rawNames = data
		.split(/[\n\s]+/)
		.map((s) => s.trim())
		.filter((n) => n.length > 0);

	const usedNames = {};
	const people = [];

	for (let i = 0; i < count; i++) {
		const name = rawNames[Math.floor(Math.random() * rawNames.length)];

		usedNames[name] = (usedNames[name] || 0) + 1;
		const email = `${name.toLowerCase()}${usedNames[name]}@wsei.edu.pl`;

		const year = Math.floor(Math.random() * 21) + 1990;
		const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
		const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, "0");
		const birthDate = `${year}-${month}-${day}`;

		const phone = `234-${Math.floor(100 + Math.random() * 900)}-${Math.floor(
			100 + Math.random() * 900
		)}`;

		people.push({
			id: i + 1,
			name,
			birthDate,
			email,
			phone,
			rating: 0,
			check: false,
		});
	}

	const content = `export const people = ${JSON.stringify(people, null, 2)};\n`;

	fs.writeFile(outputPath, content, (err) => {
		if (err) {
			console.error("Błąd zapisu module-data.js:", err);
			return;
		}
		console.log("Plik module-data.js został wygenerowany.");
	});
});
