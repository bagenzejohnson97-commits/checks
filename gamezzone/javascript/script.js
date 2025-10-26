document.addEventListener('DOMContentLoaded', (event) => {

    const header = document.querySelector('.main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            // Add a class to the header when scrolled
            header.style.backgroundColor = '#121212';
        } else {
            // Remove the class when at the top
            header.style.backgroundColor = 'rgba(25, 141, 50, 0.8)';
        }
    });

    // A little animation for the cards on load
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.9s ease-out ${index * 0.1}s forwards`;
        card.style.opacity = 0; // Start as invisible
    });
});
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.main-nav').classList.toggle('active');
});
document.getElementById('searchButton').onclick = function() {
    document.getElementById('searchBarContainer').style.display = 'block';
    document.getElementById('searchInput').focus(); // Optionally focus the input
  };
  
  document.getElementById('closeSearch').onclick = function() {
    document.getElementById('searchBarContainer').style.display = 'none';
    document.getElementById('searchInput').value = ''; // Optionally clear the input
  };


// Add this to your style.css to make the animation work
/*
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
*/
// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- Responsive Navigation (Hamburger Menu) ---
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelector('.nav-links');
    // For a responsive menu, you'd typically have a hamburger icon to toggle 'active' class on .nav-links
    // Example (assuming you add a .menu-toggle button in your HTML header):
    // const menuToggle = document.querySelector('.menu-toggle');
    // if (menuToggle) {
    //     menuToggle.addEventListener('click', () => {
    //         navLinks.classList.toggle('active'); // Or a class on mainNav to style child links
    //     // Optionally, add a class to body to prevent scrolling: document.body.classList.toggle('no-scroll');
    //     });
    // }


    // --- Active Navigation Link Highlighting ---
    const currentPath = window.location.pathname.split('/').pop();
    const navLinksList = document.querySelectorAll('.nav-links a');

    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        // Handle both 'index.html' and empty path for homepage
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    // --- Search Bar Functionality (Direct to Search Results) ---
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');

    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default form submission

            const searchTerm = searchInput.value.trim(); // Get search term and remove whitespace
            if (searchTerm) {
                // Redirect to search-results.html with the query parameter
                window.location.href = `search-results.html?query=${encodeURIComponent(searchTerm)}`;
            } else {
                // Optionally, alert the user or provide feedback if search is empty
                alert('Please enter a search term!');
            }
        });
    }

    // --- Generic Image Carousel/Slider Functionality ---
    function setupCarousel(carouselSelector) {
        const carousel = document.querySelector(carouselSelector);
        if (!carousel) return;

        const slidesContainer = carousel.querySelector('.carousel-slides');
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevButton = carousel.querySelector('.carousel-prev');
        const nextButton = carousel.querySelector('.carousel-next');
        const dotsContainer = carousel.querySelector('.carousel-dots');

        if (!slidesContainer || slides.length === 0) return;

        let currentIndex = 0;
        const slideWidth = slides[0].offsetWidth;

        if (dotsContainer) {
            slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('carousel-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
                dotsContainer.appendChild(dot);
            });
        }
        const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];


        function goToSlide(index) {
            if (index < 0) {
                index = slides.length - 1;
            } else if (index >= slides.length) {
                index = 0;
            }
            currentIndex = index;
            slidesContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

            dots.forEach((dot, i) => {
                if (i === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                goToSlide(currentIndex - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', () => {
                goToSlide(currentIndex + 1);
            });
        }

        window.addEventListener('resize', () => {
            const newSlideWidth = slides[0].offsetWidth;
            slidesContainer.style.transform = `translateX(-${currentIndex * newSlideWidth}px)`;
        });
    }

    // setupCarousel('.featured-games-carousel'); // Uncomment if you add this HTML structure


    // --- Filtering and Sorting Functionality (for Your Games, News, and Accessories Pages) ---

    // For "Your Games" page:
    const gameFilterSelect = document.getElementById('gameFilter');
    const gameSortSelect = document.getElementById('gameSort');
    const applyGameFilterButton = document.querySelector('.your-games-hero .filter-button'); // Renamed for clarity
    const yourGamesGrid = document.querySelector('.your-games-grid'); // Renamed for clarity

    if (gameFilterSelect && gameSortSelect && applyGameFilterButton && yourGamesGrid) {
        applyGameFilterButton.addEventListener('click', () => {
            filterAndSortGames();
        });

        function filterAndSortGames() {
            const filterValue = gameFilterSelect.value;
            const sortValue = gameSortSelect.value;

            let gameCards = Array.from(yourGamesGrid.querySelectorAll('.game-card'));

            // 1. Filter
            gameCards.forEach(card => {
                const isInstalled = card.dataset.status === 'installed';
                const isWishlist = card.dataset.status === 'wishlist';
                const isRecent = card.dataset.status === 'recent';

                let showCard = true;

                if (filterValue === 'installed' && !isInstalled) {
                    showCard = false;
                } else if (filterValue === 'wishlist' && !isWishlist) {
                    showCard = false;
                } else if (filterValue === 'recent' && !isRecent) {
                    showCard = false;
                }

                card.style.display = showCard ? 'block' : 'none';
            });

            let visibleGames = gameCards.filter(card => card.style.display !== 'none');

            // 2. Sort
            if (sortValue === 'atoz') {
                visibleGames.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleA.localeCompare(titleB);
                });
            } else if (sortValue === 'ztoa') {
                visibleGames.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleB.localeCompare(titleA);
                });
            } else if (sortValue === 'dateadded') {
                visibleGames.sort((a, b) => {
                    const dateA = new Date(a.dataset.dateAdded || '1970-01-01');
                    const dateB = new Date(b.dataset.dateAdded || '1970-01-01');
                    return dateB - dateA;
                });
            } else if (sortValue === 'recentlyplayed') {
                 visibleGames.sort((a, b) => {
                    const dateA = new Date(a.dataset.lastPlayed || '1970-01-01T00:00:00');
                    const dateB = new Date(b.dataset.lastPlayed || '1970-01-01T00:00:00');
                    return dateB - dateA;
                });
            }

            // Re-append sorted games
            while (yourGamesGrid.firstChild) {
                yourGamesGrid.removeChild(yourGamesGrid.lastChild);
            }
            visibleGames.forEach(game => {
                yourGamesGrid.appendChild(game);
            });
        }
    }


    // For "Gaming News" page:
    const newsFilterButtons = document.querySelectorAll('.news-hero .filter-button');
    const newsArticles = document.querySelectorAll('.news-grid .news-card, .news-list .news-list-item');

    newsFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            newsFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterType = button.dataset.filter || button.textContent.toLowerCase().replace(/\s/g, '');
            filterNews(filterType);
        });
    });

    function filterNews(filterType) {
        newsArticles.forEach(article => {
            const articleCategories = (article.dataset.category || '').toLowerCase().split(',');

            if (filterType === 'allnews' || articleCategories.includes(filterType)) {
                article.style.display = article.classList.contains('news-card') ? 'flex' : 'flex'; // Ensure flex for cards/list items
            } else {
                article.style.display = 'none';
            }
        });
    }
    filterNews('allnews');


    // --- For "Accessories" page: Filtering and Sorting ---
    const accessoryFilterSelect = document.getElementById('accessoryFilter');
    const accessorySortSelect = document.getElementById('accessorySort');
    const applyAccessoryFilterButton = document.querySelector('.all-accessories-section .filter-button');
    const accessoriesGrid = document.querySelector('.accessories-grid.product-list'); // Specific grid for accessories

    if (accessoryFilterSelect && accessorySortSelect && applyAccessoryFilterButton && accessoriesGrid) {
        applyAccessoryFilterButton.addEventListener('click', () => {
            filterAndSortAccessories();
        });

        function filterAndSortAccessories() {
            const filterValue = accessoryFilterSelect.value;
            const sortValue = accessorySortSelect.value;

            let accessoryCards = Array.from(accessoriesGrid.querySelectorAll('.product-card'));

            // 1. Filter
            accessoryCards.forEach(card => {
                const category = card.dataset.category;
                let showCard = true;

                if (filterValue !== 'all' && category !== filterValue) {
                    showCard = false;
                }
                card.style.display = showCard ? 'block' : 'none'; // Or 'flex', 'grid-item' depending on your CSS display
            });

            let visibleAccessories = accessoryCards.filter(card => card.style.display !== 'none');

            // 2. Sort
            if (sortValue === 'atoz') {
                visibleAccessories.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleA.localeCompare(titleB);
                });
            } else if (sortValue === 'ztoa') {
                visibleAccessories.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleB.localeCompare(titleA);
                });
            } else if (sortValue === 'price-asc') {
                visibleAccessories.sort((a, b) => {
                    const priceA = parseFloat(a.dataset.price);
                    const priceB = parseFloat(b.dataset.price);
                    return priceA - priceB;
                });
            } else if (sortValue === 'price-desc') {
                visibleAccessories.sort((a, b) => {
                    const priceA = parseFloat(a.dataset.price);
                    const priceB = parseFloat(b.dataset.price);
                    return priceB - priceA;
                });
            }
            // 'featured' sort would typically be the default order, or based on a 'data-featured' attribute.

            // Re-append sorted accessories to the grid
            while (accessoriesGrid.firstChild) {
                accessoriesGrid.removeChild(accessoriesGrid.lastChild);
            }
            visibleAccessories.forEach(card => {
                accessoriesGrid.appendChild(card);
            });
        }
        // Initial call to filter and sort on page load, if you want default filtering
        // filterAndSortAccessories();
    }


    // --- Scroll-based header background change ---
    const header = document.querySelector('.main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.backgroundColor = 'var(--background-color)';
            } else {
                header.style.backgroundColor = 'rgba(30, 30, 30, 0.8)';
            }
        });
    }

    // --- Card Fade-In Animation ---
    const gameCards = document.querySelectorAll('.game-card');
    if (gameCards.length > 0) {
        gameCards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.9s ease-out ${index * 0.1}s forwards`;
            card.style.opacity = 0;
        });
    }

    const otherCards = document.querySelectorAll('.product-card, .news-card, .news-list-item');
    if (otherCards.length > 0) {
        otherCards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.9s ease-out ${index * 0.05}s forwards`;
            card.style.opacity = 0;
        });
    }

});
// script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- Responsive Navigation (Hamburger Menu) ---
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelector('.nav-links');
    // (Existing responsive menu toggle logic here, if any)


    // --- Active Navigation Link Highlighting ---
    const currentPath = window.location.pathname.split('/').pop();
    const navLinksList = document.querySelectorAll('.nav-links a');

    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });


    // --- Search Bar Functionality (Direct to Search Results) ---
    const searchForm = document.querySelector('.search-form');
    const searchInput = document.querySelector('.search-input');

    if (searchForm && searchInput) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                window.location.href = `search-results.html?query=${encodeURIComponent(searchTerm)}`;
            } else {
                alert('Please enter a search term!');
            }
        });
    }

    // --- Generic Image Carousel/Slider Functionality ---
    function setupCarousel(carouselSelector) {
        const carousel = document.querySelector(carouselSelector);
        if (!carousel) return;
        const slidesContainer = carousel.querySelector('.carousel-slides');
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevButton = carousel.querySelector('.carousel-prev');
        const nextButton = carousel.querySelector('.carousel-next');
        const dotsContainer = carousel.querySelector('.carousel-dots');
        if (!slidesContainer || slides.length === 0) return;
        let currentIndex = 0;
        const slideWidth = slides[0].offsetWidth;
        if (dotsContainer) {
            slides.forEach((_, index) => {
                const dot = document.createElement('span');
                dot.classList.add('carousel-dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    goToSlide(index);
                });
                dotsContainer.appendChild(dot);
            });
        }
        const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];
        function goToSlide(index) {
            if (index < 0) {
                index = slides.length - 1;
            } else if (index >= slides.length) {
                index = 0;
            }
            currentIndex = index;
            slidesContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            dots.forEach((dot, i) => {
                if (i === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        if (prevButton) {
            prevButton.addEventListener('click', () => {
                goToSlide(currentIndex - 1);
            });
        }
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                goToSlide(currentIndex + 1);
            });
        }
        window.addEventListener('resize', () => {
            const newSlideWidth = slides[0].offsetWidth;
            slidesContainer.style.transform = `translateX(-${currentIndex * newSlideWidth}px)`;
        });
    }
    // setupCarousel('.featured-games-carousel');


    // --- Filtering and Sorting Functionality (for Your Games, News, and Accessories Pages) ---

    // For "Your Games" page:
    const gameFilterSelect = document.getElementById('gameFilter');
    const gameSortSelect = document.getElementById('gameSort');
    const applyGameFilterButton = document.querySelector('.your-games-hero .filter-button');
    const yourGamesGrid = document.querySelector('.your-games-grid');

    if (gameFilterSelect && gameSortSelect && applyGameFilterButton && yourGamesGrid) {
        applyGameFilterButton.addEventListener('click', () => {
            filterAndSortGames();
        });

        function filterAndSortGames() {
            const filterValue = gameFilterSelect.value;
            const sortValue = gameSortSelect.value;
            let gameCards = Array.from(yourGamesGrid.querySelectorAll('.game-card'));

            gameCards.forEach(card => {
                const isInstalled = card.dataset.status === 'installed';
                const isWishlist = card.dataset.status === 'wishlist';
                const isRecent = card.dataset.status === 'recent';
                let showCard = true;
                if (filterValue === 'installed' && !isInstalled) {
                    showCard = false;
                } else if (filterValue === 'wishlist' && !isWishlist) {
                    showCard = false;
                } else if (filterValue === 'recent' && !isRecent) {
                    showCard = false;
                }
                card.style.display = showCard ? 'block' : 'none';
            });
            let visibleGames = gameCards.filter(card => card.style.display !== 'none');

            if (sortValue === 'atoz') {
                visibleGames.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleA.localeCompare(titleB);
                });
            } else if (sortValue === 'ztoa') {
                visibleGames.sort((a, b) => {
                    const titleA = a.querySelector('h3').textContent.toLowerCase();
                    const titleB = b.querySelector('h3').textContent.toLowerCase();
                    return titleB.localeCompare(titleA);
                });
            } else if (sortValue === 'dateadded') {
                visibleGames.sort((a, b) => {
                    const dateA = new Date(a.dataset.dateAdded || '1970-01-01');
                    const dateB = new Date(b.dataset.dateAdded || '1970-01-01');
                    return dateB - dateA;
                });
            } else if (sortValue === 'recentlyplayed') {
                visibleGames.sort((a, b) => {
                    const dateA = new Date(a.dataset.lastPlayed || '1970-01-01T00:00:00');
                    const dateB = new Date(b.dataset.lastPlayed || '1970-01-01T00:00:00');
                    return dateB - dateA;
                });
            }

            while (yourGamesGrid.firstChild) {
                yourGamesGrid.removeChild(yourGamesGrid.lastChild);
            }
            visibleGames.forEach(game => {
                yourGamesGrid.appendChild(game);
            });
        }
    }


    // For "Gaming News" page:
    const newsFilterButtons = document.querySelectorAll('.news-hero .filter-button');
    const newsArticles = document.querySelectorAll('.news-grid .news-card, .news-list .news-list-item');

    newsFilterButtons.forEach(button => {
        button.addEventListener('click', () => {
            newsFilterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filterType = button.dataset.filter || button.textContent.toLowerCase().replace(/\s/g, '');
            filterNews(filterType);
        });
    });

    function filterNews(filterType) {
        newsArticles.forEach(article => {
            const articleType = article.dataset.type;
            if (filterType === 'all') {
                article.style.display = 'block';
            } else if (filterType === articleType) {
                article.style.display = 'block';
            } else {
                article.style.display = 'none';
            }
        });
    }
});