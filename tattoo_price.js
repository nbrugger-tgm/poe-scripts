const API = "https://poe.ninja/poe1/api/economy";

const TATTOOS = {
	"tattoo-of-the-ngamahu-firewalker": { type: "str", weight: 3 },
	"tattoo-of-the-ngamahu-shaman": { type: "str", weight: 3 },
	"tattoo-of-the-ngamahu-warrior": { type: "str", weight: 3 },
	"tattoo-of-the-ngamahu-warmonger": { type: "str", weight: 1 },
	"tattoo-of-the-ngamahu-woodcarver": { type: "str", weight: 1 },
	"tattoo-of-the-kitava-blood-drinker": { type: "str", weight: 2 },
	"tattoo-of-the-kitava-rebel": { type: "str", weight: 2 },
	"tattoo-of-the-kitava-warrior": { type: "str", weight: 2 },
	"tattoo-of-the-kitava-shaman": { type: "str", weight: 1 },
	"tattoo-of-the-tukohama-shaman": { type: "str", weight: 3 },
	"tattoo-of-the-tukohama-warrior": { type: "str", weight: 3 },
	"tattoo-of-the-tukohama-brawler": { type: "str", weight: 3 },
	"tattoo-of-the-tukohama-warmonger": { type: "str", weight: 1 },
	"tattoo-of-the-tukohama-warcaller": { type: "str", weight: 1 },
	"tattoo-of-the-rongokurai-warrior": { type: "str", weight: 3 },
	"tattoo-of-the-rongokurai-brute": { type: "str", weight: 3 },
	"tattoo-of-the-rongokurai-goliath": { type: "str", weight: 3 },
	"tattoo-of-the-rongokurai-guard": { type: "str", weight: 1 },
	"tattoo-of-the-tasalio-bladedancer": { type: "str", weight: 3 },
	"tattoo-of-the-valako-shieldbearer": { type: "str", weight: 1 },
	"tattoo-of-the-tasalio-tideshifter": { type: "dex", weight: 3 },
	"tattoo-of-the-tasalio-warrior": { type: "dex", weight: 1 },
	"tattoo-of-the-tasalio-scout": { type: "dex", weight: 1 },
	"tattoo-of-the-arohongui-moonwarden": { type: "dex", weight: 3 },
	"tattoo-of-the-arohongui-scout": { type: "dex", weight: 3 },
	"tattoo-of-the-arohongui-warrior": { type: "dex", weight: 3 },
	"tattoo-of-the-ramako-scout": { type: "dex", weight: 3 },
	"tattoo-of-the-ramako-archer": { type: "dex", weight: 3 },
	"tattoo-of-the-ramako-sniper": { type: "dex", weight: 3 },
	"tattoo-of-the-ramako-fleetfoot": { type: "dex", weight: 1 },
	"tattoo-of-the-ramako-shaman": { type: "dex", weight: 1 },
	"tattoo-of-the-tawhoa-naturalist": { type: "dex", weight: 3 },
	"tattoo-of-the-tawhoa-scout": { type: "dex", weight: 3 },
	"tattoo-of-the-tawhoa-herbalist": { type: "dex", weight: 1 },
	"tattoo-of-the-kitava-heart-eater": { type: "int", weight: 4 },
	"tattoo-of-the-rongokurai-turtle": { type: "int", weight: 1 },
	"tattoo-of-the-tasalio-shaman": { type: "int", weight: 3 },
	"tattoo-of-the-arohongui-warmonger": { type: "int", weight: 1 },
	"tattoo-of-the-arohongui-shaman": { type: "int", weight: 1 },
	"tattoo-of-the-hinekora-warrior": { type: "int", weight: 3 },
	"tattoo-of-the-hinekora-deathwarden": { type: "int", weight: 3 },
	"tattoo-of-the-hinekora-shaman": { type: "int", weight: 3 },
	"tattoo-of-the-hinekora-storyteller": { type: "int", weight: 1 },
	"tattoo-of-the-hinekora-warmonger": { type: "int", weight: 1 },
	"tattoo-of-the-tawhoa-warrior": { type: "int", weight: 3 },
	"tattoo-of-the-tawhoa-shaman": { type: "int", weight: 1 },
	"tattoo-of-the-valako-stormrider": { type: "int", weight: 3 },
	"tattoo-of-the-valako-scout": { type: "int", weight: 3 },
	"tattoo-of-the-valako-warrior": { type: "int", weight: 3 },
	"tattoo-of-the-valako-shaman": { type: "int", weight: 1 },
};

async function main() {
	const leagues = await (await fetch(`${API}/leagues`)).json();
	const league = leagues[0].id;

	const url = `${API}/exchange/current/overview?league=${encodeURIComponent(league)}&type=Tattoo`;
	const data = await (await fetch(url)).json();

	const groups = { str: [], dex: [], int: [] };
	for (const line of data.lines) {
		const info = TATTOOS[line.id];
		if (info) groups[info.type].push({ price: line.primaryValue, weight: info.weight });
	}

	for (const type of ["str", "dex", "int"]) {
		const items = groups[type];
		const totalWeight = items.reduce((s, i) => s + i.weight, 0);
		const avg = items.reduce((s, i) => s + i.price * i.weight, 0) / totalWeight;
		console.log(`${type}: ${avg.toFixed(2)} ${data.core.primary} (${items.length} tattoos, weighted)`);
	}
}

main().catch((err) => {
	console.error(err.message);
	process.exit(1);
});
