
<?php
session_start();
include 'db.php';

$message = "";
$messageType = "danger";

if (isset($_POST['login'])) {

    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (!empty($email) && !empty($password)) {

        $sql = "SELECT id, name, email, password FROM users WHERE email = ?";

        $stmt = mysqli_prepare($conn, $sql);

        if ($stmt) {

            mysqli_stmt_bind_param($stmt, "s", $email);
            mysqli_stmt_execute($stmt);

            $result = mysqli_stmt_get_result($stmt);

            if ($result && mysqli_num_rows($result) == 1) {

                $user = mysqli_fetch_assoc($result);

                if (password_verify($password, $user['password'])) {

                    session_regenerate_id(true);

                    $_SESSION['user_id'] = $user['id'];
                    $_SESSION['user_name'] = $user['name'];

                    mysqli_stmt_close($stmt);

                    header("Location: home.php");
                    exit;

                } else {
                    $message = "Incorrect Password!";
                }

            } else {
                $message = "Account Not Found!";
            }

            mysqli_stmt_close($stmt);

        } else {
            $message = "Database query failed!";
        }

    } else {
        $message = "Please enter email and password!";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Rockliz Hospital Care | Login</title>

    <!-- Bootstrap 5 -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

    <!-- Bootstrap Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;

            font-family: Arial, sans-serif;

            background: linear-gradient(
                135deg,
                #071952,
                #088395,
                #35A7D5,
                #5B3FD1
            );
        }

        .login-container {
            width: 100%;
            max-width: 430px;
            padding: 40px 35px;

            background: #fff;
            border-radius: 22px;

            box-shadow: 0 20px 60px rgba(0,0,0,.30);

            animation: slideUp .8s ease;
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(40px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .logo {
            width: 75px;
            height: 75px;
            margin: auto;

            display: flex;
            justify-content: center;
            align-items: center;

            color: white;
            font-size: 32px;
            font-weight: bold;

            border-radius: 20px;

            background: linear-gradient(
                135deg,
                #071952,
                #088395,
                #5B3FD1
            );

            box-shadow: 0 8px 20px rgba(8,131,149,.35);
        }

        .login-title {
            margin-top: 18px;
            color: #102A56;
            font-size: 28px;
            font-weight: bold;
            text-align: center;
        }

        .subtitle {
            margin-top: 9px;
            margin-bottom: 30px;
            color: #777;
            font-size: 14px;
            text-align: center;
        }

        .form-label {
            color: #183B67;
            font-weight: bold;
            font-size: 14px;
        }

        .form-control {
            padding: 14px;
            border: 1.5px solid #D9E5F2;
            border-radius: 10px;
            background: #F7FAFF;
        }

        .form-control:focus {
            border-color: #088395;
            box-shadow: 0 0 0 4px rgba(8,131,149,.10);
        }

        .password-box {
            position: relative;
        }

        .password-box .form-control {
            padding-right: 65px;
        }

        .show-password {
            position: absolute;
            top: 50%;
            right: 15px;
            transform: translateY(-50%);

            border: none;
            background: transparent;
            color: #526B8A;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
        }

        .login-btn {
            width: 100%;
            padding: 14px;

            border: none;
            border-radius: 10px;

            background: linear-gradient(
                135deg,
                #071952,
                #088395,
                #5B3FD1
            );

            color: white;
            font-size: 16px;
            font-weight: bold;

            transition: .3s;
        }

        .login-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 25px rgba(8,131,149,.35);
        }

        .register {
            margin-top: 25px;
            color: #64748B;
            text-align: center;
            font-size: 14px;
        }

        .register a {
            color: #088395;
            font-weight: bold;
            text-decoration: none;
        }

        .register a:hover {
            color: #5B3FD1;
            text-decoration: underline;
        }

        .footer {
            margin-top: 28px;
            color: #94A3B8;
            text-align: center;
            font-size: 12px;
        }

        @media(max-width: 480px) {
            .login-container {
                padding: 30px 22px;
            }

            .login-title {
                font-size: 24px;
            }
        }
    </style>
</head>

<body>

<div class="login-container">

    <div class="logo">
        <i class="bi bi-heart-pulse-fill"></i>
    </div>

    <h1 class="login-title">Rockliz Hospital Care</h1>

    <p class="subtitle">
        Welcome Back! Please Login to Your Account
    </p>

    <?php if ($message != ""): ?>
        <div class="alert alert-danger text-center" role="alert">
            <?= htmlspecialchars($message) ?>
        </div>
    <?php endif; ?>

    <form method="POST" action="login.php">

        <div class="mb-3">
            <label class="form-label">Email Address</label>

            <input
                type="email"
                name="email"
                class="form-control"
                placeholder="Enter your email"
                value="<?= htmlspecialchars($_POST['email'] ?? '') ?>"
                required
            >
        </div>

        <div class="mb-4">
            <label class="form-label">Password</label>

            <div class="password-box">
                <input
                    type="password"
                    name="password"
                    id="password"
                    class="form-control"
                    placeholder="Enter your password"
                    required
                >

                <button
                    type="button"
                    class="show-password"
                    onclick="togglePassword()"
                    id="eyeText"
                >
                    SHOW
                </button>
            </div>
        </div>

        <div class="d-flex justify-content-between mb-4">
            <div class="form-check">
                <input
                    type="checkbox"
                    class="form-check-input"
                    name="remember"
                    id="remember"
                >

                <label class="form-check-label" for="remember">
                    Remember Me
                </label>
            </div>
        </div>

        <button type="submit" name="login" class="login-btn">
            <i class="bi bi-box-arrow-in-right"></i>
            LOGIN NOW
        </button>

    </form>

    <div class="register">
        Don't Have an Account?
        <a href="insert.php">Create New Account</a>
    </div>

    <div class="footer">
        © 2026 Rockliz Hospital Care. All Rights Reserved.
    </div>

</div>

<script>
function togglePassword() {

    const password = document.getElementById("password");
    const eyeText = document.getElementById("eyeText");

    if (password.type === "password") {
        password.type = "text";
        eyeText.innerHTML = "HIDE";
    } else {
        password.type = "password";
        eyeText.innerHTML = "SHOW";
    }
}
</script>

</body>
</html>
