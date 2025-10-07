import React, { useState, useEffect } from 'react';
import { getMessageTemplateManager, MessageTemplate } from '@/services/messageTemplates';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Trash2, Plus, Save, Edit, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

interface MessageTemplateEditorProps {
  onClose?: () => void;
}

export const MessageTemplateEditor: React.FC<MessageTemplateEditorProps> = ({ onClose }) => {
  const [templates, setTemplates] = useState<MessageTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<MessageTemplate | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [editForm, setEditForm] = useState<Partial<MessageTemplate>>({});
  const [previewVariables, setPreviewVariables] = useState<Record<string, string>>({});

  const templateManager = getMessageTemplateManager();

  useEffect(() => {
    loadTemplates();
  }, []);

  const loadTemplates = () => {
    const allTemplates = templateManager.getTemplates();
    setTemplates(allTemplates);
  };

  const handleEditTemplate = (template: MessageTemplate) => {
    setSelectedTemplate(template);
    setEditForm({ ...template });
    setIsEditing(true);
    setIsPreview(false);
  };

  const handleCreateTemplate = () => {
    const newTemplate: Partial<MessageTemplate> = {
      type: 'sms',
      name: 'New Template',
      template: 'Enter your message template here...\n\nUse {{variable_name}} for dynamic content.',
      variables: [],
      isActive: true,
    };
    setSelectedTemplate(null);
    setEditForm(newTemplate);
    setIsEditing(true);
    setIsPreview(false);
  };

  const handleSaveTemplate = () => {
    try {
      if (selectedTemplate) {
        // Update existing template
        const success = templateManager.updateTemplate(selectedTemplate.id, editForm);
        if (success) {
          toast.success('Template updated successfully!');
          loadTemplates();
          setIsEditing(false);
          setSelectedTemplate(null);
        } else {
          toast.error('Failed to update template');
        }
      } else {
        // Create new template
        const id = templateManager.createTemplate(editForm as Omit<MessageTemplate, 'id' | 'createdAt' | 'updatedAt'>);
        if (id) {
          toast.success('Template created successfully!');
          loadTemplates();
          setIsEditing(false);
          setEditForm({});
        } else {
          toast.error('Failed to create template');
        }
      }
    } catch (error) {
      console.error('Error saving template:', error);
      toast.error('Error saving template');
    }
  };

  const handleDeleteTemplate = (templateId: string) => {
    if (window.confirm('Are you sure you want to delete this template?')) {
      const success = templateManager.deleteTemplate(templateId);
      if (success) {
        toast.success('Template deleted successfully!');
        loadTemplates();
        if (selectedTemplate?.id === templateId) {
          setSelectedTemplate(null);
          setIsEditing(false);
        }
      } else {
        toast.error('Failed to delete template');
      }
    }
  };

  const handlePreview = () => {
    if (!selectedTemplate) return;
    
    // Extract variables from template
    const variableMatches = selectedTemplate.template.match(/{{([^}]+)}}/g);
    const variables = variableMatches ? variableMatches.map(match => match.replace(/[{}]/g, '')) : [];
    
    // Set default preview values
    const defaultValues: Record<string, string> = {};
    variables.forEach(variable => {
      if (!previewVariables[variable]) {
        defaultValues[variable] = `Sample ${variable.replace('_', ' ')}`;
      }
    });
    
    setPreviewVariables({ ...previewVariables, ...defaultValues });
    setIsPreview(true);
  };

  const renderPreview = () => {
    if (!selectedTemplate) return '';
    
    try {
      return templateManager.renderTemplate(selectedTemplate.id, previewVariables);
    } catch (error) {
      return 'Error rendering preview';
    }
  };

  const extractVariables = (template: string): string[] => {
    const matches = template.match(/{{([^}]+)}}/g);
    return matches ? matches.map(match => match.replace(/[{}]/g, '')) : [];
  };

  const smsTemplates = templates.filter(t => t.type === 'sms');
  const whatsappTemplates = templates.filter(t => t.type === 'whatsapp');

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Message Templates</h1>
          <p className="text-slate-600">Edit SMS and WhatsApp message templates for automated communications</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleCreateTemplate} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Template
          </Button>
          {onClose && (
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="sms" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="sms">SMS Templates ({smsTemplates.length})</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp Templates ({whatsappTemplates.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="sms" className="space-y-4">
          <div className="grid gap-4">
            {smsTemplates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription>
                        {template.variables.length} variables • 
                        {template.isActive ? (
                          <Badge variant="default" className="ml-2">Active</Badge>
                        ) : (
                          <Badge variant="secondary" className="ml-2">Inactive</Badge>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditTemplate(template)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTemplate(template.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded border max-h-20 overflow-y-auto">
                    {template.template.substring(0, 200)}
                    {template.template.length > 200 && '...'}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="whatsapp" className="space-y-4">
          <div className="grid gap-4">
            {whatsappTemplates.map((template) => (
              <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription>
                        {template.variables.length} variables • 
                        {template.isActive ? (
                          <Badge variant="default" className="ml-2">Active</Badge>
                        ) : (
                          <Badge variant="secondary" className="ml-2">Inactive</Badge>
                        )}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditTemplate(template)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTemplate(template.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded border max-h-20 overflow-y-auto">
                    {template.template.substring(0, 200)}
                    {template.template.length > 200 && '...'}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  {selectedTemplate ? 'Edit Template' : 'Create Template'}
                </h2>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsPreview(!isPreview)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {isPreview ? 'Edit' : 'Preview'}
                  </Button>
                  <Button onClick={handleSaveTemplate} className="bg-green-600 hover:bg-green-700">
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                </div>
              </div>

              {isPreview ? (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Preview</h3>
                  <div className="bg-slate-50 p-4 rounded border">
                    <pre className="whitespace-pre-wrap text-sm">{renderPreview()}</pre>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {extractVariables(editForm.template || '').map((variable) => (
                      <div key={variable}>
                        <label className="block text-sm font-medium mb-1">
                          {variable.replace('_', ' ')}
                        </label>
                        <Input
                          value={previewVariables[variable] || ''}
                          onChange={(e) => setPreviewVariables({
                            ...previewVariables,
                            [variable]: e.target.value
                          })}
                          placeholder={`Enter ${variable}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Template Name</label>
                      <Input
                        value={editForm.name || ''}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        placeholder="Enter template name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Type</label>
                      <select
                        value={editForm.type || 'sms'}
                        onChange={(e) => setEditForm({ ...editForm, type: e.target.value as 'sms' | 'whatsapp' })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      >
                        <option value="sms">SMS</option>
                        <option value="whatsapp">WhatsApp</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Message Template</label>
                    <Textarea
                      value={editForm.template || ''}
                      onChange={(e) => setEditForm({ ...editForm, template: e.target.value })}
                      placeholder="Enter your message template. Use {{variable_name}} for dynamic content."
                      rows={10}
                      className="font-mono text-sm"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                      Use {{variable_name}} for dynamic content. Available variables: name, address, value, realtor_phone, timeline, etc.
                    </p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={editForm.isActive || false}
                      onCheckedChange={(checked) => setEditForm({ ...editForm, isActive: checked })}
                    />
                    <label className="text-sm font-medium">Active Template</label>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
