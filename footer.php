   <footer class="footer">
        <div class="footer__container">
            <a class="footer__link" href="<?php echo get_post_type_archive_link('shelter')?>"><i class="fa-solid fa-house-flag"></i></a>
            <a class="footer__link" href="<?php echo get_post_type_archive_link('dog')?>"><i class="fa-solid fa-dog"></i></a>
            <a class="footer__link footer__link--main single-dog-link" href="<?php echo home_url('/discover-dogs/')?>"><i
                    class="fa-solid fa-paw"></i></a>
            <a class="footer__link" href="<?php echo home_url('/how-it-works/')?>"><i class="fa-solid fa-question"></i></a>
            <a class="footer__link" href="<?php echo wp_login_url()?>"><i class="fa-solid fa-user"></i></a>
        </div>
    </footer>

    <div class="modal modal-notifications">
        <section class="modal-notifications__header">
            <h3 class="modal-notifications__title">Powiadomienia</h3>
            <button class="modal-notifications__close"><i class="fa-solid fa-x"></i></button>
        </section>
        <section class="modal-notifications__holder">
        </section>
    </div>

    <!-- =========================================== -->

    <div class="modal modal-walk-request">
        <section class="modal-walk-request__control">
            <h3 class="modal-walk-request__title">Umów się na spacerek!</h3>
            <button type="button" class="modal-walk-request__close" aria-label="Zamknij"><i class="fa-solid fa-x"></i></button>
        </section>
        <section class="modal-walk-request__content">
            <form id="walk-request-form">
                <input type="hidden" name="dog_id" id="walk-dog-id">
                <section class="modal-walk-request__fields">
                    <label for="walk-name">Jak masz na imię?</label>
                    <input type="text" name="name" id="walk-name" maxlength="60" autocomplete="name" required>
                    <label for="walk-email">Wprowadź swój adres email.</label>
                    <input type="email" name="email" id="walk-email" autocomplete="email" required>
                    <label for="walk-message">Wprowadź treść zapytania.</label>
                    <textarea name="message" id="walk-message" maxlength="1000" required></textarea>
                </section>
                <section class="modal-walk-request__button">
                    <button type="submit">Wyślij</button>
                </section>
            </form>
        </section>
    </div>
    <!-- ================================================= -->

    <div class="modal modal-settings">
        <section class="modal-settings__control"><button class="modal-settings__close"><i
                    class="fa-solid fa-x"></i></button></section>
        <section class="modal-settings__content">
            <h3 class="modal-settings__title">rozmiar psa:</h3>
            <div class="modal-settings__group size-group">
                <button class="modal-settings__option">mały</button>
                <button class="modal-settings__option">średni</button>
                <button class="modal-settings__option">duży</button>
            </div>
            <h3 class="modal-settings__title">waga psa (kg):</h3>
            <div class="modal-settings__group">
                <label for="weight-min" class="sr-only">Waga Od</label>
                <input type="number" id="weight-min" class="modal-settings__weight-input" min="0" step="1"
                    placeholder="Waga od">
                <label for="weight-max" class="sr-only">Waga Do</label>
                <input type="number" id="weight-max" class="modal-settings__weight-input" min="0" step="1"
                    placeholder="Waga do">
            </div>
            <h3 class="modal-settings__title">wiek psa (lata):</h3>
            <div class="modal-settings__group">
                <label for="weight-min" class="sr-only">Wiek Od</label>
                <input type="number" id="age-min" class="modal-settings__weight-input" min="0" step="1"
                    placeholder="Wiek od">
                <label for="weight-max" class="sr-only">Wiek Do</label>
                <input type="number" id="age-max" class="modal-settings__weight-input" min="0" step="1"
                    placeholder="Wiek do">
            </div>
            <h3 class="modal-settings__title">płeć psa:</h3>
            <div class="modal-settings__group gender-group">
                <button class="modal-settings__option">samiec</button>
                <button class="modal-settings__option">samica</button>
            </div>
            <h3 class="modal-settings__title">lokalizacja:</h3>
            <div class="modal-settings__group">
                <div class="modal-settings__localization-group"><button class="modal-settings__localizator"
                        aria-label="Użyj mojej lokalizacji"><i class="fa-solid fa-crosshairs"></i></button>
                    <label for="localization" class="sr-only">Wpisz Miejscowość..</label>
                    <input type="text" id="localization" class="modal-settings__localization"
                        placeholder="Wpisz Miejscowość..">
                    <ul class="modal-settings__suggestions">

                    </ul>
                </div>

                <div class="modal-settings__distance-dropdown">
                    <select class="modal-settings__distance-btn" name="" id="">
                        <option value="0" class="" id="">+ 0km</option>
                        <option value="10" class="" id="">+ 10km</option>
                        <option value="30" class="" id="">+ 30km</option>
                        <option value="50" class="" id="">+ 50km</option>
                        <option value="100" class="" id="">+ 100km</option>
                    </select>
                </div>
            </div>
        </section>
        <section class="modal-settings__button"><button class="modal-settings__apply">zastosuj</button></section>
    </div>
   <?php wp_footer()?>
</body>

</html>