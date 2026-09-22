<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head()?>
    <title>Happy Fafik</title>
</head>

<body>
    <header class="header main-header">
        <div class="header__container">
            <a href="<?php echo home_url('/discover-dogs/')?>"><img class="header__logo" src="<?php echo get_theme_file_uri('img/logo.png')?>" alt="logo aplikacji"></a>
            <div class="header__actions">
                <button class="header__btn header__btn--notifications"><i class="fa-solid fa-bell"></i><span
                        class="active-dot new-notifications"></span></button>
                <button class="header__btn header__btn--settings"><i class="fa-solid fa-sliders"></i><span
                        class="active-dot active-filters"></span></button>
            </div>

        </div>
    </header>