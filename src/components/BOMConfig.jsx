import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.jsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table.jsx'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.jsx'
import {
  Plus,
  Edit,
  Trash2,
  Settings,
  Calculator,
  ToggleLeft,
  ToggleRight,
  Shirt,
  Ruler,
  Package
} from 'lucide-react'

const BOMConfig = () => {
  const [selectedProduct, setSelectedProduct] = useState('')
  const [isItemDialogOpen, setIsItemDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  // Dados mockados adaptados para fardamentos
  const finishedProducts = [
    { id: 1, name: 'Camisa Polo Masculina G', sku: 'POLO-MASC-G' },
    { id: 2, name: 'Calça Jeans Masculina M', sku: 'CALCA-JEANS-M' },
    { id: 3, name: 'Jaleco Feminino P', sku: 'JALECO-FEM-P' }
  ]

  const rawMaterials = [
    { id: 1, name: 'Malha PV Azul', sku: 'MALHA-PV-AZUL', unit: 'm', custoMedio: 12.50 },
    { id: 2, name: 'Brim Pesado Preto', sku: 'BRIM-PT-PESADO', unit: 'kg', custoMedio: 35.00 },
    { id: 3, name: 'Linha de Costura Branca', sku: 'LINHA-BRANCA', unit: 'un', custoMedio: 5.00 },
    { id: 4, name: 'Botão Social 2 Furos', sku: 'BOTAO-2F-SOCIAL', unit: 'pct', custoMedio: 15.75 },
    { id: 5, name: 'Zíper Invisível 20cm', sku: 'ZIPER-INV-20', unit: 'un', custoMedio: 2.50 }
  ]

  const bomConfigs = [
    {
      id: 1,
      productId: 'POLO-MASC-G',
      productName: 'Camisa Polo Masculina G',
      productSku: 'POLO-MASC-G',
      rendimentoPercent: 95,
      perdaEsperadaPercent: 5,
      ativo: true,
      items: [
        { id: 1, rawMaterialId: 1, rawMaterialName: 'Malha PV Azul', qtyPorLote: 1.5, unit: 'm' },
        { id: 2, rawMaterialId: 3, rawMaterialName: 'Linha de Costura Branca', qtyPorLote: 0.05, unit: 'un' },
        { id: 3, rawMaterialId: 4, rawMaterialName: 'Botão Social 2 Furos', qtyPorLote: 3, unit: 'un' }
      ]
    },
    {
      id: 2,
      productId: 'CALCA-JEANS-M',
      productName: 'Calça Jeans Masculina M',
      productSku: 'CALCA-JEANS-M',
      rendimentoPercent: 90,
      perdaEsperadaPercent: 10,
      ativo: true,
      items: [
        { id: 4, rawMaterialId: 2, rawMaterialName: 'Brim Pesado Preto', qtyPorLote: 1.2, unit: 'kg' },
        { id: 5, rawMaterialId: 3, rawMaterialName: 'Linha de Costura Branca', qtyPorLote: 0.08, unit: 'un' },
        { id: 6, rawMaterialId: 5, rawMaterialName: 'Zíper Invisível 20cm', qtyPorLote: 1, unit: 'un' }
      ]
    }
  ]

  const [bomData, setBomData] = useState(bomConfigs)
  const [bomFormData, setBomFormData] = useState({
    rendimentoPercent: '',
    perdaEsperadaPercent: '',
    ativo: true
  })

  const [itemFormData, setItemFormData] = useState({
    rawMaterialId: '',
    qtyPorLote: '',
    unit: ''
  })

  const selectedBom = bomData.find(bom => bom.productId === selectedProduct)

  const handleSaveBomConfig = () => {
    if (!selectedProduct) return
    
    const updatedBomData = bomData.map(bom => {
      if (bom.productId === selectedProduct) {
        return {
          ...bom,
          rendimentoPercent: parseFloat(bomFormData.rendimentoPercent) || bom.rendimentoPercent,
          perdaEsperadaPercent: parseFloat(bomFormData.perdaEsperadaPercent) || bom.perdaEsperadaPercent,
          ativo: bomFormData.ativo
        }
      }
      return bom
    })
    
    setBomData(updatedBomData)
    console.log('Configuração BOM salva')
  }

  const handleAddItem = (e) => {
    e.preventDefault()
    if (!selectedProduct || !itemFormData.rawMaterialId) return

    const rawMaterial = rawMaterials.find(rm => rm.id.toString() === itemFormData.rawMaterialId)
    if (!rawMaterial) return

    const newItem = {
      id: Date.now(),
      rawMaterialId: parseInt(itemFormData.rawMaterialId),
      rawMaterialName: rawMaterial.name,
      qtyPorLote: parseFloat(itemFormData.qtyPorLote),
      unit: rawMaterial.unit
    }

    const updatedBomData = bomData.map(bom => {
      if (bom.productId === selectedProduct) {
        return {
          ...bom,
          items: [...bom.items, newItem]
        }
      }
      return bom
    })

    setBomData(updatedBomData)
    setIsItemDialogOpen(false)
    setItemFormData({
      rawMaterialId: '',
      qtyPorLote: '',
      unit: ''
    })
  }

  const handleEditItem = (item) => {
    setEditingItem(item)
    setItemFormData({
      rawMaterialId: item.rawMaterialId.toString(),
      qtyPorLote: item.qtyPorLote.toString(),
      unit: item.unit
    })
    setIsItemDialogOpen(true)
  }

  const handleDeleteItem = (itemId) => {
    const updatedBomData = bomData.map(bom => {
      if (bom.productId === selectedProduct) {
        return {
          ...bom,
          items: bom.items.filter(item => item.id !== itemId)
        }
      }
      return bom
    })

    setBomData(updatedBomData)
  }

  const calculateTotalCost = (items) => {
    return items.reduce((total, item) => {
      const rawMaterial = rawMaterials.find(rm => rm.id === item.rawMaterialId)
      const estimatedCost = item.qtyPorLote * (rawMaterial?.custoMedio || 0)
      return total + estimatedCost
    }, 0)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Configuração de Ficha Técnica (BOM) e Rendimento</h2>
          <p className="text-gray-600">Defina os insumos e tecidos necessários para cada fardamento, e seus rendimentos</p>
        </div>
      </div>

      {/* Seleção de Produto */}
      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Selecionar Fardamento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="product-select" className="text-gray-700">Fardamento *</Label>
              <Select value={selectedProduct} onValueChange={(value) => {
                setSelectedProduct(value)
                const bom = bomData.find(b => b.productId === value)
                if (bom) {
                  setBomFormData({
                    rendimentoPercent: bom.rendimentoPercent.toString(),
                    perdaEsperadaPercent: bom.perdaEsperadaPercent.toString(),
                    ativo: bom.ativo
                  })
                } else {
                  setBomFormData({
                    rendimentoPercent: '',
                    perdaEsperadaPercent: '',
                    ativo: true
                  })
                }
              }}>
                <SelectTrigger id="product-select" className="border-blue-200 focus:border-primary focus:ring-primary">
                  <SelectValue placeholder="Selecionar fardamento" />
                </SelectTrigger>
                <SelectContent>
                  {finishedProducts.map(product => (
                    <SelectItem key={product.id} value={product.sku}>
                      {product.name} ({product.sku})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="rendimento" className="text-gray-700">Rendimento (%)</Label>
              <Input
                id="rendimento"
                type="number"
                placeholder="95"
                value={bomFormData.rendimentoPercent}
                onChange={(e) => setBomFormData({...bomFormData, rendimentoPercent: e.target.value})}
                className="border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>

            <div>
              <Label htmlFor="perda-esperada" className="text-gray-700">Perda Esperada (%)</Label>
              <Input
                id="perda-esperada"
                type="number"
                placeholder="5"
                value={bomFormData.perdaEsperadaPercent}
                onChange={(e) => setBomFormData({...bomFormData, perdaEsperadaPercent: e.target.value})}
                className="border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setBomFormData({...bomFormData, ativo: !bomFormData.ativo})}
                className="flex items-center space-x-2"
              >
                {bomFormData.ativo ? (
                  <ToggleRight className="h-5 w-5 text-green-600" />
                ) : (
                  <ToggleLeft className="h-5 w-5 text-gray-400" />
                )}
                <span className={bomFormData.ativo ? 'text-green-600' : 'text-gray-400'}>
                  Ficha Técnica {bomFormData.ativo ? 'Ativa' : 'Inativa'}
                </span>
              </button>
            </div>

            <Button onClick={handleSaveBomConfig} disabled={!selectedProduct} className="bg-primary hover:bg-primary-dark text-white">
              <Settings className="h-4 w-4 mr-2" />
              Salvar Configuração
            </Button>
          </div>
        </CardContent>
      </Card>

      {selectedBom && (
        <>
          {/* Resumo da BOM */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="shadow-lg border-primary-foreground">
              <CardContent className="p-6 flex items-center">
                <Calculator className="h-8 w-8 text-primary" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Rendimento</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedBom.rendimentoPercent}%</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg border-primary-foreground">
              <CardContent className="p-6 flex items-center">
                <div className="h-8 w-8 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm">%</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Perda Esperada</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedBom.perdaEsperadaPercent}%</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-primary-foreground">
              <CardContent className="p-6 flex items-center">
                <Package className="h-8 w-8 text-primary" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Itens na Ficha Técnica</p>
                  <p className="text-2xl font-bold text-gray-900">{selectedBom.items.length}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-primary-foreground">
              <CardContent className="p-6 flex items-center">
                <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">R$</span>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Custo Estimado por Unidade</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {calculateTotalCost(selectedBom.items).toLocaleString('pt-BR', { 
                      style: 'currency', 
                      currency: 'BRL' 
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Itens da BOM */}
          <Card className="shadow-lg border-primary-foreground">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-semibold">Insumos e Tecidos para {selectedBom.productName}</CardTitle>
                <Dialog open={isItemDialogOpen} onOpenChange={setIsItemDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={() => {
                      setEditingItem(null)
                      setItemFormData({
                        rawMaterialId: '',
                        qtyPorLote: '',
                        unit: ''
                      })
                    }} className="bg-primary hover:bg-primary-dark text-white">
                      <Plus className="h-4 w-4 mr-2" />
                      Adicionar Insumo/Tecido
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="text-primary">
                        {editingItem ? 'Editar Item da Ficha Técnica' : 'Adicionar Item à Ficha Técnica'}
                      </DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddItem} className="space-y-4">
                      <div>
                        <Label htmlFor="rawMaterial" className="text-gray-700">Tecido/Insumo *</Label>
                        <Select 
                          value={itemFormData.rawMaterialId} 
                          onValueChange={(value) => {
                            const rawMaterial = rawMaterials.find(rm => rm.id.toString() === value)
                            setItemFormData({
                              ...itemFormData, 
                              rawMaterialId: value,
                              unit: rawMaterial?.unit || ''
                            })
                          }}
                        >
                          <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                            <SelectValue placeholder="Selecionar tecido ou insumo" />
                          </SelectTrigger>
                          <SelectContent>
                            {rawMaterials.map(material => (
                              <SelectItem key={material.id} value={material.id.toString()}>
                                {material.name} ({material.sku}) - {material.unit}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="quantity" className="text-gray-700">Quantidade por Fardamento *</Label>
                        <Input
                          id="quantity"
                          type="number"
                          step="0.001"
                          placeholder="Quantidade necessária"
                          value={itemFormData.qtyPorLote}
                          onChange={(e) => setItemFormData({...itemFormData, qtyPorLote: e.target.value})}
                          required
                          className="border-blue-200 focus:border-primary focus:ring-primary"
                        />
                      </div>

                      <div>
                        <Label htmlFor="unit" className="text-gray-700">Unidade de Medida</Label>
                        <Input
                          id="unit"
                          value={itemFormData.unit}
                          disabled
                          className="bg-blue-50 border-blue-200 text-gray-700"
                        />
                      </div>

                      <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => setIsItemDialogOpen(false)} className="text-primary border-primary hover:bg-blue-100">
                          Cancelar
                        </Button>
                        <Button type="submit" className="bg-primary hover:bg-primary-dark text-white">
                          {editingItem ? 'Atualizar' : 'Adicionar'} Item
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50">
                      <TableHead className="text-primary">Tecido/Insumo</TableHead>
                      <TableHead className="text-primary">SKU</TableHead>
                      <TableHead className="text-right text-primary">Qtd por Fardamento</TableHead>
                      <TableHead className="text-primary">Unidade</TableHead>
                      <TableHead className="text-right text-primary">Custo Estimado</TableHead>
                      <TableHead className="text-primary">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedBom.items.map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50">
                        <TableCell className="font-medium text-gray-800">{item.rawMaterialName}</TableCell>
                        <TableCell className="text-gray-700">
                          {rawMaterials.find(rm => rm.id === item.rawMaterialId)?.sku}
                        </TableCell>
                        <TableCell className="text-right font-semibold text-primary">
                          {item.qtyPorLote}
                        </TableCell>
                        <TableCell className="text-gray-700">{item.unit}</TableCell>
                        <TableCell className="text-right font-semibold text-gray-800">
                          {(item.qtyPorLote * (rawMaterials.find(rm => rm.id === item.rawMaterialId)?.custoMedio || 0)).toLocaleString('pt-BR', { 
                            style: 'currency', 
                            currency: 'BRL' 
                          })}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button variant="ghost" size="sm" onClick={() => handleEditItem(item)} className="text-blue-600 hover:bg-blue-100">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteItem(item.id)} className="text-red-600 hover:bg-red-100">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {selectedBom.items.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>Nenhum insumo ou tecido adicionado a esta ficha técnica.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}

export default BOMConfig


