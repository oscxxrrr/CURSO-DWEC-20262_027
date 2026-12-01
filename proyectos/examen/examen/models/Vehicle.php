<?php

class Vehicle
{
    private $id;
    private $marca;
    private $modelo;
    private $anio;
    private $km;
    private $ultima_itv;
    private $precio;
    private $estado;
    private $propietario_actual_id;

    public function __construct($id, $marca, $modelo, $anio, $km, $ultima_itv, $precio, $estado, $propietario_actual_id)
    {
        $this->id = $id;
        $this->marca = $marca;
        $this->modelo = $modelo;
        $this->anio = $anio;
        $this->km = $km;
        $this->ultima_itv = $ultima_itv;
        $this->precio = $precio;
        $this->estado = $estado;
        $this->propietario_actual_id = $propietario_actual_id;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getMarca()
    {
        return $this->marca;
    }

    public function getModelo()
    {
        return $this->modelo;
    }

    public function getAnio()
    {
        return $this->anio;
    }

    public function getKm()
    {
        return $this->km;
    }

    public function getUltimaItv()
    {
        return $this->ultima_itv;
    }

    public function getPrecio()
    {
        return $this->precio;
    }

    public function getEstado()
    {
        return $this->estado;
    }

    public function getPropietarioActualId()
    {
        return $this->propietario_actual_id;
    }

    public function save()
    {
        $db = DB::connect();
        $q = "INSERT INTO coches (marca, modelo, anio, km, ultima_itv, precio, estado, propietario_actual_id) VALUES ('$this->marca', '$this->modelo', $this->anio, $this->km, '$this->ultima_itv', $this->precio, '$this->estado', $this->propietario_actual_id)";
        $db->query($q);
    }
}
