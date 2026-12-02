(function () {
  "use strict";

  var copyButton = document.getElementById("copy-profile");
  var copyStatus = document.getElementById("profile-action-status");
  var clipDialog = document.getElementById("clip-dialog");
  var clipDialogImage = document.getElementById("clip-dialog-image");
  var clipDialogTitle = document.getElementById("clip-dialog-title");
  var closeDialogButton = document.querySelector("[data-close-dialog]");

  function copyUsingFallback() {
    if (typeof document.execCommand !== "function") {
      return false;
    }

    var temporaryInput = document.createElement("textarea");
    temporaryInput.value = window.location.href;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();

    var copied = document.execCommand("copy");
    temporaryInput.remove();
    return copied;
  }

  if (copyButton && copyStatus) {
    copyButton.addEventListener("click", async function () {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(window.location.href);
          copyStatus.textContent = "Profile link copied to clipboard.";
          return;
        }

        if (!copyUsingFallback()) {
          throw new Error("Clipboard access is unavailable.");
        }
        copyStatus.textContent = "Profile link copied to clipboard.";
      } catch (error) {
        var fallbackCopied = copyUsingFallback();
        copyStatus.textContent = fallbackCopied
          ? "Profile link copied to clipboard."
          : "Could not copy automatically. Copy the page address from your browser.";
      }
    });
  }

  if (clipDialog && clipDialogImage && clipDialogTitle) {
    document.querySelectorAll("[data-clip-title][data-clip-image]").forEach(function (button) {
      button.addEventListener("click", function () {
        clipDialogTitle.textContent = button.getAttribute("data-clip-title");
        clipDialogImage.src = button.getAttribute("data-clip-image");
        clipDialogImage.alt = "Illustrative demo thumbnail for " + clipDialogTitle.textContent;
        clipDialog.showModal();
      });
    });

    if (closeDialogButton) {
      closeDialogButton.addEventListener("click", function () {
        clipDialog.close();
      });
    }

    clipDialog.addEventListener("click", function (event) {
      if (event.target === clipDialog) {
        clipDialog.close();
      }
    });
  }
}());
