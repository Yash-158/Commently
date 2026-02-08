// Saves options to chrome.storage
const saveOptions = () => {
    const webhookUrl = document.getElementById('webhookUrl').value.trim();
    const status = document.getElementById('status');
  
    if (!webhookUrl) {
        status.textContent = 'Please enter a valid URL.';
        status.className = 'error';
        status.style.opacity = '1';
        return;
    }

    // Basic URL validation
    try {
        new URL(webhookUrl);
    } catch (_) {
        status.textContent = 'Invalid URL format.';
        status.className = 'error';
        status.style.opacity = '1';
        return;
    }
  
    chrome.storage.sync.set(
      { webhookUrl: webhookUrl },
      () => {
        // Update status to let user know options were saved.
        status.textContent = 'Settings saved.';
        status.className = 'success';
        status.style.opacity = '1';
        setTimeout(() => {
          status.style.opacity = '0';
        }, 2000);
      }
    );
  };
  
  // Restores select box and checkbox state using the preferences
  // stored in chrome.storage.
  const restoreOptions = () => {
    chrome.storage.sync.get(
      { webhookUrl: '' }, // Default value
      (items) => {
        document.getElementById('webhookUrl').value = items.webhookUrl;
      }
    );
  };
  
  document.addEventListener('DOMContentLoaded', restoreOptions);
  document.getElementById('save').addEventListener('click', saveOptions);
