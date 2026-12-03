(() => {
  const WA_NUMBER = "62895622910871";
  const $ = (id) => document.getElementById(id);
  const username = $("username");
  const packageButtons = [...document.querySelectorAll(".package")];
  const tabs = [...document.querySelectorAll(".tab")];
  const packages = $("packages");
  const customBox = $("customBox");
  const customRobux = $("customRobux");
  const orderButton = $("orderBtn");
  let selected = { robux: 420, price: 25000 };
  let customMode = false;

  const rupiah = (value) => "Rp" + new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(value);
  const account = () => document.querySelector('input[name="account"]:checked')?.value || "Akun Reguler";
  const openWhatsApp = (message) => window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");

  function updateSummary() {
    const name = username.value.trim();
    $("sumUsername").textContent = name || "Belum diisi";
    $("sumAccount").textContent = account();
    $("sumRobux").textContent = selected.robux.toLocaleString("id-ID") + " Robux";
    $("sumPrice").textContent = rupiah(selected.price);
    $("qrisAmount").textContent = rupiah(selected.price);
    $("qrisRobux").textContent = selected.robux.toLocaleString("id-ID") + " Robux";
  }

  packageButtons.forEach((button) => button.addEventListener("click", () => {
    packageButtons.forEach((item) => item.classList.toggle("selected", item === button));
    selected = { robux: Number(button.dataset.robux), price: Number(button.dataset.price) };
    updateSummary();
  }));

  username.addEventListener("input", updateSummary);
  $("clearName").addEventListener("click", () => { username.value = ""; username.focus(); updateSummary(); });
  document.querySelectorAll('input[name="account"]').forEach((radio) => radio.addEventListener("change", () => {
    document.querySelectorAll(".account-option").forEach((option) => option.classList.toggle("selected", option.querySelector("input").checked));
    updateSummary();
  }));

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    customMode = tab.dataset.tab === "custom";
    tabs.forEach((item) => item.classList.toggle("active", item === tab));
    packages.hidden = customMode;
    customBox.hidden = !customMode;
    orderButton.innerHTML = customMode ? 'Tanyakan paket kustom <b>↗</b>' : 'Konfirmasi pesanan WhatsApp <b>↗</b>';
  }));

  function sendOrder() {
    const name = username.value.trim();
    if (!name) { alert("Masukkan username Roblox terlebih dahulu."); username.focus(); return; }
    if (customMode) {
      const quantity = Number(customRobux.value);
      if (!Number.isInteger(quantity) || quantity < 420) { alert("Masukkan jumlah Robux minimal 420."); customRobux.focus(); return; }
      openWhatsApp(["Halo TAMA STORE, saya ingin menanyakan paket Robux kustom.", `Username Roblox: ${name}`, `Jenis akun: ${account()}`, `Jumlah Robux: ${quantity.toLocaleString("id-ID")}`, "Mohon info harga dan ketentuan pemesanannya. Terima kasih."].join("\n"));
      return;
    }
    openWhatsApp(["Halo TAMA STORE, saya ingin memesan top up Robux.", `Username Roblox: ${name}`, `Jenis akun: ${account()}`, `Paket: ${selected.robux.toLocaleString("id-ID")} Robux`, `Total: ${rupiah(selected.price)}`, "Metode pembayaran: QRIS", "Mohon konfirmasi pesanan ini. Saya akan mengirim bukti pembayaran setelah transaksi. Terima kasih."].join("\n"));
  }

  orderButton.addEventListener("click", sendOrder);
  $("customContact").addEventListener("click", () => {
    const quantity = Number(customRobux.value);
    if (!Number.isInteger(quantity) || quantity < 420) { alert("Masukkan jumlah Robux minimal 420."); customRobux.focus(); return; }
    const name = username.value.trim() || "Belum diisi";
    openWhatsApp(["Halo TAMA STORE, saya ingin menanyakan harga paket kustom.", `Username Roblox: ${name}`, `Jumlah Robux: ${quantity.toLocaleString("id-ID")}`, "Mohon info harga paket ini. Terima kasih."].join("\n"));
  });
  updateSummary();
})();
