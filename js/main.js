document.addEventListener("DOMContentLoaded", () => {
  // モバイルメニュー開閉
  const menuToggle = document.getElementById("menuToggle");
  const globalNav = document.getElementById("globalNav");

  if (menuToggle && globalNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = globalNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    globalNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        globalNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 業務案内タブ切り替え
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `tab-${btn.dataset.tab}`;

      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach((p) => p.classList.remove("active"));

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    });
  });

  // モーダル制御
  const modalOverlay = document.getElementById("modalOverlay");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const modalContents = {
    "car-detail": {
      title: "普通乗用車の各種登録",
      body: "車検証、印鑑証明書、委任状、譲渡証明書（名義変更の場合）などが必要になります。お手続きの内容により異なりますので、まずはお気軽にお問い合わせください。"
    },
    "garage-detail": {
      title: "車庫証明（自動車保管場所証明）",
      body: "保管場所の位置図・配置図、使用権原疎明書面（自認書または使用承諾書）などが必要です。書類作成から警察署への申請・受取まで一括でお任せいただけます。"
    }
  };

  function openModal(title, body) {
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".js-open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = modalContents[btn.dataset.modal];
      if (data) openModal(data.title, data.body);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // お問い合わせフォーム（デモ送信）
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      openModal(
        "送信完了（デモ）",
        "お問い合わせありがとうございます。現在はデモ画面のため、実際のメール送信は行われていません。実運用時はFormspreeやGoogleフォーム等と連携できます。"
      );
      contactForm.reset();
    });
  }
});