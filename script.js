(() => {
  const WA_NUMBER = "62895622910871";
  const usernameInput = document.getElementById("username");
  const clearName = document.getElementById("clearName");
  const packageButtons = [...document.querySelectorAll(".package")];
  const tabs = [...document.querySelectorAll(".tab")];
  const packagesWrap = document.getElementById("packages");
  const customBox = document.getElementById("customBox");
  const customRobux = document.getElementById("customRobux");
  const orderBtn = document.getElementById("orderBtn");

  let selected = { robux: 420, price: 25000 };
  let currentTab = "preset";

  const rupiah = (amount) => new Intl.NumberFormat("id-ID", {
    style: "currency", currency: "IDR", maximumFractionDigits: 0
  }).format(amount).replace(/\u00a0/g, " ");

  const chosenAccount = () => document.querySelector('input[name="account"]:checked')?.value || "Akun Reguler";

  function renderSummary() {
    const name = usernameInput.value.trim();
    document.getElementById("sumUsername").textContent = name || "Belum diisi";
    document.getElementById("sumAccount").textContent = chosenAccount();
    document.getElementById("sumRobux").textContent = selected.robux.toLocaleString("id-ID") + " Robux";
    document.getElementById("sumPrice").textContent = rupiah(selected.price);
    document.getElementById("qrisAmount").textContent = rupiah(selected.price);
    document.getElementById("qrisRobux").textContent = selected.robux.toLocaleString("id-ID") + " Robux";
  }

  function selectPackage(button) {
    packageButtons.forEach((item) => item.classList.toggle("selected", item === button));
    selected = {
      robux: Number(button.dataset.robux),
      price: Number(button.dataset.price)
    };
    renderSummary();
  }

  packageButtons.forEach((button) => button.addEventListener("click", () => selectPackage(button)));
  usernameInput.addEventListener("input", renderSummary);
  clearName.addEventListener("click", () => {
    usernameInput.value = "";
    usernameInput.focus();
    renderSummary();
  });

  document.querySelectorAll('input[name="account"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      document.querySelectorAll(".type-option").forEach((label) => {
        label.classList.toggle("selected", label.querySelector("input").checked);
      });
      renderSummary();
    });
  });

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    currentTab = tab.dataset.tab;
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    const isCustom = currentTab === "custom";
    packagesWrap.hidden = isCustom;
    customBox.hidden = !isCustom;
    orderBtn.textContent = isCustom ? "Tanyakan paket kustom via WhatsApp ↗" : "ϟ Konfirmasi via WhatsApp ↗";
  }));

  function openWhatsApp(message) {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function basicMessage() {
    const name = usernameInput.value.trim();
    return [
      "Halo TAMA STORE, saya ingin memesan top up Robux.",
      "Username Roblox: " + (name || "Belum diisi"),
      "Jenis akun: " + chosenAccount(),
      "Paket: " + selected.robux.toLocaleString("id-ID") + " Robux",
      "Total: " + rupiah(selected.price),
      "Metode pembayaran: QRIS TAMA STORE",
      "Mohon konfirmasi pesanan dan nominal pembayaran. Terima kasih."
    ].join("\n");
  }

  orderBtn.addEventListener("click", () => {
    if (currentTab === "custom") {
      const quantity = Number(customRobux.value);
      if (!Number.isInteger(quantity) || quantity < 420) {
        alert("Masukkan jumlah Robux minimal 420 untuk menanyakan harga kustom.");
        customRobux.focus();
        return;
      }
      openWhatsApp([
        "Halo TAMA STORE, saya ingin menanyakan paket Robux kustom.",
        "Username Roblox: " + (usernameInput.value.trim() || "Belum diisi"),
        "Jenis akun: " + chosenAccount(),
        "Jumlah Robux: " + quantity.toLocaleString("id-ID"),
        "Mohon info harga dan ketentuan pemesanannya. Terima kasih."
      ].join("\n"));
      return;
    }
    if (!usernameInput.value.trim()) {
      alert("Silakan isi username Roblox terlebih dahulu.");
      usernameInput.focus();
      return;
    }
    openWhatsApp(basicMessage());
  });

  document.getElementById("customContact").addEventListener("click", () => {
    const quantity = Number(customRobux.value);
    if (!Number.isInteger(quantity) || quantity < 420) {
      alert("Masukkan jumlah Robux minimal 420 terlebih dahulu.");
      customRobux.focus();
      return;
    }
    openWhatsApp([
      "Halo TAMA STORE, saya ingin menanyakan paket Robux kustom.",
      "Username Roblox: " + (usernameInput.value.trim() || "Belum diisi"),
      "Jumlah Robux: " + quantity.toLocaleString("id-ID"),
      "Mohon info harga paket ini. Terima kasih."
    ].join("\n"));
  });

  renderSummary();
})();
