<?php get_header()?>



    <main class="main">
        <div class="archive-dog">

            <section class="archive-dog__buttons">
                <button class="archive-dog__liked button-switch selected">Polubione</button>
                <button class="archive-dog__rejected button-switch">Odrzucone</button>
            </section>
            <article class="archive-dog__empty-cards-container-info"></article>
            <div class="archive-dog__cards-container dog-cards-container">


            </div>
            <!-- <div class="archive-dog__pagination pagination">
                <span class="pagination__page-numbers current">1</span>
                <a class="pagination__page-numbers" href="#">2</a>
                <a class="pagination__page-numbers" href="#">3</a>
                <span class="pagination__page-numbers dots">...</span>
                <a class="pagination__page-numbers next" href="#">Następna</a>
            </div> -->
            <div class="archive-dog__search-bar search-bar">
                <input class="search-bar__input" type="text" placeholder="Wyszukaj pieska...">
            </div>
        </div>
    </main>

 <?php get_footer()?>