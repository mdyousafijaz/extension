document.addEventListener('DOMContentLoaded', () => {
    const colorButtons = document.querySelectorAll('.color-btn');
    const resetBtn = document.getElementById('reset-btn');

    // Load saved color and highlight the active button
    chrome.storage.sync.get('bgColor', (data) => {
        if (data.bgColor) {
            setActiveButton(data.bgColor);
        }
    });

    // Handle color button clicks
    colorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const color = button.getAttribute('data-color');
            saveAndApplyColor(color);
            setActiveButton(color);
        });
    });

    // Handle reset button click
    resetBtn.addEventListener('click', () => {
        chrome.storage.sync.remove('bgColor', () => {
            setActiveButton(null);
            // Send empty message to reset background
            chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
                if(tabs[0]) {
                    chrome.tabs.sendMessage(tabs[0].id, {action: "changeColor", color: null});
                }
            });
        });
    });

    function saveAndApplyColor(color) {
        // Save to storage
        chrome.storage.sync.set({bgColor: color}, () => {
            console.log('Color saved:', color);
        });

        // Apply immediately to current tab
        chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
            if (tabs[0]) {
                chrome.tabs.sendMessage(tabs[0].id, {action: "changeColor", color: color})
                    .catch(err => console.log('Message sending failed, content script might not be injected yet:', err));
                
                // Also execute script as fallback for immediate change
                chrome.scripting.executeScript({
                    target: {tabId: tabs[0].id},
                    func: (c) => { document.body.style.backgroundColor = c; },
                    args: [color]
                }).catch(err => console.log('Script injection failed:', err));
            }
        });
    }

    function setActiveButton(color) {
        colorButtons.forEach(btn => {
            if (btn.getAttribute('data-color') === color) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
});
