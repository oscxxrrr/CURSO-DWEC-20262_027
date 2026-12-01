<?php

class VehicleRepository
{
    public static function vehicleById($id){
        $db = DB::connect();
        $res = $db->query("SELECT * FROM coches WHERE id = $id");
        $row = $res->fetch_assoc();
        return new Vehicle($row['id'], $row['marca'], $row['modelo'], $row['anio'], $row['image'], $row['km'], $row['ultima_itv'], $row['precio'], $row['estado'], $row['propietario_actual_id']);        
    }

    public static function getAll()
    {
        $db = DB::connect();
        $res = $db->query("SELECT * FROM coches");
        $list = [];
        while ($row = $res->fetch_assoc()) {
            $list[] = new Vehicle($row['id'], $row['marca'], $row['modelo'], $row['anio'], $row['image'], $row['km'], $row['ultima_itv'], $row['precio'], $row['estado'], $row['propietario_actual_id']);
        }
        return $list;
    }

    public static function getPendientes()
    {
        $db = DB::connect();
        $res = $db->query("SELECT * FROM coches WHERE estado = 'pendiente_revision'");
        $list = [];
        while ($row = $res->fetch_assoc()) {
            $list[] = new Vehicle($row['id'], $row['marca'], $row['modelo'], $row['anio'], $row['image'], $row['km'], $row['ultima_itv'], $row['precio'], $row['estado'], $row['propietario_actual_id']);
        }
        return $list;
    }

    public static function getDisponibles()
    {
        $db = DB::connect();
        $res = $db->query("SELECT * FROM coches WHERE estado = 'disponible'");
        $list = [];
        while ($row = $res->fetch_assoc()) {
            $list[] = new Vehicle($row['id'], $row['marca'], $row['modelo'], $row['anio'], $row['image'], $row['km'], $row['ultima_itv'], $row['precio'], $row['estado'], $row['propietario_actual_id']);
        }
        return $list;
    }

    public static function getByUserId($userId)
    {
        $db = DB::connect();
        $res = $db->query("SELECT * FROM coches WHERE propietario_actual_id = $userId");
        $list = [];
        while ($row = $res->fetch_assoc()) {
            $list[] = new Vehicle($row['id'], $row['marca'], $row['modelo'], $row['anio'], $row['km'], $row['ultima_itv'], $row['precio'], $row['estado'], $row['propietario_actual_id']);
        }
        return $list;
    }

    public static function cambiarEstado($id, $estado)
    {
        $db = DB::connect();
        $db->query("UPDATE coches SET estado = '$estado' WHERE id = $id");
    }
}
