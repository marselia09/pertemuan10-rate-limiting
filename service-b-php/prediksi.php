<?php

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);

$ph = $data['ph'];
$lembap = $data['lembap_udara'];

$prediksi = "";
$confidence = 0.85;

if ($ph < 5.5) {
    $prediksi = "Terlalu Asam";
} elseif ($ph > 7.5) {
    $prediksi = "Terlalu Basa";
} elseif ($lembap < 60) {
    $prediksi = "Kering";
} elseif ($lembap > 90) {
    $prediksi = "Terlalu Lembap";
} else {
    $prediksi = "Ideal";
}

echo json_encode([
    "prediksi" => $prediksi,
    "nilai_confidence" => $confidence
]);

?>