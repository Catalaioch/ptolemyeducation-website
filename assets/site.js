if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const initialLandingAtTop = !window.location.hash || window.location.hash === "#top";
const holdHomepagePosition = () => {
  if (initialLandingAtTop) window.scrollTo(0, 0);
};

if (initialLandingAtTop) {
  holdHomepagePosition();
  document.addEventListener("DOMContentLoaded", holdHomepagePosition, {once: true});
  window.addEventListener("pageshow", () => {
    holdHomepagePosition();
    window.setTimeout(holdHomepagePosition, 0);
  }, {once: true});
  window.addEventListener("load", () => {
    holdHomepagePosition();
    window.requestAnimationFrame(() => window.requestAnimationFrame(holdHomepagePosition));
    window.setTimeout(holdHomepagePosition, 120);
    window.setTimeout(holdHomepagePosition, 500);
  }, {once: true});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(holdHomepagePosition);
}

document.querySelectorAll("#siteNav .nav-link, #siteNav [data-bs-toggle='modal']").forEach(control => {
  control.addEventListener("click", () => {
    const openMenu = document.getElementById("siteNav");
    if (openMenu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(openMenu).hide();
    }
  });
});

const copyEmailButton = document.querySelector("[data-copy-email]");
const copyEmailStatus = document.querySelector(".copy-email-status");

const privacyDialog = document.querySelector("dialog#privacy");
const contactModal = document.getElementById("contactModal");
let privacyOpener;

document.querySelectorAll('a[href="#privacy"]').forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    privacyOpener = link;
    privacyDialog.querySelector(".site-privacy-content").scrollTop = 0;
    if (link.hasAttribute("data-open-privacy")) {
      contactModal.addEventListener("hidden.bs.modal", () => privacyDialog.showModal(), {once: true});
      bootstrap.Modal.getInstance(contactModal).hide();
    } else {
      privacyDialog.showModal();
    }
  });
});

privacyDialog.addEventListener("close", () => {
  if (privacyOpener?.hasAttribute("data-open-privacy")) {
    contactModal.addEventListener("shown.bs.modal", () => {
      privacyOpener.focus({preventScroll: true});
    }, {once: true});
    bootstrap.Modal.getOrCreateInstance(contactModal).show();
  } else {
    privacyOpener?.focus({preventScroll: true});
  }
});

const copyText = async text => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryField = document.createElement("textarea");
  temporaryField.value = text;
  temporaryField.setAttribute("readonly", "");
  temporaryField.style.position = "fixed";
  temporaryField.style.opacity = "0";
  document.body.appendChild(temporaryField);
  temporaryField.select();
  const copied = document.execCommand("copy");
  temporaryField.remove();
  if (!copied) throw new Error("Copy command was not available");
};

if (copyEmailButton && copyEmailStatus) {
  const originalButtonText = copyEmailButton.textContent;

  copyEmailButton.addEventListener("click", async () => {
    try {
      await copyText(copyEmailButton.dataset.copyEmail);
      copyEmailButton.textContent = "Copied";
      copyEmailStatus.textContent = "Email address copied to your clipboard.";
      window.setTimeout(() => {
        copyEmailButton.textContent = originalButtonText;
        copyEmailStatus.textContent = "";
      }, 2600);
    } catch (error) {
      copyEmailStatus.textContent = "Copying was unavailable. Select the email address above to copy it manually.";
    }
  });
}
