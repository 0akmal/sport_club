<?php

$name = htmlspecialchars($_POST['name']);
$phone = htmlspecialchars($_POST['phone']);
$message = htmlspecialchars($_POST['message']);

echo "
<h1>Спасибо за заявку!</h1>

<p>Имя: $name</p>

<p>Телефон: $phone</p>

<p>Сообщение: $message</p>
";
?>