const accordions = document.querySelectorAll(".acc-container");

accordions.forEach(acc => {
  const desc = acc.querySelector(".acc-desc");

  acc.addEventListener("click", () => {
    const isOpen = acc.classList.contains("active");

    // Close all others (optional)
    accordions.forEach(a => {
      a.classList.remove("active");
      a.querySelector(".acc-desc").style.maxHeight = null;
    });

    // Toggle current one
    if (!isOpen) {
      acc.classList.add("active");
      desc.style.maxHeight = desc.scrollHeight + "px";
    } else {
      acc.classList.remove("active");
      desc.style.maxHeight = null;
    }
  });
});
