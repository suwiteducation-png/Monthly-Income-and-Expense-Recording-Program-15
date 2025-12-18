// LaundryGo demo front-end logic
// เก็บทุกอย่างลง Local Storage เพื่อใช้เป็นเดโม่เท่านั้น
// ถ้าจะเชื่อม Supabase ให้แทนที่ส่วน storage ด้วยการเรียก API
const LS_KEY_ORDERS = "laundrygo_orders_v1";
const LS_KEY_PAYMENTS = "laundrygo_payments_v1";
const LS_KEY_SESSION = "laundrygo_session_v1";

function saveToLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function loadFromLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.error("loadFromLS error", e);
    return fallback;
  }
}

// ----------- UI helpers -----------
function showView(view) {
  const sections = document.querySelectorAll(".view-section");
  sections.forEach(s => s.classList.add("hidden"));

  const loginBtn = document.getElementById("navLoginBtn");
  const registerBtn = document.getElementById("navRegisterBtn");
  const adminBtn = document.getElementById("navAdminBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.classList.add("hidden");

  if (view === "login") {
    document.getElementById("view-login").classList.remove("hidden");
    if (loginBtn) loginBtn.classList.remove("hidden");
    if (registerBtn) registerBtn.classList.remove("hidden");
    if (adminBtn) adminBtn.classList.remove("hidden");
  } else if (view === "register") {
    document.getElementById("view-register").classList.remove("hidden");
    if (loginBtn) loginBtn.classList.remove("hidden");
    if (registerBtn) registerBtn.classList.remove("hidden");
    if (adminBtn) adminBtn.classList.remove("hidden");
  } else if (view === "admin-login") {
    document.getElementById("view-admin-login").classList.remove("hidden");
    if (loginBtn) loginBtn.classList.remove("hidden");
    if (registerBtn) registerBtn.classList.remove("hidden");
    if (adminBtn) adminBtn.classList.remove("hidden");
  } else if (view === "customer-dashboard") {
    document.getElementById("view-customer-dashboard").classList.remove("hidden");
    if (loginBtn) loginBtn.classList.add("hidden");
    if (registerBtn) registerBtn.classList.add("hidden");
    if (adminBtn) adminBtn.classList.add("hidden");
    if (logoutBtn) logoutBtn.classList.remove("hidden");
  } else if (view === "admin-dashboard") {
    document.getElementById("view-admin-dashboard").classList.remove("hidden");
    if (loginBtn) loginBtn.classList.add("hidden");
    if (registerBtn) registerBtn.classList.add("hidden");
    if (adminBtn) adminBtn.classList.add("hidden");
    if (logoutBtn) logoutBtn.classList.remove("hidden");
  }
}

function logout() {
  saveToLS(LS_KEY_SESSION, null);
  showView("login");
}

// ----------- Session / Auth (demo) -----------
function setSession(session) {
  saveToLS(LS_KEY_SESSION, session);
}
function getSession() {
  return loadFromLS(LS_KEY_SESSION, null);
}

// Customer login
function initLoginForm() {
  const form = document.getElementById("loginForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    // demo only: อะไรก็ได้ที่ไม่ว่าง
    if (!username || !password) {
      alert("กรุณากรอกชื่อผู้ใช้งานและรหัสผ่าน");
      return;
    }
    setSession({ type: "customer", username });
    document.getElementById("currentCustomerLabel").textContent = "เข้าสู่ระบบในชื่อ " + username;
    refreshCustomerUI();
    showView("customer-dashboard");
  });
}

// Register demo
function initRegisterForm() {
  const form = document.getElementById("registerForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = document.getElementById("regFullName").value.trim();
    const username = document.getElementById("regUsername").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const pw = document.getElementById("regPassword").value;
    const pw2 = document.getElementById("regPassword2").value;

    if (!fullName || !username || !phone || !pw) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    if (pw !== pw2) {
      alert("รหัสผ่านไม่ตรงกัน");
      return;
    }
    alert("บันทึกข้อมูลสมัครสมาชิกตัวอย่างเรียบร้อย คุณสามารถใช้ชื่อผู้ใช้งานนี้ล็อกอินได้เลย (ระบบไม่ผูกฐานข้อมูลจริงในเวอร์ชันนี้)");
    showView("login");
    document.getElementById("loginUsername").value = username;
  });
}

// Admin login demo
function initAdminLoginForm() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("adminUsername").value.trim();
    const pw = document.getElementById("adminPassword").value.trim();

    // demo credentials: admin / 1234
    if (user === "admin" && pw === "1234") {
      setSession({ type: "admin", username: user });
      document.getElementById("adminNameLabel").textContent = "คุณ " + user;
      refreshAdminUI();
      showView("admin-dashboard");
    } else {
      alert("ชื่อผู้ใช้งานหรือรหัสผ่านแอดมินไม่ถูกต้อง (ลอง admin / 1234)");
    }
  });
}

// ----------- Detergent pills -----------
function initDetergentPills() {
  const pills = document.querySelectorAll(".detergent-pill");
  const desc = document.getElementById("detergentDescription");
  if (!pills || !desc) return;

  const texts = {
    fresh: "Fresh Campus – กลิ่นหอมสะอาดแบบเด็กหอ ซักทุก 3–4 วัน เหมาะกับเสื้อผ้าประจำวัน",
    cozy: "Cozy Cotton – กลิ่นผ้านุ่มๆ สบายๆ เน้นใส่ไปเรียนหรือทำงานในห้องแอร์",
    sensitive: "Sensitive Calm – สูตรอ่อนโยนไร้น้ำหอม เหมาะกับคนผิวแพ้ง่ายหรือเสื้อผ้าเด็ก"
  };

  pills.forEach((pill) => {
    pill.classList.add("inline-flex", "items-center", "gap-1",
      "px-2.5", "py-1.5", "rounded-full",
      "border", "border-sky-200",
      "bg-white", "text-[11px]", "text-sky-700",
      "hover:bg-sky-100");

    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("detergent-pill-active"));
      pill.classList.add("detergent-pill-active");
      const key = pill.getAttribute("data-detergent");
      desc.textContent = texts[key] || "";
    });
  });
}

// ----------- Customer dashboard logic -----------
function getOrders() {
  return loadFromLS(LS_KEY_ORDERS, []);
}
function saveOrders(list) {
  saveToLS(LS_KEY_ORDERS, list);
}

function createOrder(order) {
  const list = getOrders();
  list.push(order);
  saveOrders(list);
}

function initNewOrderForm() {
  const form = document.getElementById("newOrderForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const serviceType = document.getElementById("orderServiceType").value;
    const weight = document.getElementById("orderWeight").value;
    const det = document.getElementById("orderDetergent").value;
    const pickupTime = document.getElementById("orderPickupTime").value;
    const address = document.getElementById("orderAddress").value.trim();
    const notes = document.getElementById("orderNotes").value.trim();
    const session = getSession();
    if (!session || session.type !== "customer") {
      alert("กรุณาเข้าสู่ระบบลูกค้าอีกครั้ง");
      showView("login");
      return;
    }

    const orderId = "ORD" + Date.now();
    const payload = {
      id: orderId,
      customer: session.username,
      serviceType,
      weight,
      detergent: det,
      pickupTime,
      address,
      notes,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    createOrder(payload);
    alert("บันทึกออเดอร์ตัวอย่างเรียบร้อย (เก็บใน Local Storage เท่านั้น)");
    form.reset();
    refreshCustomerUI();
  });
}

function renderOrdersTable(targetSelector, orders) {
  const wrapper = document.querySelector(targetSelector);
  if (!wrapper) return;

  if (!orders || !orders.length) {
    wrapper.innerHTML = `<p class="text-center text-slate-500 text-sm py-4">ยังไม่มีออเดอร์</p>`;
    return;
  }

  const isAdminTable = targetSelector === "#adminOrdersTableWrapper";
  const payments = getPayments();
  const paymentMap = {};
  payments.forEach(p => {
    const key = String(p.orderId);
    if (!paymentMap[key]) paymentMap[key] = p;
  });

  const rows = orders.map(o => {
    const createdAt = o.createdAt ? new Date(o.createdAt) : null;
    const createdText = createdAt ? createdAt.toLocaleString("th-TH") : "-";
    const pickupText = (o.pickupTime || "").replace("T", " ");
    const statusBadge = `<span class="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 border border-blue-100">${o.status || "รอรับผ้า"}</span>`;

    let slipCell = "";
    if (isAdminTable) {
      const slip = paymentMap[String(o.id)];
      if (slip) {
        slipCell = `
          <button
            type="button"
            data-role="view-slip"
            data-id="${o.id}"
            class="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] text-emerald-700 hover:bg-emerald-100 transition">
            ดูสลิป
          </button>
        `;
      } else {
        slipCell = `<span class="text-[11px] text-slate-400">ยังไม่มีข้อมูล</span>`;
      }
    }

    return `
      <tr class="border-b border-slate-100 hover:bg-slate-50/60 text-xs">
        <td class="px-2 py-1 font-mono text-[11px] text-slate-700">#${o.id}</td>
        <td class="px-2 py-1 text-slate-700">${o.customer || "-"}</td>
        <td class="px-2 py-1 text-slate-700">${o.serviceType || "-"}</td>
        <td class="px-2 py-1 text-right text-slate-700">${(o.totalPrice || 0).toFixed ? o.totalPrice.toFixed(2) : Number(o.totalPrice || 0).toFixed(2)} ฿</td>
        <td class="px-2 py-1">${statusBadge}</td>
        <td class="px-2 py-1 text-[11px] text-slate-500">${createdText}</td>
        <td class="px-2 py-1 text-[11px] text-slate-500">${pickupText || "-"}</td>
        ${isAdminTable ? `<td class="px-2 py-1 text-center align-middle">${slipCell}</td>` : ""}
      </tr>
    `;
  }).join("");

  const headColsCommon = `
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">เลขออเดอร์</th>
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">ลูกค้า</th>
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">ประเภทบริการ</th>
    <th class="px-2 py-1 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wide">ราคา</th>
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">สถานะ</th>
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">สร้างเมื่อ</th>
    <th class="px-2 py-1 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wide">เวลารับผ้า</th>
  `;

  const slipHead = isAdminTable
    ? `<th class="px-2 py-1 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wide">สลิปโอนเงิน</th>`
    : "";

  wrapper.innerHTML = `
    <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white/60">
      <table class="min-w-full divide-y divide-slate-200">
        <thead class="bg-slate-50/80">
          <tr>
            ${headColsCommon}
            ${slipHead}
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 bg-white">
          ${rows}
        </tbody>
      </table>
    </div>
  `;
}
function refreshCustomerUI() {
  const session = getSession();
  const orders = getOrders();
  if (!session || session.type !== "customer") return;

  const myOrders = orders.filter(o => o.customer === session.username);
  renderOrdersTable("#ordersTableWrapper", myOrders);

  // update payment order select
  const select = document.getElementById("paymentOrderSelect");
  if (select) {
    select.innerHTML = "";
    if (!myOrders.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "ยังไม่มีออเดอร์";
      select.appendChild(opt);
    } else {
      myOrders.forEach(o => {
        const opt = document.createElement("option");
        opt.value = o.id;
        opt.textContent = `${o.id} – ${o.serviceType}`;
        select.appendChild(opt);
      });
    }
  }

  refreshLatestSlipPreview();
}

// ----------- Payment / Slip demo -----------
function getPayments() {
  return loadFromLS(LS_KEY_PAYMENTS, []);
}
function savePayments(list) {
  saveToLS(LS_KEY_PAYMENTS, list);
}

function initPaymentForm() {
  const form = document.getElementById("paymentForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const session = getSession();
    if (!session || session.type !== "customer") {
      alert("กรุณาเข้าสู่ระบบลูกค้าอีกครั้ง");
      showView("login");
      return;
    }
    const orderId = document.getElementById("paymentOrderSelect").value;
    const amount = parseFloat(document.getElementById("paymentAmount").value || "0");
    const time = document.getElementById("paymentTime").value;
    const fileInput = document.getElementById("paymentSlip");
    if (!orderId) {
      alert("กรุณาเลือกออเดอร์");
      return;
    }
    if (!amount || amount <= 0) {
      alert("กรุณาระบุจำนวนเงินที่โอน");
      return;
    }
    if (!fileInput.files.length) {
      alert("กรุณาแนบไฟล์สลิป");
      return;
    }

    const file = fileInput.files[0];
    const record = {
      id: "PAY" + Date.now(),
      orderId,
      customer: session.username,
      amount,
      time,
      fileName: file.name,
      fileSize: file.size,
      createdAt: new Date().toISOString()
    };
    const list = getPayments();
    list.push(record);
    savePayments(list);
    alert("บันทึกข้อมูลการชำระเงินตัวอย่างเรียบร้อย (เก็บเฉพาะ Meta ใน Local Storage)");
    form.reset();
    refreshLatestSlipPreview();
    refreshAdminUI();
  });
}

function refreshLatestSlipPreview() {
  const container = document.getElementById("latestSlipPreview");
  if (!container) return;
  const pays = getPayments();
  if (!pays.length) {
    container.innerHTML = `<p>ยังไม่มีข้อมูลการชำระเงิน ลองอัปสลิปตัวอย่างที่อยู่ใน ZIP: <code>sample_slip.png</code></p>`;
    return;
  }
  const latest = pays[pays.length - 1];
  container.innerHTML = `
    <div class="rounded-xl border border-slate-200 bg-white/80 p-2">
      <p class="font-semibold text-slate-800 text-xs mb-1">สลิปล่าสุด</p>
      <p class="text-[11px] text-slate-600">เลขออเดอร์: <span class="font-mono">${latest.orderId}</span></p>
      <p class="text-[11px] text-slate-600">จำนวนเงิน: <span class="font-semibold">${latest.amount.toFixed(2)} บาท</span></p>
      <p class="text-[11px] text-slate-600">ไฟล์: <code>${latest.fileName}</code> (${Math.round(latest.fileSize/1024)} KB)</p>
      <p class="text-[11px] text-slate-400 mt-1">* ระบบเดโม่เก็บแต่ข้อมูล Meta ถ้าต้องเก็บไฟล์จริงให้ใช้ Storage ของ Supabase</p>
    </div>
  `;


// ----------- Admin slip overlay -----------
const adminSlipOverlay = document.getElementById("viewAdminSlip");
const adminSlipCloseBtn = document.getElementById("adminSlipCloseBtn");
const adminSlipOrderIdSpan = document.getElementById("adminSlipOrderId");
const adminSlipCustomerSpan = document.getElementById("adminSlipCustomer");
const adminSlipAmountSpan = document.getElementById("adminSlipAmount");
const adminSlipRefSpan = document.getElementById("adminSlipRef");
const adminSlipFileSpan = document.getElementById("adminSlipFile");
const adminSlipUploadedAtSpan = document.getElementById("adminSlipUploadedAt");

function openAdminSlipOverlay(orderId) {
  if (!adminSlipOverlay) return;
  const orders = getOrders();
  const payments = getPayments();
  const order = orders.find(o => String(o.id) === String(orderId));
  const slip = payments.find(p => String(p.orderId) === String(orderId));

  if (adminSlipOrderIdSpan) adminSlipOrderIdSpan.textContent = order ? order.id : orderId;
  if (adminSlipCustomerSpan) adminSlipCustomerSpan.textContent = order && order.customer ? order.customer : "-";
  if (adminSlipAmountSpan) adminSlipAmountSpan.textContent = (slip && typeof slip.amount === "number")
    ? slip.amount.toFixed(2) + " บาท"
    : "-";
  if (adminSlipRefSpan) adminSlipRefSpan.textContent = slip && slip.ref ? slip.ref : "-";
  if (adminSlipFileSpan) adminSlipFileSpan.textContent = slip && slip.fileName ? slip.fileName : "-";
  if (adminSlipUploadedAtSpan) adminSlipUploadedAtSpan.textContent = slip && slip.uploadedAt ? slip.uploadedAt : "-";

  adminSlipOverlay.classList.remove("hidden");
}

function closeAdminSlipOverlay() {
  if (!adminSlipOverlay) return;
  adminSlipOverlay.classList.add("hidden");
}

if (adminSlipCloseBtn) {
  adminSlipCloseBtn.addEventListener("click", () => {
    closeAdminSlipOverlay();
  });
}

if (adminSlipOverlay) {
  adminSlipOverlay.addEventListener("click", (ev) => {
    if (ev.target === adminSlipOverlay) {
      closeAdminSlipOverlay();
    }
  });
}

const adminOrdersTableWrapper = document.getElementById("adminOrdersTableWrapper");
if (adminOrdersTableWrapper) {
  adminOrdersTableWrapper.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-role='view-slip']");
    if (!btn) return;
    const orderId = btn.getAttribute("data-id");
    openAdminSlipOverlay(orderId);
  });
}

}

// ----------- Admin dashboard logic -----------
function refreshAdminUI() {
  const session = getSession();
  if (!session || session.type !== "admin") return;
  const orders = getOrders();
  const payments = getPayments();

  // Stats
  const totalOrders = orders.length;
  const pending = orders.filter(o => o.status === "pending").length;
  const paidOrdersSet = new Set(payments.map(p => p.orderId));

  document.getElementById("statsTotalOrders").textContent = totalOrders;
  document.getElementById("statsPendingOrders").textContent = pending;
  document.getElementById("statsPaidOrders").textContent = paidOrdersSet.size;

  renderOrdersTable("#adminOrdersTableWrapper", orders);

  const listEl = document.getElementById("adminPaymentsList");
  if (listEl) {
    if (!payments.length) {
      listEl.innerHTML = `<p class="text-slate-400">ยังไม่มีข้อมูลการชำระเงิน</p>`;
    } else {
      listEl.innerHTML = payments.slice().reverse().map(p => `
        <div class="border border-slate-700/70 rounded-xl bg-slate-900/60 p-2">
          <p class="text-[11px]">ออเดอร์: <span class="font-mono">${p.orderId}</span></p>
          <p class="text-[11px]">ลูกค้า: ${p.customer}</p>
          <p class="text-[11px]">จำนวนเงิน: ${p.amount.toFixed(2)} บาท</p>
          <p class="text-[11px]">ไฟล์: <code>${p.fileName}</code> (${Math.round(p.fileSize/1024)} KB)</p>
        </div>
      `).join("");
    }
  }
}

// ----------- Tabs in customer dashboard -----------
function initDashboardTabs() {
  const tabs = document.querySelectorAll(".dash-tab");
  const panels = {
    "new-order": document.getElementById("tab-new-order"),
    "orders-list": document.getElementById("tab-orders-list"),
    "payments": document.getElementById("tab-payments")
  };
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-tab");
      tabs.forEach(t => t.classList.remove("dash-tab-active"));
      tab.classList.add("dash-tab-active");
      Object.keys(panels).forEach(k => {
        if (k === key) panels[k].classList.remove("hidden");
        else panels[k].classList.add("hidden");
      });
    });
  });
}

// ----------- Init on load -----------
document.addEventListener("DOMContentLoaded", () => {
  initLoginForm();
  initRegisterForm();
  initAdminLoginForm();
  initDetergentPills();
  initNewOrderForm();
  initPaymentForm();
  initDashboardTabs();

  const session = getSession();
  if (session?.type === "customer") {
    document.getElementById("currentCustomerLabel").textContent = "เข้าสู่ระบบในชื่อ " + session.username;
    refreshCustomerUI();
    showView("customer-dashboard");
  } else if (session?.type === "admin") {
    document.getElementById("adminNameLabel").textContent = "คุณ " + session.username;
    refreshAdminUI();
    showView("admin-dashboard");
  } else {
    showView("login");
  }
});
