 <?php

 require get_theme_file_path('/inc/walk-request.php');
 require get_theme_file_path('/inc/fafik-post-types.php');

 function fafik_files(){

    wp_enqueue_script('googleMap', '//maps.googleapis.com/maps/api/js?key=AIzaSyDNWcPo_KTToirYeiKUhDlxWaawvSTlXQQ');
    wp_enqueue_style('fafik_style', get_theme_file_uri('/build/style-style.css'));
    wp_enqueue_script('font-awesome', 'https://kit.fontawesome.com/4f39d226e7.js');
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap');

    if(is_post_type_archive('dog')){
        wp_enqueue_script('fafik-archive-dog', get_theme_file_uri('/build/archive-dog.js'), array(), false, true);
         wp_localize_script('fafik-archive-dog', 'fafikUrls', array(
            'discoverDogs' => get_permalink(get_page_by_path('discover-dogs'))
        ));
    }
    if(is_post_type_archive('shelter')){
        wp_enqueue_script('fafik-archive-shelter', get_theme_file_uri('/build/archive-shelter.js'), array(), false, true);
         wp_localize_script('fafik-archive-shelter', 'fafikUrls', array(
            'discoverDogs' => get_permalink(get_page_by_path('discover-dogs'))
        ));
    }
    if(is_page('discover-dogs')){
        wp_enqueue_script('fafik-dog', get_theme_file_uri('/build/single-dog.js'),  array('swiper-cdn'), false, true);
        wp_enqueue_script('swiper-cdn', 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.js', array(), false, true);
        wp_enqueue_style('swiper-style', 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css');
        wp_localize_script('fafik-dog', 'fafikWalk', array(
            'url' => rest_url('fafik/v1/walk-request')
        ));

    }
    if(is_singular('shelter')){
        wp_enqueue_script('fafik-shelter', get_theme_file_uri('/build/single-shelter.js'), array(), false, true);
        wp_localize_script('fafik-shelter', 'singleShelterData', array(
            'id' => get_the_ID()
        ));
         wp_localize_script('fafik-shelter', 'fafikUrls', array(
            'discoverDogs' => get_permalink(get_page_by_path('discover-dogs'))
        ));
    }
    if(!is_page('discover-dogs')){
        wp_enqueue_script('notification', get_theme_file_uri('/build/notification.js'), array(), false, true);
    }
    if(is_page('how-it-works')){
        wp_enqueue_script('fafik-how-it-works', get_theme_file_uri('/build/how-it-works.js'), array(), false, true);
    }

 }
  add_action('wp_enqueue_scripts', 'fafik_files');

  function fafik_features (){
        add_image_size('dog_discover', 360, 520, true);
        add_image_size('small_cards', 159, 192, true);
        add_image_size('hero_shelter_image', 332, 197, true);
  };

  add_action('after_setup_theme', 'fafik_features');

 add_filter('wp_resource_hints', function($hints, $relation_type){

    if($relation_type == 'preconnect'){
        $hints[] = array(
            'href' => 'https://fonts.gstatic.com',
            'crossorigin' => 'anonymous'
        );
        $hints[] = 'https://fonts.googleapis.com';
    }
        
        return $hints;
 }, 10, 2);
 add_filter('script_loader_tag', function($tag, $handle){
    if($handle == 'font-awesome'){
        $tag = str_replace('src=', 'crossorigin="anonymous" src=', $tag);
    };
    return $tag;
 }, 10, 2);

 add_filter('ajax_query_attachments_args', function($args){
    if(!current_user_can('manage_options')){
        $args['author'] = get_current_user_id();
    }

    return $args;
 }, 10, 1);

 add_filter('acf/fields/google_map/api', function($api){
    $api['key'] = 'AIzaSyDNWcPo_KTToirYeiKUhDlxWaawvSTlXQQ';
    return $api;
 });

 acf_update_setting('rest_api_format', 'standard');




