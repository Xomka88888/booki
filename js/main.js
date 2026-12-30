(() => {
    "use strict";

    // Автоматичне закриття мобільного меню Bootstrap після кліку по пункту
    const navCollapseEl = document.getElementById("mainMenu");
    if (navCollapseEl && typeof window.bootstrap !== "undefined") {
        const collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl, {
            toggle: false
        });

        navCollapseEl.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                if (navCollapseEl.classList.contains("show")) {
                    collapseInstance.hide();
                }
            });
        });
    }

    // Невеликий відгук при відправці форми замовлення на contacts.html
    const orderForm = document.querySelector("#order form");
    if (orderForm) {
        orderForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nameInput = orderForm.querySelector("#customer-name");
            const phoneInput = orderForm.querySelector("#customer-phone");
            const deliverySelect = orderForm.querySelector("#delivery-method");

            if (!orderForm.checkValidity()) {
                orderForm.reportValidity();
                return;
            }

            let statusBox = orderForm.querySelector(".order-status");
            if (!statusBox) {
                statusBox = document.createElement("div");
                statusBox.className = "alert alert-success mt-3 mb-0 order-status";
                statusBox.setAttribute("role", "status");
                orderForm.appendChild(statusBox);
            }

            const customerName = nameInput ? nameInput.value.trim() : "";
            const customerPhone = phoneInput ? phoneInput.value.trim() : "";
            const deliveryLabel = deliverySelect
                ? deliverySelect.options[deliverySelect.selectedIndex].text
                : "";

            statusBox.textContent =
                `Дякуємо, ${customerName}! Заявку зафіксовано (${deliveryLabel}, ${customerPhone}). ` +
                `Менеджер зв’яжеться з вами для підтвердження.`;
        });
    }
})();