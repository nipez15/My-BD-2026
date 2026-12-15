// The Tally URL will be added here before launch.
// Example: const TALLY_FORM_URL = "https://tally.so/r/your-form-id";
const TALLY_FORM_URL = "https://forms.gle/mqHbA9xspaK42dbK8";

const feedbackLink = document.getElementById("feedback-link");
const feedbackNote = document.getElementById("feedback-note");

if (TALLY_FORM_URL.trim()) {
  feedbackLink.href = TALLY_FORM_URL;
  feedbackNote.textContent = "Your response will be submitted through the anonymous feedback form.";
} else {
  feedbackLink.addEventListener("click", (event) => {
    event.preventDefault();
    feedbackNote.textContent = "The feedback form isn't connected yet. Add your Tally form link in script.js before publishing.";
  });
}

const copyButton = document.getElementById("copy-account");
const accountNumber = document.getElementById("account-number");
const copyStatus = document.getElementById("copy-status");

copyButton.addEventListener("click", async () => {
  const value = accountNumber.textContent.trim();
  try {
    await navigator.clipboard.writeText(value);
    copyStatus.textContent = "Account number copied.";
  } catch (error) {
    const helper = document.createElement("textarea");
    helper.value = value;
    helper.setAttribute("readonly", "");
    helper.style.position = "absolute";
    helper.style.left = "-9999px";
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand("copy");
    helper.remove();
    copyStatus.textContent = copied ? "Account number copied." : "Please copy the account number manually.";
  }
});
