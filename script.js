// /**
//  * Filter items by using jquery
//  */
// // init Isotope
// var $grid = $('.collection-list').isotope({
//     // options
// });
// // filter items on button click
// $('.filter-button-group').on('click', 'button', function () {
//     var filterValue = $(this).attr('data-filter');
//     resetFilterBtns();
//     $(this).addClass('active-filter-btn');
//     $grid.isotope({ filter: filterValue });
// });

// var filterBtns = $('.filter-button-group').find('button');
// function resetFilterBtns() {
//     filterBtns.each(function () {
//         $(this).removeClass('active-filter-btn');
//     });
// }


/**
 * Filter items by using javascript lib
 */
// Init Isotope
const grid = document.querySelector('.collection-list');
const isotope = new Isotope(grid, {
    // options
});

// Filter items on button click
const filterButtonGroup = document.querySelector('.filter-button-group');
filterButtonGroup.addEventListener('click', function (event) {
    if (event.target.tagName === 'BUTTON') {
        const filterValue = event.target.getAttribute('data-filter');
        // // remove active class
        // resetFilterBtns();
        // event.target.classList.add('active-filter-btn');
        isotope.arrange({ filter: filterValue });
    }
});

const filterBtns = document.querySelectorAll('.filter-button-group button');
function resetFilterBtns() {
    filterBtns.forEach(function (button) {
        button.classList.remove('active-filter-btn');
    });
}


// /**
//  * Filter items by using javascript
//  */
// // Get grid and filter button group
// const grid = document.querySelector('.collection-list');
// const filterButtonGroup = document.querySelector('.filter-button-group');
// const filterBtns = document.querySelectorAll('.filter-button-group button');

// // Filter items function
// function filterItems(filterValue) {
//   const items = Array.from(grid.children);

//   for (let i = 0; i < items.length; i++) {
//     if (filterValue === '*' || items[i].classList.contains(filterValue)) {
//       items[i].style.display = 'block';
//     } else {
//       items[i].style.display = 'none';
//     }
//   }
// }

// // Click event listener for filter buttons
// filterButtonGroup.addEventListener('click', function (event) {
//   if (event.target.tagName === 'BUTTON') {
//     const filterValue = event.target.getAttribute('data-filter');

//     // Reset active class on buttons
//     for (let i = 0; i < filterBtns.length; i++) {
//       filterBtns[i].classList.remove('active-filter-btn');
//     }


//     // Add active class to the clicked button
//     event.target.classList.add('active-filter-btn');

//     // Filter items based on the clicked button
//     filterItems(filterValue);
// }
// });