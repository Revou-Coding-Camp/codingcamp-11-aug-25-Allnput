document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault(); // cegah loncat langsung

        // Ambil target dari href (#id)
        const targetId = this.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);

        // Scroll ke section dengan animasi halus
        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});
