/**
 * Permission for the data that comes from outside services (ipapi.co, Google
 * Maps, Wikimedia). They see the visitor's IP and may set cookies, so nothing
 * is requested until the visitor accepts. The answer is not stored.
 */
var gate = {
  template: function (txt) {
    return `
<div class="gate js-gate">
  <p class="gate__text">${txt.gate.text}</p>
  <button type="button" class="gate__button js-gate-accept">${txt.gate.accept}</button>
</div>`;
  },
  wait: function (callback) {
    const gates = document.querySelectorAll(".js-gate");
    gates.forEach((item) => {
      item.querySelector(".js-gate-accept").addEventListener("click", () => {
        gates.forEach((element) => element.remove());
        callback();
      });
    });
  },
};

export default gate;
