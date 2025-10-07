// Message templates for SMS and WhatsApp automation
export interface MessageTemplate {
  id: string;
  type: 'sms' | 'whatsapp';
  name: string;
  template: string;
  variables: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Default message templates
export const DEFAULT_TEMPLATES: MessageTemplate[] = [
  {
    id: 'sms_property_evaluation',
    type: 'sms',
    name: 'Property Evaluation SMS',
    template: `Hi {{name}}! 🏠

Your property at {{address}} has been valued at \${{value}} CAD.

Our expert realtor can help you maximize your home's value. Contact us at {{realtor_phone}} for a free consultation.

Timeline: {{timeline}} months
WhatsApp: {{whatsapp_link}}

Best regards,
QuickVal Team`,
    variables: ['name', 'address', 'value', 'realtor_phone', 'timeline', 'whatsapp_link'],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'whatsapp_property_evaluation',
    type: 'whatsapp',
    name: 'Property Evaluation WhatsApp',
    template: `🏠 *Property Valuation Complete!*

Hi {{name}},

Your property at {{address}} has been valued at *\${{value}} CAD*.

Our expert realtor can help you:
• Maximize your home's value
• Guide you through the selling process
• Get the best price for your property

📞 Contact our realtor: {{realtor_phone}}
⏰ Your timeline: {{timeline}} months
📱 WhatsApp: {{whatsapp_link}}

Ready to get the best price for your home? Let's talk! 🚀

Best regards,
QuickVal Team`,
    variables: ['name', 'address', 'value', 'realtor_phone', 'timeline', 'whatsapp_link'],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sms_follow_up',
    type: 'sms',
    name: 'Follow-up SMS (5 days later)',
    template: `Hi {{name}}! 

Following up on your property valuation for {{address}} (\${{value}} CAD).

Still interested in selling? Our realtor {{realtor_name}} is ready to help you get the best price.

Call {{realtor_phone}} or WhatsApp: {{whatsapp_link}}

QuickVal Team`,
    variables: ['name', 'address', 'value', 'realtor_name', 'realtor_phone', 'whatsapp_link'],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'whatsapp_follow_up',
    type: 'whatsapp',
    name: 'Follow-up WhatsApp (5 days later)',
    template: `🏠 *Follow-up: Property Valuation*

Hi {{name}},

Following up on your property valuation for {{address}}.

*Estimated Value: \${{value}} CAD*

Still interested in selling? Our expert realtor {{realtor_name}} is ready to help you:

✅ Get the best market price
✅ Handle all paperwork
✅ Close the deal quickly

📞 Call: {{realtor_phone}}
📱 WhatsApp: {{whatsapp_link}}

Let's make your property sale a success! 🚀

QuickVal Team`,
    variables: ['name', 'address', 'value', 'realtor_name', 'realtor_phone', 'whatsapp_link'],
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Message template manager
export class MessageTemplateManager {
  private static instance: MessageTemplateManager;
  private templates: MessageTemplate[] = [];

  private constructor() {
    this.loadTemplates();
  }

  public static getInstance(): MessageTemplateManager {
    if (!MessageTemplateManager.instance) {
      MessageTemplateManager.instance = new MessageTemplateManager();
    }
    return MessageTemplateManager.instance;
  }

  private loadTemplates(): void {
    try {
      const saved = localStorage.getItem('messageTemplates');
      if (saved) {
        this.templates = JSON.parse(saved);
      } else {
        this.templates = [...DEFAULT_TEMPLATES];
        this.saveTemplates();
      }
    } catch (error) {
      console.error('Error loading message templates:', error);
      this.templates = [...DEFAULT_TEMPLATES];
    }
  }

  private saveTemplates(): void {
    try {
      localStorage.setItem('messageTemplates', JSON.stringify(this.templates));
    } catch (error) {
      console.error('Error saving message templates:', error);
    }
  }

  public getTemplates(): MessageTemplate[] {
    return this.templates;
  }

  public getTemplate(id: string): MessageTemplate | undefined {
    return this.templates.find(t => t.id === id);
  }

  public updateTemplate(id: string, updates: Partial<MessageTemplate>): boolean {
    const index = this.templates.findIndex(t => t.id === id);
    if (index !== -1) {
      this.templates[index] = {
        ...this.templates[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      this.saveTemplates();
      return true;
    }
    return false;
  }

  public createTemplate(template: Omit<MessageTemplate, 'id' | 'createdAt' | 'updatedAt'>): string {
    const newTemplate: MessageTemplate = {
      ...template,
      id: `template_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.templates.push(newTemplate);
    this.saveTemplates();
    return newTemplate.id;
  }

  public deleteTemplate(id: string): boolean {
    const index = this.templates.findIndex(t => t.id === id);
    if (index !== -1) {
      this.templates.splice(index, 1);
      this.saveTemplates();
      return true;
    }
    return false;
  }

  public renderTemplate(templateId: string, variables: Record<string, string>): string {
    const template = this.getTemplate(templateId);
    if (!template) {
      throw new Error(`Template ${templateId} not found`);
    }

    let rendered = template.template;
    
    // Replace all variables
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      rendered = rendered.replace(regex, value || '');
    });

    return rendered;
  }

  public getActiveTemplates(type?: 'sms' | 'whatsapp'): MessageTemplate[] {
    return this.templates.filter(t => 
      t.isActive && (!type || t.type === type)
    );
  }
}

// Helper function to get template manager instance
export const getMessageTemplateManager = () => MessageTemplateManager.getInstance();
