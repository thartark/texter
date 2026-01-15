#!/bin/bash
echo "=================================================="
echo "TextCraft Pro - Toolbar Diagnostic"
echo "=================================================="
echo ""
echo "🔍 Checking why toolbar isn't showing..."
echo ""

cd textcraft-pro 2>/dev/null || cd .

echo "📋 File Status:"
echo ""

# Check if files exist
files=("manifest.json" "content.js" "background.js" "options.js" "popup.html")
for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "✅ $file exists"
  else
    echo "❌ $file MISSING"
  fi
done

echo ""
echo "🔧 Content.js check:"
if [ -f "content.js" ]; then
  echo "File size: $(wc -l < content.js) lines"
  
  # Check for key components
  checks=(
    "class.*TextCraft"
    "showToolbar"
    "isTextField"
    "createToolbar"
    "999999999"
  )
  
  for check in "${checks[@]}"; do
    if grep -q "$check" content.js; then
      echo "✅ $check found"
    else
      echo "❌ $check NOT found"
    fi
  done
fi

echo ""
echo "🚀 Chrome Extension Status:"
echo ""
echo "1. Go to: chrome://extensions/"
echo "2. Find 'TextCraft Pro'"
echo "3. Check:"
echo "   - Is it enabled? (toggle should be ON)"
echo "   - Any errors? (red text)"
echo "   - Permissions: storage, activeTab, scripting"
echo "   - Host permissions: <all_urls>"
echo ""
echo "🔄 Reload Steps:"
echo ""
echo "1. COMPLETE RELOAD:"
echo "   a. chrome://extensions/ → TextCraft Pro → Refresh 🔄"
echo "   b. Reload Gmail page (F5)"
echo "   c. Wait 5 seconds"
echo "   d. Click in compose field"
echo ""
echo "2. DEBUG in Console (F12):"
echo "   // Check if TextCraft loaded"
echo "   typeof TextCraft"
echo ""
echo "   // Manually trigger toolbar"
echo "   showTextCraft()"
echo ""
echo "   // Check active element"
echo "   document.activeElement.tagName"
echo ""
echo "3. TEST on simple page:"
echo "   Create test.html with: <textarea>Test</textarea>"
echo "   Open it and click in textarea"
echo ""
echo "🎯 Common Issues:"
echo ""
echo "🔴 No console output?"
echo "   - Check content.js is loading (Network tab)"
echo "   - Check for extension errors"
echo ""
echo "🔴 'TextCraft is not defined'?"
echo "   - Extension not loaded properly"
echo "   - Complete reload needed"
echo ""
echo "🔴 Toolbar flashes then disappears?"
echo "   - z-index conflict"
echo   - Gmail removing foreign elements
echo ""
echo "📝 The new simplified version:"
echo "   - Uses z-index: 999999999 (extremely high)"
echo "   - Simple, reliable event listeners"
echo "   - Better text field detection"
echo "   - Fixed API 410 error"
echo ""
echo "Run the fix script and reload completely!"
