export type UserRole = 'dono' | 'instrutor' | 'vendedor' | 'atendente';

export type CnhCategory = 'A' | 'B' | 'AB' | 'Adição';

export type CnhStageId =
  | 'exame_medico'
  | 'psicotecnico'
  | 'teorico_45h'
  | 'prova_teorica'
  | 'pratico_20h'
  | 'exame_pratico';

export type TimeFilter = 'Hoje' | 'Semana' | 'Mês' | 'Ano';

export interface VolanteUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  roleLabel: string;
  description: string;
  initials: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  cpf: string;
  phone: string;
  category: CnhCategory;
  stage: CnhStageId;
  theoryHoursDone: number; // meta 45h
  practicalHoursDone: number; // meta 20h
  practicalHoursTarget: number;
  instructorId: string;
  nextLesson?: string;
  enrolledAt: string;
  paymentStatus: 'Em dia' | 'Parcelado' | 'Pendente';
}

export interface Instructor {
  id: string;
  name: string;
  categories: ('A' | 'B')[];
  approvalRatePct: number;
  lessonsToday: number;
  active: boolean;
}

export interface FleetVehicle {
  id: string;
  plate: string;
  model: string;
  type: 'Carro (Cat. B)' | 'Moto (Cat. A)';
  year: number;
  km: number;
  nextServiceKm: number;
  fuelPct: number;
  status: 'Disponível' | 'Em Aula' | 'Manutenção';
  assignedInstructor?: string;
}

export interface LessonSchedule {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:00
  studentId: string;
  studentName: string;
  instructorId: string;
  instructorName: string;
  vehicleId: string;
  vehicleLabel: string;
  category: 'A' | 'B';
  status: 'Agendada' | 'Em Aula' | 'Concluída';
}

export interface PricePackage {
  id: string;
  name: string;
  category: CnhCategory | 'Serviço';
  description: string;
  theoryHours: number;
  practicalHours: number;
  pixPrice: number;
  cardPrice: number;
  installments: string;
  popular?: boolean;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'Pedagógico' | 'Frota / Segurança' | 'Uniforme & EPI' | 'Escritório';
  quantity: number;
  minQuantity: number;
  unit: 'Unid' | 'Kit' | 'Litros';
}

export interface KpiSnapshot {
  activeStudents: number;
  studentsDelta: string;
  sparkline: number[];
  approvalRatePct: number;
  approvalDelta: string;
  lessonsCompleted: number;
  lessonsScheduledToday: number;
  revenue: number;
  avgTicket: number;
  aiLeads: number;
  aiConversionPct: number;
  aiEnrollments: number;
  chartData: { label: string; matriculas: number; faturamento: number }[];
}
