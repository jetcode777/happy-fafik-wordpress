<?php

add_action('rest_api_init', 'fafikWalkRequestRoute');

function fafikWalkRequestRoute (){
    register_rest_route('fafik/v1', 'walk-request', array(
        'methods' => 'POST',
        'callback' => 'fafikHandleWalkRequest',
        'permission_callback' => '__return_true'
    ));
}

function fafikHandleWalkRequest($data) {

    $dog_id = absint($data['dog_id'] ?? '');
    $name = sanitize_text_field($data['name'] ?? '');
    $email = sanitize_email($data['email'] ?? '');
    $message = sanitize_textarea_field($data['message'] ?? '');

    

   if($name == ''){
        return new WP_Error('missing_name', 'nie wprowadzono imienia', array(
            'status' => 400
        ));
    }
    if( !is_email($email)){
         return new WP_Error('invalid_email', 'niepoprawny format adresu email', array(
            'status' => 400
        ));
    }
    if($message == ''){
         return new WP_Error('missing_message', 'nie wprowadzono wiadomości', array(
            'status' => 400
        ));
    }
    if(mb_strlen($message) > 1000){
         return new WP_Error('message_too_long', 'wiadomość jest zbyt długa', array(
            'status' => 400
        ));
    }
    if(get_post_type($dog_id) !== 'dog' || get_post_status($dog_id) !== 'publish'){
         return new WP_Error('invalid_dog', 'pies nie został odnaleziony', array(
            'status' => 404
        ));
    }

    $dog_author = get_post_field('post_author', $dog_id);

    $shelter = new WP_Query(array(
        'post_type' => 'shelter',
        'author' => $dog_author,
        'posts_per_page' => 1,
        'fields' => 'ids'

    ));

    if($shelter->have_posts()){
        $shelter_id = $shelter->posts[0];
        $shelter_email = get_field('email', $shelter_id);
        if(!is_email($shelter_email)){
            return new WP_Error('shelter_no_email', 'email schroniska jest niepoprawny', array(
                'status' => 500
            ));
        }
    }else{
        return new WP_Error('shelter_not_found', 'nie znaleziono schroniska', array(
            'status' => 404
        ));
    }

    $subject = 'Zapytanie o spacer z psem ' . get_the_title($dog_id);
    $headers = array('Reply-To: ' . $email);
    $full_message = 
    "Imię: $name \n"
    ."Email: $email \n\n"
    .$message
    ;

    $sent = wp_mail($shelter_email, $subject, $full_message, $headers);

    if(!$sent){
        return new WP_Error('mail_not_send', 'wiadomość nie została wysłana', array(
            'status' => 500
        ));
    }
   
    return array(
    "ok" => true
    );
    
 
}