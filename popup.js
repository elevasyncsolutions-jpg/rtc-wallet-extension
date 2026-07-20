document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["address", "balance"], (result) => {
    document.getElementById("address").textContent = result.address || "Not connected";
    document.getElementById("balance").textContent = (result.balance || 0) + " RTC";
  });
});
