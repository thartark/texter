#!/bin/bash
echo "=================================================="
echo "TextCraft Pro - API Issues Fix Guide"
echo "=================================================="
echo ""
echo "🔴 PROBLEM: 'Failed to fetch' on AI buttons"
echo ""
echo "🎯 CAUSES:"
echo "   1. CORS restrictions in Gmail"
echo "   2. Hugging Face API changes"
echo "   3. Network/firewall issues"
echo "   4. Invalid or expired token"
echo ""
echo "🚀 SOLUTIONS (try in order):"
echo ""
echo "1. 🔧 USE CORS PROXY (for Gmail)"
echo "   The extension now includes automatic CORS proxy fallback."
echo "   If direct API fails, it tries corsproxy.io automatically."
echo ""
echo "2. 🔄 UPDATE TOKEN"
echo "   Get a NEW token from:"
echo "   https://huggingface.co/settings/tokens"
echo "   Delete old token, save new one"
echo ""
echo "3. 🌐 TEST API DIRECTLY"
echo "   Open DevTools (F12) → Console, paste:"
cat << 'DIRECT_TEST'
fetch('https://api-inference.huggingface.co/models/t5-base', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    inputs: 'Test text.',
    parameters: { max_length: 20 }
  })
}).then(r => console.log(r.status, r.ok))
  .catch(e => console.error('Error:', e))
DIRECT_TEST
echo ""
echo "4. ⚙️ DISABLE CORS TEMPORARILY (Chrome flags)"
echo "   Close Chrome, then run:"
echo ""
echo "   Mac/Linux:"
echo "   open -n -a \"Google Chrome\" --args --disable-web-security --user-data-dir=\"/tmp/chrome_test\""
echo ""
echo "   Windows:"
echo "   chrome.exe --disable-web-security --user-data-dir=\"C:/chrome_temp\""
echo ""
echo "5. 🧪 TEST ON SIMPLE PAGE"
echo "   Create a plain HTML page with textarea"
echo "   Not Gmail. If works there, it's CORS issue."
echo ""
echo "📝 WHAT WAS FIXED:"
echo ""
echo "✅ Automatic CORS proxy fallback"
echo "   - Tries direct API first"
echo "   - Falls back to corsproxy.io if fails"
echo "   - Better error messages"
echo ""
echo "✅ Stats panel stays longer"
echo "   - Now shows for 10 seconds (was 3)"
echo "   - Has hide button"
echo "   - More detailed statistics"
echo ""
echo "✅ Better UI"
echo "   - Improved button styling"
echo "   - Gradient backgrounds"
echo "   - Clearer status indicators"
echo ""
echo "🔄 After applying fix:"
echo "   1. chrome://extensions/ → Refresh extension"
echo "   2. Reload Gmail (F5)"
echo "   3. Test AI buttons again"
echo ""
echo "The AI buttons should now work with CORS proxy fallback!"
