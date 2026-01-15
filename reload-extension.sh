#!/bin/bash
echo "Reloading TextCraft Pro extension..."
echo ""

# Find extension ID
EXTENSION_ID=$(chrome://extensions | grep -o '"id":"[^"]*"' | head -1 | cut -d'"' -f4 2>/dev/null || echo "")

if [ -z "$EXTENSION_ID" ]; then
  echo "⚠️  Could not find extension ID automatically"
  echo ""
  echo "To reload manually:"
  echo "1. Go to chrome://extensions/"
  echo "2. Find 'TextCraft Pro'"
  echo "3. Click the refresh button 🔄"
else
  # Try to reload via Chrome API (if Chrome is running with remote debugging)
  curl -s "http://localhost:9222/json/version" >/dev/null 2>&1
  if [ $? -eq 0 ]; then
    echo "Attempting to reload extension $EXTENSION_ID..."
    # This requires Chrome to be started with remote debugging port
    # chrome --remote-debugging-port=9222
  fi
fi

echo ""
echo "📝 Manual reload steps:"
echo "1. Open chrome://extensions/"
echo "2. Find 'TextCraft Pro'"
echo "3. Click the refresh button (🔄) next to it"
echo "4. Refresh your test page (F5)"
echo ""
echo "🎯 Quick test: Open test-text-fields.html in Chrome"
