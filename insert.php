
<?php

include 'db.php';

$message = "";

if (isset($_POST['register'])) {

    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

        $message = "Invalid Email Address!";

    } elseif (strlen($password) < 8) {

        $message = "Password must be at least 8 characters!";

    } else {

        $hash_password = password_hash(
            $password,
            PASSWORD_DEFAULT
        );

        $sql = "INSERT INTO users (name, email, password)
                VALUES (?, ?, ?)";

        $stmt = mysqli_prepare($conn, $sql);

        mysqli_stmt_bind_param(
            $stmt,
            "sss",
            $name,
            $email,
            $hash_password
        );

        if (mysqli_stmt_execute($stmt)) {

            $message = "Registration Successful!";

        } else {

            if (mysqli_stmt_errno($stmt) == 1062) {
                $message = "Email Already Exists!";
            } else {
                $message = "Registration Failed!";
            }
        }

        mysqli_stmt_close($stmt);
    }
}

?>

<!DOCTYPE html>
<html>
<head>

    <title>Create New Account - Rockliz Solution</title>

    <style>

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background: #155EEF;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .box {
            width: 380px;
            background: white;
            padding: 35px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        h2 {
            text-align: center;
            color: #155EEF;
            margin-bottom: 25px;
        }

        input {
            width: 100%;
            padding: 13px;
            margin-bottom: 18px;
            border: 1px solid #BFDBFE;
            border-radius: 7px;
            outline: none;
            font-size: 15px;
        }

        input:focus {
            border-color: #155EEF;
        }

        button {
            width: 100%;
            padding: 13px;
            background: #155EEF;
            color: white;
            border: none;
            border-radius: 7px;
            font-size: 16px;
            cursor: pointer;
        }

        button:hover {
            background: #0B3DAD;
        }

        a {
            display: block;
            text-align: center;
            margin-top: 20px;
            color: #155EEF;
            text-decoration: none;
            font-weight: bold;
        }

        .message {
            text-align: center;
            color: #155EEF;
            margin-bottom: 15px;
        }

    </style>

</head>

<body>

<div class="box">

    <h2>Create New Account</h2>

    <p class="message">
        <?php echo htmlspecialchars($message); ?>
    </p>

    <form method="POST">

        <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            maxlength="100"
            required
        >

        <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            required
        >

        <input
            type="password"
            name="password"
            placeholder="Enter Password"
            minlength="8"
            required
        >

        <button type="submit" name="register">
            Create Account
        </button>

    </form>

    <a href="login.php">User Login</a>

</div>

</body>
</html>
