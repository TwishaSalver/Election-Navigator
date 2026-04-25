function handleKeyPress(event) {
    if (event.key === 'Enter') {
        ask();
    }
}

async function ask() {
    const questionInput = document.getElementById("question");
    const question = questionInput.value.trim();
    const responseContainer = document.getElementById("response-container");
    const loader = document.getElementById("loader");
    const askBtn = document.getElementById("askBtn");

    if (!question) return;

    // Show loading state
    loader.style.display = "block";
    responseContainer.style.display = "none";
    askBtn.disabled = true;

    try {
        const res = await fetch("/api/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await res.json();
        
        if (data.error) {
            responseContainer.innerHTML = `<p style="color: red;">Error: ${data.error}</p>`;
        } else {
            // Parse Markdown and Sanitize HTML
            const rawMarkup = marked.parse(data.reply);
            const cleanMarkup = DOMPurify.sanitize(rawMarkup);
            responseContainer.innerHTML = cleanMarkup;
        }
    } catch (error) {
        console.error("Error asking question:", error);
        responseContainer.innerHTML = `<p style="color: red;">Failed to connect to the server. Make sure it is running.</p>`;
    } finally {
        // Hide loading state
        loader.style.display = "none";
        responseContainer.style.display = "block";
        askBtn.disabled = false;
    }
}