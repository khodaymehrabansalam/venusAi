const appBase = document.querySelector('meta[name="app-base"]')?.content;

if ("serviceWorker" in navigator && appBase) {
  window.addEventListener("load", () => {
    const workerUrl = new URL(`${appBase}sw.js`, window.location.href);
    navigator.serviceWorker.register(workerUrl).catch((error) => {
      console.error("VenusAI offline support could not be enabled.", error);
    });
  });
}
