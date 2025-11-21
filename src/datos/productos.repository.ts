import { Injectable } from '@nestjs/common';
import { PRODUCTOS_DB } from './productos.db';

@Injectable()
export class ProductosRepository {
  
  guardarProducto(producto: any) {
    PRODUCTOS_DB.push(producto);
    return producto;
  }

  obtenerProductos() {
    return PRODUCTOS_DB;
  }
}
