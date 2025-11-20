<?php
header("Content-Type: application/json");
echo json_encode([
    ["reference" => 'L14', "modele" => "Aviator", "prix" => 150],
    ["reference" => 'L589', "modele" => "Wayfarer", "prix" => 120],
    ["reference" => 'M99', "modele" => "Round", "prix" => 130],
    ["reference" => 'P55', "modele" => "Cat Eye", "prix" => 140],
]);
?>
