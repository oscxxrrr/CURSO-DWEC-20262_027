<?php

class User
{
    private $id;
    private $nombre;
    private $email;
    private $password;
    private $telefono;
    private $rol;

    public function __construct($id, $nombre, $email = '', $password = '', $telefono = '', $rol = 'cliente')
    {
        $this->id = $id;
        $this->nombre = $nombre;
        $this->email = $email;
        $this->password = $password;
        $this->telefono = $telefono;
        $this->rol = $rol;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getNombre()
    {
        return $this->nombre;
    }

    public function getEmail()
    {
        return $this->email;
    }

    public function getTelefono()
    {
        return $this->telefono;
    }

    public function getRol()
    {
        return $this->rol;
    }
}
