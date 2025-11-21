import { Module } from '@nestjs/common';
import { ProductosController } from './Presentacion/productos.controller';
import { ProductosService } from './Logica/producto.service';
import { ProductosRepository } from './datos/productos.repository';

@Module({
  imports: [],
  controllers: [ProductosController],
  providers: [
    ProductosService,
    ProductosRepository
  ],
})
export class AppModule {}
