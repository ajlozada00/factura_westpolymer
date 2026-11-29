import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import type { Presupuesto } from '@/types'

export const generarPDF = (presupuesto: Presupuesto) => {
  const doc = new jsPDF()

  // Colores corporativos
  const colorAzulOscuro: [number, number, number] = [21, 49, 102]
  const colorGrisCabecera: [number, number, number] = [230, 230, 230]
  const colorBorde: [number, number, number] = [0, 0, 0]

  // --- 1. CABECERA FLOTANTE ---
  doc.setFontSize(34)
  doc.setTextColor(...colorAzulOscuro)
  doc.setFont('helvetica', 'bold')
  // Simulación del logo
  doc.text('WEST', 35, 18)
  doc.text('POLYMER', 35, 28)
  doc.setFontSize(55)
  doc.text('W', 14, 28)

  // Dirección debajo del logo
  doc.setFontSize(8)
  doc.setTextColor(0, 0, 0)
  doc.setFont('helvetica', 'normal')
  doc.text('211 EAST 7TH STREET SUITE 620 AUSTIN TEXAS 78701', 14, 35)

  // Lado derecho de la cabecera
  doc.setFontSize(10)
  doc.text(`PROFORMA INVOICE Number : ${presupuesto.numeroProforma || '300879'}`, 110, 15)
  
  doc.setTextColor(0, 80, 200)
  doc.text('www.westpolymer.com', 130, 25)

  // --- 2. TABLA 1: DATOS DEL COMPRADOR ---
  autoTable(doc, {
    startY: 40,
    theme: 'grid',
    body: [
      [
        { content: `Buyer Name:    ${presupuesto.cliente.razonSocial}`, colSpan: 2 },
        { content: `Date: ${presupuesto.fecha}` }
      ],
      [
        `VAT No:            ${presupuesto.cliente.rif}`,
        `Destination: ${presupuesto.cliente.destino}`,
        `Expiry:            ${presupuesto.fecha}`
      ],
      [
        `Tel Buyer:         ${presupuesto.cliente.telefono || ''}`,
        `Fax Buyer:`,
        `E-mail:            ${presupuesto.cliente.correo || ''}`
      ],
      [
        { content: `Address Buyer:   ${presupuesto.cliente.direccion}`, colSpan: 3 }
      ]
    ],
    styles: { 
      textColor: [0, 0, 0], lineColor: colorBorde, lineWidth: 0.3, fontSize: 8, cellPadding: 1.5 
    },
    columnStyles: {
      0: { cellWidth: 70 },
      1: { cellWidth: 70 }
    }
  })

  // @ts-ignore
  let finalY = doc.lastAutoTable.finalY + 3

  // --- 3. TABLA 2: PRODUCTOS ---
  // Cálculos de totales y pesos automáticos
  const totalQuantity = presupuesto.productos.reduce((sum, p) => sum + p.cantidad, 0)
  const subtotal = presupuesto.productos.reduce((sum, p) => sum + (p.total || 0), 0)
  const totalGeneral = subtotal + (presupuesto.condiciones.flete || 0) + (presupuesto.condiciones.seguro || 0)

  const filasProductos: any[] = presupuesto.productos.map(p => [
    p.codigoHS,
    p.descripcion,
    p.cantidad.toString(),
    `$ ${p.precioUnitario.toFixed(2)}`,
    `$ ${p.total.toFixed(2)}`
  ])

  // Rellenar con filas vacías para imitar el formato original
  while (filasProductos.length < 3) {
    filasProductos.push(['', '', '', '', ''])
  }

  // Fila del TOTAL general
  filasProductos.push([
    '', '', '', 
    { content: 'TOTAL', styles: { fontStyle: 'bold', halign: 'right' } },
    { content: `$ ${totalGeneral.toFixed(2)}`, styles: { fontStyle: 'bold', halign: 'center' } }
  ])

  autoTable(doc, {
    startY: finalY,
    theme: 'grid',
    head: [['HS CODE', 'Description of Goods', 'Quantity\n(MT)', 'Unit - Price\nCIF - (USD/MT)', 'Total Amount\n($/USD)']],
    body: filasProductos,
    headStyles: { fillColor: colorGrisCabecera, textColor: [0, 0, 0], fontStyle: 'bold', halign: 'center', valign: 'middle' },
    styles: { textColor: [0, 0, 0], lineColor: colorBorde, lineWidth: 0.3, fontSize: 8, halign: 'center', cellPadding: 1.5 },
    columnStyles: { 
      1: { halign: 'left', cellWidth: 75 } 
    }
  })

  // @ts-ignore
  finalY = doc.lastAutoTable.finalY

  // --- 4. TABLAS 3 y 4: CONDICIONES Y BANCO ---
  autoTable(doc, {
    startY: finalY,
    theme: 'grid',
    body: [
      [{ content: 'Terms & Conditions:', colSpan: 2, styles: { fillColor: colorGrisCabecera, fontStyle: 'bold', halign: 'center' } }],
      ['Terms of Payment', presupuesto.condiciones.terminosPago],
      ['Banking Transfer Charges:', 'Should be covered by buyer (OUR Must be declared on Payment Swift)'],
      ['Terms of Delivery:', `CIF - ${presupuesto.cliente.destino} (Incoterms 2010)`],
      ['Packing:', '55 PP x 25 KG Bags in Plastic Palletized'],
      ['Net. Weight:', `${totalQuantity.toFixed(2)} MT +/- 3%`],
      ['Gross Weight:', `${(totalQuantity + 0.15).toFixed(2)} MT +/- 3%`], // Se suma un margen estimado de tara para acercarse al 24.9 MT original
      ['Shipment Time:', 'Within 10 working days from Pl accepted'],
      ['Insurance:', 'SHOULD BE COVERED BY SELLER'],
      
      // Datos Bancarios
      [{ content: 'Our Bankers Account Information (USD Account)', colSpan: 2, styles: { fillColor: colorGrisCabecera, fontStyle: 'bold', halign: 'center' } }],
      ['Bank Name:', 'Wells Fargo Bank'],
      ['Bank Address:', '420 Montgomery Street, San Francisco, California 94104, USA'],
      ['Beneficiary:', 'WEST POLYMER LLC'],
      ['Account No:', '3532524158'],
      ['SWIFT:', 'WFBIUS6S'],
      ['ABA / Routing:', '063107513']
    ],
    styles: { textColor: [0, 0, 0], lineColor: colorBorde, lineWidth: 0.3, fontSize: 8, cellPadding: 1.5 },
    columnStyles: { 
      0: { cellWidth: 55, fontStyle: 'normal' },
      1: { fontStyle: 'normal' }
    }
  })

  // @ts-ignore
  finalY = doc.lastAutoTable.finalY + 15

  // --- 5. FIRMAS AL PIE DE PÁGINA ---
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.text('Sellers Authorized Signature And Stamp', 14, finalY)
  doc.text('Buyers Authorized Signature and Stamp', 120, finalY)

  // --- 6. EXPORTAR PDF ---
  const nombreArchivo = `Proforma_${presupuesto.numeroProforma || 'WP'}_${presupuesto.cliente.razonSocial.replace(/\s+/g, '_') || 'SinNombre'}.pdf`
  doc.save(nombreArchivo)
}