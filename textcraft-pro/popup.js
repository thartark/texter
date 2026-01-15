document.addEventListener('DOMContentLoaded', async () => {
  const tokenInput = document.getElementById('tokenInput');
  const saveTokenBtn = document.getElementById('saveToken');
  const testTokenBtn = document.getElementById('testToken');
  const statusDiv = document.getElementById('status');
  const wordCountEl = document.getElementById('wordCount');
  const charCountEl = document.getElementById('charCount');

  // Load current token
  const result = await chrome.storage.sync.get(['hfToken']);
  if (result.hfToken) {
    tokenInput.value = result.hfToken;
    updateStatus('active', 'AI Ready');
  } else {
    updateStatus('inactive', 'No Token');
  }

  // Save token
  saveTokenBtn.addEventListener('click', async () => {
    const token = tokenInput.value.trim();
    
    if (!token) {
      alert('Please enter a Hugging Face token');
      return;
    }

    try {
      await chrome.storage.sync.set({ hfToken: token });
      updateStatus('active', 'AI Ready');
      
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]?.id) {
          chrome.tabs.sendMessage(tabs[0].id, { 
            action: 'tokenUpdated', 
            token: token 
          });
        }
      });
      
      showMessage('Token saved successfully!', 'success');
    } catch (error) {
      showMessage('Error saving token', 'error');
    }
  });

  // Test token - UPDATED with better error handling
  testTokenBtn.addEventListener('click', async () => {
    const token = tokenInput.value.trim();
    
    if (!token) {
      alert('Please enter a token first');
      return;
    }

    testTokenBtn.textContent = 'Testing...';
    testTokenBtn.disabled = true;

    try {
      // Test with simple API call
      const response = await fetch('https://api-inference.huggingface.co/models/t5-base', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: 'Test API connection.',
          parameters: { max_length: 20 }
        })
      });

      if (response.ok) {
        updateStatus('active', 'AI Ready');
        showMessage('✅ Token is valid and working!', 'success');
      } else if (response.status === 401) {
        updateStatus('inactive', 'Invalid Token');
        showMessage('❌ Invalid token. Please check and try again.', 'error');
      } else if (response.status === 410) {
        updateStatus('active', 'API Changed');
        showMessage('⚠️ Hugging Face API has changed. Extension updated.', 'warning');
      } else if (response.status === 429) {
        updateStatus('active', 'Rate Limited');
        showMessage('⚠️ Rate limit exceeded. Please wait.', 'warning');
      } else {
        updateStatus('inactive', `Error ${response.status}`);
        showMessage(`⚠️ Server error: ${response.status}. Trying CORS proxy...`, 'warning');
        
        // Try CORS proxy as fallback
        await testWithCorsProxy(token);
      }
    } catch (error) {
      updateStatus('inactive', 'Connection Failed');
      
      if (error.message.includes('Failed to fetch')) {
        showMessage('❌ Network/CORS error. For Gmail, try CORS proxy.', 'error');
        await testWithCorsProxy(token);
      } else {
        showMessage('❌ Connection failed: ' + error.message, 'error');
      }
    } finally {
      testTokenBtn.textContent = 'Test Connection';
      testTokenBtn.disabled = false;
    }
  });

  // Test with CORS proxy
  async function testWithCorsProxy(token) {
    try {
      const proxyUrl = 'https://corsproxy.io/?';
      const apiUrl = 'https://api-inference.huggingface.co/models/t5-base';
      
      const response = await fetch(proxyUrl + encodeURIComponent(apiUrl), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: 'Test with CORS proxy.',
          parameters: { max_length: 20 }
        })
      });

      if (response.ok) {
        updateStatus('active', 'AI Ready (CORS)');
        showMessage('✅ Token works with CORS proxy!', 'success');
      } else {
        showMessage(`❌ CORS proxy also failed: ${response.status}`, 'error');
      }
    } catch (proxyError) {
      showMessage('❌ CORS proxy failed: ' + proxyError.message, 'error');
    }
  }

  updateTextStats();

  function updateStatus(type, text) {
    statusDiv.className = `status ${type}`;
    statusDiv.textContent = text;
  }

  function showMessage(message, type) {
    alert(`${type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅'} ${message}`);
  }

  async function updateTextStats() {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (tab?.id) {
        chrome.tabs.sendMessage(tab.id, { action: 'getStats' }, (response) => {
          if (chrome.runtime.lastError) {
            wordCountEl.textContent = '--';
            charCountEl.textContent = '--';
            return;
          }
          
          if (response?.words) {
            wordCountEl.textContent = response.words;
            charCountEl.textContent = response.chars;
          }
        });
      }
    } catch (error) {
      // Silently fail
    }
  }
});
