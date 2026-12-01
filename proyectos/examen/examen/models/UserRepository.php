<?php

class UserRepository
{
    public static function getUserById($id)
    {
        $db = DB::connect();
        $res = $db->query("SELECT * FROM usuarios WHERE id = $id");
        if ($user = $res->fetch_assoc()) {
            return new User($user['id'], $user['nombre'], $user['email'], $user['password'], $user['telefono'], $user['rol']);
        }
    }
}
