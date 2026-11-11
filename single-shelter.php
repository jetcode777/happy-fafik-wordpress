<?php get_header()?>

    <main class="main">
        <div class="shelter">
            <h1 class="shelter__name"><?php the_title()?></h1>
            <section class="shelter__hero-img">
                <?php
                $heroImage = get_field('hero_image');
                if($heroImage){?>
                <img class="shelter__img" src="<?php echo esc_url($heroImage['url'])?>" alt="<?php echo esc_attr($heroImage['alt'])?>">

                <?php } ?>
                
            </section>
            <section class="shelter__contact">
                <h2 class="shelter__section-title">Skontaktuj się:</h2>
                <div class="shelter__items-container">
                    <a href="tel:<?php echo esc_attr(str_replace(' ', '', get_field('phone'))) ?>" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-phone"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Telefon</h3>
                            <p class="contact-content"><?php echo esc_html(get_field('phone'))?></p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                    <a href="mailto:<?php echo esc_attr(get_field('email')) ?>" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-envelope"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Email</h3>
                            <p class="contact-content"><?php echo esc_html(get_field('email')) ?></p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                    <a href="<?php  echo esc_url(get_field('website_url'))?>" target="_blank" class="shelter__contact-item">
                        <div class="shelter__contact-item--icon"><i class="fa-solid fa-globe"></i></div>
                        <div class="shelter__contact-item--content-container">
                            <h3 class="contact-title">Strona WWW</h3>
                            <p class="contact-content"><?php echo esc_html(get_field('website_url')) ?></p>
                        </div>
                        <div class="shelter__contact-item--arrow-more"><i class="fa-solid fa-angle-right"></i></div>
                    </a>
                </div>
            </section>

            <section class="shelter__localization">
                <?php
                    $location = get_field('location');
                    if($location){?>
                        <div id="map" class="acf-map" data-zoom="16">
                            <div class="marker" data-lat="<?php echo esc_attr($location['lat']); ?>" data-lng="<?php echo esc_attr($location['lng']); ?>"></div>
                        </div>
                  <?php }
                ?>
            </section>
            <h2 class="shelter__section-title">Inne pieski schroniska:</h2>
            <div class="dog-cards-container">

            </div>
                <div class="shelter__search-bar search-bar">
                    <input class="search-bar__input" type="text" placeholder="Wyszukaj pieska...">
                </div>

        </div>


    </main>

<?php get_footer()?>