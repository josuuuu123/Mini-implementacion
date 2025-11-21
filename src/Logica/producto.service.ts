import { Injectable } from '@nestjs/common';
import { ProductosRepository } from '../datos/productos.repository';

@Injectable()
export class ProductosService {

  private IVA = 0.15; // 15% IVA

  constructor(private repo: ProductosRepository) {}

  calcularPrecio(precio: number) {
    const subtotal = precio;
    const iva = subtotal * this.IVA;
    const total = subtotal + iva;

    return { subtotal, iva, total };
  }

  crearProducto(nombre: string, precio: number) {
    const calculos = this.calcularPrecio(precio);

    const nuevoProducto = {
      id: Date.now(),
      nombre,
      precio,
      subtotal: calculos.subtotal,
      iva: calculos.iva,
      total: calculos.total,
    };

    return this.repo.guardarProducto(nuevoProducto);
  }

  listarProductos() {
    return this.repo.obtenerProductos();
  }
}
