import { Injectable } from '@angular/core';

export interface Technician {
  id: number;
  name: string;
  email: string;
  specialty: string;
  status: 'Ativo' | 'Inativo';
}

export interface TicketStatus {
  status: 'Aberto' | 'Em Atendimento' | 'Concluído' | 'Cancelado';
  date: Date;
  comment: string;
  updatedBy: string;
}

export interface Ticket {
  id: number;
  title: string;
  description: string;
  category: string;
  priority: 'Baixa' | 'Média' | 'Alta' | 'Crítica';
  status: 'Aberto' | 'Em Atendimento' | 'Concluído' | 'Cancelado';
  technicianId?: number;
  technicianName?: string;
  createdAt: Date;
  updatedAt: Date;
  customerName: string;
  customerContact: string;
  statusHistory: TicketStatus[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private technicians: Technician[] = [
    { id: 1, name: 'João Silva', email: 'joao@tech.com', specialty: 'Redes', status: 'Ativo' },
    { id: 2, name: 'Maria Santos', email: 'maria@tech.com', specialty: 'Hardware', status: 'Ativo' },
    { id: 3, name: 'Pedro Souza', email: 'pedro@tech.com', specialty: 'Software', status: 'Ativo' }
  ];

  private tickets: Ticket[] = [
    {
      id: 1,
      title: 'Problema na conexão de internet',
      description: 'A rede do setor financeiro está instável desde cedo.',
      category: 'Redes',
      priority: 'Alta',
      status: 'Em Atendimento',
      technicianId: 1,
      technicianName: 'João Silva',
      createdAt: new Date('2024-04-30T08:00:00'),
      updatedAt: new Date('2024-04-30T10:00:00'),
      customerName: 'Setor Financeiro',
      customerContact: 'Ramal 123',
      statusHistory: [
        { status: 'Aberto', date: new Date('2024-04-30T08:00:00'), comment: 'Chamado aberto pelo usuário', updatedBy: 'Sistema' },
        { status: 'Em Atendimento', date: new Date('2024-04-30T10:00:00'), comment: 'Técnico em deslocamento', updatedBy: 'João Silva' }
      ]
    },
    {
      id: 2,
      title: 'Impressora não funciona',
      description: 'A impressora do RH não está puxando papel.',
      category: 'Hardware',
      priority: 'Média',
      status: 'Aberto',
      createdAt: new Date('2024-04-30T09:30:00'),
      updatedAt: new Date('2024-04-30T09:30:00'),
      customerName: 'Setor RH',
      customerContact: 'Ramal 456',
      statusHistory: [
        { status: 'Aberto', date: new Date('2024-04-30T09:30:00'), comment: 'Chamado aberto pelo usuário', updatedBy: 'Sistema' }
      ]
    }
  ];

  constructor() {}

  // Technicians
  getTechnicians() {
    return [...this.technicians];
  }

  getTechnicianById(id: number) {
    return this.technicians.find(t => t.id === id);
  }

  addTechnician(tech: Omit<Technician, 'id'>) {
    const newTech = { ...tech, id: this.technicians.length + 1 };
    this.technicians.push(newTech);
    return newTech;
  }

  // Tickets
  getTickets() {
    return [...this.tickets].sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  getTicketById(id: number) {
    return this.tickets.find(t => t.id === id);
  }

  addTicket(ticket: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'status' | 'statusHistory'>) {
    const now = new Date();
    const newTicket: Ticket = {
      ...ticket,
      id: this.tickets.length + 1,
      status: 'Aberto',
      createdAt: now,
      updatedAt: now,
      statusHistory: [
        { status: 'Aberto', date: now, comment: 'Chamado aberto pelo usuário', updatedBy: 'Sistema' }
      ]
    };
    
    if (newTicket.technicianId) {
      const tech = this.getTechnicianById(newTicket.technicianId);
      if (tech) newTicket.technicianName = tech.name;
    }

    this.tickets.push(newTicket);
    return newTicket;
  }

  updateTicketStatus(ticketId: number, status: Ticket['status'], comment: string, updatedBy: string) {
    const ticketIndex = this.tickets.findIndex(t => t.id === ticketId);
    if (ticketIndex !== -1) {
      const now = new Date();
      this.tickets[ticketIndex].status = status;
      this.tickets[ticketIndex].updatedAt = now;
      this.tickets[ticketIndex].statusHistory.push({
        status,
        date: now,
        comment,
        updatedBy
      });
    }
  }

  assignTechnician(ticketId: number, techId: number) {
    const ticketIndex = this.tickets.findIndex(t => t.id === ticketId);
    const tech = this.getTechnicianById(techId);
    if (ticketIndex !== -1 && tech) {
      this.tickets[ticketIndex].technicianId = techId;
      this.tickets[ticketIndex].technicianName = tech.name;
      this.tickets[ticketIndex].updatedAt = new Date();
    }
  }

  getSummary() {
    return {
      total: this.tickets.length,
      open: this.tickets.filter(t => t.status === 'Aberto').length,
      inProgress: this.tickets.filter(t => t.status === 'Em Atendimento').length,
      completed: this.tickets.filter(t => t.status === 'Concluído').length,
      cancelled: this.tickets.filter(t => t.status === 'Cancelado').length
    };
  }
}
