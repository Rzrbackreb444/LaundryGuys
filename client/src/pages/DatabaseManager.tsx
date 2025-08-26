import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AdminNavigation } from "@/components/AdminNavigation";
import { 
  Database, 
  Play, 
  Download, 
  Upload, 
  Plus, 
  Trash2, 
  Edit, 
  Zap,
  Table as TableIcon,
  Search,
  Copy
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DatabaseManager() {
  const [selectedTable, setSelectedTable] = useState<string>("");
  const [sqlQuery, setSqlQuery] = useState("");
  const [showCreateTable, setShowCreateTable] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Mock data for now - in real implementation, these would fetch from API
  const tables = [
    { name: "affiliate_partners", rows: 24, size: "2.1 MB" },
    { name: "affiliate_transactions", rows: 156, size: "5.7 MB" },
    { name: "laundromat_listings", rows: 89, size: "12.3 MB" },
    { name: "equipment_database", rows: 450, size: "8.9 MB" },
    { name: "users", rows: 1247, size: "3.2 MB" },
    { name: "contact_submissions", rows: 89, size: "1.8 MB" },
  ];

  const quickQueries = [
    {
      name: "Recent Affiliate Transactions",
      query: "SELECT * FROM affiliate_transactions ORDER BY created_at DESC LIMIT 10",
      description: "Show latest 10 affiliate transactions"
    },
    {
      name: "Top Performing Partners", 
      query: "SELECT company_name, total_commissions FROM affiliate_partners ORDER BY total_commissions DESC LIMIT 5",
      description: "Show top 5 earning partners"
    },
    {
      name: "Active Listings Count",
      query: "SELECT status, COUNT(*) as count FROM laundromat_listings GROUP BY status",
      description: "Count listings by status"
    },
    {
      name: "User Registration Trends",
      query: "SELECT DATE(created_at) as date, COUNT(*) as registrations FROM users WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY DATE(created_at)",
      description: "Daily registrations for last 30 days"
    }
  ];

  const aiTools = [
    {
      name: "Generate Sample Data",
      description: "AI-generate realistic sample data for testing",
      icon: Zap,
      color: "bg-purple-600"
    },
    {
      name: "Optimize Queries",
      description: "AI-optimize your SQL queries for better performance",
      icon: Database,
      color: "bg-blue-600"
    },
    {
      name: "Smart Schema Design",
      description: "AI-suggest optimal table structure and relationships",
      icon: TableIcon,
      color: "bg-green-600"
    },
    {
      name: "Data Migration Assistant",
      description: "AI-guided data migration and transformation",
      icon: Upload,
      color: "bg-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900">
      <AdminNavigation />
      
      <div className="md:ml-64 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">
                Database Manager
              </h1>
              <p className="text-gray-300 mt-2">WordPress-style database management with AI assistance</p>
            </div>
            
            <div className="flex gap-2">
              <Dialog open={showCreateTable} onOpenChange={setShowCreateTable}>
                <DialogTrigger asChild>
                  <Button className="bg-teal-600 hover:bg-teal-700" data-testid="button-create-table">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Table
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-slate-700 text-white max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Table</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input 
                      placeholder="Table name" 
                      className="bg-slate-700 border-slate-600"
                      data-testid="input-table-name"
                    />
                    <Textarea 
                      placeholder="Table schema (SQL CREATE statement)" 
                      className="bg-slate-700 border-slate-600 h-40"
                      data-testid="textarea-table-schema"
                    />
                    <div className="flex gap-2">
                      <Button className="bg-teal-600 hover:bg-teal-700" data-testid="button-create-submit">
                        Create Table
                      </Button>
                      <Button variant="outline" onClick={() => setShowCreateTable(false)} data-testid="button-create-cancel">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline" className="border-slate-600 text-gray-300" data-testid="button-backup">
                <Download className="w-4 h-4 mr-2" />
                Backup
              </Button>
            </div>
          </div>

          <Tabs defaultValue="tables" className="space-y-6">
            <TabsList className="bg-slate-800 border-slate-700">
              <TabsTrigger value="tables" data-testid="tab-tables">Tables</TabsTrigger>
              <TabsTrigger value="query" data-testid="tab-query">Query Builder</TabsTrigger>
              <TabsTrigger value="ai-tools" data-testid="tab-ai-tools">AI Tools</TabsTrigger>
              <TabsTrigger value="import-export" data-testid="tab-import-export">Import/Export</TabsTrigger>
            </TabsList>

            {/* Tables Tab */}
            <TabsContent value="tables" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Tables List */}
                <div className="lg:col-span-1">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <TableIcon className="h-4 w-4" />
                        Tables
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {tables.map((table) => (
                        <Button
                          key={table.name}
                          variant={selectedTable === table.name ? "default" : "ghost"}
                          className={`w-full justify-start p-3 h-auto ${
                            selectedTable === table.name 
                              ? "bg-teal-600 text-white" 
                              : "text-gray-300 hover:bg-slate-700"
                          }`}
                          onClick={() => setSelectedTable(table.name)}
                          data-testid={`table-${table.name}`}
                        >
                          <div className="text-left">
                            <div className="font-medium">{table.name}</div>
                            <div className="text-xs text-gray-400">
                              {table.rows} rows • {table.size}
                            </div>
                          </div>
                        </Button>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Table Content */}
                <div className="lg:col-span-3">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-white">
                          {selectedTable || "Select a table"}
                        </CardTitle>
                        {selectedTable && (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="border-slate-600" data-testid="button-edit-table">
                              <Edit className="w-4 h-4 mr-1" />
                              Edit
                            </Button>
                            <Button size="sm" variant="outline" className="border-slate-600" data-testid="button-export-table">
                              <Download className="w-4 h-4 mr-1" />
                              Export
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                      {selectedTable ? (
                        <Table>
                          <TableHeader>
                            <TableRow className="border-slate-700">
                              <TableHead className="text-gray-300">ID</TableHead>
                              <TableHead className="text-gray-300">Name</TableHead>
                              <TableHead className="text-gray-300">Status</TableHead>
                              <TableHead className="text-gray-300">Created</TableHead>
                              <TableHead className="text-gray-300">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow className="border-slate-700">
                              <TableCell className="text-white">001</TableCell>
                              <TableCell className="text-white">Sample Data</TableCell>
                              <TableCell>
                                <Badge className="bg-green-600">Active</Badge>
                              </TableCell>
                              <TableCell className="text-gray-300">2024-01-15</TableCell>
                              <TableCell>
                                <div className="flex gap-1">
                                  <Button size="sm" variant="ghost" data-testid="button-view-row">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button size="sm" variant="ghost" data-testid="button-delete-row">
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="text-center py-12 text-gray-400">
                          Select a table from the left to view its contents
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Query Builder Tab */}
            <TabsContent value="query" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Query Editor */}
                <div className="lg:col-span-2">
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">SQL Query Builder</CardTitle>
                      <CardDescription className="text-gray-300">
                        Write and execute custom SQL queries
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Textarea
                        placeholder="Enter your SQL query here..."
                        value={sqlQuery}
                        onChange={(e) => setSqlQuery(e.target.value)}
                        className="bg-slate-700 border-slate-600 h-40 font-mono"
                        data-testid="textarea-sql-query"
                      />
                      <div className="flex gap-2">
                        <Button className="bg-green-600 hover:bg-green-700" data-testid="button-run-query">
                          <Play className="w-4 h-4 mr-2" />
                          Run Query
                        </Button>
                        <Button variant="outline" className="border-slate-600" data-testid="button-save-query">
                          Save Query
                        </Button>
                        <Button variant="outline" className="border-slate-600" data-testid="button-clear-query">
                          Clear
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Queries */}
                <div>
                  <Card className="bg-slate-800/50 border-slate-700">
                    <CardHeader>
                      <CardTitle className="text-white">Quick Queries</CardTitle>
                      <CardDescription className="text-gray-300">
                        Common queries for quick access
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {quickQueries.map((query, index) => (
                        <Card key={index} className="bg-slate-700/50 border-slate-600 cursor-pointer hover:bg-slate-700/70"
                              onClick={() => setSqlQuery(query.query)}
                              data-testid={`quick-query-${index}`}>
                          <CardContent className="p-3">
                            <div className="font-medium text-white text-sm">{query.name}</div>
                            <div className="text-xs text-gray-400 mt-1">{query.description}</div>
                          </CardContent>
                        </Card>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* AI Tools Tab */}
            <TabsContent value="ai-tools" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">AI Database Assistant</CardTitle>
                  <CardDescription className="text-gray-300">
                    Let AI help you manage, optimize, and populate your database
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiTools.map((tool, index) => (
                    <Card key={index} className="bg-slate-700/50 border-slate-600 hover:bg-slate-700/70 transition-colors cursor-pointer"
                          data-testid={`ai-tool-${index}`}>
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${tool.color}`}>
                            <tool.icon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-sm text-white">{tool.name}</CardTitle>
                            <CardDescription className="text-xs text-gray-400">
                              {tool.description}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <Button size="sm" className="w-full bg-teal-600 hover:bg-teal-700">
                          Launch Tool
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Import/Export Tab */}
            <TabsContent value="import-export" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      Import Data
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Import data from CSV, JSON, or SQL files
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400" />
                      <div className="mt-4">
                        <Button variant="outline" className="border-slate-600" data-testid="button-select-file">
                          Select File
                        </Button>
                        <p className="text-sm text-gray-400 mt-2">
                          or drag and drop your file here
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      Export Data
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Export your data in various formats
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <Button className="w-full bg-blue-600 hover:bg-blue-700" data-testid="button-export-csv">
                        <Download className="w-4 h-4 mr-2" />
                        Export as CSV
                      </Button>
                      <Button className="w-full bg-green-600 hover:bg-green-700" data-testid="button-export-json">
                        <Download className="w-4 h-4 mr-2" />
                        Export as JSON
                      </Button>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700" data-testid="button-export-sql">
                        <Download className="w-4 h-4 mr-2" />
                        Export as SQL
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}