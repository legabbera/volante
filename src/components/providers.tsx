'use client';

import React, { createContext, useContext, useState } from 'react';
import { ThemeProvider } from 'next-themes';
import {
  CnhCategory,
  CnhStageId,
  FleetVehicle,
  Instructor,
  InventoryItem,
  LessonSchedule,
  PricePackage,
  StudentRecord,
  TimeFilter,
  UserRole,
  VolanteUser,
} from '@/types/volante';
import {
  CNH_STAGES,
  DEMO_USERS,
  INITIAL_FLEET,
  INITIAL_INSTRUCTORS,
  INITIAL_INVENTORY,
  INITIAL_LESSONS,
  INITIAL_PACKAGES,
  INITIAL_STUDENTS,
} from '@/lib/mock-data';

interface VolanteContextValue {
  currentUser: VolanteUser;
  loginAsRole: (role: UserRole) => void;
  timeFilter: TimeFilter;
  setTimeFilter: (t: TimeFilter) => void;
  students: StudentRecord[];
  advanceStudentStage: (studentId: string) => void;
  addPracticalHour: (studentId: string) => void;
  addStudent: (payload: { name: string; cpf: string; phone: string; category: CnhCategory }) => void;
  instructors: Instructor[];
  fleet: FleetVehicle[];
  cycleVehicleStatus: (vehicleId: string) => void;
  addVehicleKm: (vehicleId: string, deltaKm: number) => void;
  lessons: LessonSchedule[];
  scheduleLesson: (payload: {
    date: string;
    timeSlot: string;
    studentId: string;
    instructorId: string;
    vehicleId: string;
  }) => { ok: boolean; error?: string };
  packages: PricePackage[];
  updatePackagePixPrice: (pkgId: string, nextPrice: number) => void;
  inventory: InventoryItem[];
  updateInventoryQty: (id: string, delta: number) => void;
  aiEnabled: boolean;
  setAiEnabled: (v: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const VolanteContext = createContext<VolanteContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<VolanteUser>(DEMO_USERS[0]);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('Hoje');
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [instructors] = useState<Instructor[]>(INITIAL_INSTRUCTORS);
  const [fleet, setFleet] = useState<FleetVehicle[]>(INITIAL_FLEET);
  const [lessons, setLessons] = useState<LessonSchedule[]>(INITIAL_LESSONS);
  const [packages, setPackages] = useState<PricePackage[]>(INITIAL_PACKAGES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [aiEnabled, setAiEnabled] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const loginAsRole = (role: UserRole) => {
    const found = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
    setCurrentUser(found);
    showToast(`🔐 Sessão ativa: ${found.name} (${found.roleLabel})`);
  };

  const advanceStudentStage = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const idx = CNH_STAGES.findIndex((st) => st.id === s.stage);
        const nextStage: CnhStageId =
          idx >= 0 && idx < CNH_STAGES.length - 1 ? CNH_STAGES[idx + 1].id : s.stage;
        showToast(`🎓 ${s.name} avançou para: ${CNH_STAGES[Math.min(idx + 1, CNH_STAGES.length - 1)].label}`);
        return { ...s, stage: nextStage };
      })
    );
  };

  const addPracticalHour = (studentId: string) => {
    setStudents((prev) =>
      prev.map((s) => {
        if (s.id !== studentId) return s;
        const nextHrs = Math.min(s.practicalHoursTarget, s.practicalHoursDone + 1);
        showToast(`⏱️ +1h prática lançada para ${s.name} (${nextHrs}/${s.practicalHoursTarget}h).`);
        return { ...s, practicalHoursDone: nextHrs };
      })
    );
  };

  const addStudent: VolanteContextValue['addStudent'] = ({ name, cpf, phone, category }) => {
    const novo: StudentRecord = {
      id: `alu-${Date.now().toString().slice(-4)}`,
      name,
      cpf,
      phone,
      category,
      stage: 'exame_medico',
      theoryHoursDone: 0,
      practicalHoursDone: 0,
      practicalHoursTarget: category === 'AB' ? 35 : category === 'Adição' ? 15 : 20,
      instructorId: instructors[0].id,
      enrolledAt: '10/12/2026',
      paymentStatus: 'Em dia',
    };
    setStudents((prev) => [novo, ...prev]);
    showToast(`🎉 Nova matrícula via WhatsApp IA: ${name} (Cat. ${category})!`);
  };

  const cycleVehicleStatus = (vehicleId: string) => {
    const order: FleetVehicle['status'][] = ['Disponível', 'Em Aula', 'Manutenção'];
    setFleet((prev) =>
      prev.map((v) => {
        if (v.id !== vehicleId) return v;
        const next = order[(order.indexOf(v.status) + 1) % order.length];
        showToast(`🚗 ${v.model} (${v.plate}) marcado como: ${next}`);
        return { ...v, status: next };
      })
    );
  };

  const addVehicleKm = (vehicleId: string, deltaKm: number) => {
    setFleet((prev) =>
      prev.map((v) =>
        v.id === vehicleId ? { ...v, km: v.km + deltaKm } : v
      )
    );
  };

  const scheduleLesson: VolanteContextValue['scheduleLesson'] = ({
    date,
    timeSlot,
    studentId,
    instructorId,
    vehicleId,
  }) => {
    // Bloqueio automático de conflito de horário (Instrutor, Veículo e Aluno)
    const conflictInstructor = lessons.find(
      (l) => l.date === date && l.timeSlot === timeSlot && l.instructorId === instructorId
    );
    if (conflictInstructor) {
      const msg = `⚠️ Choque de horário: o instrutor ${conflictInstructor.instructorName} já tem aula às ${timeSlot} com ${conflictInstructor.studentName}.`;
      showToast(msg);
      return { ok: false, error: msg };
    }

    const conflictVehicle = lessons.find(
      (l) => l.date === date && l.timeSlot === timeSlot && l.vehicleId === vehicleId
    );
    if (conflictVehicle) {
      const msg = `⚠️ Choque de veículo: ${conflictVehicle.vehicleLabel} já está alocado às ${timeSlot}.`;
      showToast(msg);
      return { ok: false, error: msg };
    }

    const conflictStudent = lessons.find(
      (l) => l.date === date && l.timeSlot === timeSlot && l.studentId === studentId
    );
    if (conflictStudent) {
      const msg = `⚠️ Choque de aluno: ${conflictStudent.studentName} já possui aula marcada às ${timeSlot}.`;
      showToast(msg);
      return { ok: false, error: msg };
    }

    const student = students.find((s) => s.id === studentId);
    const instructor = instructors.find((i) => i.id === instructorId);
    const vehicle = fleet.find((v) => v.id === vehicleId);

    if (!student || !instructor || !vehicle) {
      return { ok: false, error: 'Selecione aluno, instrutor e veículo válidos.' };
    }

    if (vehicle.status === 'Manutenção') {
      const msg = `🔧 Veículo ${vehicle.model} está em manutenção e não pode ser agendado.`;
      showToast(msg);
      return { ok: false, error: msg };
    }

    const novaAula: LessonSchedule = {
      id: `les-${Date.now().toString().slice(-4)}`,
      date,
      timeSlot,
      studentId: student.id,
      studentName: student.name,
      instructorId: instructor.id,
      instructorName: instructor.name,
      vehicleId: vehicle.id,
      vehicleLabel: `${vehicle.model.split(' (')[0]} (${vehicle.plate})`,
      category: vehicle.type.includes('Moto') ? 'A' : 'B',
      status: 'Agendada',
    };

    setLessons((prev) => [novaAula, ...prev]);
    showToast(`✅ Aula agendada para ${student.name} às ${timeSlot} sem conflitos!`);
    return { ok: true };
  };

  const updatePackagePixPrice = (pkgId: string, nextPrice: number) => {
    setPackages((prev) =>
      prev.map((p) => (p.id === pkgId ? { ...p, pixPrice: Math.max(50, nextPrice) } : p))
    );
    showToast('💲 Tabela de preços atualizada!');
  };

  const updateInventoryQty = (id: string, delta: number) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
      )
    );
  };

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="volante-theme"
    >
      <VolanteContext.Provider
        value={{
          currentUser,
          loginAsRole,
          timeFilter,
          setTimeFilter,
          students,
          advanceStudentStage,
          addPracticalHour,
          addStudent,
          instructors,
          fleet,
          cycleVehicleStatus,
          addVehicleKm,
          lessons,
          scheduleLesson,
          packages,
          updatePackagePixPrice,
          inventory,
          updateInventoryQty,
          aiEnabled,
          setAiEnabled,
          toastMessage,
          showToast,
        }}
      >
        {children}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 max-w-md rounded-xl border border-accent-primary/40 bg-[#0F223D] px-4 py-3 text-sm font-medium text-white shadow-2xl">
            {toastMessage}
          </div>
        )}
      </VolanteContext.Provider>
    </ThemeProvider>
  );
}

export function useVolante() {
  const ctx = useContext(VolanteContext);
  if (!ctx) throw new Error('useVolante deve ser usado dentro de Providers');
  return ctx;
}
