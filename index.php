<!DOCTYPE html>
<html lang="pl">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head()?>
    <title>Happy Fafik</title>
</head>

<body>
    <main class="start-page">
        <div class="start-page__container">
            <img class="start-page__image" src="<?php echo get_theme_file_uri('/img/paw-logo.png')?>" alt="paw-logo">
            <h1 class="start-page__title">happy fafik</h1>
            <a class="start-page__button" href="<?php echo home_url('/discover-dogs/')?>">rozpocznij</a>
        </div>
        
    </main>

</body>
</html>