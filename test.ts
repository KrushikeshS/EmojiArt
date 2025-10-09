const { EmojiArtConverter } = require('./components/emoji-art-converter');

function testEmojiArt() {
    const converter = new EmojiArtConverter();

    // Enable debug mode to see what's happening
    converter.setDebugMode(true);

    // Test individual characters
    console.log("Testing individual characters:");
    console.log("H:", "\n" + converter.convertToArt("H", "🌹"));
    console.log("\nE:", "\n" + converter.convertToArt("E", "🌹"));
    console.log("\nL:", "\n" + converter.convertToArt("L", "🌹"));
    console.log("\nO:", "\n" + converter.convertToArt("O", "🌹"));

    // Test the word HELLO
    console.log("\nTesting full word 'HELLO':");
    console.log(converter.convertToArt("HELLO", "🌹"));

    // Test with spaces
    console.log("\nTesting with spaces 'H E L L O':");
    console.log(converter.convertToArt("H E L L O", "🌹"));
}

testEmojiArt();
