console.log("Background Started");

chrome.runtime.onInstalled.addListener(() => {
    console.log("Extension installed");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("Message received:", message);

    if (message.type === "PING") {
        sendResponse({
            success: true,
            message: "PONG from background",
        });
    }

    return true;
});