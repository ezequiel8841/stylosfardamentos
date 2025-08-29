import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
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
  Factory,
  Ruler,
  Shirt,
  ArrowRight,
  CheckCircle,
  XCircle,
  Info,
  Calculator
} from 'lucide-react'
import api from '../services/api'

const Transformation = () => {
  const [rawMaterials, setRawMaterials] = useState([])
  const [finishedProducts, setFinishedProducts] = useState([])
  const [boms, setBOMs] = useState([])
  const [stockBalance, setStockBalance] = useState([])

  const [selectedRawMaterial, setSelectedRawMaterial] = useState('')
  const [quantityRawMaterial, setQuantityRawMaterial] = useState('')
  const [selectedFinishedProduct, setSelectedFinishedProduct] = useState('')
  const [yieldPercent, setYieldPercent] = useState('100')
  const [lossPercent, setLossPercent] = useState('0')
  const [transformationResult, setTransformationResult] = useState(null)
  const [transformationHistory, setTransformationHistory] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const productsData = await api.products.getAll()
      const bomsData = await api.bom.getAll()
      const stockBalanceData = await api.stockBalance.getAll()

      setRawMaterials(productsData.filter(p => p.tipo === 'MP' || p.tipo === 'CONSUMO'))
      setFinishedProducts(productsData.filter(p => p.tipo === 'PA'))
      setBOMs(bomsData)
      setStockBalance(stockBalanceData)
    }
    fetchData()
  }, [])

  const handleCalculateTransformation = () => {
    const rawMat = rawMaterials.find(rm => rm.sku === selectedRawMaterial)
    const finishedProd = finishedProducts.find(fp => fp.sku === selectedFinishedProduct)

    if (!rawMat || !finishedProd || !quantityRawMaterial) {
      setTransformationResult({ success: false, message: 'Por favor, selecione a matéria-prima, o produto final e a quantidade.' })
      return
    }

    const bom = boms.find(b => b.product_finished_sku === finishedProd.sku)

    if (!bom) {
      setTransformationResult({ success: false, message: `Não há ficha técnica (BOM) configurada para o produto final ${finishedProd.nome}.` })
      return
    }

    const bomItem = bom.items.find(item => item.product_mp_sku === rawMat.sku)

    if (!bomItem) {
      setTransformationResult({ success: false, message: `A matéria-prima ${rawMat.nome} não está na ficha técnica do produto final ${finishedProd.nome}.` })
      return
    }

    const inputQty = parseFloat(quantityRawMaterial)
    const requiredQtyPerUnit = bomItem.qty_por_lote

    if (inputQty <= 0 || requiredQtyPerUnit <= 0) {
      setTransformationResult({ success: false, message: 'Quantidades devem ser maiores que zero.' })
      return
    }

    const currentStock = stockBalance.find(s => s.sku === rawMat.sku)?.qty_atual || 0

    // Cálculo de unidades produzíveis
    const theoreticalUnits = inputQty / requiredQtyPerUnit
    const actualYield = parseFloat(yieldPercent) / 100
    const actualLoss = parseFloat(lossPercent) / 100

    const finalUnits = theoreticalUnits * actualYield * (1 - actualLoss)
    const materialConsumed = finalUnits * requiredQtyPerUnit

    if (materialConsumed > currentStock) {
      setTransformationResult({ success: false, message: `Estoque insuficiente de ${rawMat.nome}. Disponível: ${currentStock} ${rawMat.unidade}. Necessário: ${materialConsumed.toFixed(2)} ${rawMat.unidade}.` })
      return
    }

    setTransformationResult({
      success: true,
      message: `Com ${inputQty} ${rawMat.unidade} de ${rawMat.nome}, você pode produzir aproximadamente ${finalUnits.toFixed(2)} unidades de ${finishedProd.nome}.`,
      producedUnits: finalUnits,
      consumedRawMaterial: materialConsumed,
      rawMaterialUnit: rawMat.unidade,
      finishedProductUnit: finishedProd.unidade,
      rawMaterialName: rawMat.nome,
      finishedProductName: finishedProd.nome,
      rawMaterialSku: rawMat.sku,
      finishedProductSku: finishedProd.sku
    })
  }

  const handleTransform = () => {
    if (transformationResult && transformationResult.success) {
      // Simula a atualização do estoque
      const newStockBalance = stockBalance.map(item => {
        if (item.sku === transformationResult.rawMaterialSku) {
          return { ...item, qty_atual: item.qty_atual - transformationResult.consumedRawMaterial }
        } else if (item.sku === transformationResult.finishedProductSku) {
          return { ...item, qty_atual: item.qty_atual + transformationResult.producedUnits }
        }
        return item
      })
      setStockBalance(newStockBalance)

      // Adiciona ao histórico de transformações
      setTransformationHistory(prev => [
        ...prev,
        {
          id: prev.length + 1,
          date: new Date().toLocaleDateString('pt-BR'),
          rawMaterial: transformationResult.rawMaterialName,
          finishedProduct: transformationResult.finishedProductName,
          qtyConsumed: `${transformationResult.consumedRawMaterial.toFixed(2)} ${transformationResult.rawMaterialUnit}`,
          qtyProduced: `${transformationResult.producedUnits.toFixed(2)} ${transformationResult.finishedProductUnit}`,
          status: 'Concluído'
        }
      ])

      setTransformationResult({ ...transformationResult, message: 'Transformação registrada com sucesso! Estoques atualizados (simulado).' })
      // Reset form
      setSelectedRawMaterial('')
      setQuantityRawMaterial('')
      setSelectedFinishedProduct('')
      setYieldPercent('100')
      setLossPercent('0')
    } else {
      setTransformationResult({ success: false, message: 'Nenhum cálculo válido para transformar.' })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Transformação Industrial</h2>
          <p className="text-gray-600">Converta matéria-prima (tecidos) em produtos acabados (fardamentos)</p>
        </div>
      </div>

      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Simular Transformação</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="rawMaterial">Matéria-Prima (Tecido) *</Label>
              <Select value={selectedRawMaterial} onValueChange={setSelectedRawMaterial}>
                <SelectTrigger id="rawMaterial" className="border-blue-200 focus:border-primary focus:ring-primary">
                  <SelectValue placeholder="Selecionar tecido" />
                </SelectTrigger>
                <SelectContent>
                  {rawMaterials.map(material => (
                    <SelectItem key={material.sku} value={material.sku}>
                      {material.nome} ({material.unidade}) - Estoque: {stockBalance.find(s => s.sku === material.sku)?.qty_atual || 0} {material.unidade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="quantityRawMaterial">Quantidade de Matéria-Prima *</Label>
              <Input
                id="quantityRawMaterial"
                type="number"
                step="0.01"
                placeholder="Ex: 100 (metros ou kg)"
                value={quantityRawMaterial}
                onChange={(e) => setQuantityRawMaterial(e.target.value)}
                className="border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label htmlFor="finishedProduct">Produto Final (Fardamento) *</Label>
              <Select value={selectedFinishedProduct} onValueChange={setSelectedFinishedProduct}>
                <SelectTrigger id="finishedProduct" className="border-blue-200 focus:border-primary focus:ring-primary">
                  <SelectValue placeholder="Selecionar fardamento" />
                </SelectTrigger>
                <SelectContent>
                  {finishedProducts.map(product => (
                    <SelectItem key={product.sku} value={product.sku}>
                      {product.nome} ({product.unidade})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="yieldPercent">Rendimento Esperado (%)</Label>
              <Input
                id="yieldPercent"
                type="number"
                step="0.1"
                placeholder="Ex: 95 (opcional)"
                value={yieldPercent}
                onChange={(e) => setYieldPercent(e.target.value)}
                className="border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label htmlFor="lossPercent">Perda Esperada (%)</Label>
              <Input
                id="lossPercent"
                type="number"
                step="0.1"
                placeholder="Ex: 5 (opcional)"
                value={lossPercent}
                onChange={(e) => setLossPercent(e.target.value)}
                className="border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 mt-6">
            <Button onClick={handleCalculateTransformation} className="bg-primary hover:bg-primary-dark text-white">
              <Calculator className="h-4 w-4 mr-2" />
              Calcular Produção
            </Button>
          </div>
        </CardContent>
      </Card>

      {transformationResult && (
        <Card className={`shadow-lg ${transformationResult.success ? 'border-green-500' : 'border-red-500'}`}>
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center">
              {transformationResult.success ? <CheckCircle className="h-5 w-5 mr-2 text-green-600" /> : <XCircle className="h-5 w-5 mr-2 text-red-600" />}
              Resultado da Simulação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`text-lg font-medium ${transformationResult.success ? 'text-green-700' : 'text-red-700'}`}>
              {transformationResult.message}
            </p>
            {transformationResult.success && (
              <div className="mt-4 space-y-2">
                <p className="text-gray-700">
                  Serão consumidos: <span className="font-semibold text-primary">{transformationResult.consumedRawMaterial.toFixed(2)} {transformationResult.rawMaterialUnit} de {transformationResult.rawMaterialName}</span>
                </p>
                <p className="text-gray-700">
                  Serão produzidos: <span className="font-semibold text-primary">{transformationResult.producedUnits.toFixed(2)} {transformationResult.finishedProductUnit} de {transformationResult.finishedProductName}</span>
                </p>
                <div className="flex justify-end mt-4">
                  <Button onClick={handleTransform} className="bg-green-600 hover:bg-green-700 text-white">
                    <Factory className="h-4 w-4 mr-2" />
                    Efetivar Transformação (Simulado)
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Histórico de Transformações (Simulado)</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-blue-50">
                <TableHead className="text-primary">Data</TableHead>
                <TableHead className="text-primary">Matéria-Prima Consumida</TableHead>
                <TableHead className="text-primary">Produto Final Produzido</TableHead>
                <TableHead className="text-right text-primary">Qtd. Consumida</TableHead>
                <TableHead className="text-right text-primary">Qtd. Produzida</TableHead>
                <TableHead className="text-primary">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transformationHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan="6" className="text-center text-gray-500 py-8">
                    <Info className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    Nenhuma transformação registrada ainda.
                  </TableCell>
                </TableRow>
              ) : (
                transformationHistory.map((entry) => (
                  <TableRow key={entry.id} className="hover:bg-blue-50">
                    <TableCell>{entry.date}</TableCell>
                    <TableCell>{entry.rawMaterial}</TableCell>
                    <TableCell>{entry.finishedProduct}</TableCell>
                    <TableCell className="text-right">{entry.qtyConsumed}</TableCell>
                    <TableCell className="text-right">{entry.qtyProduced}</TableCell>
                    <TableCell><Badge className="bg-green-500 text-white">{entry.status}</Badge></TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default Transformation


