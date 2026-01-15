// TextCraft Pro - Simple Background Service Worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('TextCraft Pro installed - simplified version');
  
  // Default settings
  chrome.storage.sync.set({
    settings: {
      autoShowToolbar: true,
      enableAI: true,
      toolbarPosition: 'below'
    }
  });
});

// Keep service worker alive
let keepAliveInterval;

chrome.runtime.onStartup.addListener(() => {
  console.log('TextCraft Pro service worker started');
  keepAlive();
});

function keepAlive() {
  if (keepAliveInterval) clearInterval(keepAliveInterval);
  keepAliveInterval = setInterval(() => {
    // Just keep it alive
  }, 30000);
}

// Simple API proxy
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received:', message.action);
  
  if (message.action === 'callHuggingFace') {
    (async () => {
      try {
        const { model, inputs, token } = message;
        
        if (!token) {
          sendResponse({ error: 'No API token' });
          return;
        }
        
        const response = await fetch(
          `https://api-inference.huggingface.co/models/${model}`,
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(inputs)
          }
        );
        
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`API ${response.status}: ${errorText.slice(0, 100)}`);
        }
        
        const data = await response.json();
        sendResponse({ success: true, data });
      } catch (error) {
        console.error('API error:', error);
        sendResponse({ error: error.message });
      }
    })();
    return true;
  }
  
  if (message.action === 'ping') {
    sendResponse({ pong: true, version: '2.0-simple' });
    return true;
  }
});

keepAlive();
