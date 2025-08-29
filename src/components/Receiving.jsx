import { useState, useEffect } from 'react'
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs.jsx'
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  Clock,
  Package,
  Truck,
  Ruler,
  Shirt,
  Eye,
  Download,
  Plus
} from 'lucide-react'

const Receiving = () => {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false)
  const [selectedNfe, setSelectedNfe] = useState(null)
  const [activeTab, setActiveTab] = useState('list')
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)

  // Dados mockados adaptados para fardamentos
  const nfeList = [
    {
      id: 1,
      chaveAcesso: '35240114200166000187550010000000001123456789',
      numero: '000000001',
      serie: '001',
      emitente: 'Tecidos & Cia Ltda',
      cnpjEmitente: '14.200.166/0001-87',
      dataEmissao: '2024-01-20',
      valorTotal: 5500.00,
      status: 'IMPORTADO',
      itensCount: 3,
      observacoes: 'Tecidos para produção de uniformes escolares'
    },
    {
      id: 2,
      chaveAcesso: '35240114200166000187550010000000002123456789',
      numero: '000000002',
      serie: '001',
      emitente: 'Aviamentos Express S.A.',
      cnpjEmitente: '25.300.277/0001-98',
      dataEmissao: '2024-01-18',
      valorTotal: 1250.75,
      status: 'CONFERIDO',
      itensCount: 5,
      observacoes: 'Botões, zíperes e linhas de costura'
    },
    {
      id: 3,
      chaveAcesso: '35240114200166000187550010000000003123456789',
      numero: '000000003',
      serie: '001',
      emitente: 'Malhas Finas do Brasil',
      cnpjEmitente: '36.400.388/0001-09',
      dataEmissao: '2024-01-15',
      valorTotal: 8200.50,
      status: 'LANÇADO',
      itensCount: 2,
      observacoes: 'Malhas especiais para camisetas polo'
    }
  ]

  const nfeItems = [
    {
      id: 1,
      nfeId: 1,
      cProd: 'MALHA-PV-AZUL',
      xProd: 'Malha PV Azul Royal - Rolo 50m',
      ean: '7891234567890',
      ncm: '6006.22.00',
      qCom: 50,
      uCom: 'm',
      vUnCom: 12.50,
      vProd: 625.00,
      qRecebida: 50,
      status: 'CONFERIDO'
    },
    {
      id: 2,
      nfeId: 1,
      cProd: 'BRIM-PRETO',
      xProd: 'Brim Preto 100% Algodão - Rolo 25kg',
      ean: '7891234567891',
      ncm: '5208.12.00',
      qCom: 25,
      uCom: 'kg',
      vUnCom: 28.00,
      vProd: 700.00,
      qRecebida: 25,
      status: 'CONFERIDO'
    },
    {
      id: 3,
      nfeId: 1,
      cProd: 'LINHA-BRANCA',
      xProd: 'Linha de Costura Branca - Cone 5000m',
      ean: '7891234567892',
      ncm: '5401.10.10',
      qCom: 100,
      uCom: 'un',
      vUnCom: 4.50,
      vProd: 450.00,
      qRecebida: 100,
      status: 'CONFERIDO'
    }
  ]

  const getStatusBadge = (status) => {
    switch (status) {
      case 'IMPORTADO':
        return <Badge className="bg-blue-100 text-blue-800 text-xs">Importado</Badge>
      case 'CONFERIDO':
        return <Badge className="bg-amber-100 text-amber-800 text-xs">Conferido</Badge>
      case 'LANÇADO':
        return <Badge className="bg-green-100 text-green-800 text-xs">Lançado</Badge>
      case 'REJEITADO':
        return <Badge className="bg-red-100 text-red-800 text-xs">Rejeitado</Badge>
      default:
        return <Badge className="bg-gray-100 text-gray-800 text-xs">-</Badge>
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setIsUploading(true)
      setUploadProgress(0)
      
      // Simular upload
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsUploading(false)
            setIsUploadDialogOpen(false)
            // Aqui você adicionaria a lógica real de processamento da NFe
            return 100
          }
          return prev + 10
        })
      }, 200)
    }
  }

  const handleConferirItem = (itemId) => {
    // Simular conferência do item
    console.log(`Conferindo item ${itemId}`)
  }

  const handleLancarEstoque = (nfeId) => {
    // Simular lançamento no estoque
    console.log(`Lançando NFe ${nfeId} no estoque`)
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Recebimento de Mercadorias</h2>
          <p className="text-gray-600">Importação e conferência de NF-e de tecidos e insumos</p>
        </div>
        <div className="flex space-x-2 mt-4 sm:mt-0">
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-blue text-white hover:bg-blue-600 transition-all duration-300 hover-lift">
                <Upload className="h-4 w-4 mr-2" />
                Importar NF-e
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Importar Nota Fiscal Eletrônica</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                  <Upload className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <p className="text-sm text-gray-600 mb-2">
                    Arraste o arquivo XML da NF-e ou clique para selecionar
                  </p>
                  <input
                    type="file"
                    accept=".xml"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer bg-blue-50 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-100 transition-colors"
                  >
                    Selecionar Arquivo
                  </label>
                </div>
                
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Processando...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Resumo Compacto */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-md border-blue-100 hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total de NF-e</p>
                <p className="text-2xl font-bold text-gray-900">{nfeList.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-blue-100 hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Aguardando Conferência</p>
                <p className="text-2xl font-bold text-amber-600">
                  {nfeList.filter(nfe => nfe.status === 'IMPORTADO').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-blue-100 hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Conferidas</p>
                <p className="text-2xl font-bold text-blue-600">
                  {nfeList.filter(nfe => nfe.status === 'CONFERIDO').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-md border-blue-100 hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Lançadas</p>
                <p className="text-2xl font-bold text-green-600">
                  {nfeList.filter(nfe => nfe.status === 'LANÇADO').length}
                </p>
              </div>
              <Package className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs para organizar conteúdo */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-blue-50">
          <TabsTrigger value="list" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Lista de NF-e
          </TabsTrigger>
          <TabsTrigger value="items" className="data-[state=active]:bg-white data-[state=active]:text-blue-700">
            Itens para Conferência
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <Card className="shadow-md border-blue-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary" />
                Notas Fiscais Eletrônicas
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50">
                      <TableHead className="text-primary font-semibold">Número</TableHead>
                      <TableHead className="text-primary font-semibold">Emitente</TableHead>
                      <TableHead className="text-primary font-semibold">Data Emissão</TableHead>
                      <TableHead className="text-right text-primary font-semibold">Valor Total</TableHead>
                      <TableHead className="text-primary font-semibold">Itens</TableHead>
                      <TableHead className="text-primary font-semibold">Status</TableHead>
                      <TableHead className="text-primary font-semibold">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {nfeList.map((nfe) => (
                      <TableRow key={nfe.id} className="hover:bg-blue-50 transition-colors">
                        <TableCell>
                          <div>
                            <p className="font-medium text-gray-900">{nfe.numero}</p>
                            <p className="text-xs text-gray-500">Série: {nfe.serie}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{nfe.emitente}</p>
                            <p className="text-xs text-gray-500">{nfe.cnpjEmitente}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-700">
                            {new Date(nfe.dataEmissao).toLocaleDateString('pt-BR')}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-gray-900">
                            R$ {nfe.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-700">{nfe.itensCount} itens</span>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(nfe.status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-1">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-primary hover:bg-blue-50"
                              onClick={() => setSelectedNfe(nfe)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {nfe.status === 'CONFERIDO' && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-green-600 hover:bg-green-50"
                                onClick={() => handleLancarEstoque(nfe.id)}
                              >
                                <Package className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="items" className="space-y-4">
          <Card className="shadow-md border-blue-100">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold flex items-center">
                <Package className="h-5 w-5 mr-2 text-primary" />
                Itens para Conferência
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-blue-50">
                      <TableHead className="text-primary font-semibold">Produto</TableHead>
                      <TableHead className="text-primary font-semibold">Código</TableHead>
                      <TableHead className="text-right text-primary font-semibold">Qtd. NF-e</TableHead>
                      <TableHead className="text-right text-primary font-semibold">Qtd. Recebida</TableHead>
                      <TableHead className="text-right text-primary font-semibold">Valor Unit.</TableHead>
                      <TableHead className="text-right text-primary font-semibold">Valor Total</TableHead>
                      <TableHead className="text-primary font-semibold">Status</TableHead>
                      <TableHead className="text-primary font-semibold">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {nfeItems.map((item) => (
                      <TableRow key={item.id} className="hover:bg-blue-50 transition-colors">
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {item.cProd.includes('MALHA') ? (
                              <Ruler className="h-4 w-4 text-blue-600" />
                            ) : item.cProd.includes('LINHA') ? (
                              <Package className="h-4 w-4 text-purple-600" />
                            ) : (
                              <Shirt className="h-4 w-4 text-green-600" />
                            )}
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{item.xProd}</p>
                              <p className="text-xs text-gray-500">EAN: {item.ean}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-gray-700">{item.cProd}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-gray-900">{item.qCom} {item.uCom}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-gray-900">{item.qRecebida} {item.uCom}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-gray-700">R$ {item.vUnCom.toFixed(2)}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="font-medium text-gray-900">R$ {item.vProd.toFixed(2)}</span>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(item.status)}
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-primary hover:bg-blue-50"
                            onClick={() => handleConferirItem(item.id)}
                          >
                            <CheckCircle className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal de detalhes da NFe */}
      {selectedNfe && (
        <Dialog open={!!selectedNfe} onOpenChange={() => setSelectedNfe(null)}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Detalhes da NF-e {selectedNfe.numero}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-600">Emitente</Label>
                  <p className="text-sm text-gray-900">{selectedNfe.emitente}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">CNPJ</Label>
                  <p className="text-sm text-gray-900">{selectedNfe.cnpjEmitente}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Data de Emissão</Label>
                  <p className="text-sm text-gray-900">
                    {new Date(selectedNfe.dataEmissao).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-600">Valor Total</Label>
                  <p className="text-sm text-gray-900">
                    R$ {selectedNfe.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Observações</Label>
                <p className="text-sm text-gray-900">{selectedNfe.observacoes}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-600">Chave de Acesso</Label>
                <p className="text-xs text-gray-700 font-mono bg-gray-100 p-2 rounded">
                  {selectedNfe.chaveAcesso}
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

export default Receiving

