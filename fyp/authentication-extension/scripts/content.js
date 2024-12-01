// is the extension turned on:
chrome.storage.local.get(['enabled'], (result) => {
  // if its turned on:
  if (result.enabled) {
    // console message to indicate the extension is running successfully:
    console.log("Extension is enabled");
    // select the h1 element from the web page we want to access:
    const helloWorldElement = document.querySelector('h1');
    // if the element h1 exists:
    if (helloWorldElement) {
      // perform code on the h1 element
      helloWorldElement.textContent += " Authentic";
    }
  } else {
    // display a message in the console if the extension isn't running:
    console.log("Extension is disabled");
  }
});
