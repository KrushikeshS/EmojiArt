export class EmojiArtConverter {
  private readonly patterns: { [key: string]: string[] } = {
    H: ["# #", "# #", "###", "# #", "# #"],
    E: ["###", "#", "###", "#", "###"],
    L: ["#", "#", "#", "#", "###"],
    O: ["###", "# #", "# #", "# #", "###"],
    A: ["###", "# #", "###", "# #", "# #"],
    B: ["###", "# #", "###", "# #", "###"],
    C: ["###", "#", "#", "#", "###"],
    D: ["##", "# #", "# #", "# #", "##"],
    F: ["###", "#", "###", "#", "#"],
    G: ["###", "#", "# #", "# #", "###"],
    I: ["###", " # ", " # ", " # ", "###"],
    J: ["###", " # ", " # ", "# #", "###"],
    K: ["# #", "##", "#", "##", "# #"],
    M: ["# #", "###", "# #", "# #", "# #"],
    N: ["# #", "###", "# #", "# #", "# #"],
    P: ["###", "# #", "###", "#", "#"],
    Q: ["###", "# #", "# #", "###", "  #"],
    R: ["###", "# #", "###", "##", "# #"],
    S: ["###", "#", "###", "  #", "###"],
    T: ["###", " # ", " # ", " # ", " # "],
    U: ["# #", "# #", "# #", "# #", "###"],
    V: ["# #", "# #", "# #", "# #", " # "],
    W: ["# #", "# #", "# #", "###", "# #"],
    X: ["# #", "# #", " # ", "# #", "# #"],
    Y: ["# #", "# #", " # ", " # ", " # "],
    Z: ["###", "  #", " # ", "#", "###"],
    " ": ["   ", "   ", "   ", "   ", "   "],
  };

  convertToArt(text: string, emoji: string): string {
    // Convert to uppercase and initialize result lines
    const cleanText = text.trim().toUpperCase();
    const result = ["", "", "", "", ""];

    // Process each character
    for (let i = 0; i < cleanText.length; i++) {
      const char = cleanText[i];
      const pattern = this.patterns[char] || this.patterns[" "];

      // Process each line
      for (let line = 0; line < 5; line++) {
        // Convert pattern line to emoji art
        result[line] += pattern[line].replace(/#/g, emoji).replace(/ /g, " ");
      }

      // Add space between characters except after last character
      if (i < cleanText.length - 1) {
        for (let line = 0; line < 5; line++) {
          result[line] += " ";
        }
      }
    }

    return result.join("\n");
  }
}
