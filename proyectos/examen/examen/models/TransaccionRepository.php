<?php
class TransaccionRepository{
    public function getAll(){
        $db = DB::connect();
        $result = $db->query("SELECT * FROM transacciones");
        $transacciones = [];
        while($row = $result->fetch_assoc()){
            $transacciones[] = new Transaccion($row);
        }
        return $transacciones;
    }       
}  
?>