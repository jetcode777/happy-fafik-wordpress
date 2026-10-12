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
   
    return array(
    'dog_id' => $dog_id,
    'name' => $name,
    'email' => $email,
    'message' => $message
    );
    
 
}