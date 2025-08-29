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
  Search,
  Edit,
  Eye,
  Upload,
  Package,
  ToggleLeft,
  ToggleRight,
  Shirt,
  Ruler,
  Factory
} from 'lucide-react'

const Products = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [editingProduct, setEditingProduct] = useState(null)

  // Dados mockados adaptados para fardamentos
  const products = [
    {
      id: 1,
      nome: 'Malha PV Azul',
      sku: 'MALHA-PV-AZUL',
      codigoBase: 'TEC001',
      eanGtin: '7891234567890',
      ncm: '6006.22.00',
      tipo: 'MP',
      unidade: 'm',
      custoMedio: 12.50,
      preco: 0,
      ativo: true,
      fotoUrl: null
    },
    {
      id: 2,
      nome: 'Brim Pesado Preto',
      sku: 'BRIM-PT-PESADO',
      codigoBase: 'TEC002',
      eanGtin: '',
      ncm: '5209.42.00',
      tipo: 'MP',
      unidade: 'kg',
      custoMedio: 35.00,
      preco: 0,
      ativo: true,
      fotoUrl: null
    },
    {
      id: 3,
      nome: 'Camisa Polo Masculina G',
      sku: 'POLO-MASC-G',
      codigoBase: 'FARD001',
      eanGtin: '7891234567891',
      ncm: '6105.10.00',
      tipo: 'PA',
      unidade: 'un',
      custoMedio: 45.00,
      preco: 89.90,
      ativo: true,
      fotoUrl: null
    },
    {
      id: 4,
      nome: 'Linha de Costura Branca',
      sku: 'LINHA-BRANCA',
      codigoBase: 'INS001',
      eanGtin: '7891234567892',
      ncm: '5401.10.11',
      tipo: 'CONSUMO',
      unidade: 'un',
      custoMedio: 5.00,
      preco: 0,
      ativo: false,
      fotoUrl: null
    },
    {
      id: 5,
      nome: 'Botão Social 2 Furos',
      sku: 'BOTAO-2F-SOCIAL',
      codigoBase: 'INS002',
      eanGtin: '',
      ncm: '9606.22.00',
      tipo: 'CONSUMO',
      unidade: 'pct',
      custoMedio: 15.75,
      preco: 0,
      ativo: true,
      fotoUrl: null
    }
  ]

  const productTypes = [
    { value: 'MP', label: 'Matéria-Prima (Tecido)' },
    { value: 'PA', label: 'Produto Acabado (Fardamento)' },
    { value: 'CONSUMO', label: 'Insumo/Consumo' }
  ]

  const units = ['un', 'm', 'kg', 'pct', 'dz']

  const [formData, setFormData] = useState({
    nome: '',
    sku: '',
    codigoBase: '',
    eanGtin: '',
    ncm: '',
    tipo: '',
    unidade: '',
    custoMedio: '',
    preco: '',
    ativo: true
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Produto salvo:', formData)
    setIsDialogOpen(false)
    setEditingProduct(null)
    // Reset form
    setFormData({
      nome: '',
      sku: '',
      codigoBase: '',
      eanGtin: '',
      ncm: '',
      tipo: '',
      unidade: '',
      custoMedio: '',
      preco: '',
      ativo: true
    })
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      nome: product.nome,
      sku: product.sku,
      codigoBase: product.codigoBase,
      eanGtin: product.eanGtin,
      ncm: product.ncm,
      tipo: product.tipo,
      unidade: product.unidade,
      custoMedio: product.custoMedio.toString(),
      preco: product.preco.toString(),
      ativo: product.ativo
    })
    setIsDialogOpen(true)
  }

  const getTypeBadge = (type) => {
    switch (type) {
      case 'MP':
        return <Badge className="bg-blue-500 text-white">Matéria-Prima</Badge>
      case 'PA':
        return <Badge className="bg-green-500 text-white">Produto Acabado</Badge>
      case 'CONSUMO':
        return <Badge className="bg-purple-500 text-white">Insumo/Consumo</Badge>
      default:
        return <Badge variant="outline">-</Badge>
    }
  }

  const getStatusBadge = (ativo) => {
    return ativo 
      ? <Badge className="bg-green-500 text-white">Ativo</Badge>
      : <Badge variant="secondary" className="bg-gray-400 text-white">Inativo</Badge>
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.codigoBase.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'all' || product.tipo === selectedType
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'active' && product.ativo) ||
                         (selectedStatus === 'inactive' && !product.ativo)
    
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestão de Fardamentos e Insumos</h2>
          <p className="text-gray-600">Cadastro e gerenciamento de tecidos, aviamentos e fardamentos</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingProduct(null)
              setFormData({
                nome: '',
                sku: '',
                codigoBase: '',
                eanGtin: '',
                ncm: '',
                tipo: '',
                unidade: '',
                custoMedio: '',
                preco: '',
                ativo: true
              })
            }} className="bg-primary hover:bg-primary-dark text-white">
              <Plus className="h-4 w-4 mr-2" />
              Novo Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-primary">
                {editingProduct ? 'Editar Item' : 'Novo Item'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="nome">Nome do Item *</Label>
                  <Input
                    id="nome"
                    placeholder="Nome do tecido, fardamento ou insumo"
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    required
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="sku">SKU *</Label>
                  <Input
                    id="sku"
                    placeholder="Código interno"
                    value={formData.sku}
                    onChange={(e) => setFormData({...formData, sku: e.target.value})}
                    required
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="codigoBase">Código Base</Label>
                  <Input
                    id="codigoBase"
                    placeholder="Código de família ou categoria"
                    value={formData.codigoBase}
                    onChange={(e) => setFormData({...formData, codigoBase: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="eanGtin">EAN/GTIN</Label>
                  <Input
                    id="eanGtin"
                    placeholder="Código de barras (se aplicável)"
                    value={formData.eanGtin}
                    onChange={(e) => setFormData({...formData, eanGtin: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="ncm">NCM</Label>
                  <Input
                    id="ncm"
                    placeholder="Nomenclatura Comum do Mercosul"
                    value={formData.ncm}
                    onChange={(e) => setFormData({...formData, ncm: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="tipo">Tipo *</Label>
                  <Select value={formData.tipo} onValueChange={(value) => 
                    setFormData({...formData, tipo: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Selecionar tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      {productTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="unidade">Unidade *</Label>
                  <Select value={formData.unidade} onValueChange={(value) => 
                    setFormData({...formData, unidade: value})
                  }>
                    <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                      <SelectValue placeholder="Unidade de medida" />
                    </SelectTrigger>
                    <SelectContent>
                      {units.map(unit => (
                        <SelectItem key={unit} value={unit}>
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="custoMedio">Custo Médio</Label>
                  <Input
                    id="custoMedio"
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={formData.custoMedio}
                    onChange={(e) => setFormData({...formData, custoMedio: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div>
                  <Label htmlFor="preco">Preço de Venda</Label>
                  <Input
                    id="preco"
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={formData.preco}
                    onChange={(e) => setFormData({...formData, preco: e.target.value})}
                    className="border-blue-200 focus:border-primary focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="foto">Foto do Item</Label>
                  <div className="mt-1 flex items-center space-x-2">
                    <Input
                      id="foto"
                      type="file"
                      accept="image/*"
                      className="border-blue-200 focus:border-primary focus:ring-primary"
                    />
                    <Upload className="h-4 w-4 text-gray-400" />
                  </div>
                </div>

                <div className="md:col-span-2 flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, ativo: !formData.ativo})}
                    className="flex items-center space-x-2"
                  >
                    {formData.ativo ? (
                      <ToggleRight className="h-5 w-5 text-green-600" />
                    ) : (
                      <ToggleLeft className="h-5 w-5 text-gray-400" />
                    )}
                    <span className={formData.ativo ? 'text-green-600' : 'text-gray-400'}>
                      Item {formData.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="text-primary border-primary hover:bg-blue-100">
                  Cancelar
                </Button>
                <Button type="submit" className="bg-primary hover:bg-primary-dark text-white">
                  {editingProduct ? 'Atualizar' : 'Salvar'} Item
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Package className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de Itens Cadastrados</p>
              <p className="text-2xl font-bold text-gray-900">{products.length}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Ruler className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Matéria-Prima (Tecidos)</p>
              <p className="text-2xl font-bold">
                  {products.filter(p => p.tipo === 'MP').length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Shirt className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Produto Acabado (Fardamento)</p>
              <p className="text-2xl font-bold">
                  {products.filter(p => p.tipo === 'PA').length}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-primary-foreground">
          <CardContent className="p-6 flex items-center">
            <Factory className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Insumos/Consumo</p>
              <p className="text-2xl font-bold">
                  {products.filter(p => p.tipo === 'CONSUMO').length}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Filtros de Itens</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar item, SKU ou código..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-blue-200 focus:border-primary focus:ring-primary"
              />
            </div>
            
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                <SelectValue placeholder="Filtrar por tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Tipos</SelectItem>
                {productTypes.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="border-blue-200 focus:border-primary focus:ring-primary">
                <SelectValue placeholder="Filtrar por status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => {
              setSearchTerm('')
              setSelectedType('all')
              setSelectedStatus('all')
            }} className="text-primary border-primary hover:bg-primary hover:text-white">
              Limpar Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Produtos */}
      <Card className="shadow-lg border-primary-foreground">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Lista de Itens Cadastrados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-blue-50">
                  <TableHead className="text-primary">Nome</TableHead>
                  <TableHead className="text-primary">SKU</TableHead>
                  <TableHead className="text-primary">Tipo</TableHead>
                  <TableHead className="text-primary">Unidade</TableHead>
                  <TableHead className="text-right text-primary">Custo Médio</TableHead>
                  <TableHead className="text-right text-primary">Preço Venda</TableHead>
                  <TableHead className="text-primary">Status</TableHead>
                  <TableHead className="text-primary">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-blue-50">
                    <TableCell className="font-medium text-gray-800">{product.nome}</TableCell>
                    <TableCell className="text-gray-700">{product.sku}</TableCell>
                    <TableCell>{getTypeBadge(product.tipo)}</TableCell>
                    <TableCell className="text-gray-700">{product.unidade}</TableCell>
                    <TableCell className="text-right text-gray-700">
                      {product.custoMedio.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </TableCell>
                    <TableCell className="text-right font-semibold text-gray-800">
                      {product.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                    </TableCell>
                    <TableCell>{getStatusBadge(product.ativo)}</TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(product)} className="text-blue-600 hover:bg-blue-100">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredProducts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>Nenhum item encontrado com os filtros aplicados.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Products


