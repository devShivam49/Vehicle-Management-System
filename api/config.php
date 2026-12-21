<?php
header('Content-Type: application/json; charset=utf-8');

$allowedOrigin = getenv('CORS_ALLOWED_ORIGIN') ?: '*';
header('Access-Control-Allow-Origin: ' . $allowedOrigin);
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

mysqli_report(MYSQLI_REPORT_OFF);
$conn = new mysqli(
    getenv('DB_HOST') ?: 'localhost',
    getenv('DB_USER') ?: 'root',
    getenv('DB_PASSWORD') ?: '',
    getenv('DB_NAME') ?: 'vehicle_management',
    (int)(getenv('DB_PORT') ?: 3306)
);

if ($conn->connect_error) {
    error_log('Vehicle Management database connection failed: ' . $conn->connect_error);
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed. Check the API database configuration.']);
    exit;
}

$conn->set_charset('utf8mb4');
$method = $_SERVER['REQUEST_METHOD'];
