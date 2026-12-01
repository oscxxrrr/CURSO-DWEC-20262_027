<?php

class Transaccion
{
    private $id;
    private $coche_id;
    private $usuario_id;
    private $trabajador_id;
    private $tipo_operacion;
    private $estado;
    private $precio_acordado;
    private $fecha_solicitud;

    public function __construct($id, $coche_id, $usuario_id, $tipo_operacion, $precio_acordado, $trabajador_id = null, $estado = 'pendiente', $fecha_solicitud = null)
    {
        $this->id = $id;
        $this->coche_id = $coche_id;
        $this->usuario_id = $usuario_id;
        $this->trabajador_id = $trabajador_id;
        $this->tipo_operacion = $tipo_operacion;
        $this->estado = $estado;
        $this->precio_acordado = $precio_acordado;
        $this->fecha_solicitud = $fecha_solicitud;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getCocheId()
    {
        return $this->coche_id;
    }

    public function getUsuarioId()
    {
        return $this->usuario_id;
    }

    public function getTrabajadorId()
    {
        return $this->trabajador_id;
    }

    public function getTipoOperacion()
    {
        return $this->tipo_operacion;
    }

    public function getEstado()
    {
        return $this->estado;
    }

    public function getPrecioAcordado()
    {
        return $this->precio_acordado;
    }

    public function getFechaSolicitud()
    {
        return $this->fecha_solicitud;
    }

    public function save()
    {
        $db = DB::connect();
        $trabajador = $this->trabajador_id;
        $db->query("INSERT INTO transacciones (coche_id, usuario_id, trabajador_id, tipo_operacion, estado, precio_acordado) VALUES ($this->coche_id, $this->usuario_id, $trabajador, '$this->tipo_operacion', '$this->estado', $this->precio_acordado)");
    }
}
