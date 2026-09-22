<?php get_header()?>

    <main class="main">
        <div class="shelter">
            <h1 class="shelter__name">Schronisko: Nad Potokiem</h1>
            <section class="shelter__hero-img">
                <img class="shelter__img" src="./img/heroimg.png" alt="logo schroniska">
            </section>
            <section class="shelter__contact">
                <h2 class="shelter__section-title">Skontaktuj się:</h2>
                <div class="shelter__items-container">
                    <a href="tel:+48 123 456 789" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-phone"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Telefon</h3>
                            <p class="contact-content">+48 123 456 789</p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                    <a href="mailto:kontakt@nadpotokiem.pl" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-envelope"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Email</h3>
                            <p class="contact-content">kontakt@nadpotokiem.pl</p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                    <a href="#" target="_blank" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-globe"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Strona WWW</h3>
                            <p class="contact-content">www.nadpotokiem.pl</p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                </div>
            </section>

            <section class="shelter__localization">
                 <div id="map"></div>
            </section>
            <h2 class="shelter__section-title">Inne pieski schroniska:</h2>
            <div class="dog-cards-container">


            </div>
            <div>
                <div class="archive-dog__pagination pagination">
                    <span class="pagination__page-numbers current">1</span>
                    <a class="pagination__page-numbers" href="#">2</a>
                    <a class="pagination__page-numbers" href="#">3</a>
                    <span class="pagination__page-numbers dots">...</span>
                    <a class="pagination__page-numbers next" href="#">Następna</a>
                </div>
                <div class="archive-dog__search-bar search-bar">
                    <input class="search-bar__input" type="text" placeholder="Wyszukaj pieska...">
                </div>
            </div>

        </div>


    </main>

<?php get_footer()?>