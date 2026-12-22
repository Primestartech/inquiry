"use strict";

const text = {
  en: {
    skip: "Skip to the form",
    title: "Connect with Prime Star Technologies",
    tagline: "Your Trusted Technology Solution Partner",
    lead: "Tell us what you need and the right team will get back to you.",
    formTitle: "Send us your inquiry",
    allRequired: "All fields are required unless marked optional.",
    name: "Full Name", company: "Company Name", email: "Email Address", mobile: "Mobile Number",
    mobileHint: "Saudi: 05XXXXXXXX. Other countries: start with + and the country code.",
    division: "Division", chooseDivision: "Select divisions",
    d1: "Mechanical, Electrical and Plumbing", d2: "Extra Low Voltage Systems", d3: "Engineering Products", d4: "Kitchen & Laundry", d5: "Acoustics",
    type: "Inquiry Type", chooseType: "Select inquiry types",
    t1: "Request a Quotation", t2: "Product Inquiry", t3: "Project Inquiry", t4: "Business Partnership", t5: "Other",
    other: "Please describe your inquiry",
    notes: "Additional Notes (Optional)",
    consent: "I agree that Prime Star Technologies may use the information I submit to respond to my inquiry. It is sent through Web3Forms, our form service provider.",
    submit: "Submit Inquiry", sending: "Sending…", again: "Send another inquiry",
    company_full: "Prime Star Technologies Co. Ltd.",
    cities: "Jeddah · Riyadh",
    required: "This field is required.",
    chooseOne: "Please choose at least one option.",
    badEmail: "Enter a valid email address, such as name@company.com.",
    badMobile: "Enter a valid mobile number: 05XXXXXXXX, or + followed by the country code.",
    needConsent: "Please tick this box so we can respond to you.",
    fix: "Please correct the highlighted fields.",
    failed: "Your inquiry was not sent. Your details are still here, so please try again, or email info@primestartech.com.",
    offline: "We could not confirm that your inquiry was sent. Check your connection and try again, or email info@primestartech.com."
  },
  ar: {
    skip: "انتقل إلى النموذج",
    title: "تواصل مع نجمة الصفوة للتقنية المحدودة",
    tagline: "شريكك الموثوق للحلول التقنية",
    lead: "أخبرنا بما تحتاج إليه، وسيتواصل معك الفريق المختص.",
    formTitle: "أرسل استفسارك",
    allRequired: "جميع الحقول مطلوبة ما لم يُذكر أنها اختيارية.",
    name: "الاسم الكامل", company: "اسم الشركة", email: "البريد الإلكتروني", mobile: "رقم الجوال",
    mobileHint: "داخل السعودية: ‎05XXXXXXXX‎. خارجها: ابدأ بعلامة + ثم رمز الدولة.",
    division: "القسم", chooseDivision: "اختر الأقسام",
    d1: "الأعمال الميكانيكية والكهربائية والصحية", d2: "أنظمة التيار الخفيف", d3: "المنتجات الهندسية", d4: "المطابخ والمغاسل", d5: "الصوتيات",
    type: "نوع الاستفسار", chooseType: "اختر أنواع الاستفسار",
    t1: "طلب عرض سعر", t2: "استفسار عن منتج", t3: "استفسار عن مشروع", t4: "شراكة تجارية", t5: "أخرى",
    other: "يرجى وصف استفسارك",
    notes: "ملاحظات إضافية (اختياري)",
    consent: "أوافق على أن تستخدم نجمة الصفوة للتقنية المحدودة المعلومات التي أرسلها للرد على استفساري. تُرسل المعلومات عبر Web3Forms، مزوّد خدمة النماذج لدينا.",
    submit: "إرسال الاستفسار", sending: "جارٍ الإرسال…", again: "إرسال استفسار آخر",
    company_full: "نجمة الصفوة للتقنية المحدودة",
    cities: "جدة · الرياض",
    required: "هذا الحقل مطلوب.",
    chooseOne: "يرجى اختيار خيار واحد على الأقل.",
    badEmail: "أدخل بريدًا إلكترونيًا صحيحًا، مثل name@company.com",
    badMobile: "أدخل رقم جوال صحيحًا: ‎05XXXXXXXX‎ أو علامة + متبوعة برمز الدولة.",
    needConsent: "يرجى تحديد هذا المربع حتى نتمكن من الرد عليك.",
    fix: "يرجى تصحيح الحقول المحددة.",
    failed: "لم يتم إرسال استفسارك. بياناتك ما زالت محفوظة، يرجى المحاولة مرة أخرى أو مراسلتنا على info@primestartech.com",
    offline: "تعذّر التأكد من إرسال استفسارك. تحقّق من اتصالك وحاول مرة أخرى، أو راسلنا على info@primestartech.com"
  }
};

const $ = (id) => document.getElementById(id);
const form = $("form"), button = $("submit"), alertBox = $("alert"), success = $("success");
const otherField = $("other-field"), otherBox = $("other_details");
const multis = [...document.querySelectorAll("[data-multi]")];
const chosen = (name) => [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((c) => c.value);
const fields = ["name", "company", "email", "mobile", "division", "inquiry_type", "other_details", "consent"].map($);

let lang = "en";
let sending = false;
let sent = false;
let alertKey = "";
const errors = new Map(); // field id -> message key

const t = (key) => text[lang][key];

/* Arabic-Indic and Persian digits become 0-9 so Arabic keyboards work */
const latinDigits = (v) => v.replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));

function cleanMobile(value) {
  return latinDigits(value).replace(/[\s\-().‎‏]/g, "").replace(/^00/, "+");
}

function validMobile(value) {
  const n = cleanMobile(value);
  if (/^05\d{8}$/.test(n)) return true;
  if (n.startsWith("+966")) return /^\+9665\d{8}$/.test(n);
  return /^\+[1-9]\d{7,14}$/.test(n);
}

function validEmail(value) {
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/.test(value)) return false;
  const local = value.split("@")[0];
  return !local.startsWith(".") && !local.endsWith(".") && !value.includes("..");
}

function problem(field) {
  if (field.disabled) return "";
  if (field.type === "checkbox") return field.checked ? "" : "needConsent";
  if (field.classList.contains("multi-toggle")) return chosen(field.id).length ? "" : "chooseOne";
  const value = field.value.trim();
  if (!value) return "required";
  if (field.id === "email" && !validEmail(value)) return "badEmail";
  if (field.id === "mobile" && !validMobile(value)) return "badMobile";
  return "";
}

function showError(field, key) {
  if (key) errors.set(field.id, key); else errors.delete(field.id);
  field.setAttribute("aria-invalid", key ? "true" : "false");
  $(field.id + "-error").textContent = key ? t(key) : "";
}

function showAlert(key) {
  alertKey = key;
  alertBox.hidden = !key;
  alertBox.textContent = key ? t(key) : "";
}

/* Changes text only, so everything the visitor typed or selected stays put */
function setLanguage(next) {
  lang = next;
  const root = document.documentElement;
  root.lang = next;
  root.dir = next === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
  $("page_language").value = next;
  if (sending) button.firstElementChild.textContent = t("sending");
  errors.forEach((key, id) => { $(id + "-error").textContent = t(key); });
  multis.forEach(summarize);
  showAlert(alertKey);
  try { localStorage.setItem("ps-lang", next); } catch (e) { /* storage blocked */ }
}

function toggleOther() {
  const show = chosen("inquiry_type").includes("Other");
  otherField.hidden = !show;
  otherBox.disabled = !show; // disabled = not validated and not submitted
  if (!show) showError(otherBox, "");
}

/* The closed dropdown lists what is ticked, in the current language */
function summarize(multi) {
  const name = multi.dataset.multi;
  const picked = [...multi.querySelectorAll("input:checked")].map((c) => c.nextElementSibling.textContent);
  const value = $(name + "-value");
  value.textContent = picked.length ? picked.join(" · ") : t(name === "division" ? "chooseDivision" : "chooseType");
  value.classList.toggle("empty", !picked.length);
}

function openList(multi, open) {
  multi.querySelector(".multi-list").hidden = !open;
  multi.querySelector(".multi-toggle").setAttribute("aria-expanded", String(open));
}

function setSending(on) {
  sending = on;
  button.disabled = on;
  form.setAttribute("aria-busy", String(on));
  button.firstElementChild.textContent = t(on ? "sending" : "submit");
  $("status").textContent = on ? t("sending") : "";
}

async function submit(event) {
  event.preventDefault();
  if (sending || sent) return;

  showAlert("");
  fields.forEach((f) => showError(f, problem(f)));
  const firstBad = fields.find((f) => errors.has(f.id));
  if (firstBad) {
    showAlert("fix");
    firstBad.focus();
    return;
  }

  const data = new FormData(form); // read before the button is locked
  ["name", "company", "email", "other_details"].forEach((k) => { if (data.has(k)) data.set(k, data.get(k).trim()); });
  data.set("mobile", cleanMobile($("mobile").value));
  multis.forEach((m) => { data.set(m.dataset.multi, chosen(m.dataset.multi).join("; ")); openList(m, false); });
  const notes = $("additional_notes").value.trim();
  if (notes) data.set("additional_notes", notes); else data.delete("additional_notes");

  setSending(true);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || (result && result.success === false)) throw Object.assign(new Error("HTTP " + response.status), { rejected: true });
    if (!result || result.success !== true) throw new Error("Unconfirmed response");
    sent = true;
    form.hidden = true;
    success.hidden = false;
    success.focus();
    success.scrollIntoView({ block: "nearest" });
  } catch (error) {
    showAlert(error.rejected ? "failed" : "offline");
  } finally {
    clearTimeout(timer);
    setSending(false);
  }
}

form.noValidate = true; // our own bilingual messages replace the browser's
form.addEventListener("submit", submit);

multis.forEach((multi) => {
  const toggle = multi.querySelector(".multi-toggle");
  const list = multi.querySelector(".multi-list");
  toggle.addEventListener("click", () => openList(multi, list.hidden));
  multi.addEventListener("change", () => {
    summarize(multi);
    if (multi.dataset.multi === "inquiry_type") toggleOther();
    if (errors.has(toggle.id)) showError(toggle, problem(toggle));
    if (!errors.size && alertKey === "fix") showAlert("");
  });
  multi.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !list.hidden) { openList(multi, false); toggle.focus(); }
    if (e.key === "Enter" && e.target.type === "checkbox") { e.preventDefault(); e.target.click(); }
  });
  multi.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !multi.contains(e.relatedTarget)) openList(multi, false);
  });
});
document.addEventListener("pointerdown", (e) => {
  multis.forEach((m) => { if (!m.contains(e.target)) openList(m, false); });
});

fields.forEach((field) => {
  const recheck = () => {
    if (errors.has(field.id)) showError(field, problem(field));
    if (!errors.size && alertKey === "fix") showAlert("");
  };
  field.addEventListener("input", recheck);
  field.addEventListener("change", recheck);
  if (field.id === "email" || field.id === "mobile") {
    field.addEventListener("blur", () => { if (field.value.trim()) showError(field, problem(field)); });
  }
});

$("again").addEventListener("click", () => {
  form.reset();
  sent = false;
  errors.clear();
  fields.forEach((f) => showError(f, ""));
  showAlert("");
  toggleOther();
  multis.forEach((m) => { summarize(m); openList(m, false); });
  $("page_language").value = lang;
  success.hidden = true;
  form.hidden = false;
  $("name").focus();
});

document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

/* Start language: ?lang=ar in the link, else the visitor's last choice, else English */
let saved = null;
try { saved = localStorage.getItem("ps-lang"); } catch (e) { /* storage blocked */ }
const wanted = new URLSearchParams(location.search).get("lang") || saved;
setLanguage(wanted === "ar" ? "ar" : "en");
toggleOther();
