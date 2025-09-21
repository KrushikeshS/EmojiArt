"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Copy, Download, Sparkles, Heart, Star, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { EmojiArtConverter } from "@/components/emoji-art-converter"
import { EmojiSelector } from "@/components/emoji-selector"

export default function HomePage() {
  const [inputText, setInputText] = useState("")
  const [selectedEmoji, setSelectedEmoji] = useState("🌹")
  const [emojiArt, setEmojiArt] = useState("")
  const [isConverting, setIsConverting] = useState(false)
  const { toast } = useToast()

  const handleConvert = async () => {
    if (!inputText.trim()) {
      toast({
        title: "Please enter some text",
        description: "Type something beautiful to convert into emoji art!",
        variant: "destructive",
      })
      return
    }

    setIsConverting(true)

    // Simulate conversion process with a slight delay for better UX
    setTimeout(() => {
      const converter = new EmojiArtConverter()
      const result = converter.convertToArt(inputText.trim(), selectedEmoji)
      setEmojiArt(result)
      setIsConverting(false)

      // Show success toast with confetti effect
      toast({
        title: "✨ Art Created!",
        description: "Your beautiful emoji art is ready to share!",
      })
    }, 800)
  }

  const handleCopy = async () => {
    if (!emojiArt) return

    try {
      await navigator.clipboard.writeText(emojiArt)
      toast({
        title: "Copied to clipboard! 📋",
        description: "Your emoji art is ready to paste anywhere!",
      })
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please select and copy the text manually.",
        variant: "destructive",
      })
    }
  }

  const handleDownload = () => {
    if (!emojiArt) return

    const element = document.createElement("a")
    const file = new Blob([emojiArt], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `emoji-art-${Date.now()}.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    toast({
      title: "Downloaded! 📥",
      description: "Your emoji art has been saved as a text file.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 sm:gap-2 text-2xl sm:text-3xl">
              <Sparkles className="h-6 w-6 sm:h-8 sm:w-8 text-primary animate-pulse" />
              <span className="text-xl sm:text-2xl">✨</span>
            </div>
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                EmojiArt
              </h1>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">Transform text into beautiful emoji art</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-balance mb-4">Create Stunning Visual Messages</h2>
          <p className="text-base sm:text-lg text-muted-foreground text-balance max-w-2xl mx-auto px-2">
            Turn your words into beautiful emoji art patterns. Perfect for social media, messages, and creative
            expression!
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* Input Section */}
          <Card className="shadow-lg border-2 border-primary/10">
            <CardHeader className="pb-4 sm:pb-6">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Zap className="h-5 w-5 text-primary" />
                Create Your Art
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              <div>
                <label htmlFor="text-input" className="block text-sm font-medium mb-2">
                  Enter your text
                </label>
                <Textarea
                  id="text-input"
                  placeholder="Type something beautiful... like 'LOVE' or 'HELLO'"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[100px] sm:min-h-[120px] text-base sm:text-lg resize-none focus:ring-2 focus:ring-primary border-2 border-border/60 hover:border-border/80 transition-colors"
                  maxLength={50}
                />
                <p className="text-xs text-muted-foreground mt-1">{inputText.length}/50 characters</p>
              </div>

              <EmojiSelector selectedEmoji={selectedEmoji} onEmojiSelect={setSelectedEmoji} />

              <Button
                onClick={handleConvert}
                disabled={isConverting || !inputText.trim()}
                className="w-full h-11 sm:h-12 text-base sm:text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isConverting ? (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                    Creating Magic...
                  </>
                ) : (
                  <>
                    <Star className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Create Emoji Art
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Output Section */}
          <Card className="shadow-lg border-2 border-secondary/10">
            <CardHeader className="pb-4 sm:pb-6">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Heart className="h-5 w-5 text-secondary" />
                Your Emoji Art
              </CardTitle>
            </CardHeader>
            <CardContent>
              {emojiArt ? (
                <div className="space-y-4">
                  <div className="bg-muted/50 rounded-lg p-3 sm:p-4 lg:p-6 font-mono text-center leading-tight overflow-x-auto min-h-[180px] sm:min-h-[200px] flex items-center justify-center">
                    <pre className="whitespace-pre text-[10px] xs:text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl max-w-full">
                      {emojiArt}
                    </pre>
                  </div>

                  <div className="flex gap-2 justify-center">
                    <Button
                      onClick={handleCopy}
                      variant="outline"
                      size="sm"
                      className="flex-1 max-w-28 sm:max-w-32 bg-transparent text-sm"
                    >
                      <Copy className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      Copy
                    </Button>
                    <Button
                      onClick={handleDownload}
                      variant="outline"
                      size="sm"
                      className="flex-1 max-w-28 sm:max-w-32 bg-transparent text-sm"
                    >
                      <Download className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 sm:py-12 text-muted-foreground">
                  <div className="text-4xl sm:text-6xl mb-4">🎨</div>
                  <p className="text-base sm:text-lg">Your emoji art will appear here</p>
                  <p className="text-sm mt-2 px-4">Enter some text and click "Create Emoji Art" to get started!</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Examples Section */}
        <div className="mt-12 sm:mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-6 sm:mb-8">Popular Examples</h3>
          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-3">
            {[
              { text: "LOVE", emoji: "❤️" },
              { text: "HELLO", emoji: "👋" },
              { text: "STAR", emoji: "⭐" },
              { text: "SMILE", emoji: "😊" },
              { text: "PEACE", emoji: "✌️" },
              { text: "MAGIC", emoji: "✨" },
            ].map((example, index) => (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-md transition-shadow border border-border/50 hover:border-primary/30"
                onClick={() => {
                  setInputText(example.text)
                  setSelectedEmoji(example.emoji)
                }}
              >
                <CardContent className="p-3 sm:p-4 text-center">
                  <div className="text-xl sm:text-2xl mb-2">{example.emoji}</div>
                  <Badge variant="secondary" className="text-xs">
                    {example.text}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 mt-16 sm:mt-20">
        <div className="container mx-auto px-4 py-6 sm:py-8 text-center">
          <p className="text-muted-foreground text-sm sm:text-base">
            Made with <span className="text-red-500">❤️</span> for creative expression
          </p>
          <p className="text-xs text-muted-foreground mt-2">Share your beautiful emoji art with the world!</p>
        </div>
      </footer>
    </div>
  )
}
