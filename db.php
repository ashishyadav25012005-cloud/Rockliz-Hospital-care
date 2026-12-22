<?php
$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "Rockliz_solution"
);

if (!$conn) {
    die("Database Connection Failed: " . mysqli_connect_error());
}

?>
