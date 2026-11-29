<?php

function fafik_post_types(){
register_post_type('dog', array(
'public' => true,
'show_in_rest' => true,
'capability_type' => 'dog',
'map_meta_cap' => true,
'has_archive' => true,
'supports' => array('title', 'editor', 'author'),
'labels' => array(
'name' => 'Dogs',
'singular_name' => 'Dog',
'add_new_item' => 'Add Dog',
'edit_item' => 'Edit Dog',
'all_items' => 'All Dogs'
),
'menu_icon' => 'dashicons-pets'
));

register_post_type('shelter', array(
    'public' => true,
    'supports' => array('title', 'author'),
    'show_in_rest' => true,
    'capability_type' => 'shelter',
    'map_meta_cap' => true,
    'has_archive' => true,
    'labels' => array(
        'name' => 'Shelters',
        'singular_name' => 'Shelter',
        'add_new_item' => 'Add Shelter',
        'edit_item' => 'Edit Shelter',
        'all_items' => 'All Shelters'
    ),
    'menu_icon' => 'dashicons-admin-multisite'
));
}
add_action('init', 'fafik_post_types');

add_filter('enter_title_here', 'fafik_custom_title', 10, 2);
function fafik_custom_title($title, $post){
    if('dog' === $post -> post_type){
        return 'Dog name';
    }
    if('shelter' === $post -> post_type){
        return 'Shelter name';
    }
    return $title;
}