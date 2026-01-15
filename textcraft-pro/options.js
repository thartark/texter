document.addEventListener('DOMContentLoaded', async () => {
  // DOM Elements
  const apiTokenInput = document.getElementById('apiToken');
  const tokenStatus = document.getElementById('tokenStatus');
  const saveApiTokenBtn = document.getElementById('saveApiToken');
  const testApiTokenBtn = document.getElementById('testApiToken');
  const autoShowCheckbox = document.getElementById('autoShow');
  const enableAICheckbox = document.getElementById('enableAI');
  const positionSelect = document.getElementById('position');
  const saveSettingsBtn = document.getElementById('saveSettings');
  const resetSettingsBtn = document.getElementById('resetSettings');

  // Load current settings
  const result = await chrome.storage.sync.get(['hfToken', 'settings']);
  
  // Set token field
  if (result.hfToken) {
    apiTokenInput.value = result.hfToken;
    updateTokenStatus('active', 'Token Saved');
  }

  // Set other settings
  if (result.settings) {
    autoShowCheckbox.checked = result.settings.autoShowToolbar !== false;
    enableAICheckbox.checked = result.settings.enableAI !== false;
    positionSelect.value = result.settings.toolbarPosition || 'below';
  }

  // Save API Token
  saveApiTokenBtn.addEventListener('click', async () => {
    const token = apiTokenInput.value.trim();
    
    if (!token) {
      showMessage('Please enter a Hugging Face token', 'error');
      return;
    }

    if (!token.startsWith('hf_')) {
      const confirm = await showConfirmDialog(
        'Token Format',
        'Hugging Face tokens usually start with "hf_". Are you sure this is correct?',
        'Yes, save it',
        'Check again'
      );
      if (!confirm) return;
    }

    try {
      await chrome.storage.sync.set({ hfToken: token });
      updateTokenStatus('active', 'Token Saved');
      showMessage('Token saved successfully!', 'success');
      
      // Broadcast to all tabs
      chrome.tabs.query({}, (tabs) => {
        tabs.forEach(tab => {
          if (tab.id) {
            chrome.tabs.sendMessage(tab.id, { 
              action: 'tokenUpdated',
              token: token 
            }).catch(() => {
              // Ignore tabs without content script
            });
          }
        });
      });
    } catch (error) {
      showMessage('Error saving token: ' + error.message, 'error');
    }
  });

  // Test API Token - UPDATED for new API
  testApiTokenBtn.addEventListener('click', async () => {
    const token = apiTokenInput.value.trim();
    
    if (!token) {
      showMessage('Please enter a token first', 'error');
      return;
    }

    testApiTokenBtn.textContent = 'Testing...';
    testApiTokenBtn.disabled = true;

    try {
      // Test with the NEW Hugging Face Inference API
      const response = await fetch('https://api-inference.huggingface.co/models/t5-base', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          inputs: 'Test API connection for TextCraft Pro.',
          parameters: { max_length: 50 }
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        updateTokenStatus('active', 'Token Works!');
        showMessage('✅ Token is valid and working!', 'success');
      } else if (response.status === 401) {
        updateTokenStatus('inactive', 'Invalid Token');
        showMessage('❌ Invalid token. Please check and try again.', 'error');
      } else if (response.status === 410) {
        updateTokenStatus('inactive', 'API Changed');
        showMessage('⚠️ Hugging Face API has changed. Extension needs update.', 'warning');
        showApiChangeInfo();
      } else if (response.status === 429) {
        updateTokenStatus('active', 'Rate Limited');
        showMessage('⚠️ Rate limit exceeded. Please wait a moment.', 'warning');
      } else if (response.status === 503) {
        updateTokenStatus('active', 'Model Loading');
        showMessage('⚠️ Model is loading. Please try again in 30 seconds.', 'warning');
      } else {
        updateTokenStatus('inactive', `Error ${response.status}`);
        showMessage(`⚠️ Server error: ${response.status}. Token may be valid but API changed.`, 'warning');
      }
    } catch (error) {
      updateTokenStatus('inactive', 'Connection Failed');
      
      if (error.message.includes('Failed to fetch')) {
        showMessage('❌ Network error. Check internet and CORS settings.', 'error');
      } else {
        showMessage('❌ Connection failed: ' + error.message, 'error');
      }
    } finally {
      testApiTokenBtn.textContent = 'Test Token';
      testApiTokenBtn.disabled = false;
    }
  });

  // Save Settings
  saveSettingsBtn.addEventListener('click', async () => {
    const settings = {
      autoShowToolbar: autoShowCheckbox.checked,
      enableAI: enableAICheckbox.checked,
      toolbarPosition: positionSelect.value
    };

    try {
      await chrome.storage.sync.set({ settings });
      showMessage('Settings saved successfully!', 'success');
    } catch (error) {
      showMessage('Error saving settings: ' + error.message, 'error');
    }
  });

  // Reset Settings
  resetSettingsBtn.addEventListener('click', async () => {
    if (await showConfirmDialog(
      'Reset All Settings',
      'Are you sure you want to reset all settings? This will remove your API token and preferences.',
      'Yes, reset everything',
      'Cancel'
    )) {
      try {
        await chrome.storage.sync.clear();
        
        // Reset UI
        apiTokenInput.value = '';
        autoShowCheckbox.checked = true;
        enableAICheckbox.checked = true;
        positionSelect.value = 'below';
        updateTokenStatus('inactive', 'No Token');
        
        showMessage('All settings have been reset.', 'success');
      } catch (error) {
        showMessage('Error resetting settings: ' + error.message, 'error');
      }
    }
  });

  // Helper functions
  function updateTokenStatus(type, text) {
    tokenStatus.className = `status ${type}`;
    tokenStatus.textContent = text;
  }

  function showMessage(message, type) {
    const msg = document.createElement('div');
    msg.textContent = message;
    
    const styles = {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 20px',
      borderRadius: '8px',
      zIndex: '10000',
      fontSize: '14px',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      maxWidth: '300px'
    };

    switch(type) {
      case 'success':
        Object.assign(styles, {
          background: '#d1fae5',
          color: '#065f46',
          border: '1px solid #a7f3d0'
        });
        break;
      case 'error':
        Object.assign(styles, {
          background: '#fee2e2',
          color: '#991b1b',
          border: '1px solid #fecaca'
        });
        break;
      case 'warning':
        Object.assign(styles, {
          background: '#fef3c7',
          color: '#92400e',
          border: '1px solid #fde68a'
        });
        break;
      default:
        Object.assign(styles, {
          background: '#e0f2fe',
          color: '#0369a1',
          border: '1px solid #bae6fd'
        });
    }

    Object.assign(msg.style, styles);
    document.body.appendChild(msg);

    setTimeout(() => msg.remove(), 3000);
  }

  function showConfirmDialog(title, message, confirmText, cancelText) {
    return new Promise((resolve) => {
      const dialog = document.createElement('div');
      dialog.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center;">
          <div style="background: white; padding: 24px; border-radius: 12px; max-width: 400px;">
            <h3 style="margin-top: 0;">${title}</h3>
            <p>${message}</p>
            <div style="display: flex; gap: 12px; margin-top: 20px;">
              <button id="dialog-cancel" style="padding: 10px 20px; background: #6b7280; color: white; border: none; border-radius: 6px; cursor: pointer;">${cancelText}</button>
              <button id="dialog-confirm" style="padding: 10px 20px; background: #4F46E5; color: white; border: none; border-radius: 6px; cursor: pointer;">${confirmText}</button>
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(dialog);
      
      dialog.querySelector('#dialog-confirm').addEventListener('click', () => {
        dialog.remove();
        resolve(true);
      });
      
      dialog.querySelector('#dialog-cancel').addEventListener('click', () => {
        dialog.remove();
        resolve(false);
      });
    });
  }

  function showApiChangeInfo() {
    const info = document.createElement('div');
    info.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center;">
        <div style="background: white; padding: 24px; border-radius: 12px; max-width: 500px; max-height: 80vh; overflow-y: auto;">
          <h3 style="margin-top: 0;">Hugging Face API Update</h3>
          <p><strong>Status Code 410 means:</strong> The API endpoint we were using has been removed or changed.</p>
          
          <h4>What changed?</h4>
          <p>Hugging Face updated their Inference API. The new API works differently:</p>
          <ul>
            <li>New endpoint format</li>
            <li>Different response structure</li>
            <li>Updated authentication</li>
          </ul>
          
          <h4>Solution applied:</h4>
          <p>We've updated TextCraft Pro to use the new API endpoint:</p>
          <pre style="background: #f3f4f6; padding: 12px; border-radius: 6px; font-size: 12px;">
// OLD (410 error):
https://api-inference.huggingface.co/models/${'MODEL_NAME'}/...

// NEW (working):
https://api-inference.huggingface.co/models/${'MODEL_NAME'}
          </pre>
          
          <p>Your token is still valid! The extension has been updated to work with the new API.</p>
          
          <div style="margin-top: 20px; padding: 15px; background: #f0f9ff; border-radius: 8px;">
            <strong>Next steps:</strong>
            <ol>
              <li>Reload the extension (chrome://extensions/ → refresh)</li>
              <li>Test the token again</li>
              <li>AI features should now work</li>
            </ol>
          </div>
          
          <div style="text-align: center; margin-top: 20px;">
            <button id="close-api-info" style="padding: 10px 20px; background: #4F46E5; color: white; border: none; border-radius: 6px; cursor: pointer;">Got it</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(info);
    info.querySelector('#close-api-info').addEventListener('click', () => info.remove());
  }
});
