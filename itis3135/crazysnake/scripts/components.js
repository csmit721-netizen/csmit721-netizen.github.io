
/*
    Crazy Snake Component Loader
    Loads the shared header and footer into each webpage.
*/

document.addEventListener("DOMContentLoaded", function () {
    const components = document.querySelectorAll("[data-include]");

    components.forEach(function (element) {
        const componentPath = element.dataset.include;

        fetch(componentPath)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error("Could not load " + componentPath);
                }

                return response.text();
            })
            .then(function (html) {
                element.outerHTML = html;
            })
            .catch(function (error) {
                console.error(error);
                element.textContent = "Website component could not load.";
            });
    });
});
