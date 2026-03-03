// Function to apply background color
function applyBackgroundColor(color) {
    if (color) {
        document.body.style.backgroundColor = color;
        document.documentElement.style.backgroundColor = color; // Also set root to prevent edge cases

        // As an extra measure to ensure visibility, we might need to make body !important,
        // but let's stick to inline style first which has high specificity.
    } else {
        // Reset
        document.body.style.backgroundColor = '';
        document.documentElement.style.backgroundColor = '';
    }
}

// 1. Initial load from storage
chrome.storage.sync.get('bgColor', (data) => {
    if (data.bgColor) {
        applyBackgroundColor(data.bgColor);

        // Sometimes DOM isn't fully ready even with run_at document_start, 
        // especially body element, so try again when DOM loads
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                applyBackgroundColor(data.bgColor);
            });
        }
    }
});

// 2. Listen for real-time changes from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "changeColor") {
        applyBackgroundColor(request.color);
        sendResponse({ status: "success" });
    }
    return true; // Keep message channel open for async response if needed
});
