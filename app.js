// Shared browser-only progress helpers. No account or API key is needed.

window.CRX = {
    getXP() {
        return Number(localStorage.getItem("crx_xp") || 0);
    },

    addXP(n) {
        const next = this.getXP() + n;
        localStorage.setItem("crx_xp", String(next));
        return next;
    },

    getDone() {
        try {
            return JSON.parse(localStorage.getItem("crx_done") || "[]");
        } catch {
            return [];
        }
    },

    markDone(id) {
        const a = this.getDone();

        if (!a.includes(id)) {
            a.push(id);
            localStorage.setItem("crx_done", JSON.stringify(a));
            return true;
        }

        return false;
    },

    escape(s) {
        return String(s).replace(/[&<>"']/g, c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));
    }
};


// Keep the dashboard XP display in sync with completed missions.

document.addEventListener("DOMContentLoaded", () => {

    const xp = document.getElementById("headerXP");

    if (xp) {
        xp.textContent = window.CRX.getXP().toLocaleString();
    }

    const done = window.CRX.getDone();

    const experiments = document.getElementById("experimentCount");
    const bugs = document.getElementById("bugCount");
    const level = document.getElementById("learningLevel");

    if (experiments) {
        experiments.textContent = done.length.toString();
    }

    if (bugs) {
        bugs.textContent = done.filter(x => String(x).startsWith("bug-")).length.toString();
    }

    if (level) {
        const points = window.CRX.getXP();

        level.textContent =
            points >= 200
                ? "Code Detective"
                : points >= 80
                    ? "Logic Explorer"
                    : "Code Rookie";
    }

});
