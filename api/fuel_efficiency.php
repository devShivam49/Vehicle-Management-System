<?php
require_once __DIR__ . '/config.php';

$sql = "SELECT * FROM FuelEfficiency";
$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}
echo json_encode($data);

$conn->close();
?>