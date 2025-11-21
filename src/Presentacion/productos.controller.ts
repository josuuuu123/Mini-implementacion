import { Controller, Post, Body, Get } from '@nestjs/common';
import { ProductosService } from '../Logica/producto.service';

@Controller('productos')
export class ProductosController {

  constructor(private service: ProductosService) {}

  @Post()
  crear(@Body() body: { nombre: string; precio: number }) {
    return this.service.crearProducto(body.nombre, body.precio);
  }

  @Get()
  obtener() {
    return this.service.listarProductos();
  }
}
