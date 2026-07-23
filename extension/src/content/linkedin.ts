console.log("LinkedIn content script loaded");

chrome.runtime.onMessage.addListener((message) => {
    console.log("Received:", message);
});