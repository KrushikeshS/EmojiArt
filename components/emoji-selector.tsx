"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface EmojiSelectorProps {
  selectedEmoji: string
  onEmojiSelect: (emoji: string) => void
}

export function EmojiSelector({ selectedEmoji, onEmojiSelect }: EmojiSelectorProps) {
  const popularEmojis = [
    "🌹",
    "❤️",
    "⭐",
    "✨",
    "🔥",
    "💎",
    "🌟",
    "💫",
    "🎯",
    "🎨",
    "🌈",
    "🦋",
    "🌸",
    "🌺",
    "🌻",
    "🌷",
    "💝",
    "🎁",
    "🏆",
    "👑",
    "💯",
    "🎪",
    "🎭",
    "🎨",
  ]

  return (
    <div>
      <label className="block text-sm font-medium mb-3">Choose your emoji</label>
      <Card className="border border-border/50">
        <CardContent className="p-4">
          <div className="grid grid-cols-6 gap-2">
            {popularEmojis.map((emoji) => (
              <Button
                key={emoji}
                variant={selectedEmoji === emoji ? "default" : "outline"}
                size="sm"
                className={`h-10 w-10 p-0 text-lg hover:scale-110 transition-transform ${
                  selectedEmoji === emoji ? "bg-primary text-primary-foreground border-primary" : "hover:bg-accent"
                }`}
                onClick={() => onEmojiSelect(emoji)}
              >
                {emoji}
              </Button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 text-center">
            Selected: <span className="text-lg">{selectedEmoji}</span>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
