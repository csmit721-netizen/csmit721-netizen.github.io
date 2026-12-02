
const API_URL = "https://intro-form.tommyhost.ing/";

async function loadIntroductions() {
    const gallery = document.getElementById("introduction-gallery");
    const status = document.getElementById("gallery-status");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve introductions.");
        }

        const all = await response.json();

        gallery.innerHTML = "";

        let count = 0;

        for (const username in all) {
            const record = all[username];
            const data = record.introductionData;

            if (!data) {
                continue;
            }

            // Build the student's name
            const name = [
                data.firstName,
                data.middleName,
                data.nickname ? '"' + data.nickname + '"' : "",
                data.lastName
            ].filter(Boolean).join(" ");

            // Create the introduction card
            const card = document.createElement("article");
            card.className = "intro-card";

            // Student name
            const heading = document.createElement("h3");
            heading.textContent = name || username;
            card.appendChild(heading);

            // Student picture
            if (data.img) {
                const picture = document.createElement("img");
                picture.src = data.img;
                picture.alt = name || username;
                card.appendChild(picture);
            }

            // Student adjectives
            if (data.adjectives) {
                const adjectives = document.createElement("p");
                adjectives.textContent = data.adjectives;
                card.appendChild(adjectives);
            }

            // Student animal
            if (data.animal) {
                const animal = document.createElement("p");
                animal.className = "animal";
                animal.textContent = "Mascot: " + data.animal;
                card.appendChild(animal);
            }

            // Student quote
            if (data.quote) {
                const quote = document.createElement("blockquote");
                quote.textContent = '"' + data.quote + '"';
                card.appendChild(quote);

                if (data.quoteAuthor) {
                    const author = document.createElement("p");
                    author.className = "quote-author";
                    author.textContent = "- " + data.quoteAuthor;
                    card.appendChild(author);
                }
            }

            // Something interesting to share
            if (data.somethingToShare) {
                const extra = document.createElement("p");
                extra.textContent = data.somethingToShare;
                card.appendChild(extra);
            }

            gallery.appendChild(card);
            count++;
        }

        status.textContent = count + " class introductions loaded!";

        if (count === 0) {
            status.textContent = "No introductions are available yet.";
        }

    } catch (error) {
        console.error("Gallery error:", error);
        status.textContent =
            "Sorry, introductions could not be loaded. Please try again later.";
    }
}

loadIntroductions();
