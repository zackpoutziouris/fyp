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
      // retrieve the current text content of the h1 element
      const currentH1Content = helloWorldElement.textContent;
      // append the new text to the existing content of the h1 element
      helloWorldElement.textContent += ` the extension acquired h1 containing: "${currentH1Content}"`;
    }
  } else {
    // display a message in the console if the extension isn't running:
    console.log("Extension is disabled");
  }
});
