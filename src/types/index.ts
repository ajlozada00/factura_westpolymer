export interface Producto {
  id: string;
  codigoHS: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  total: number;
}

export interface Cliente {
  razonSocial: string;
  rif: string;
  direccion: string;
  telefono: string;
  correo: string;
  destino: string;
}

export interface Presupuesto {
  numeroProforma: string;
  fecha: string;
  cliente: Cliente;
  productos: Producto[];
  condiciones: {
    flete: number;
    seguro: number;
    terminosPago: string;
  };
}