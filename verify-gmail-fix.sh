#!/bin/bash
echo "=================================================="
echo "TextCraft Pro - Gmail Fix Verification"
echo "=================================================="
echo ""
echo "Checking if Gmail fixes are applied..."
echo ""

cd textcraft-pro 2>/dev/null || cd .

echo "🔍 Checking content.js for Gmail fixes:"
echo ""

# Check for key Gmail fix features
checks=(
  "MutationObserver"
  "999999"
  "stickyToolbar"
  "data-textcraft"
  "isGmailTextField"
  "ensureToolbarStays"
  "gmailObserver"
)

for check in "${checks[@]}"; do
  if grep -q "$check" content.js; then
    echo "✅ $check"
  else
    echo "❌ $check (MISSING)"
  fi
done

echo ""
echo "🔍 Checking background.js updates:"
if grep -q "pingToolbar" background.js; then
  echo "✅ Toolbar ping system"
else
  echo "❌ Toolbar ping system"
fi

if grep -q "999999" background.js; then
  echo "✅ High z-index setting"
else
  echo "❌ High z-index setting"
fi

echo ""
echo "🚀 To apply fixes:"
echo "1. Run: chrome://extensions/ → Refresh TextCraft Pro 🔄"
echo "2. Run: ./gmail-refresh.sh"
echo "3. Open Gmail and test"
echo ""
echo "📋 What the fix does:"
echo "   • Monitors Gmail's DOM for toolbar removal"
echo "   • Re-adds toolbar automatically if removed"
echo "   • Uses higher z-index (999999)"
echo "   • Sticky mode enabled by default"
echo "   • Better Gmail editor detection"
echo ""
echo "🎯 Expected behavior:"
echo "   • Toolbar appears when clicking in Gmail compose"
echo "   • Toolbar stays visible (doesn't disappear)"
echo "   • Can be dragged and pinned"
echo "   • Works with Gmail's dynamic interface"
echo ""
echo "Run ./debug-gmail.sh for more debugging help!"
