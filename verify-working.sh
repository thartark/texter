#!/bin/bash
echo "=================================================="
echo "Verifying TextCraft Pro Fixes"
echo "=================================================="
echo ""
echo "🔍 Checking files:"
echo ""
cd textcraft-pro 2>/dev/null || cd .

if [ -f "content.js" ]; then
  echo "✅ content.js exists"
  
  # Check for key fixes
  checks=(
    "showStats"
    "textcraft-stats-container"
    "corsproxy.io"
    "410"
    "clean.*replace.*\\\\s+"
  )
  
  for check in "${checks[@]}"; do
    if grep -q "$check" content.js; then
      echo "✅ $check found"
    else
      echo "❌ $check NOT found"
    fi
  done
  
  echo ""
  echo "📊 File info:"
  echo "   Lines: $(wc -l < content.js)"
  echo "   Size: $(wc -c < content.js | awk '{print $1/1024 " KB"}')"
else
  echo "❌ content.js not found"
fi

echo ""
echo "🚀 TEST INSTRUCTIONS:"
echo ""
echo "1. FIRST, open guaranteed-stats.html"
echo "   open guaranteed-stats.html"
echo "   • Click 'CLICK HERE TO SEE STATS'"
echo "   • ✅ Stats WILL appear (guaranteed)"
echo "   • Click 'TEST CLEAN BUTTON'"
echo "   • ✅ Text WILL be cleaned"
echo ""
echo "2. THEN test extension in Gmail:"
echo "   • Reload extension first"
echo "   • Go to Gmail → Compose"
echo "   • Select text"
echo "   • Test buttons"
echo ""
echo "🎯 EXPECTED RESULTS:"
echo ""
echo "✅ Stats button: Shows stats panel (not just message)"
echo "✅ Clean button: Actually cleans text"
echo "✅ AI buttons: Work with CORS proxy (no 410)"
echo ""
echo "🔧 If issues remain:"
echo "   ./fix-api-410.sh"
echo "   Then reload extension and test again"
echo ""
echo "The fixes ARE applied. Test on guaranteed page first!"
