// Select the main accordion container (parent element)
// We use this for event delegation (one listener for all headers)
const accordion_container = document.querySelector('.accordion-container');

// Select all <p> elements (accordion contents)
// These are the sections that open and close
const ptag = document.querySelectorAll('p');

// Debugging: log the accordion container to confirm selection
console.log(accordion_container);

// Add ONE click event listener to the parent container
accordion_container.addEventListener('click', function (e) {

    // Store the element that was actually clicked
    const clickerheader = e.target;

    // If the clicked element is NOT a header, stop execution immediately
    // This ensures accordion logic runs ONLY for header clicks
    if (!e.target.classList.contains('header')) return;

    // Get the content (<p>) related to the clicked header
    // nextElementSibling works because <p> comes immediately after .header
    const secondptag = clickerheader.nextElementSibling;

    // Check whether this content section is already open
    // This helps us implement toggle behavior
    const isopen = secondptag.classList.contains('active');

    // Loop through ALL accordion contents
    // Purpose: close all sections before opening a new one
    for (let index = 0; index < ptag.length; index++) {
        // Remove the active class from each <p>
        // This ensures only one section can be open at a time
        ptag[index].classList.remove('active');
    }

    // If the clicked section was NOT already open
    if (!isopen) {
        // Open it by adding the active class
        secondptag.classList.add('active');
    }

});
