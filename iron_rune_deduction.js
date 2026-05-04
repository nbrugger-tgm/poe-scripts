if(process.argv.length < 5) {
	console.log("Arguments: <Final es value> <explicit increase> <rune increase>")
	console.log("Example: 600 89 36")
	console.log("Increases are in % (not floating point)")
	return;
}
let es = process.argv[2];
let explicitInc = process.argv[3];
let runeInc = process.argv[4];
console.log("Calculating ES without runes")
console.log("ES with runes:",es)
console.log("% increased es (explicit)", explicitInc);
console.log("% increased es (rune)", runeInc);
let flat = es/(1+(explicitInc/100)+(runeInc/100))
let withoutRunes = flat*(1+(explicitInc/100))
console.log("ES without runes:",withoutRunes)
