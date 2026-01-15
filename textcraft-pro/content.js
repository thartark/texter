// TextCraft Pro - WORKING VERSION WITH VISIBLE STATS
(function() {
  'use strict';
  
  console.log('🚀 TextCraft Pro: Working version loading');
  
  class WorkingTextCraft {
    constructor() {
      this.toolbar = null;
      this.activeField = null;
      this.apiToken = null;
      this.statsVisible = false;
      this.init();
    }
    
    async init() {
      console.log('TextCraft: Initializing...');
      await this.loadSettings();
      this.injectStyles();
      this.setupListeners();
    }
    
    async loadSettings() {
      try {
        const result = await chrome.storage.sync.get(['hfToken']);
        this.apiToken = result.hfToken || null;
        console.log('TextCraft: Token:', this.apiToken ? 'Yes' : 'No');
      } catch (error) {
        console.error('TextCraft: Settings error:', error);
      }
    }
    
    injectStyles() {
      const styleId = 'textcraft-working-styles';
      if (document.getElementById(styleId)) return;
      
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        #textcraft-working-toolbar {
          position: fixed !important;
          z-index: 999999999 !important;
          background: white !important;
          border: 4px solid #4F46E5 !important;
          border-radius: 15px !important;
          box-shadow: 0 15px 50px rgba(0,0,0,0.3) !important;
          padding: 25px !important;
          font-family: -apple-system, BlinkMacSystemFont, sans-serif !important;
          width: 450px !important;
          pointer-events: auto !important;
        }
        
        #textcraft-working-toolbar * {
          box-sizing: border-box !important;
          font-family: inherit !important;
        }
        
        .working-btn {
          background: #f3f4f6 !important;
          border: 3px solid #d1d5db !important;
          border-radius: 10px !important;
          color: #374151 !important;
          cursor: pointer !important;
          font-size: 15px !important;
          padding: 15px 10px !important;
          margin: 8px 0 !important;
          width: 100% !important;
          font-weight: 700 !important;
          text-align: center !important;
          transition: all 0.3s !important;
        }
        
        .working-btn:hover {
          background: #e5e7eb !important;
          transform: translateY(-3px) !important;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15) !important;
        }
        
        .working-btn:active {
          transform: translateY(-1px) !important;
        }
        
        .working-btn.ai {
          background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%) !important;
          border-color: #60a5fa !important;
          color: #1e40af !important;
          font-weight: 800 !important;
        }
        
        .working-btn.ai:hover {
          background: linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%) !important;
        }
        
        #textcraft-stats-container {
          background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%) !important;
          border: 3px solid #38bdf8 !important;
          border-radius: 12px !important;
          padding: 20px !important;
          margin: 20px 0 !important;
          display: none !important;
        }
        
        .stats-header {
          font-size: 18px !important;
          font-weight: 900 !important;
          color: #0369a1 !important;
          text-align: center !important;
          margin-bottom: 20px !important;
          text-transform: uppercase !important;
          letter-spacing: 1px !important;
        }
        
        .stats-grid-working {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 15px !important;
          margin-bottom: 15px !important;
        }
        
        .stat-box-working {
          background: white !important;
          border-radius: 10px !important;
          padding: 15px !important;
          border: 2px solid #bae6fd !important;
          text-align: center !important;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important;
        }
        
        .stat-number-working {
          font-size: 36px !important;
          font-weight: 900 !important;
          color: #1d4ed8 !important;
          display: block !important;
          line-height: 1 !important;
          margin-bottom: 8px !important;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.1) !important;
        }
        
        .stat-label-working {
          font-size: 12px !important;
          color: #4b5563 !important;
          text-transform: uppercase !important;
          letter-spacing: 1px !important;
          font-weight: 700 !important;
        }
        
        .message-display {
          padding: 18px !important;
          border-radius: 10px !important;
          margin: 15px 0 !important;
          text-align: center !important;
          font-weight: 600 !important;
          font-size: 15px !important;
          border: 3px solid transparent !important;
          min-height: 60px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        
        .message-success {
          background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%) !important;
          color: #065f46 !important;
          border-color: #4ade80 !important;
        }
        
        .message-error {
          background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%) !important;
          color: #991b1b !important;
          border-color: #f87171 !important;
        }
        
        .message-warning {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%) !important;
          color: #92400e !important;
          border-color: #fbbf24 !important;
        }
        
        .message-info {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%) !important;
          color: #0369a1 !important;
          border-color: #38bdf8 !important;
        }
        
        .button-grid {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 12px !important;
          margin: 15px 0 !important;
        }
        
        .section-title {
          font-size: 16px !important;
          font-weight: 800 !important;
          color: #374151 !important;
          margin: 20px 0 10px 0 !important;
          padding-left: 10px !important;
          border-left: 5px solid #4F46E5 !important;
        }
      `;
      
      document.head.appendChild(style);
      console.log('TextCraft: Working styles injected');
    }
    
    setupListeners() {
      // Focus listener
      document.addEventListener('focusin', (e) => {
        if (this.isTextField(e.target)) {
          this.activeField = e.target;
          this.showToolbar();
        }
      }, true);
      
      // Click listener for contenteditables
      document.addEventListener('click', (e) => {
        if (this.isTextField(e.target) && e.target !== this.activeField) {
          this.activeField = e.target;
          this.showToolbar();
        }
      }, true);
      
      // Token updates
      chrome.storage.onChanged.addListener((changes) => {
        if (changes.hfToken) {
          this.apiToken = changes.hfToken.newValue;
          this.updateTokenDisplay();
        }
      });
    }
    
    isTextField(element) {
      if (!element) return false;
      
      const tag = element.tagName.toLowerCase();
      if (tag === 'textarea') return true;
      if (tag === 'input' && ['text', 'email', 'search'].includes(element.type)) return true;
      if (element.isContentEditable) return true;
      if (element.getAttribute('contenteditable') === 'true') return true;
      if (element.classList?.contains('editable')) return true;
      if (element.classList?.contains('Am')) return true;
      
      return false;
    }
    
    showToolbar() {
      console.log('TextCraft: Showing toolbar');
      
      // Remove old toolbar
      const old = document.getElementById('textcraft-working-toolbar');
      if (old) old.remove();
      
      // Create and show new toolbar
      this.createToolbar();
      this.positionToolbar();
      document.body.appendChild(this.toolbar);
      
      console.log('TextCraft: Toolbar shown');
    }
    
    createToolbar() {
      this.toolbar = document.createElement('div');
      this.toolbar.id = 'textcraft-working-toolbar';
      
      this.toolbar.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; padding-bottom: 20px; border-bottom: 4px solid #e5e7eb;">
          <div style="display: flex; align-items: center; gap: 15px;">
            <div style="width: 50px; height: 50px; background: linear-gradient(135deg, #4F46E5 0%, #7c3aed 100%); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 900; font-size: 22px; box-shadow: 0 5px 15px rgba(79, 70, 229, 0.4);">T</div>
            <div style="font-weight: 900; color: #4F46E5; font-size: 24px; letter-spacing: -0.5px;">TextCraft Pro</div>
          </div>
          <div style="display: flex; align-items: center; gap: 12px;">
            <span id="token-display" style="font-size: 13px; padding: 8px 16px; border-radius: 25px; background: ${this.apiToken ? '#d1fae5' : '#fee2e2'}; color: ${this.apiToken ? '#065f46' : '#991b1b'}; font-weight: 700; border: 2px solid ${this.apiToken ? '#86efac' : '#fca5a5'};">
              ${this.apiToken ? '✅ AI Ready' : '⚠️ No Token'}
            </span>
            <button id="close-working-toolbar" style="background: none; border: none; color: #6b7280; cursor: pointer; font-size: 28px; padding: 0 8px; border-radius: 8px; transition: all 0.2s;" onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='none'">×</button>
          </div>
        </div>
        
        <div class="section-title">⚡ Quick Actions</div>
        <div class="button-grid">
          <button class="working-btn" data-action="uppercase">UPPERCASE</button>
          <button class="working-btn" data-action="lowercase">lowercase</button>
          <button class="working-btn" data-action="titlecase">Title Case</button>
          <button class="working-btn" data-action="invert">iNVERT Case</button>
          <button class="working-btn" data-action="clean">✨ Clean Text</button>
          <button class="working-btn" data-action="stats">📊 SHOW STATS</button>
        </div>
        
        <div class="section-title">🤖 AI Tools</div>
        <div class="button-grid">
          <button class="working-btn ai" data-action="formal">📝 Formal Tone</button>
          <button class="working-btn ai" data-action="casual">😎 Casual Tone</button>
          <button class="working-btn ai" data-action="summarize">📋 Summarize</button>
          <button class="working-btn ai" data-action="improve">✨ Improve</button>
        </div>
        
        <div id="textcraft-stats-container">
          <div class="stats-header">📊 Text Statistics</div>
          <div class="stats-grid-working" id="stats-content-working">
            <!-- Stats will be inserted here -->
          </div>
          <div style="text-align: center; margin-top: 20px;">
            <button id="hide-stats-working" style="padding: 12px 24px; background: #0ea5e9; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 700; font-size: 14px; transition: all 0.2s;" onmouseover="this.style.background='#0284c7'" onmouseout="this.style.background='#0ea5e9'">Hide Statistics</button>
          </div>
        </div>
        
        <div id="message-display-working" class="message-display message-info">
          ✨ Select text and click any button
        </div>
      `;
      
      // Add event listeners
      this.toolbar.querySelector('#close-working-toolbar').addEventListener('click', () => {
        this.toolbar.remove();
        this.statsVisible = false;
      });
      
      this.toolbar.querySelector('#hide-stats-working').addEventListener('click', () => {
        this.hideStats();
      });
      
      this.toolbar.querySelectorAll('.working-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.handleButtonClick(e.target.dataset.action);
        });
      });
      
      // Make draggable
      this.makeDraggable();
      
      console.log('TextCraft: Working toolbar created');
    }
    
    makeDraggable() {
      const header = this.toolbar.firstElementChild;
      let dragging = false;
      let startX, startY, initialX, initialY;
      
      header.addEventListener('mousedown', (e) => {
        if (e.target.tagName === 'BUTTON') return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = this.toolbar.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;
        this.toolbar.style.cursor = 'grabbing';
        this.toolbar.style.opacity = '0.95';
        e.preventDefault();
      });
      
      document.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        this.toolbar.style.left = `${initialX + dx}px`;
        this.toolbar.style.top = `${initialY + dy}px`;
      });
      
      document.addEventListener('mouseup', () => {
        dragging = false;
        this.toolbar.style.cursor = '';
        this.toolbar.style.opacity = '1';
      });
    }
    
    positionToolbar() {
      if (!this.activeField || !this.toolbar) {
        this.toolbar.style.position = 'fixed';
        this.toolbar.style.top = '60px';
        this.toolbar.style.left = '60px';
        this.toolbar.style.zIndex = '999999999';
        return;
      }
      
      try {
        const rect = this.activeField.getBoundingClientRect();
        const toolbarRect = this.toolbar.getBoundingClientRect();
        
        let top = rect.bottom + window.scrollY + 20;
        let left = rect.left + window.scrollX;
        
        if (top + toolbarRect.height > window.innerHeight + window.scrollY) {
          top = rect.top + window.scrollY - toolbarRect.height - 20;
        }
        
        if (left + toolbarRect.width > window.innerWidth + window.scrollX) {
          left = window.innerWidth + window.scrollX - toolbarRect.width - 20;
        }
        
        top = Math.max(30, top);
        left = Math.max(30, left);
        
        this.toolbar.style.position = 'fixed';
        this.toolbar.style.left = `${left}px`;
        this.toolbar.style.top = `${top}px`;
        this.toolbar.style.zIndex = '999999999';
        
      } catch (error) {
        console.error('TextCraft: Positioning error:', error);
        this.toolbar.style.position = 'fixed';
        this.toolbar.style.top = '60px';
        this.toolbar.style.left = '60px';
        this.toolbar.style.zIndex = '999999999';
      }
    }
    
    updateTokenDisplay() {
      const statusEl = this.toolbar?.querySelector('#token-display');
      if (statusEl) {
        if (this.apiToken) {
          statusEl.textContent = '✅ AI Ready';
          statusEl.style.background = '#d1fae5';
          statusEl.style.color = '#065f46';
          statusEl.style.borderColor = '#86efac';
        } else {
          statusEl.textContent = '⚠️ No Token';
          statusEl.style.background = '#fee2e2';
          statusEl.style.color = '#991b1b';
          statusEl.style.borderColor = '#fca5a5';
        }
      }
    }
    
    getSelectedText() {
      if (!this.activeField) {
        console.log('TextCraft: No active field');
        return '';
      }
      
      try {
        if (this.activeField.tagName === 'TEXTAREA' || this.activeField.tagName === 'INPUT') {
          const start = this.activeField.selectionStart;
          const end = this.activeField.selectionEnd;
          
          if (start !== end) {
            return this.activeField.value.substring(start, end);
          }
          return this.activeField.value || '';
        }
        
        if (this.activeField.isContentEditable) {
          const selection = window.getSelection();
          if (selection && selection.toString().trim()) {
            return selection.toString();
          }
          return this.activeField.textContent || this.activeField.innerText || '';
        }
        
        return '';
      } catch (error) {
        console.error('TextCraft: Error getting text:', error);
        return '';
      }
    }
    
    async handleButtonClick(action) {
      console.log('TextCraft: Button clicked:', action);
      
      // Get text FIRST
      const text = this.getSelectedText();
      console.log('TextCraft: Text length:', text.length);
      
      if (!text.trim() && !['stats', 'clean'].includes(action)) {
        this.showMessage('Please select some text first', 'warning');
        return;
      }
      
      this.showMessage('Processing...', 'info');
      
      try {
        let result;
        
        switch(action) {
          case 'uppercase':
            result = text.toUpperCase();
            break;
          case 'lowercase':
            result = text.toLowerCase();
            break;
          case 'titlecase':
            result = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
            break;
          case 'invert':
            result = text.split('').map(c => 
              c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()
            ).join('');
            break;
          case 'clean':
            // ACTUAL CLEAN FUNCTION - This will work
            if (!text.trim()) {
              this.showMessage('No text to clean', 'warning');
              return;
            }
            result = text
              .replace(/\s+/g, ' ')           // Multiple spaces to single space
              .replace(/\n\s*\n/g, '\n\n')    // Multiple newlines to double newline
              .replace(/^\s+|\s+$/g, '')      // Trim start/end
              .replace(/^\s*[\r\n]/gm, '')    // Remove empty lines at start
              .trim();
            console.log('TextCraft: Cleaned text:', result.substring(0, 50));
            break;
          case 'stats':
            if (!text.trim()) {
              this.showMessage('Select text to see stats', 'warning');
              return;
            }
            this.showStats(text); // This WILL show stats
            return;
          case 'formal':
          case 'casual':
          case 'summarize':
          case 'improve':
            if (!this.apiToken) {
              this.showMessage('Add Hugging Face token in settings', 'error');
              return;
            }
            result = await this.callHuggingFaceAPI(text, action);
            break;
          default:
            result = text;
        }
        
        if (result) {
          this.insertText(result);
          this.showMessage(`✅ ${action} successful!`, 'success');
        }
        
      } catch (error) {
        console.error('TextCraft: Action failed:', error);
        this.showMessage(`Error: ${error.message}`, 'error');
      }
    }
    
    showStats(text) {
      console.log('TextCraft: Showing stats for text length:', text.length);
      
      // Hide stats if already visible
      if (this.statsVisible) {
        this.hideStats();
        return;
      }
      
      // Calculate REAL stats
      const words = text.trim().split(/\s+/).filter(w => w.length > 0).length;
      const chars = text.length;
      const charsNoSpaces = text.replace(/\s/g, '').length;
      const lines = text.split('\n').length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
      const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
      
      console.log('TextCraft: Stats calculated:', { words, chars, lines });
      
      // Update stats display
      const statsContainer = this.toolbar.querySelector('#textcraft-stats-container');
      const statsContent = this.toolbar.querySelector('#stats-content-working');
      
      if (statsContainer && statsContent) {
        statsContent.innerHTML = `
          <div class="stat-box-working">
            <span class="stat-number-working">${words}</span>
            <span class="stat-label-working">Words</span>
          </div>
          <div class="stat-box-working">
            <span class="stat-number-working">${chars}</span>
            <span class="stat-label-working">Characters</span>
          </div>
          <div class="stat-box-working">
            <span class="stat-number-working">${charsNoSpaces}</span>
            <span class="stat-label-working">No Spaces</span>
          </div>
          <div class="stat-box-working">
            <span class="stat-number-working">${lines}</span>
            <span class="stat-label-working">Lines</span>
          </div>
          <div class="stat-box-working">
            <span class="stat-number-working">${sentences}</span>
            <span class="stat-label-working">Sentences</span>
          </div>
          <div class="stat-box-working">
            <span class="stat-number-working">${paragraphs}</span>
            <span class="stat-label-working">Paragraphs</span>
          </div>
        `;
        
        // SHOW THE STATS CONTAINER
        statsContainer.style.display = 'block';
        this.statsVisible = true;
        
        console.log('TextCraft: Stats container shown');
        this.showMessage('📊 Statistics displayed below', 'info');
        
        // Auto-hide after 20 seconds
        setTimeout(() => {
          if (this.statsVisible) {
            this.hideStats();
          }
        }, 20000);
      } else {
        console.error('TextCraft: Stats elements not found');
        this.showMessage('Error: Could not display stats', 'error');
      }
    }
    
    hideStats() {
      const statsContainer = this.toolbar?.querySelector('#textcraft-stats-container');
      if (statsContainer) {
        statsContainer.style.display = 'none';
        this.statsVisible = false;
        console.log('TextCraft: Stats hidden');
      }
    }
    
    async callHuggingFaceAPI(text, action) {
      console.log('TextCraft: Calling Hugging Face API for:', action);
      
      if (!this.apiToken) {
        throw new Error('No API token');
      }
      
      // Use Hugging Face Inference API (updated endpoint)
      const model = action === 'summarize' ? 'facebook/bart-large-cnn' : 't5-base';
      
      let prompt;
      switch(action) {
        case 'formal':
          prompt = `Rewrite this text to be more formal and professional: ${text}`;
          break;
        case 'casual':
          prompt = `Rewrite this text to be more casual and friendly: ${text}`;
          break;
        case 'summarize':
          prompt = text;
          break;
        case 'improve':
          prompt = `Improve the grammar and writing quality of this text: ${text}`;
          break;
        default:
          prompt = text;
      }
      
      try {
        // Use CORS proxy for Gmail compatibility
        const proxyUrl = 'https://corsproxy.io/?';
        const apiUrl = `https://api-inference.huggingface.co/models/${model}`;
        
        console.log('TextCraft: Using CORS proxy for API');
        
        const response = await fetch(proxyUrl + encodeURIComponent(apiUrl), {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.apiToken}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            inputs: prompt,
            parameters: action === 'summarize' ? 
              { max_length: 150, min_length: 40 } : 
              { max_length: 300 }
          })
        });
        
        console.log('TextCraft: API response status:', response.status);
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error('TextCraft: API error:', response.status, errorText);
          
          if (response.status === 410) {
            throw new Error('Hugging Face API has changed (410). The extension needs to be updated with the new API endpoint.');
          } else if (response.status === 401) {
            throw new Error('Invalid API token. Please check your Hugging Face settings.');
          } else if (response.status === 429) {
            throw new Error('Rate limit exceeded. Please wait a moment.');
          } else if (response.status === 503) {
            throw new Error('Model is loading. Please try again in 30 seconds.');
          } else {
            throw new Error(`API error ${response.status}: ${errorText.slice(0, 100)}`);
          }
        }
        
        const data = await response.json();
        console.log('TextCraft: API response received');
        
        // Extract text from response
        let result;
        if (Array.isArray(data) && data[0]) {
          result = data[0].generated_text || data[0].summary_text || JSON.stringify(data[0]);
        } else if (data.generated_text) {
          result = data.generated_text;
        } else if (data.summary_text) {
          result = data.summary_text;
        } else {
          result = JSON.stringify(data);
        }
        
        // Clean up the response
        result = result.replace(/^.*?(rewrite|improve|summary):\s*/i, '');
        return result;
        
      } catch (error) {
        console.error('TextCraft: API call failed:', error);
        throw error;
      }
    }
    
    insertText(text) {
      if (!this.activeField || !text) {
        console.log('TextCraft: Nothing to insert');
        return false;
      }
      
      try {
        if (this.activeField.tagName === 'TEXTAREA' || this.activeField.tagName === 'INPUT') {
          const start = this.activeField.selectionStart;
          const end = this.activeField.selectionEnd;
          const current = this.activeField.value;
          
          this.activeField.value = current.substring(0, start) + text + current.substring(end);
          this.activeField.selectionStart = this.activeField.selectionEnd = start + text.length;
          
          this.activeField.dispatchEvent(new Event('input', { bubbles: true }));
          return true;
        }
        
        if (this.activeField.isContentEditable) {
          const selection = window.getSelection();
          if (selection && !selection.isCollapsed) {
            const range = selection.getRangeAt(0);
            range.deleteContents();
            range.insertNode(document.createTextNode(text));
          } else {
            this.activeField.textContent = text;
          }
          
          this.activeField.dispatchEvent(new Event('input', { bubbles: true }));
          return true;
        }
        
        return false;
      } catch (error) {
        console.error('TextCraft: Error inserting text:', error);
        return false;
      }
    }
    
    showMessage(text, type = 'info') {
      const messageEl = this.toolbar?.querySelector('#message-display-working');
      if (!messageEl) return;
      
      messageEl.textContent = text;
      messageEl.className = `message-display message-${type}`;
      
      // Auto-clear after appropriate time
      setTimeout(() => {
        if (messageEl.textContent === text) {
          messageEl.textContent = '✨ Select text and click any button';
          messageEl.className = 'message-display message-info';
        }
      }, type === 'error' ? 6000 : 4000);
    }
  }
  
  // Initialize
  let instance = null;
  
  function init() {
    if (!instance) {
      instance = new WorkingTextCraft();
      window.TextCraft = instance;
    }
    return instance;
  }
  
  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  
  // Debug functions
  window.showTextCraftStats = (text = 'Sample text for testing stats. This has multiple words.') => {
    if (!instance) instance = init();
    instance.showStats(text);
  };
  
  window.testCleanButton = () => {
    if (!instance) instance = init();
    const testText = "  This   text  has   extra   spaces  \n\nand\n\nnewlines.  ";
    console.log('Before clean:', testText);
    const cleaned = testText
      .replace(/\s+/g, ' ')
      .replace(/\n\s*\n/g, '\n\n')
      .trim();
    console.log('After clean:', cleaned);
    return cleaned;
  };
  
  console.log('TextCraft Pro: Working version ready');
  
})();
