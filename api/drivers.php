<?php
require_once __DIR__ . '/config.php';

if ($method === 'GET') {
    $sql = "SELECT * FROM Driver";
    $result = $conn->query($sql);
    $drivers = [];
    while ($row = $result->fetch_assoc()) {
        $drivers[] = $row;
    }
    echo json_encode($drivers);
}

$conn->close();
?>