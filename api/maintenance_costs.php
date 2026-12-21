<?php
require_once __DIR__ . '/config.php';

$sql = "SELECT m.*, v.Make, v.Model FROM Maintenance m JOIN Vehicle v ON m.VehicleID = v.VehicleID";
$result = $conn->query($sql);
$data = [];
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}
echo json_encode($data);

$conn->close();
?>